// 五语言文案源（en 为类型基准）。结构改动只改 en，其余语言补齐键值即可。
// 文案骨架复用 App Store listing（docs/appstore-listing*.md）；ja/ko/zh-tw 为初译，待母语者审。

export const locales = ['en', 'ja', 'ko', 'zh-hans', 'zh-tw'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const ui = {
  en: {
    meta: {
      title: 'SpokenPage — Turn your PDFs into audiobooks',
      description:
        'Upload a PDF, get a clean, typeset book in minutes, and start listening with one tap. Everything runs on your device — no servers, no uploads.',
    },
    nav: { home: 'Home', privacy: 'Privacy', support: 'Support' },
    hero: {
      badge: 'Listen to your PDFs',
      title: 'Your PDFs, read aloud.',
      subtitle:
        'SpokenPage turns any PDF into a clean, readable book and reads it to you with natural voices. Perfect for commutes, chores, and resting your eyes.',
      primaryCta: 'Get SpokenPage',
      note: 'Works offline · iPhone & iPad',
    },
    features: {
      title: 'Why SpokenPage',
      items: [
        {
          title: 'PDF in, book out',
          desc: 'Upload a PDF and SpokenPage rebuilds it as a clean, typeset book in minutes — headers, page numbers and clutter removed.',
        },
        {
          title: 'Reads it to you',
          desc: 'Natural system voices, sentence-by-sentence highlighting, adjustable speed. Tap any sentence to start from there.',
        },
        {
          title: 'Keeps playing',
          desc: 'Lock screen and background playback with full media controls — it keeps reading while your phone is in your pocket.',
        },
        {
          title: 'Private by design',
          desc: 'Everything runs on your device. No servers, no uploads, no accounts, no tracking. Your books never leave your phone.',
        },
        {
          title: 'Search and jump around',
          desc: 'Full-text search inside a book, chapter table of contents, and one-tap jumps to any page.',
        },
        {
          title: 'Five interface languages',
          desc: 'English, Japanese, Korean, Simplified and Traditional Chinese — the app matches your language.',
        },
      ],
    },
    screenshots: { title: 'A bookshelf that reads to you' },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'Does it work offline?',
          a: 'Yes. Import once, then read and listen anywhere — airplane mode is fine. Speech is generated on your device.',
        },
        {
          q: 'Do you collect my data?',
          a: 'No. SpokenPage has no servers and no accounts. Your PDFs, converted books and progress stay on your device. See the Privacy page.',
        },
        {
          q: 'Which languages can it read?',
          a: 'It reads the languages your device’s voices support — including English, Chinese, Japanese and Korean. The interface comes in five languages.',
        },
        {
          q: 'How much does it cost?',
          a: 'Pricing will be announced at launch.',
        },
        {
          q: 'Is there an Android version?',
          a: 'Android is on the roadmap. Follow this page for updates.',
        },
      ],
    },
    cta: {
      title: 'Start listening to your PDFs',
      body: 'SpokenPage is coming to the App Store. Check back soon — or reach out and we will let you know.',
      comingSoon: 'Coming to the App Store',
      androidNote: 'Android — stay tuned',
    },
    footer: { tagline: 'PDFs that read themselves.', rights: 'All rights reserved.' },
    privacy: {
      title: 'Privacy Policy',
      updated: 'Last updated: November 29, 2026',
      intro:
        'SpokenPage is built to work entirely on your device. This policy explains what that means in practice. The short version: we do not collect anything.',
      sections: [
        {
          h: 'What SpokenPage does',
          p: 'SpokenPage converts PDF documents you import into readable, listenable books, and reads them aloud using your device’s built-in speech synthesis. All processing happens locally on your device.',
        },
        {
          h: 'Data we collect',
          p: 'None. SpokenPage has no servers, no accounts, no analytics, no advertising and no tracking of any kind. We do not receive, store or see your documents, your reading progress, or any personal information.',
        },
        {
          h: 'Data stored on your device',
          p: 'The books you import, their converted text, your reading progress, generated audio and cover images are stored only on your device. Deleting the app removes all of them.',
        },
        {
          h: 'Permissions',
          p: 'SpokenPage asks for file access only when you choose a PDF to import. It may ask for notifications so audio controls can appear on your lock screen. It never reads files you have not chosen.',
        },
        {
          h: 'Third parties',
          p: 'SpokenPage contains no third-party analytics, advertising SDKs or tracking libraries, and makes no network requests except, if you choose to use it, downloading a PDF from a URL you provide.',
        },
        {
          h: 'Children',
          p: 'SpokenPage does not knowingly collect any data from anyone, including children under 13, because it does not collect data at all.',
        },
        {
          h: 'Changes and contact',
          p: 'If this policy changes, the updated version will be published on this page. Questions? Contact us at the email on the Support page.',
        },
      ],
    },
    support: {
      title: 'Support',
      intro:
        'Questions, bug reports, feedback — we read everything. The fastest way to reach us is email.',
      emailLabel: 'Email us at',
      faqHint: 'Many common questions are answered on the home page FAQ.',
      soon: 'SpokenPage is not on the App Store yet — coming soon. Stay tuned.',
    },
  },

  'zh-hans': {
    meta: {
      title: 'SpokenPage — 把你的 PDF，变成会说话的书',
      description:
        '上传一本 PDF，几分钟变成排版整齐的书，点一下就开始听。全程在设备本地完成，不上传服务器。',
    },
    nav: { home: '首页', privacy: '隐私', support: '支持' },
    hero: {
      badge: 'PDF 听书',
      title: '把你的 PDF，变成会说话的书',
      subtitle:
        '上传一本 PDF，几分钟变成排版整齐的书，点一下就开始听。通勤、做家务、闭目养神，把书“读”给你听。',
      primaryCta: '获取 SpokenPage',
      note: '可离线 · iPhone 与 iPad',
    },
    features: {
      title: '为什么选 SpokenPage',
      items: [
        {
          title: 'PDF 进，书出来',
          desc: '上传 PDF，几分钟重建为排版整齐的书——页眉、页码和杂物自动剔除。',
        },
        {
          title: '读给你听',
          desc: '自然系统音色，逐句高亮，语速可调。点任意句子从那里开始听。',
        },
        {
          title: '继续播放不打断',
          desc: '锁屏与后台播放，媒体控制齐全——手机放进口袋，朗读继续。',
        },
        {
          title: '隐私即设计',
          desc: '全程在设备本地完成。无服务器、不上传、无账号、无追踪，你的书从不离开手机。',
        },
        {
          title: '搜索与跳转',
          desc: '书内全文搜索、章节目录、一键跳转到任意页。',
        },
        {
          title: '五种界面语言',
          desc: '英语、日语、韩语、简体中文、繁体中文——应用自动匹配你的语言。',
        },
      ],
    },
    screenshots: { title: '一个会给你读书的书架' },
    faq: {
      title: '常见问题',
      items: [
        {
          q: '可以离线使用吗？',
          a: '可以。导入一次，随时随地阅读和收听——飞行模式也没问题。语音在你的设备上生成。',
        },
        {
          q: '会收集我的数据吗？',
          a: '不会。SpokenPage 没有服务器也没有账号，你的 PDF、转换的书和进度全部留在设备上。详见隐私页。',
        },
        {
          q: '能读哪些语言？',
          a: '设备语音支持的语言都能读——包括中文、英语、日语、韩语。界面提供五种语言。',
        },
        {
          q: '收费吗？',
          a: '价格将在上线时公布。',
        },
        {
          q: '有 Android 版吗？',
          a: 'Android 在计划中，请关注本页更新。',
        },
      ],
    },
    cta: {
      title: '开始听你的 PDF',
      body: 'SpokenPage 即将上架 App Store，敬请期待——也可以联系我们，上架时通知你。',
      comingSoon: '即将上架 App Store',
      androidNote: 'Android —— 敬请期待',
    },
    footer: { tagline: '会自己“说话”的 PDF。', rights: '保留所有权利。' },
    privacy: {
      title: '隐私政策',
      updated: '最后更新：2026 年 11 月 29 日',
      intro:
        'SpokenPage 被设计为完全在你的设备上工作。本政策解释这在实践中意味着什么。简短版本：我们不收集任何东西。',
      sections: [
        {
          h: 'SpokenPage 做什么',
          p: 'SpokenPage 将你导入的 PDF 转换为可读可听的书，并使用设备内置语音合成朗读。全部处理在本地设备完成。',
        },
        {
          h: '我们收集的数据',
          p: '无。SpokenPage 没有服务器、账号、分析、广告或任何形式的追踪。我们不接收、存储或查看你的文档、阅读进度或任何个人信息。',
        },
        {
          h: '存储在你设备上的数据',
          p: '你导入的书、转换的文本、阅读进度、生成的音频与封面图片仅存储在你的设备上。删除应用即全部删除。',
        },
        {
          h: '权限',
          p: 'SpokenPage 仅在你选择导入 PDF 时请求文件访问权限；可能请求通知权限以便锁屏显示音频控制。它绝不会读取你未选择的文件。',
        },
        {
          h: '第三方',
          p: 'SpokenPage 不包含任何第三方分析、广告 SDK 或追踪库；除你主动选择通过 URL 下载 PDF 外，不发起任何网络请求。',
        },
        {
          h: '儿童',
          p: 'SpokenPage 完全不收集数据，因此不会收集包括 13 岁以下儿童在内的任何人的数据。',
        },
        {
          h: '变更与联系',
          p: '政策如有变更，将在本页发布更新版本。有问题请通过支持页的邮箱联系我们。',
        },
      ],
    },
    support: {
      title: '支持',
      intro: '问题、bug 反馈、建议——我们都会看。最快的联系方式是邮件。',
      emailLabel: '发邮件至',
      faqHint: '很多常见问题在首页 FAQ 已有解答。',
      soon: 'SpokenPage 尚未上架 App Store——即将上线，敬请期待。',
    },
  },

  'zh-tw': {
    meta: {
      title: 'SpokenPage — 把你的 PDF，變成會說話的書',
      description:
        '上傳一本 PDF，幾分鐘變成排版整齊的書，點一下就開始聽。全程在裝置本機完成，不上傳伺服器。',
    },
    nav: { home: '首頁', privacy: '隱私', support: '支援' },
    hero: {
      badge: 'PDF 聽書',
      title: '把你的 PDF，變成會說話的書',
      subtitle:
        '上傳一本 PDF，幾分鐘變成排版整齊的書，點一下就開始聽。通勤、做家務、閉目養神，把書「讀」給你聽。',
      primaryCta: '取得 SpokenPage',
      note: '可離線 · iPhone 與 iPad',
    },
    features: {
      title: '為什麼選 SpokenPage',
      items: [
        {
          title: 'PDF 進，書出來',
          desc: '上傳 PDF，幾分鐘重建為排版整齊的書——頁眉、頁碼和雜物自動剔除。',
        },
        {
          title: '讀給你聽',
          desc: '自然系統語音，逐句高亮，語速可調。點任意句子從那裡開始聽。',
        },
        {
          title: '繼續播放不打斷',
          desc: '鎖屏與背景播放，媒體控制齊全——手機放進口袋，朗讀繼續。',
        },
        {
          title: '隱私即設計',
          desc: '全程在裝置本機完成。無伺服器、不上傳、無帳號、無追蹤，你的書從不離開手機。',
        },
        {
          title: '搜尋與跳轉',
          desc: '書內全文搜尋、章節目錄、一鍵跳轉到任意頁。',
        },
        {
          title: '五種介面語言',
          desc: '英語、日語、韓語、簡體中文、繁體中文——應用自動匹配你的語言。',
        },
      ],
    },
    screenshots: { title: '一個會給你讀書的書架' },
    faq: {
      title: '常見問題',
      items: [
        {
          q: '可以離線使用嗎？',
          a: '可以。匯入一次，隨時隨地閱讀和收聽——飛航模式也沒問題。語音在你的裝置上生成。',
        },
        {
          q: '會收集我的資料嗎？',
          a: '不會。SpokenPage 沒有伺服器也沒有帳號，你的 PDF、轉換的書和進度全部留在裝置上。詳見隱私頁。',
        },
        {
          q: '能讀哪些語言？',
          a: '裝置語音支援的語言都能讀——包括中文、英語、日語、韓語。介面提供五種語言。',
        },
        {
          q: '收費嗎？',
          a: '價格將於上線時公布。',
        },
        {
          q: '有 Android 版嗎？',
          a: 'Android 在計畫中，請關注本頁更新。',
        },
      ],
    },
    cta: {
      title: '開始聽你的 PDF',
      body: 'SpokenPage 即將上架 App Store，敬請期待——也可以聯絡我們，上架時通知你。',
      comingSoon: '即將上架 App Store',
      androidNote: 'Android —— 敬請期待',
    },
    footer: { tagline: '會自己「說話」的 PDF。', rights: '保留所有權利。' },
    privacy: {
      title: '隱私政策',
      updated: '最後更新：2026 年 11 月 29 日',
      intro:
        'SpokenPage 被設計為完全在你的裝置上工作。本政策解釋這在實踐中意味著什麼。簡短版本：我們不收集任何東西。',
      sections: [
        {
          h: 'SpokenPage 做什麼',
          p: 'SpokenPage 將你匯入的 PDF 轉換為可讀可聽的書，並使用裝置內建語音合成朗讀。全部處理在本機裝置完成。',
        },
        {
          h: '我們收集的資料',
          p: '無。SpokenPage 沒有伺服器、帳號、分析、廣告或任何形式的追蹤。我們不接收、儲存或查看你的文件、閱讀進度或任何個人資訊。',
        },
        {
          h: '儲存在你裝置上的資料',
          p: '你匯入的書、轉換的文字、閱讀進度、產生的音訊與封面圖片僅儲存在你的裝置上。刪除應用即全部刪除。',
        },
        {
          h: '權限',
          p: 'SpokenPage 僅在你選擇匯入 PDF 時請求檔案存取權限；可能請求通知權限以便鎖屏顯示音訊控制。它絕不會讀取你未選擇的檔案。',
        },
        {
          h: '第三方',
          p: 'SpokenPage 不包含任何第三方分析、廣告 SDK 或追蹤庫；除你主動選擇透過 URL 下載 PDF 外，不發起任何網路請求。',
        },
        {
          h: '兒童',
          p: 'SpokenPage 完全不收集資料，因此不會收集包括 13 歲以下兒童在內的任何人的資料。',
        },
        {
          h: '變更與聯絡',
          p: '政策如有變更，將在本頁發布更新版本。有問題請透過支援頁的信箱聯絡我們。',
        },
      ],
    },
    support: {
      title: '支援',
      intro: '問題、bug 回饋、建議——我們都會看。最快的聯絡方式是郵件。',
      emailLabel: '寄信至',
      faqHint: '很多常見問題在首頁 FAQ 已有解答。',
      soon: 'SpokenPage 尚未上架 App Store——即將上線，敬請期待。',
    },
  },

  ja: {
    meta: {
      title: 'SpokenPage — PDF を「読み上げる本」に',
      description:
        'PDF をアップロードすると、数分で整った組版の本になり、ワンタップで読み上げ開始。すべて端末内で完結し、サーバーへのアップロードはありません。',
    },
    nav: { home: 'ホーム', privacy: 'プライバシー', support: 'サポート' },
    hero: {
      badge: 'PDF 読み上げ',
      title: 'あなたの PDF が、読み上げてくれる本に。',
      subtitle:
        'SpokenPage はどんな PDF ても、きれいに組版された「本」に組み直し、自然な音声で読み上げます。通勤や家事の間、目を休めたいときに。',
      primaryCta: 'SpokenPage を入手',
      note: 'オフライン対応 · iPhone と iPad',
    },
    features: {
      title: 'SpokenPage が選ばれる理由',
      items: [
        {
          title: 'PDF が本になる',
          desc: 'PDF をアップロードするだけで、数分で見出しやページ番号などのノイズを除去し、読みやすい本に組み直します。',
        },
        {
          title: '自然な音声で読み上げ',
          desc: 'システム音声による自然な読み上げ、文ごとのハイライト、速度調整。好きな文をタップしてそこから再生。',
        },
        {
          title: 'バックグラウンド再生',
          desc: 'ロック画面とバックグラウンド再生に完全対応。ポケットにしまっても読み上げは続きます。',
        },
        {
          title: 'プライバシー・バイ・デザイン',
          desc: '処理はすべて端末内。サーバーなし、アップロードなし、アカウントなし、トラッキングなし。あなたの本は端末から出ません。',
        },
        {
          title: '検索とジャンプ',
          desc: '本内の全文検索、章ごとの目次、任意のページへワンタップでジャンプ。',
        },
        {
          title: '5 つの表示言語',
          desc: '英語・日本語・韓国語・簡体字中国語・繁体字中国語。アプリがあなたの言語に自動で合います。',
        },
      ],
    },
    screenshots: { title: '読み上げてくれる本棚' },
    faq: {
      title: 'よくある質問',
      items: [
        {
          q: 'オフラインで使えますか？',
          a: 'はい。一度取り込めば、機内モードでも読書も再生も可能です。音声は端末内で生成されます。',
        },
        {
          q: 'データを収集しますか？',
          a: 'いいえ。SpokenPage にサーバーもアカウントもありません。PDF・変換後の本・進捗はすべて端末内に保存されます。詳しくはプライバシーページを。',
        },
        {
          q: 'どの言語に対応していますか？',
          a: 'お使いの端末の音声が対応している言語を読み上げできます（英語・中国語・日本語・韓国語など）。表示言語は 5 言語です。',
        },
        {
          q: '料金は？',
          a: '料金は公開時に発表します。',
        },
        {
          q: 'Android 版は？',
          a: 'Android 版を計画中です。本ページで更新をお知らせします。',
        },
      ],
    },
    cta: {
      title: 'あなたの PDF を聴こう',
      body: 'SpokenPage はまもなく App Store に登場します。お楽しみに——ご連絡いただければ、公開をお知らせします。',
      comingSoon: 'App Store で近日公開',
      androidNote: 'Android — お楽しみに',
    },
    footer: { tagline: '自分で「読む」PDF。', rights: 'All rights reserved.' },
    privacy: {
      title: 'プライバシーポリシー',
      updated: '最終更新：2026 年 11 月 29 日',
      intro:
        'SpokenPage は完全に端末内で動作するよう設計されています。このポリシーはその実際の意味を説明します。要約すると：私たちは何も収集しません。',
      sections: [
        {
          h: 'SpokenPage の動作',
          p: 'SpokenPage は取り込んだ PDF を読めて聴ける本に変換し、端末内蔵の音声合成で読み上げます。すべての処理は端末内で行われます。',
        },
        {
          h: '収集するデータ',
          p: 'なし。SpokenPage にサーバー・アカウント・解析・広告・いかなるトラッキングもありません。文書・読書の進捗・個人情報を当方が受け取り、保存し、見ることは一切ありません。',
        },
        {
          h: '端末内に保存されるデータ',
          p: '取り込んだ本、変換されたテキスト、読書の進捗、生成した音声とカバー画像は端末内にのみ保存されます。アプリを削除すればすべて削除されます。',
        },
        {
          h: '権限',
          p: 'SpokenPage がファイルアクセスを要求するのは、あなたがインポートする PDF を選択したときだけです。ロック画面の再生コントロールのために通知を要求することがあります。選択していないファイルを読むことはありません。',
        },
        {
          h: 'サードパーティ',
          p: 'SpokenPage には第三者解析・広告 SDK・トラッキングライブラリは含まれず、あなたが URL から PDF をダウンロードする場合を除き、ネットワーク要求は一切行いません。',
        },
        {
          h: '子供について',
          p: 'SpokenPage はそもそもデータを収集しないため、13 歳未満の子供を含め誰のデータも収集しません。',
        },
        {
          h: '変更と連絡先',
          p: 'このポリシーを変更する場合は、本ページに更新版を掲載します。ご質問はサポートページのメールアドレスまで。',
        },
      ],
    },
    support: {
      title: 'サポート',
      intro: 'ご質問・バグ報告・フィードバックはすべて目を通します。最速の連絡手段はメールです。',
      emailLabel: 'メールアドレス',
      faqHint: 'よくある質問の多くはトップページの FAQ に記載されています。',
      soon: 'SpokenPage はまだ App Store にありません——近日公開予定です。',
    },
  },

  ko: {
    meta: {
      title: 'SpokenPage — PDF를 읽어주는 책으로',
      description:
        'PDF를 올리면 몇 분 만에 깔끔하게 조판된 책이 되고, 한 번 탭으로 듣기 시작합니다. 모든 처리가 기기 안에서 이루어지며 서버 업로드가 없습니다.',
    },
    nav: { home: '홈', privacy: '개인정보', support: '지원' },
    hero: {
      badge: 'PDF 오디오북',
      title: '당신의 PDF가, 읽어주는 책이 됩니다.',
      subtitle:
        'SpokenPage는 어떤 PDF든 깔끔하게 조판된 책으로 다듬고, 자연스러운 음성으로 읽어줍니다. 출퇴근길, 집안일, 눈을 쉬게 하고 싶을 때.',
      primaryCta: 'SpokenPage 받기',
      note: '오프라인 지원 · iPhone과 iPad',
    },
    features: {
      title: 'SpokenPage를 선택하는 이유',
      items: [
        {
          title: 'PDF가 책으로',
          desc: 'PDF를 올리면 몇 분 만에 머리글·쪽번호·잡음을 걷어내고 읽기 좋은 책으로 다시 엮습니다.',
        },
        {
          title: '읽어주는 책',
          desc: '자연스러운 시스템 음성, 문장별 하이라이트, 속도 조절. 원하는 문장을 탭하면 그곳부터 재생합니다.',
        },
        {
          title: '끊기지 않는 재생',
          desc: '잠금 화면과 백그라운드 재생, 완전한 미디어 컨트롤 — 주머니에 넣어도 낭독은 계속됩니다.',
        },
        {
          title: '설계부터 프라이버시',
          desc: '모든 처리가 기기 안에서 이루어집니다. 서버 없음, 업로드 없음, 계정 없음, 추적 없음. 당신의 책은 절대 기기를 떠나지 않습니다.',
        },
        {
          title: '검색과 이동',
          desc: '책 안 전문 검색, 챕터 목차, 원하는 페이지로 한 번에 이동.',
        },
        {
          title: '5개 인터페이스 언어',
          desc: '영어·일본어·한국어·간체 중국어·번체 중국어 — 앱이 당신의 언어에 맞춰집니다.',
        },
      ],
    },
    screenshots: { title: '당신에게 읽어주는 책장' },
    faq: {
      title: '자주 묻는 질문',
      items: [
        {
          q: '오프라인에서도 되나요?',
          a: '네. 한 번 가져오면 어디서든 읽고 들을 수 있습니다 — 비행기 모드도 괜찮습니다. 음성은 기기에서 생성됩니다.',
        },
        {
          q: '제 데이터를 수집하나요?',
          a: '아니요. SpokenPage에는 서버도 계정도 없습니다. PDF, 변환된 책, 진행 상황은 모두 기기에만 저장됩니다. 자세한 내용은 개인정보 페이지를 참고하세요.',
        },
        {
          q: '어떤 언어를 읽을 수 있나요?',
          a: '기기 음성이 지원하는 언어는 모두 읽을 수 있습니다 — 영어, 중국어, 일본어, 한국어 포함. 인터페이스는 5개 언어를 제공합니다.',
        },
        {
          q: '유료인가요?',
          a: '가격은 출시 때 공개됩니다.',
        },
        {
          q: 'Android 버전은요?',
          a: 'Android 버전을 준비 중입니다. 이 페이지에서 소식을 확인하세요.',
        },
      ],
    },
    cta: {
      title: '당신의 PDF를 듣기 시작하세요',
      body: 'SpokenPage가 곧 App Store에 출시됩니다. 기대해 주세요 — 연락 주시면 출시 소식을 알려드립니다.',
      comingSoon: 'App Store 곧 출시',
      androidNote: 'Android — 기대해 주세요',
    },
    footer: { tagline: '스스로 "읽는" PDF.', rights: 'All rights reserved.' },
    privacy: {
      title: '개인정보 처리방침',
      updated: '최종 업데이트: 2026년 11월 29일',
      intro:
        'SpokenPage는 전적으로 기기 안에서 작동하도록 설계되었습니다. 이 방침은 그것이 실제로 무엇을 의미하는지 설명합니다. 요약: 우리는 아무것도 수집하지 않습니다.',
      sections: [
        {
          h: 'SpokenPage가 하는 일',
          p: 'SpokenPage는 가져온 PDF 문서를 읽고 들을 수 있는 책으로 변환하고, 기기 내장 음성 합성으로 낭독합니다. 모든 처리는 기기 내에서 이루어집니다.',
        },
        {
          h: '수집하는 데이터',
          p: '없습니다. SpokenPage에는 서버, 계정, 분석, 광고, 어떠한 추적도 없습니다. 당신의 문서, 독서 진행 상황, 개인 정보를 우리가 받거나 저장하거나 보는 일은 전혀 없습니다.',
        },
        {
          h: '기기에 저장되는 데이터',
          p: '가져온 책, 변환된 텍스트, 독서 진행 상황, 생성된 오디오와 표지 이미지는 기기에만 저장됩니다. 앱을 삭제하면 모두 삭제됩니다.',
        },
        {
          h: '권한',
          p: 'SpokenPage가 파일 접근을 요청하는 것은 가져올 PDF를 선택할 때뿐입니다. 잠금 화면 오디오 컨트롤을 위해 알림을 요청할 수 있습니다. 선택하지 않은 파일은 절대 읽지 않습니다.',
        },
        {
          h: '제3자',
          p: 'SpokenPage에는 제3자 분석, 광고 SDK, 추적 라이브러리가 포함되어 있지 않으며, 직접 URL에서 PDF를 내려받는 경우를 제외하면 네트워크 요청을 하지 않습니다.',
        },
        {
          h: '아동',
          p: 'SpokenPage는 애초에 데이터를 수집하지 않으므로, 13세 미만 아동을 포함해 누구의 데이터도 수집하지 않습니다.',
        },
        {
          h: '변경 및 연락처',
          p: '이 방침이 변경되면 이 페이지에 업데이트됩니다. 질문이 있으면 지원 페이지의 이메일로 연락하세요.',
        },
      ],
    },
    support: {
      title: '지원',
      intro: '질문, 버그 보고, 피드백 — 모두 확인합니다. 가장 빠른 연락 방법은 이메일입니다.',
      emailLabel: '이메일',
      faqHint: '많은 질문에 대한 답은 홈페이지 FAQ에 있습니다.',
      soon: 'SpokenPage는 아직 App Store에 없습니다 — 곧 출시됩니다.',
    },
  },
} as const;

export type Ui = typeof ui.en;

export function getUi(locale: Locale): Ui {
  return ui[locale] as Ui;
}

// hreflang 用语言码（HTML lang 属性与 <link hreflang> 的规范值）
// og:locale 用 语言_地区 格式（Open Graph 规范），hreflang 才用 zh-Hans/zh-Hant
export const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  ja: 'ja_JP',
  ko: 'ko_KR',
  'zh-hans': 'zh_CN',
  'zh-tw': 'zh_TW',
};

export const htmlLang: Record<Locale, string> = {
  en: 'en',
  ja: 'ja',
  ko: 'ko',
  'zh-hans': 'zh-Hans',
  'zh-tw': 'zh-Hant',
};
