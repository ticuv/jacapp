"""The capture of Mutări predates anonymous ads: swaps the sample names for what the app shows now („Coleg din Brașov”).
Usage: python tools/mutari-anonim.py <m_list2.png> <JACRoboto-Medium.ttf> <out.png>"""
import sys
from PIL import Image, ImageDraw, ImageFont

src, font, out = sys.argv[1:4]
im = Image.open(src).convert("RGB")
S = 4  # drawn at 4x, then reduced, for clean edges
def text(s, size, bold, color, ink_left, baseline, center=False):
    f = ImageFont.truetype(font, size * S)
    m = Image.new("L", im.size if S == 1 else (700 * S, 120 * S), 0)
    d = ImageDraw.Draw(m)
    d.text((20 * S, 90 * S), s, font=f, fill=255, anchor="ls", stroke_width=bold, stroke_fill=255)
    b = m.getbbox()
    m = m.resize((700, 120), Image.LANCZOS)
    x0, x1 = b[0] / S, b[2] / S
    x = round(ink_left - (x0 + x1) / 2) if center else round(ink_left - x0)
    im.paste(Image.new("RGB", m.size, color), (x, baseline - 90), m)

d = ImageDraw.Draw(im)
for top, place in ((1002, "Brașov"), (1594, "Cluj"), (2186, "Timiș")):
    d.rectangle((200, top + 4, 572, top + 59), fill=im.getpixel((560, top + 30)))
    av = Image.new("L", (104 * S, 104 * S), 0)
    ImageDraw.Draw(av).ellipse((0, 0, 103 * S, 103 * S), fill=255)
    im.paste(Image.new("RGB", (104, 104), (15, 148, 136)), (76, top), av.resize((104, 104), Image.LANCZOS))
    text("C", 43, 3, (255, 255, 255), 127.5, top + 67, center=True)
    text(f"Coleg din {place}", 43, 3, (232, 244, 255), 208, top + 48)
im.save(out)
