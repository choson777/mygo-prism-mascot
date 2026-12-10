#!/usr/bin/env python3
"""
Craft crisp 32-bit pixel-art canonical BanG Dream! It's MyGO!!!!! x CRYCHIC instruments
directly onto each character's exact 40x40 approved pixel sprite (ZERO face/hair/outfit drift!):

  1. Tomori  (Vocal)         : Upright silver ball microphone on dark tripod mic stand + singing expression
  2. Anon    (Rhythm Guitar) : Pastel/vivid pink ESP ULTRATONE Anon electric guitar + white pickguard + strap
  3. Raana   (Lead Guitar)   : Vivid emerald-teal burst ESP POTBELLY Rāna electric guitar + gold hardware
  4. Soyo    (Bass)          : Extra-long-neck 4-string cream-pearl & tortoiseshell ESP GB Soyo Bass
  5. Taki    (Drums)         : Snare drum + drumsticks + gleaming gold crash cymbal on chrome stand
  6. Sakiko  (Keyboard)      : Crisp black/white synth keyboard with sharp alternating piano keys
  7. Mutsumi (7-Str Guitar)  : Sleek matte-black & silver-mint Schecter 7-string electric guitar
"""
import base64
import io
import json
import shutil
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
FRAMES_DIR = ROOT / "assets" / "pixel-frames"
BACKUP_DIR = ROOT / "assets" / "pixel-frames-orig"
CFG_PATH = ROOT / "scripts" / "pixel-sheets-config.json"
JS_OUT = ROOT / "src" / "mygo-assets.js"
QA_OUT = ROOT / "assets" / "qa-pixel-preview.png"
INST_QA_OUT = ROOT / "assets" / "qa-instruments-zoom.png"


