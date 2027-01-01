"""给每种语言画一张分享图（发链接时显示的那张），1200×630。标题取自 src/i18n 里的首页大标题。

用法：python3 og.py 字体文件夹 网站根目录
"""
import json
import pathlib
import re
import sys

from PIL import Image, ImageDraw, ImageFilter

from covers import font, lines

FONTS, ROOT = map(pathlib.Path, sys.argv[1:3])
W, H = 1200, 630
BOOKS = json.loads((pathlib.Path(__file__).parent / "books.json").read_text("utf-8"))
(ROOT / "public/og").mkdir(exist_ok=True)


def rounded(im, r):
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, im.width - 1, im.height - 1), r, fill=255)
    im.putalpha(mask)
    return im


# 品牌渐变，两端颜色同 global.css 的 .brand
ramp = Image.linear_gradient("L").rotate(90).resize((W, H))
base = Image.composite(Image.new("RGB", (W, H), "#9333EA"), Image.new("RGB", (W, H), "#4F46E5"), ramp).convert("RGBA")
bars = Image.new("RGBA", (W, H))
for i, h in enumerate((18, 34, 26, 52, 40, 70, 56, 88, 64, 78, 46, 60)):
    x, half = 690 + i * 42, h * H // 220
    ImageDraw.Draw(bars).rounded_rectangle((x, H // 2 - half, x + 16, H // 2 + half), 8, fill=(255, 255, 255, 34))
base.alpha_composite(bars)
icon = rounded(Image.open(ROOT / "src/assets/icon.png").convert("RGBA").resize((72, 72), Image.LANCZOS), 17)

for loc, book in BOOKS.items():
    title = re.search(r"hero: \{\s+title: '(.+)',", (ROOT / f"src/i18n/{loc}.ts").read_text("utf-8"))[1]
    im = base.copy()
    # 手机：外框加阅读页截图，下面伸出画面
    shot = Image.open(ROOT / f"src/assets/shots/{loc}/reader.webp").convert("RGBA")
    shot = rounded(shot.resize((340, shot.height * 340 // shot.width), Image.LANCZOS), 40)
    phone = Image.new("RGBA", (364, shot.height + 24))
    ImageDraw.Draw(phone).rounded_rectangle((0, 0, 363, phone.height - 1), 52, fill="#1E2433")
    phone.alpha_composite(shot, (12, 12))
    shadow = Image.new("RGBA", (W, H))
    ImageDraw.Draw(shadow).rounded_rectangle((766, 100, 1114, H + 80), 52, fill=(20, 16, 60, 120))
    im.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(28)))
    im.alpha_composite(phone.crop((0, 0, 364, H - 64)), (758, 64))

    im.alpha_composite(icon, (72, 72))
    d = ImageDraw.Draw(im)
    d.text((162, 108), "Tomesong", font=font("Inter", 40), fill="#FFFFFF", anchor="lm")
    cjk = book["lang"] in ("zh", "ja")
    for size in range(88, 40, -2):
        f = font(book["font"], size)
        # 中文、日文只在逗号后面换行，不把词拆开；放不下就缩小
        rows = [r for r in re.split(r"(?<=[，、])", title) if r] if cjk else lines(title, f, 620, True)
        if len(rows) <= 3 and max(f.getlength(r) for r in rows) <= 620:
            break
    y = 350 - len(rows) * size * 0.6
    for row in rows:
        d.text((72, y), row, font=f, fill="#FFFFFF")
        y += size * 1.2
    im.convert("RGB").save(ROOT / f"public/og/{loc}.jpg", quality=88, optimize=True, progressive=True)
