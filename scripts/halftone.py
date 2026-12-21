# Brand book imagery recipe: greyscale, ink dots at 45°, grain, then design-system colour
# sections split on a number. Usage: python3 scripts/halftone.py scripts/images.json
import sys, json
import numpy as np
from PIL import Image, ImageOps, ImageFilter
INK = np.array([31, 31, 31], float)
COL = {'red': (255, 83, 83), 'sage': (227, 233, 224), 'faint': (181, 181, 181), 'paper': (255, 255, 255)}
def hexc(c): return np.array(COL.get(c) or tuple(int(c[i:i+2], 16) for i in (1, 3, 5)), float)
def halftone(src, W, H, cell=9, angle=45, grain=0.32, speck=0.035, seed=7, ss=2):
    g = Image.open(src).convert('L')
    g = ImageOps.fit(g, (W * ss, H * ss), Image.LANCZOS)
    g = ImageOps.autocontrast(g, cutoff=1)
    c = cell * ss
    dark = 1 - np.asarray(g.filter(ImageFilter.BoxBlur(c / 2)), float) / 255
    dark = np.clip((dark - 0.06) / 0.88, 0, 1)
    y, x = np.mgrid[0:H * ss, 0:W * ss].astype(float)
    a = np.radians(angle)
    u = (x * np.cos(a) + y * np.sin(a)) / c; v = (-x * np.sin(a) + y * np.cos(a)) / c
    d = np.hypot(u - np.round(u), v - np.round(v))
    rng = np.random.default_rng(seed)
    dn = np.clip(dark + (rng.random(dark.shape) - 0.5) * grain, 0, 1)
    ink = (d < np.sqrt(dn / np.pi)).astype(float)
    flip = rng.random(dark.shape) < speck
    ink = np.where(flip, 1 - ink, ink)
    m = Image.fromarray((ink * 255).astype(np.uint8)).resize((W, H), Image.BOX)
    return np.asarray(m, float)[..., None] / 255
def compose(ink, regions, W, H):
    out = np.zeros((H, W, 3))
    for (x0, y0, x1, y1), col in regions:
        X0, X1, Y0, Y1 = int(x0 * W), int(x1 * W), int(y0 * H), int(y1 * H)
        hi = hexc(col)
        out[Y0:Y1, X0:X1] = hi * (1 - ink[Y0:Y1, X0:X1]) + INK * ink[Y0:Y1, X0:X1]
    return Image.fromarray(out.astype(np.uint8))
if __name__ == '__main__':
    arg = sys.argv[1]
    job = json.load(open(arg)) if arg.endswith('.json') else json.loads(arg)
    for j in job:
        W, H = j['size']
        ink = halftone(j['src'], W, H, cell=j.get('cell', 9), grain=j.get('grain', 0.32), speck=j.get('speck', 0.035))
        img = compose(ink, [(tuple(r[:4]), r[4]) for r in j['regions']], W, H)
        if j['out'].endswith('.webp'):
            # Ink on at most three flat colours: 16 colours lossless is exact and smallest
            img.quantize(16).convert('RGB').save(j['out'], 'WEBP', lossless=True, method=6)
        else:
            img.save(j['out'], quality=90)
        print(j['out'])