def hex_rgba(h: str, a: int = 255) -> tuple[int, int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


def put(arr: np.ndarray, x: int, y: int, col: tuple[int, int, int, int]):
    if 0 <= x < arr.shape[1] and 0 <= y < arr.shape[0]:
        arr[y, x] = col


def draw_line(arr: np.ndarray, x0: int, y0: int, x1: int, y1: int, col: tuple[int, int, int, int]):
    dx = abs(x1 - x0)
    dy = abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx - dy
    x, y = x0, y0
    while True:
        put(arr, x, y, col)
        if x == x1 and y == y1:
            break
        e2 = 2 * err
        if e2 > -dy:
            err -= dy
            x += sx
        if e2 < dx:
            err += dx
            y += sy


def add_pixel_outline(layer: np.ndarray, outline_col: tuple[int, int, int, int]) -> np.ndarray:
    """Adds a clean 4-connected 1px dark outline around non-transparent pixels in `layer`."""
    out = layer.copy()
    opa = layer[..., 3] > 0
    H, W = opa.shape
    for y in range(H):
        for x in range(W):
            if not opa[y, x]:
                for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                    if 0 <= ny < H and 0 <= nx < W and opa[ny, nx]:
                        out[y, x] = outline_col
                        break
    return out


def composite_over(base_im: Image.Image, overlay_arr: np.ndarray) -> Image.Image:
    out = base_im.copy().convert("RGBA")
    ov = Image.fromarray(overlay_arr, "RGBA")
    out.alpha_composite(ov)
    return out


def paint_tomori_mic(idle_im: Image.Image, era: str) -> Image.Image:
    """Tomori standing & singing into a classic upright dynamic stand microphone."""
    arr = np.array(idle_im.convert("RGBA"), dtype=np.uint8)
    # Subtle open-mouth singing expression on Tomori's face (y=21, x=19..20)
    skin_pink = hex_rgba("#D97A7A")
    blush = hex_rgba("#F2A6AE")
    put(arr, 19, 21, skin_pink)
    put(arr, 20, 21, skin_pink)
    put(arr, 16, 20, blush)
    put(arr, 23, 20, blush)

    # Front arm reaching right toward the mic stand (sleeve + hand)
    sleeve = hex_rgba("#384152") if era == "mygo" else hex_rgba("#EFE7D6")
    sleeve_out = hex_rgba("#1E2430") if era == "mygo" else hex_rgba("#7A6E5D")
    hand = hex_rgba("#FCE0CE")
    for x, y in ((23, 27), (24, 27), (25, 27), (26, 27), (27, 27)):
        put(arr, x, y, sleeve)
    put(arr, 24, 28, sleeve_out)
    put(arr, 25, 28, sleeve_out)
    put(arr, 26, 28, sleeve_out)
    put(arr, 28, 27, hand)
    put(arr, 28, 28, hand)

    # Stand Microphone layer — positioned cleanly in front of mouth without covering eye!
    mic = np.zeros((40, 40, 4), dtype=np.uint8)
    metal_dark = hex_rgba("#334155")
    metal_mid = hex_rgba("#64748B")
    metal_hi = hex_rgba("#CBD5E1")
    grille_hi = hex_rgba("#F1F5F9")
    grille_mid = hex_rgba("#94A3B8")
    grille_sh = hex_rgba("#475569")
    clip_col = hex_rgba("#1E293B")

    # Vertical stand pole (x=30, y=24..37) + weighted tripod base at y=38
    for y in range(24, 38):
        put(mic, 30, y, metal_hi if y % 4 == 0 else metal_mid)
    put(mic, 30, 29, metal_dark)  # clutch knob
    put(mic, 29, 29, clip_col)
    put(mic, 31, 29, clip_col)
    # Tripod legs grounded on y=38
    put(mic, 29, 37, metal_dark)
    put(mic, 31, 37, metal_dark)
    for x in range(27, 34):
        put(mic, x, 38, metal_dark if x in (27, 33) else clip_col)

    # Tilted mic body & silver grille pointing cleanly toward Tomori's mouth (x=25..30, y=21..24)
    put(mic, 29, 24, clip_col)
    put(mic, 28, 23, metal_dark)
    put(mic, 29, 23, metal_dark)
    # Silver ball grille
    put(mic, 26, 21, grille_hi)
    put(mic, 27, 21, grille_hi)
    put(mic, 25, 22, grille_hi)
    put(mic, 26, 22, grille_mid)
    put(mic, 27, 22, grille_mid)
    put(mic, 28, 22, grille_sh)
    put(mic, 26, 23, grille_sh)
    put(mic, 27, 23, grille_sh)

    mic_outlined = add_pixel_outline(mic, hex_rgba("#161B26"))
    res = composite_over(Image.fromarray(arr, "RGBA"), mic_outlined)
    # Re-draw Tomori's front fingers gripping the pole at (29..30, 27..28) so she holds it!
    rarr = np.array(res, dtype=np.uint8)
    put(rarr, 29, 27, hand)
    put(rarr, 30, 27, hand)
    put(rarr, 29, 28, hex_rgba("#E8BDA6"))
    return Image.fromarray(rarr, "RGBA")


def paint_string_instrument(
    idle_im: Image.Image,
    *,
    body_main: str,
    body_hi: str,
    body_sh: str,
    guard_col: str,
    neck_col: str,
    fret_col: str,
    head_col: str,
    peg_col: str,
    strap_col: str,
    outline_col: str,
    is_bass: bool = False,
    sharp_horns: bool = False,
) -> Image.Image:
    """
    Draw a razor-sharp diagonal standing Electric Guitar or Long-Neck 4-String Bass
    slung naturally across the character's torso (body lower-left -> neck rising up-right).
    """
    base_arr = np.array(idle_im.convert("RGBA"), dtype=np.uint8)
    layer = np.zeros((40, 40, 4), dtype=np.uint8)

    c_main = hex_rgba(body_main)
    c_hi = hex_rgba(body_hi)
    c_sh = hex_rgba(body_sh)
    c_guard = hex_rgba(guard_col)
    c_neck = hex_rgba(neck_col)
    c_fret = hex_rgba(fret_col)
    c_head = hex_rgba(head_col)
    c_peg = hex_rgba(peg_col)
    c_strap = hex_rgba(strap_col)
    c_hw = hex_rgba("#E2E8F0")
    c_pu = hex_rgba("#1E293B")
    c_hand = hex_rgba("#FCE0CE")
    c_hand_sh = hex_rgba("#E5B79F")

    # Diagonal guitar/bass strap over right shoulder (viewer's left)
    for x, y in ((15, 25), (16, 26), (17, 27), (18, 28)):
        put(layer, x, y, c_strap)

    # Instrument body with authentic electric double-cutaway horns & sculpted waist!
    if is_bass:
        # Offset Jazz/Precision Bass body: prominent long upper horn + sculpted lower cutaway (x=9..20, y=24..33)
        body_pts = [
            (15, 24), (16, 24), (17, 24),  # long upper bass horn
            (13, 25), (14, 25), (15, 25), (16, 25),
            (11, 26), (12, 26), (13, 26), (14, 26), (15, 26), (16, 26), (17, 26),
            (10, 27), (11, 27), (12, 27), (13, 27), (14, 27), (15, 27), (16, 27), (17, 27), (18, 27),
            (9, 28), (10, 28), (11, 28), (12, 28), (13, 28), (14, 28), (15, 28), (16, 28), (17, 28), (18, 28), (19, 28),
            (9, 29), (10, 29), (11, 29), (12, 29), (13, 29), (14, 29), (15, 29), (16, 29), (17, 29), (18, 29), (19, 29), (20, 29),
            (9, 30), (10, 30), (11, 30), (12, 30), (13, 30), (14, 30), (15, 30), (16, 30), (17, 30), (18, 30), (19, 30), (20, 30),
            (10, 31), (11, 31), (12, 31), (13, 31), (14, 31), (15, 31), (16, 31), (17, 31), (18, 31), (19, 31),
            (11, 32), (12, 32), (13, 32), (14, 32), (15, 32), (16, 32), (17, 32),
            (12, 33), (13, 33), (14, 33), (15, 33),
        ]
    elif sharp_horns:
        # Sharp double-cutaway Schecter 7-string metal superstrat with distinct top & bottom horns!
        body_pts = [
            (16, 24), (17, 24), (18, 24),  # sharp upper horn
            (14, 25), (15, 25), (16, 25),
            (12, 26), (13, 26), (14, 26), (15, 26), (16, 26), (17, 26),
            (11, 27), (12, 27), (13, 27), (14, 27), (15, 27), (16, 27), (17, 27), (18, 27),
            (10, 28), (11, 28), (12, 28), (13, 28), (14, 28), (15, 28), (16, 28), (17, 28), (18, 28), (19, 28),
            (10, 29), (11, 29), (12, 29), (13, 29), (14, 29), (15, 29), (16, 29), (17, 29), (18, 29), (19, 29), (20, 29), (21, 29),  # sharp lower horn
            (11, 30), (12, 30), (13, 30), (14, 30), (15, 30), (16, 30), (17, 30), (18, 30), (19, 30), (20, 30),
            (12, 31), (13, 31), (14, 31), (15, 31), (16, 31), (17, 31), (18, 31),
            (13, 32), (14, 32), (15, 32), (16, 32),
        ]
    else:
        # Classic ESP electric guitar body with unmistakable upper & lower cutaway horns + waist!
        body_pts = [
            (15, 25), (16, 25), (17, 25),  # upper cutaway horn
            (13, 26), (14, 26), (15, 26), (16, 26),
            (11, 27), (12, 27), (13, 27), (14, 27), (15, 27), (16, 27), (17, 27), (18, 27),
            (10, 28), (11, 28), (12, 28), (13, 28), (14, 28), (15, 28), (16, 28), (17, 28), (18, 28), (19, 28),
            (10, 29), (11, 29), (12, 29), (13, 29), (14, 29), (15, 29), (16, 29), (17, 29), (18, 29), (19, 29), (20, 29),  # lower cutaway horn
            (11, 30), (12, 30), (13, 30), (14, 30), (15, 30), (16, 30), (17, 30), (18, 30), (19, 30),
            (11, 31), (12, 31), (13, 31), (14, 31), (15, 31), (16, 31), (17, 31),
            (12, 32), (13, 32), (14, 32), (15, 32), (16, 32),
        ]

    for x, y in body_pts:
        # Subtle top-left highlight & bottom-right body contour shading
        if y <= 27 or (x <= 12 and y <= 29):
            put(layer, x, y, c_hi)
        elif y >= 32 or (x >= 19 and y >= 30):
            put(layer, x, y, c_sh)
        else:
            put(layer, x, y, c_main)

    # Pickguard / Burst center / Pickups & Bridge
    if is_bass:
        # Iconic tortoiseshell pickguard + chunky chrome control plate + split-coil pickup
        for x, y in ((14, 27), (15, 27), (16, 27), (17, 27), (14, 28), (15, 28), (16, 28), (17, 28), (18, 28),
                     (15, 29), (16, 29), (17, 29), (18, 29), (16, 30), (17, 30)):
            put(layer, x, y, c_guard)
        for x, y in ((12, 30), (13, 30), (12, 31), (13, 31)):
            put(layer, x, y, c_hw)  # heavy bass bridge
        put(layer, 15, 28, c_pu)
        put(layer, 16, 29, c_pu)
        put(layer, 15, 31, c_hw)  # control knobs
        put(layer, 17, 31, c_hw)
    else:
        for x, y in ((14, 28), (15, 28), (16, 28), (17, 28), (15, 29), (16, 29), (17, 29), (16, 30)):
            put(layer, x, y, c_guard)
        # Bridge & Humbucker pickups
        put(layer, 13, 30, c_hw)
        put(layer, 13, 31, c_hw)
        put(layer, 15, 29, c_pu)
        put(layer, 16, 29, c_pu)
        put(layer, 17, 28, c_pu)

    # Long diagonal neck extending cleanly up-right!
    # Bass neck extends noticeably further (x=35, y=15) vs Guitar (x=32, y=18)
    nx1, ny1 = (34, 15) if is_bass else ((33, 17) if sharp_horns else (31, 18))
    draw_line(layer, 19, 27, nx1, ny1, c_neck)
    draw_line(layer, 19, 28, nx1, ny1 + 1, c_fret)
    # Tiny metallic fret dots every 3px along neck
    steps = max(abs(nx1 - 19), abs(ny1 - 27))
    for s in range(2, steps, 3):
        fx = int(round(19 + (nx1 - 19) * s / steps))
        fy = int(round(27 + (ny1 - 27) * s / steps))
        put(layer, fx, fy, c_hw)

    # Headstock + Tuning Pegs!
    if is_bass:
        # Chunky 4-in-line bass headstock + 4 big bright silver clover pegs!
        for dx, dy in ((0, -1), (1, -1), (2, -1), (3, -1), (0, 0), (1, 0), (2, 0), (3, 0), (1, 1), (2, 1)):
            put(layer, nx1 + dx, ny1 + dy, c_head)
        for dx, dy in ((0, -2), (1, -2), (2, -2), (3, -2)):
            put(layer, nx1 + dx, ny1 + dy, c_peg)
    elif sharp_horns:
        # Sharp pointed 7-string headstock (black + silver edge)
        for dx, dy in ((0, -1), (1, -1), (2, -1), (3, -2), (0, 0), (1, 0), (2, 0), (1, 1)):
            put(layer, nx1 + dx, ny1 + dy, c_head)
        for dx, dy in ((0, -2), (1, -2), (2, -2)):
            put(layer, nx1 + dx, ny1 + dy, c_peg)
    else:
        # Sleek matching guitar headstock
        for dx, dy in ((0, -1), (1, -1), (2, -1), (0, 0), (1, 0), (2, 0), (3, 0)):
            put(layer, nx1 + dx, ny1 + dy, c_head)
        for dx, dy in ((0, -2), (1, -2), (2, -2)):
            put(layer, nx1 + dx, ny1 + dy, c_peg)

    outlined = add_pixel_outline(layer, hex_rgba(outline_col))
    res = composite_over(Image.fromarray(base_arr, "RGBA"), outlined)
    rarr = np.array(res, dtype=np.uint8)

    # Strumming hand on body (x=15..16, y=29..30) & fretting hand gripping mid-neck (x=25..26, y=22..24)
    put(rarr, 15, 29, c_hand)
    put(rarr, 16, 29, c_hand)
    put(rarr, 16, 30, c_hand_sh)
    fret_hx = 26 if is_bass else 25
    fret_hy = 22 if is_bass else 23
    put(rarr, fret_hx, fret_hy, c_hand)
    put(rarr, fret_hx + 1, fret_hy, c_hand)
    put(rarr, fret_hx, fret_hy + 1, c_hand_sh)
    return Image.fromarray(rarr, "RGBA")


def enhance_taki_drums(work_im: Image.Image) -> Image.Image:
    """Keep Taki's awesome snare+drumsticks sprite and add a gleaming gold crash cymbal on a chrome stand!"""
    base = work_im.convert("RGBA")
    cym = np.zeros((40, 40, 4), dtype=np.uint8)
    gold_hi = hex_rgba("#FEF08A")
    gold_mid = hex_rgba("#FACC15")
    gold_sh = hex_rgba("#CA8A04")
    pole_hi = hex_rgba("#CBD5E1")
    pole_mid = hex_rgba("#64748B")
    pole_dk = hex_rgba("#334155")

    # Chrome stand pole on right side (x=34, y=24..37) + tripod base (y=38)
    for y in range(24, 38):
        put(cym, 34, y, pole_hi if y % 3 == 0 else pole_mid)
    put(cym, 33, 37, pole_dk)
    put(cym, 35, 37, pole_dk)
    for x in range(31, 38):
        put(cym, x, 38, pole_dk)

    # Tilted gleaming gold crash cymbal disk (x=30..38, y=21..24)
    put(cym, 34, 21, gold_hi)
    put(cym, 35, 21, gold_hi)
    for x in range(31, 38):
        put(cym, x, 22, gold_hi if x in (32, 33, 34) else gold_mid)
    for x in range(30, 38):
        put(cym, x, 23, gold_mid if x < 35 else gold_sh)
    put(cym, 31, 24, gold_sh)
    put(cym, 32, 24, gold_sh)

    # Also add a crisp red/white snare highlight rim if present around x=26..29, y=34..36
    cym_out = add_pixel_outline(cym, hex_rgba("#1E1B24"))
    return composite_over(base, cym_out)


def enhance_sakiko_keyboard(work_im: Image.Image, era: str) -> Image.Image:
    """Keep Sakiko's awesome keyboard sprite and sharpen the iconic white/black piano keys row!"""
    arr = np.array(work_im.convert("RGBA"), dtype=np.uint8)
    kb = np.zeros((40, 40, 4), dtype=np.uint8)

    body = hex_rgba("#1E293B") if era == "mygo" else hex_rgba("#E2E8F0")
    body_sh = hex_rgba("#0F172A") if era == "mygo" else hex_rgba("#94A3B8")
    key_w = hex_rgba("#FFFFFF")
    key_b = hex_rgba("#18181B")
    stand = hex_rgba("#334155")

    # Crisp synth keyboard deck across x=21..35, y=31..34
    for x in range(21, 36):
        put(kb, x, 31, body)
        put(kb, x, 34, body_sh)
    # Crisp alternating white/black piano keys at y=32..33!
    black_xs = {22, 24, 27, 29, 31, 34}
    for x in range(21, 36):
        put(kb, x, 32, key_b if x in black_xs else key_w)
        put(kb, x, 33, key_w if x % 2 == 1 else hex_rgba("#E2E8F0"))

    # Sleek keyboard X-stand legs down to ground y=38
    draw_line(kb, 24, 35, 31, 38, stand)
    draw_line(kb, 32, 35, 25, 38, stand)

    kb_out = add_pixel_outline(kb, hex_rgba("#111827"))
    res = composite_over(Image.fromarray(arr, "RGBA"), kb_out)
    # Keep Sakiko's hands gently resting on top of keys (x=23..26, y=31)
    rarr = np.array(res, dtype=np.uint8)
    hand = hex_rgba("#FCE0CE")
    put(rarr, 23, 31, hand)
    put(rarr, 24, 31, hand)
    put(rarr, 27, 31, hand)
    put(rarr, 28, 31, hand)
    return Image.fromarray(rarr, "RGBA")


def pil_to_lossless_webp_b64(img: Image.Image) -> str:
    buf = io.BytesIO()
    img.save(buf, format="WEBP", lossless=True, quality=100, method=6)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def build_pixel_qa_sheet(frames: list[tuple[str, Image.Image]], cols: int = 6, display_sz: int = 160) -> Image.Image:
    rows = (len(frames) + cols - 1) // cols
    sheet = Image.new("RGBA", (cols * display_sz, rows * display_sz), (14, 14, 17, 255))
    arr = np.array(sheet)
    for r in range(rows):
        for c in range(cols):
            x0, y0 = c * display_sz, r * display_sz
            arr[y0:y0 + display_sz, x0:x0 + display_sz // 2] = (14, 14, 17, 255)
            arr[y0:y0 + display_sz, x0 + display_sz // 2:x0 + display_sz] = (246, 244, 238, 255)
            arr[y0 + display_sz - 4, x0:x0 + display_sz] = (255, 80, 120, 180)
    sheet = Image.fromarray(arr, "RGBA")
    for idx, (_name, im) in enumerate(frames):
        r, c = divmod(idx, cols)
        scale = max(1, display_sz // max(im.size))
        up = im.resize((im.width * scale, im.height * scale), Image.Resampling.NEAREST)
        ox = c * display_sz + (display_sz - up.width) // 2
        oy = r * display_sz + (display_sz - up.height) // 2
        sheet.alpha_composite(up, (ox, oy))
    return sheet


def main():
    # One-time backup of untouched original frames so script stays 100% idempotent!
    if not BACKUP_DIR.exists():
        shutil.copytree(FRAMES_DIR, BACKUP_DIR)
        print(f"Backed up untouched original pixel frames -> {BACKUP_DIR}")

    def orig(prefix: str, pose: str) -> Image.Image:
        return Image.open(BACKUP_DIR / prefix / f"{prefix}_{pose}.png").convert("RGBA")

    def save_work(prefix: str, im: Image.Image):
        im.save(FRAMES_DIR / prefix / f"{prefix}_work.png")

    # 1. Tomori — Vocal (Stand Microphone)
    save_work("tomori_mygo", paint_tomori_mic(orig("tomori_mygo", "idle"), "mygo"))
    save_work("tomori_crychic", paint_tomori_mic(orig("tomori_crychic", "idle"), "crychic"))

    # 2. Anon — Rhythm Guitar (Pastel/Vivid Pink ESP ULTRATONE Anon)
    save_work("anon_mygo", paint_string_instrument(
        orig("anon_mygo", "idle"),
        body_main="#FF7BAC", body_hi="#FFB8D4", body_sh="#DB4D82",
        guard_col="#FFF7FA", neck_col="#E7C99B", fret_col="#7C5C3E",
        head_col="#FF7BAC", peg_col="#F8FAFC", strap_col="#312E3A",
        outline_col="#2D1A2B", is_bass=False, sharp_horns=False,
    ))

    # 3. Raana — Lead Guitar (Vivid Emerald-Teal Burst ESP POTBELLY Rāna)
    save_work("raana_mygo", paint_string_instrument(
        orig("raana_mygo", "idle"),
        body_main="#10B981", body_hi="#5EEAD4", body_sh="#047857",
        guard_col="#064E3B", neck_col="#5C4033", fret_col="#3B251B",
        head_col="#0D9488", peg_col="#FDE047", strap_col="#1F2937",
        outline_col="#122620", is_bass=False, sharp_horns=False,
    ))

    # 4. Soyo — Bass (Extra-Long-Neck 4-String Cream-Pearl & Tortoiseshell ESP GB Soyo)
    for era in ("mygo", "crychic"):
        save_work(f"soyo_{era}", paint_string_instrument(
            orig(f"soyo_{era}", "idle"),
            body_main="#F5E4C3", body_hi="#FFF9EC", body_sh="#D4B584",
            guard_col="#8C3118", neck_col="#DFC092", fret_col="#6D4C30",
            head_col="#E8CA9B", peg_col="#F1F5F9", strap_col="#451A03",
            outline_col="#2E1F18", is_bass=True, sharp_horns=False,
        ))

    # 5. Taki — Drums (Snare + Drumsticks + Gleaming Gold Crash Cymbal on Stand)
    save_work("taki_mygo", enhance_taki_drums(orig("taki_mygo", "work")))
    save_work("taki_crychic", enhance_taki_drums(orig("taki_crychic", "work")))

    # 6. Sakiko — Keyboard (Sharp Black/White Synth Piano Keys)
    save_work("sakiko_mygo", enhance_sakiko_keyboard(orig("sakiko_mygo", "work"), "mygo"))
    save_work("sakiko_crychic", enhance_sakiko_keyboard(orig("sakiko_crychic", "work"), "crychic"))

    # 7. Mutsumi — 7-String Electric Guitar (Matte-Black & Cool Silver-Mint Schecter)
    save_work("mutsumi_mygo", paint_string_instrument(
        orig("mutsumi_mygo", "idle"),
        body_main="#27303F", body_hi="#64748B", body_sh="#111827",
        guard_col="#2DD4BF", neck_col="#334155", fret_col="#1E293B",
        head_col="#1E293B", peg_col="#E2E8F0", strap_col="#0F172A",
        outline_col="#0B1120", is_bass=False, sharp_horns=True,
    ))
    save_work("mutsumi_crychic", paint_string_instrument(
        orig("mutsumi_crychic", "idle"),
        body_main="#334155", body_hi="#94A3B8", body_sh="#1E293B",
        guard_col="#A7F3D0", neck_col="#475569", fret_col="#1E293B",
        head_col="#1E293B", peg_col="#F1F5F9", strap_col="#334155",
        outline_col="#0F172A", is_bass=False, sharp_horns=True,
    ))

    # Repack mygo-assets.js + full QA sheet + zoomed 6x instruments strip!
    cfg = json.loads(CFG_PATH.read_text(encoding="utf-8"))
    atlas = {"pixelMode": True, "gridSize": 40, "miniGridSize": 20, "chars": {}, "props": {}, "minis": {}}
    all_qa = []
    inst_qa = []

    for entry in cfg["sheets"]:
        prefix = entry["prefix"]
        uris = {}
        for spec in entry["poses"]:
            name = spec["name"]
            im = Image.open(FRAMES_DIR / prefix / f"{prefix}_{name}.png").convert("RGBA")
            uris[name] = pil_to_lossless_webp_b64(im)
            all_qa.append((f"{prefix}_{name}", im))
            if entry["kind"] == "char" and name == "work":
                inst_qa.append((f"{prefix}_work", im))
        if entry["kind"] == "char":
            atlas["chars"].setdefault(entry["charId"], {})[entry["era"]] = uris
        elif entry["kind"] == "mixed_props":
            for k, v in uris.items():
                if k.startswith("mini_"):
                    atlas["minis"][k[5:]] = v
                else:
                    atlas["props"][k] = v

    build_pixel_qa_sheet(all_qa, cols=6, display_sz=160).save(QA_OUT)
    build_pixel_qa_sheet(inst_qa, cols=4, display_sz=200).save(INST_QA_OUT)

    js_text = (
        "// Auto-generated MyGO!!!!! x CRYCHIC True Pixel-Art Lossless WebP Atlas (with Canonical Instruments)\n"
        "(function (root) {\n"
        "  'use strict';\n"
        "  const ATLAS = "
        + json.dumps(atlas, separators=(",", ":"))
        + ";\n"
        "  root.__mygoMascotAtlas = ATLAS;\n"
        "  if (typeof window !== 'undefined' && window && window !== root) window.__mygoMascotAtlas = ATLAS;\n"
        "  if (typeof module === 'object' && module.exports) module.exports = ATLAS;\n"
        "})(typeof globalThis !== 'undefined' ? globalThis : window);\n"
    )
    JS_OUT.write_text(js_text, encoding="utf-8")
    print(f"OK: crafted 12 canonical instrument frames & packed {len(all_qa)} frames -> {JS_OUT} ({len(js_text.encode('utf-8'))/1024:.1f} KB)")
    print(f"Zoomed instrument QA -> {INST_QA_OUT}")


if __name__ == "__main__":
    main()
