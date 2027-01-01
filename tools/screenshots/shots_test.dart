// 官网截图：真的 App 界面，配示例书和不出声的引擎，九种语言各出一套。
// 怎么运行见同一文件夹的 run.sh。
import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:tomesong/app_providers.dart';
import 'package:tomesong/domain/models.dart';
import 'package:tomesong/domain/nlp/locale.dart';
import 'package:tomesong/domain/nlp/voices.dart';
import 'package:tomesong/domain/text/outline.dart';
import 'package:tomesong/main.dart' show TomesongApp;
import 'package:tomesong/speech/voice_packs.dart';
import 'package:tomesong/ui/strings.dart';

import 'support/fake_app.dart';

final _env = Platform.environment;
final _out = _env['OUT']!, _fonts = _env['FONTS']!, _covers = _env['COVERS']!;
final _books = jsonDecode(File(_env['BOOKS']!).readAsStringSync()) as Map<String, Object?>;

const _size = Size(393, 852);

Future<void> _loadFonts(String name) async {
  Future<ByteData> read(String path) async => ByteData.sublistView(File(path).readAsBytesSync());
  final files = name == 'Inter'
      ? [
          for (final w in ['Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold'])
            '/usr/share/fonts/opentype/inter/Inter-$w.otf',
        ]
      : ['$_fonts/$name.ttf'];
  for (final family in [
    'CupertinoSystemText',
    'CupertinoSystemDisplay',
    '.SF UI Text',
    '.SF UI Display',
    'Roboto',
    'FlutterTest',
    'Ahem',
  ]) {
    final loader = FontLoader(family);
    for (final f in files) {
      loader.addFont(read(f));
    }
    await loader.load();
  }
  await (FontLoader(
    'MaterialIcons',
  )..addFont(read('${_env['FLUTTER_ROOT']}/bin/cache/artifacts/material_fonts/MaterialIcons-Regular.otf'))).load();
}

