#!/bin/bash
# 用 App 的代码生成官网截图，写进 src/assets/shots/<语言>/；再画各语言的分享图，写进 public/og/。
#   tools/screenshots/run.sh App仓库 [语言,语言…]
# 要有：flutter（版本同 App）、python3 和 Pillow、Inter 字体（Ubuntu 的 fonts-inter），
# FONTS 指到放着 NotoSansSC.ttf、NotoSansTC.ttf、NotoSansJP.ttf、NotoSansKR.ttf 的文件夹（Google Fonts 的可变字体）。
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1
here=$(cd "$(dirname "$0")" && pwd)
app=$(cd "$1" && pwd)
only=${2:-en,zh-hans,zh-tw,ja,ko,es,pt,de,fr}
work=${WORK:-$(mktemp -d)}
export FONTS=${FONTS:?先设 FONTS} COVERS=$work/covers OUT=$work/png BOOKS=$here/books.json
export FLUTTER_ROOT=${FLUTTER_ROOT:-$(dirname "$(dirname "$(readlink -f "$(command -v flutter)")")")}

python3 "$here/covers.py" "$FONTS" "$COVERS"

# 在 App 的副本里跑，不动原来的仓库
mkdir -p "$work/app"
tar -C "$app" --exclude=./.git --exclude=./build -cf - . | tar -C "$work/app" -xf -
# 测试环境没有系统字体，正文和搜索结果要点名用哪一种
sed -i 's/baseStyle = TextStyle(/baseStyle = TextStyle(fontFamily: "CupertinoSystemText",/' "$work"/app/lib/ui/reader/{reader_page,search_sheet}.dart
cp "$here/shots_test.dart" "$work/app/test/zz_shots.dart"
rm -f "$work"/app/test/zz_shots_*_test.dart "$OUT"/*.png
for id in ${only//,/ }; do
  echo "import 'zz_shots.dart'; void main() => shots('$id');" > "$work/app/test/zz_shots_${id//-/_}_test.dart"
done
(cd "$work/app" && flutter pub get --enforce-lockfile >/dev/null && flutter test --no-pub -j 4 -r failures-only test/zz_shots_*_test.dart)

python3 "$here/finish.py" "$OUT" "$here/../../src/assets/shots"
python3 "$here/og.py" "$FONTS" "$here/../.."
