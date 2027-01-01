"""给截图里的书画封面：都是自己画的几何图案，不用任何现成的书封。

用法：python3 covers.py 字体文件夹 输出文件夹
"""
import json
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

FONTS = pathlib.Path(sys.argv[1])
W, H = 480, 680
# 底色、图案色、第二图案色、字色；前三本是文学，后面是讲义、报告、说明书
STYLES = [
    ("#F3E7D3", "#C8553D", "#2D3A55", "#2D3A55", "moon"),
    ("#1F2A44", "#7C8CF8", "#F2C14E", "#FFFFFF", "nodes"),
    ("#DDE7DC", "#3F6B4F", "#8FB08F", "#23412F", "hills"),
    ("#FFFFFF", "#4F46E5", "#C7C5F7", "#1E2433", "bars"),
    ("#F6D9CF", "#8C2F39", "#E58F65", "#5A1A22", "waves"),
    ("#E9EBF1", "#3A3F55", "#A4ABC0", "#1E2433", "lens"),
]


def font(name, size, bold=True):
    if name == "Inter":
        base = "/usr/share/fonts/opentype/inter/"
        return ImageFont.truetype(base + ("Inter-Bold.otf" if bold else "Inter-Medium.otf"), size)
    f = ImageFont.truetype(str(FONTS / f"{name}.ttf"), size)
    f.set_variation_by_axes([700 if bold else 500])
    return f


def lines(text, f, width, spaced):
    """按宽度折行：西文、韩文在空格处折，中文、日文逐字折。"""
    out, line = [], ""
    for part in text.split(" ") if spaced else text:
        trial = f"{line} {part}".strip() if spaced else line + part
        if line and f.getlength(trial) > width:
            out.append(line)
            line = part
        else:
            line = trial
    return out + [line]


def art(d, kind, a, b):
    if kind == "moon":
        d.ellipse((250, 330, 410, 490), fill=a)
        for i in range(6):
            y = 520 + i * 26
            d.line((0, y, W, y), fill=b, width=3 + i)
    elif kind == "nodes":
        pts = [(90, 420), (240, 360), (390, 430), (150, 560), (320, 580)]
        for i, p in enumerate(pts):
            for q in pts[i + 1:]:
                d.line((*p, *q), fill=a, width=3)
        for i, (x, y) in enumerate(pts):
            r = 26 if i % 2 else 18
            d.ellipse((x - r, y - r, x + r, y + r), fill=b if i == 1 else a)
    elif kind == "hills":
        d.ellipse((-160, 440, 340, 940), fill=b)
        d.ellipse((140, 480, 700, 1040), fill=a)
        d.ellipse((330, 330, 400, 400), fill=a)
    elif kind == "bars":
        for i, h in enumerate((90, 150, 120, 210, 260)):
            d.rounded_rectangle((60 + i * 76, 620 - h, 112 + i * 76, 620), 8, fill=a if i == 4 else b)
    elif kind == "waves":
        for i in range(5):
            r = 300 - i * 52
            d.ellipse((240 - r, 640 - r, 240 + r, 640 + r), fill=a if i % 2 == 0 else b)
    else:
        for r, c in ((130, a), (98, b), (62, a), (22, b)):
            d.ellipse((240 - r, 500 - r, 240 + r, 500 + r), fill=c)


def main(out):
    for loc, book in json.loads((pathlib.Path(__file__).parent / "books.json").read_text("utf-8")).items():
        (out / loc).mkdir(parents=True, exist_ok=True)
        shelf = [(book["title"], book["author"])] + [(t, a) for t, a, *_ in book["others"]]
        for i, (title, author) in enumerate(shelf):
            bg, a, b, ink, kind = STYLES[i]
            im = Image.new("RGB", (W, H), bg)
            d = ImageDraw.Draw(im)
            art(d, kind, a, b)
            size = 62
            while size > 30:
                f = font(book["font"], size)
                rows = lines(title, f, 380, book["lang"] not in ("zh", "ja"))
                if len(rows) * size * 1.2 <= 230 and max(f.getlength(r) for r in rows) <= 390:
                    break
                size -= 3
            y = 52
            for row in rows:
                d.text((48, y), row, font=f, fill=ink)
                y += int(size * 1.2)
            d.text((48, y + 14), author, font=font(book["font"], 26, False), fill=ink)
            im.save(out / loc / f"{i}.jpg", quality=90)


if __name__ == "__main__":
    main(pathlib.Path(sys.argv[2]))
