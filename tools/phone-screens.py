"""Emulator screenshots (1080x2400) -> phone mockup screens (1175x2560).
The emulator's status bar is 63px tall and hugs the edges, so the mockup's round corners cut the clock.
This gives the bar a real phone's height, moves the clock and icons inwards and keeps the whole screen visible.
Usage: python tools/phone-screens.py <in.png> <name> [<in.png> <name> ...]   (writes public/assets/img/screens/<name>-{480,800,1175}.webp)"""
import sys
import numpy as np
from PIL import Image

BAR, NEW_BAR = 63, 128            # status bar height: emulator, mockup
CLOCK, ICONS = (36, 130), (846, 1010)   # x ranges of the two groups
W, H = 1175, 2560

def convert(src, name):
    a = np.asarray(Image.open(src).convert("RGB"))
    bar = np.repeat(a[2:3], NEW_BAR, axis=0).copy()
    dy = (NEW_BAR - BAR) // 2 + 8
    for (x0, x1), dx in ((CLOCK, 50), (ICONS, -38)):
        g = a[8:60, x0:x1]
        bar[8 + dy:60 + dy, x0 + dx:x1 + dx] = np.maximum(bar[8 + dy:60 + dy, x0 + dx:x1 + dx], g)
    full = np.concatenate([bar, a[BAR:]])
    w = round(full.shape[1] * H / full.shape[0])
    s = np.asarray(Image.fromarray(full).resize((w, H), Image.LANCZOS))
    left = (W - w) // 2
    out = Image.fromarray(np.pad(s, ((0, 0), (left, W - w - left), (0, 0)), mode="edge"))
    for size in (480, 800, 1175):
        im = out if size == W else out.resize((size, round(H * size / W)), Image.LANCZOS)
        im.save(f"public/assets/img/screens/{name}-{size}.webp", quality=86, method=6)

for i in range(1, len(sys.argv), 2):
    convert(sys.argv[i], sys.argv[i + 1])