/// 每种语言单独一个进程（run.sh 给每种语言生成一个文件）：字体和封面在一个进程里
/// 只认第一次载入的。
void shots(String id) {
  final b = _books[id]! as Map<String, Object?>;
  final locale = parseLocaleTag(id)!;
  final lang = TextLang.values.byName(b['lang']! as String);
  final chapters = (b['chapters']! as List).cast<String>();
  final text = (b['text']! as List).cast<String>();
  final others = (b['others']! as List).cast<List<Object?>>();
  final pages = b['pages']! as int;
  final at = b['at']! as int;
  // 第 0 块是扉页，往后每章两块；第 k 章从第 pageOf(k) 页起
  final step = (pages - 6) ~/ chapters.length;
  int pageOf(int k) => 6 + k * step;
  // 正文放在这一章的开头，还是中间（摘的不是章首那几段）
  final middle = b['middle'] == true;
  final home = (middle ? 2 : 1) + at * 2;
  // 看不到的地方随便填几个字；不能只填标点，App 会把章名认到那里去
  final filler = b['author']! as String;
  final search = b['search']! as Map<String, Object?>;
  final hits = (search['hits']! as List).cast<List<Object?>>();

  Future<FakeApp> start(WidgetTester t, AppTheme theme) async {
    debugDefaultTargetPlatformOverride = TargetPlatform.iOS;
    debugDisableShadows = false;
    await t.runAsync(() => _loadFonts(b['font']! as String));
    final outline = [for (final (k, c) in chapters.indexed) OutlineNode(title: c, page: pageOf(k), children: const [])];
    final voices = [
      for (final v in (b['voices']! as List).cast<String>())
        if (v.split('|') case [final name, final tag, final quality])
          SystemVoice(name: name, lang: tag, voiceUri: 'v.$name', quality: quality),
    ];
    final chosen = voices.first.voiceUri;
    final now = DateTime.now().millisecondsSinceEpoch;
    // 先用测试替身建库，书放好以后再换成真正的 App 外壳
    final app = await FakeApp.start(t, const [], size: _size, locale: locale, voices: voices);
    // 状态栏和底部横条的位置要留出来
    t.view.devicePixelRatio = 3;
    t.view.physicalSize = _size * 3;
    t.view.padding = t.view.viewPadding = const FakeViewPadding(top: 54 * 3, bottom: 34 * 3);
    Future<void> put(String sql, List<Object?> args) => app.db.customStatement(sql, args);
    Future<void> book(int i, String title, int pages, int chunks) => put(
      'INSERT INTO books (id,title,source_filename,page_count,total_chunks,created_at,last_read_at,cover_data_url,low_quality,language,outline_json) VALUES (?,?,?,?,?,?,?,?,0,?,?)',
      [
        'b$i',
        title,
        '$title.pdf',
        pages,
        chunks,
        now - 9000 * i,
        now - 9000 * i,
        'data:image/jpeg;base64,${base64Encode(File('$_covers/$id/$i.jpg').readAsBytesSync())}',
        lang.name,
        if (i == 0) encodeOutline(outline) else null,
      ],
    );
    Future<void> chunk(int i, int seq, String text, int page) =>
        put('INSERT INTO chunks (book_id,seq,text,start_page) VALUES (?,?,?,?)', ['b$i', seq, text, page]);
    await t.runAsync(() async {
      await book(0, b['title']! as String, pages, 2 + chapters.length * 2);
      await chunk(0, 0, '${b['title']}\n${b['author']}', 0);
      for (final (k, c) in chapters.indexed) {
        // 别的章只放搜索要找到的那几句，看不到的地方不用填
        final found = [
          for (final h in hits)
            if (h[0] == k) h[1]! as String,
        ];
        final here = k == at ? text : const <String>[];
        await chunk(0, 1 + k * 2, [c, if (!middle) ...here].join('\n'), pageOf(k));
        await chunk(
          0,
          2 + k * 2,
          [if (middle) ...here, ...found, if (found.isEmpty && (!middle || here.isEmpty)) filler].join('\n'),
          pageOf(k) + step ~/ 2,
        );
      }
      // 末尾多放一块：停在最后一块会被当成听完的书，不出现在"继续听"
      await chunk(0, 1 + chapters.length * 2, filler, pages - 1);
      // 听到这一章的开头
      await app.repo.saveProgress(Progress(bookId: 'b0', chunkSeq: home, sentenceIndex: 0, updatedAt: now));
      for (final (i, o) in others.indexed) {
        final percent = o[3]! as int;
        await book(i + 1, o[0]! as String, o[2]! as int, 101);
        for (var s = 0; s < 101; s++) {
          await chunk(i + 1, s, text.first, s * (o[2]! as int) ~/ 101);
        }
        if (percent > 0) {
          await app.repo.saveProgress(
            Progress(bookId: 'b${i + 1}', chunkSeq: percent, sentenceIndex: 0, updatedAt: now - 9000 * i),
          );
        }
      }
      // 保存进度会改"最近打开"的时间，把主书放回最前
      await put("UPDATE books SET last_read_at = ? - 9000 * CAST(substr(id, 2) AS INTEGER)", [now]);
      await app.repo.saveSettings(Settings(theme: theme, voiceUri: chosen).withVoiceForLang(lang, chosen));
    });
    // 换一个全新的页面树，从数据库重新读书架和设置
    await t.pumpWidget(const SizedBox());
    await t.pumpWidget(
      ProviderScope(
        overrides: [
          repoProvider.overrideWithValue(app.repo),
          engineProvider.overrideWithValue(app.engine),
          unlockStoreProvider.overrideWithValue(app.store),
          voicePacksProvider.overrideWithValue(VoicePacks(manifest: () async => '{}')),
        ],
        child: const TomesongApp(),
      ),
    );
    await _settle(t);
    return app;
  }

  Future<void> shot(WidgetTester t, String name) async {
    await _settle(t, 4);
    await t.runAsync(() async {
      final view = RendererBinding.instance.renderViews.first;
      final img = await (view.debugLayer! as OffsetLayer).toImage(Offset.zero & _size * 3, pixelRatio: 1);
      final png = await img.toByteData(format: ui.ImageByteFormat.png);
      File('$_out/$id-$name.png')
        ..parent.createSync(recursive: true)
        ..writeAsBytesSync(png!.buffer.asUint8List());
    });
  }

  Future<void> end(WidgetTester t) async {
    // 先退出阅读页、等进度写完，再拆掉整个 App；反过来会在拆掉以后才写进度
    t.state<NavigatorState>(find.byType(Navigator).first).popUntil((r) => r.isFirst);
    await _settle(t, 20);
    await t.pumpWidget(const SizedBox());
    await t.pump(const Duration(seconds: 10));
    debugDefaultTargetPlatformOverride = null;
    debugDisableShadows = true;
  }

  Future<void> read(WidgetTester t, FakeApp app) async {
    await t.tap(find.byKey(const Key('continue-open')));
    await _settle(t, 12);
    final reader = app.controller('b0');
    middle ? reader.jumpTo(home) : reader.jumpToChapter(app.state('b0').outline![at]);
    await _settle(t, 12);
    await t.tap(find.byKey(const Key('play-toggle')));
    await _settle(t);
    // 章名是第 0 句；在正文里数到要亮的那一句
    app.engine.reach((middle ? 0 : 1) + (b['sentence']! as int));
    await _settle(t);
  }

  testWidgets('$id 浅色', (t) async {
    final app = await start(t, AppTheme.light);
    await shot(t, 'shelf');
    await read(t, app);
    await shot(t, 'reader');
    await t.tap(find.byIcon(Icons.toc_rounded));
    await _settle(t);
    await shot(t, 'contents');
    await t.tapAt(Offset(_size.width - 8, 400));
    await _settle(t);
    await t.tap(find.byKey(const Key('sleep-pill')));
    await _settle(t);
    await shot(t, 'sleep');
    await t.tapAt(const Offset(200, 60));
    await _settle(t);
    await t.tap(find.byTooltip(S.search));
    await _settle(t);
    await t.enterText(find.byType(TextField).last, search['word']! as String);
    await _settle(t, 16);
    await shot(t, 'search');
    await end(t);
  });
  for (final theme in [AppTheme.paper, AppTheme.dark]) {
    testWidgets('$id ${theme.name}', (t) async {
      final app = await start(t, theme);
      await read(t, app);
      await shot(t, 'reader-${theme.name}');
      await end(t);
    });
  }
}

Future<void> _settle(WidgetTester t, [int n = 8]) async {
  for (var i = 0; i < n; i++) {
    await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
    await t.pump(const Duration(milliseconds: 120));
  }
}
