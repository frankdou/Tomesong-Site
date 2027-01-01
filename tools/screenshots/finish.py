"""给截图画上状态栏（时间、信号、电量），缩小后存成 webp。

用法：python3 finish.py 原图文件夹 输出文件夹
"""
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

SRC, OUT = map(pathlib.Path, sys.argv[1:3])
K = 3  # 原图每点 3 像素
TIME = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-SemiBold.otf", 16 * K)

for png in sorted(SRC.glob("*.png")):
    loc, _, name = png.stem.partition("-")
    if loc == "zh":
        region, _, name = name.partition("-")
        loc = f"zh-{region}"
    im = Image.open(png).convert("RGB")
    w, _ = im.size
    d = ImageDraw.Draw(im)
    ink = "#1E2433" if sum(im.getpixel((w // 2, 20))) > 380 else "#FFFFFF"
    y = 30 * K  # 状态栏的中线
    d.text((30 * K, y), "9:41", font=TIME, fill=ink, anchor="lm")
    right = w - 30 * K
    d.rounded_rectangle((right - 25 * K, y - 6 * K, right - 2 * K, y + 6 * K), 4 * K, outline=ink, width=K)
    d.rounded_rectangle((right - 23 * K, y - 4 * K, right - 7 * K, y + 4 * K), 2 * K, fill=ink)
    d.rounded_rectangle((right - K, y - 2 * K, right + K // 2, y + 2 * K), K // 2, fill=ink)
    for i in range(4):
        x = right - 50 * K + i * 5 * K
        d.rounded_rectangle((x, y + 5 * K - (4 + i * 2) * K, x + 3 * K, y + 5 * K), K // 2, fill=ink)
    (OUT / loc).mkdir(parents=True, exist_ok=True)
    im.resize((w * 2 // 3, im.size[1] * 2 // 3), Image.LANCZOS).save(OUT / loc / f"{name}.webp", quality=92, method=6)
