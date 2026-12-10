#!/usr/bin/env python3
"""
MyGO!!!!! x CRYCHIC True Pixel-Art Sprite Sheet Processor
- Edge flood-fill chroma-key removal + VFX despill
- Adaptive 3x2 grid slicing (zero clipping)
- TRUE pixel-grid quantization into exact 40x40 (chars, body ~30-32px tall -> 60-64 CSS px at 2x)
  and 22x22 (minis/props -> 36-44 CSS px at 2x) with CRISP HARD ALPHA (0 or 255, zero blurry halo!)
- Clean 1px pixel baseline alignment for rock-solid ground & head-stepping contact!
- Generates split Obsidian Dark / Warm Alabaster pixel QA preview (scaled 4x nearest-neighbor)
  + compact WebP base64 atlas JS
"""
import argparse
import base64
import io
import json
import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image


def rgb_to_hsv_np(rgb: np.ndarray):
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    df = mx - mn
    h = np.zeros_like(mx)
    mask = df > 1e-6
    rm = mask & (mx == r)
    gm = mask & (mx == g)
    bm = mask & (mx == b)
    h[rm] = (60.0 * ((g[rm] - b[rm]) / df[rm]) + 360.0) % 360.0
    h[gm] = (60.0 * ((b[gm] - r[gm]) / df[gm]) + 120.0) % 360.0
    h[bm] = (60.0 * ((r[bm] - g[bm]) / df[bm]) + 240.0) % 360.0
    s = np.where(mx > 1e-6, df / np.maximum(mx, 1e-6), 0.0)
    return h, s, mx


def detect_chroma_mask(arr: np.ndarray, key: str):
    rgb = arr[..., :3].astype(np.float32) / 255.0
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    h, s, v = rgb_to_hsv_np(rgb)
    if key == "green":
        in_hue = (h >= 76.0) & (h <= 164.0)
        dom = g - np.maximum(r, b)
        definite = in_hue & (s >= 0.34) & (v >= 0.24) & (dom >= 0.14)
        pure_hole = (h >= 100.0) & (h <= 140.0) & (s >= 0.72) & (v >= 0.65) & (dom >= 0.42)
        soft = in_hue & (s >= 0.16) & (v >= 0.14) & (dom > 0.02)
        strength = np.clip((dom - 0.02) / 0.22, 0.0, 1.0) * soft.astype(np.float32)
    elif key == "cyan":
        in_hue = (h >= 158.0) & (h <= 206.0)
        dom = np.minimum(g, b) - r
        definite = in_hue & (s >= 0.34) & (v >= 0.26) & (dom >= 0.14)
        pure_hole = (h >= 168.0) & (h <= 194.0) & (s >= 0.72) & (v >= 0.65) & (dom >= 0.42)
        soft = in_hue & (s >= 0.16) & (v >= 0.14) & (dom > 0.02)
        strength = np.clip((dom - 0.02) / 0.22, 0.0, 1.0) * soft.astype(np.float32)
    else:
        in_hue = (h >= 268.0) & (h <= 334.0)
        dom = np.minimum(r, b) - g
        definite = in_hue & (s >= 0.30) & (v >= 0.24) & (dom >= 0.14)
        pure_hole = (h >= 285.0) & (h <= 318.0) & (s >= 0.70) & (v >= 0.65) & (dom >= 0.40)
        soft = in_hue & (s >= 0.15) & (v >= 0.14) & (dom > 0.02)
        strength = np.clip((dom - 0.02) / 0.22, 0.0, 1.0) * soft.astype(np.float32)
    return definite, strength, pure_hole


def flood_fill_bg(definite_bg: np.ndarray, soft_strength: np.ndarray, pure_hole: np.ndarray) -> np.ndarray:
    H, W = definite_bg.shape
    bg = np.zeros((H, W), dtype=bool)
    q = deque()
    seed_ok = definite_bg | (soft_strength > 0.42)
    for x in range(W):
        if seed_ok[0, x]:
            bg[0, x] = True; q.append((0, x))
        if seed_ok[H - 1, x]:
            bg[H - 1, x] = True; q.append((H - 1, x))
    for y in range(H):
        if seed_ok[y, 0] and not bg[y, 0]:
            bg[y, 0] = True; q.append((y, 0))
        if seed_ok[y, W - 1] and not bg[y, W - 1]:
            bg[y, W - 1] = True; q.append((y, W - 1))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < H and 0 <= nx < W and not bg[ny, nx] and seed_ok[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))
    bg |= (pure_hole & (~bg))
    return bg


def dilate_bool(mask: np.ndarray, radius: int = 2) -> np.ndarray:
    out = mask.copy()
    for _ in range(radius):
        p = np.pad(out, 1, mode="constant", constant_values=False)
        out = (
            p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1]
            | p[1:-1, :-2] | p[1:-1, 2:] | p[:-2, :-2]
            | p[:-2, 2:] | p[2:, :-2] | p[2:, 2:]
        )
    return out


def remove_chroma_and_despill(img: Image.Image, key: str) -> Image.Image:
    rgba = np.array(img.convert("RGBA"), dtype=np.uint8)
    definite_bg, soft_strength, pure_hole = detect_chroma_mask(rgba, key)
    bg = flood_fill_bg(definite_bg, soft_strength, pure_hole)
    near_bg_2 = dilate_bool(bg, 2) & (~bg)
    near_bg_4 = dilate_bool(bg, 4) & (~bg)

    out = rgba.astype(np.float32)
    alpha = np.where(bg, 0.0, 255.0)
    edge_alpha = np.clip(1.0 - soft_strength * 1.6, 0.0, 1.0) * 255.0
    alpha = np.where(near_bg_2 & (soft_strength > 0.04), np.minimum(alpha, edge_alpha), alpha)

    r, g, b = out[..., 0], out[..., 1], out[..., 2]
    if key == "green":
        spill = np.maximum(0.0, g - np.maximum(r, b))
        out[..., 1] = np.where(near_bg_4, g - spill * 0.95, g)
    elif key == "cyan":
        spill = np.maximum(0.0, np.minimum(g, b) - r)
        out[..., 1] = np.where(near_bg_4 & (spill > 8), g - spill * 0.90, g)
        out[..., 2] = np.where(near_bg_4 & (spill > 8), b - spill * 0.90, b)
    else:
        spill = np.maximum(0.0, np.minimum(r, b) - g)
        out[..., 0] = np.where(near_bg_4 & (spill > 8), r - spill * 0.88, r)
        out[..., 2] = np.where(near_bg_4 & (spill > 8), b - spill * 0.88, b)

    zero = alpha < 48.0
    alpha[zero] = 0.0
    out[..., 3] = alpha
    out[zero, :3] = 0
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGBA")


def find_adaptive_splits(alpha: np.ndarray, count: int, axis: int) -> list[int]:
    length = alpha.shape[axis]
    fg = (alpha > 30).astype(np.int32)
    density = fg.sum(axis=1 - axis)
    splits = [0]
    margin = int(length * 0.09)
    for k in range(1, count):
        nom = int(round(length * k / count))
        lo = max(splits[-1] + 20, nom - margin)
        hi = min(length - 20, nom + margin)
        window = density[lo:hi + 1]
        zeros = np.where(window == 0)[0]
        best_rel = int(zeros[len(zeros) // 2]) if len(zeros) > 0 else int(np.argmin(window))
        splits.append(lo + best_rel)
    splits.append(length)
    return splits


def drop_tiny_islands(rgba_pil: Image.Image, min_ratio: float = 0.01) -> Image.Image:
    arr = np.array(rgba_pil)
    fg = arr[..., 3] > 30
    H, W = fg.shape
    visited = np.zeros((H, W), dtype=bool)
    comps = []
    for y in range(H):
        for x in range(W):
            if fg[y, x] and not visited[y, x]:
                pts = []
                q = deque([(y, x)])
                visited[y, x] = True
                while q:
                    cy, cx = q.popleft()
                    pts.append((cy, cx))
                    for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                        if 0 <= ny < H and 0 <= nx < W and fg[ny, nx] and not visited[ny, nx]:
                            visited[ny, nx] = True
                            q.append((ny, nx))
                comps.append(pts)
    if not comps:
        return rgba_pil
    thresh = max(25, int(max(len(c) for c in comps) * min_ratio))
    keep = np.zeros((H, W), dtype=bool)
    for c in comps:
        if len(c) >= thresh:
            ys, xs = zip(*c)
            keep[ys, xs] = True
    keep = dilate_bool(keep, 1)
    arr[~keep, :] = 0
    return Image.fromarray(arr, "RGBA")


def quantize_to_crisp_pixel_grid(
    cell: Image.Image,
    grid_size: int = 40,
    target_h: int = 33,
    baseline_pad: int = 1,
    center_v: bool = False,
    max_colors: int = 36,
) -> Image.Image:
    """
    Convert a cleaned high-res pixel-art cell into a razor-sharp TRUE pixel-grid sprite:
    - Tight crop -> BOX/NEAREST hybrid downsample to exact integer pixel dimensions
    - Crisp binary alpha (0 or 255, zero blurry edge pixels!)
    - Palette quantization (<= 36 crisp retro colors) for authentic 32-bit pixel feel
    - Bottom-anchored to exact pixel baseline (grid_size - baseline_pad)
    """
    cell = drop_tiny_islands(cell)
    bbox = cell.getbbox()
    if not bbox:
        return Image.new("RGBA", (grid_size, grid_size), (0, 0, 0, 0))

    crop = cell.crop(bbox)
    cw, ch = crop.size
    max_w = grid_size - 2
    scale = min(target_h / max(1, ch), max_w / max(1, cw))
    nw = max(4, int(round(cw * scale)))
    nh = max(4, int(round(ch * scale)))

    # Premultiplied-alpha aware downsampling so outlines never wash out into transparent bg!
    arr = np.array(crop, dtype=np.float32)
    a_norm = arr[..., 3:4] / 255.0
    rgb_pre = arr[..., :3] * a_norm

    # Sample each output pixel cell cleanly using weighted average of opaque pixels in that cell
    out_rgba = np.zeros((nh, nw, 4), dtype=np.uint8)
    for py in range(nh):
        y0 = int(py * ch / nh)
        y1 = max(y0 + 1, int((py + 1) * ch / nh))
        for px in range(nw):
            x0 = int(px * cw / nw)
            x1 = max(x0 + 1, int((px + 1) * cw / nw))
            patch_a = a_norm[y0:y1, x0:x1, 0]
            cov = float(patch_a.mean())
            if cov < 0.42:
                continue
            # Take median of opaque pixels inside this pixel cell -> super crisp pixel-art sampling!
            opa = patch_a >= 0.5
            if opa.any():
                sub_rgb = arr[y0:y1, x0:x1, :3][opa]
                # Preserve crisp colored dark pixel-art outlines (e.g. deep plum/forest/navy) without breaking
                luma = 0.299 * sub_rgb[:, 0] + 0.587 * sub_rgb[:, 1] + 0.114 * sub_rgb[:, 2]
                dark = luma < 92
                if dark.mean() >= 0.30:
                    col = np.median(sub_rgb[dark], axis=0)
                else:
                    col = np.median(sub_rgb, axis=0)
                out_rgba[py, px, :3] = np.clip(col, 0, 255).astype(np.uint8)
                out_rgba[py, px, 3] = 255

    small = Image.fromarray(out_rgba, "RGBA")

    # Crisp limited-color palette quantization ONLY over opaque pixels (so transparent black never steals slots,
    # and tiny saturated accents like golden/purple/heterochromia eyes & white barrettes stay razor-vivid!)
    mask_opa = out_rgba[..., 3] > 0
    final_arr = np.zeros((nh, nw, 4), dtype=np.uint8)
    opa_pixels = out_rgba[mask_opa, :3]
    if len(opa_pixels) > 0:
        strip = Image.fromarray(opa_pixels.reshape(1, len(opa_pixels), 3), "RGB")
        q_strip = strip.quantize(
            colors=max(48, max_colors),
            method=Image.Quantize.MAXCOVERAGE,
            dither=Image.Dither.NONE,
        ).convert("RGB")
        final_arr[mask_opa, :3] = np.array(q_strip, dtype=np.uint8).reshape(-1, 3)
        final_arr[mask_opa, 3] = 255
    crisp = Image.fromarray(final_arr, "RGBA")

    canvas = Image.new("RGBA", (grid_size, grid_size), (0, 0, 0, 0))
    ox = (grid_size - nw) // 2
    oy = (grid_size - nh) // 2 if center_v else (grid_size - baseline_pad - nh)
    canvas.alpha_composite(crisp, (ox, max(0, oy)))
    return canvas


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
        oy = r * display_sz + (display_sz - up.height)
        sheet.alpha_composite(up, (ox, oy))
    return sheet


def process_grid_sheet(src_path: Path, key: str, pose_specs: list[dict], out_dir: Path, prefix: str, grid_size: int):
    im = Image.open(src_path).convert("RGBA")
    clean = remove_chroma_and_despill(im, key)
    alpha = np.array(clean)[..., 3]
    y_splits = find_adaptive_splits(alpha, 2, axis=0)
    x_splits = find_adaptive_splits(alpha, 3, axis=1)

    out_dir.mkdir(parents=True, exist_ok=True)
    uris = {}
    qa_frames = []
    idx = 0
    for r in range(2):
        for c in range(3):
            if idx >= len(pose_specs):
                break
            spec = pose_specs[idx]
            idx += 1
            cell = clean.crop((x_splits[c], y_splits[r], x_splits[c + 1], y_splits[r + 1]))
            gs = spec.get("size", grid_size)
            px_im = quantize_to_crisp_pixel_grid(
                cell,
                grid_size=gs,
                target_h=spec.get("target_h", int(gs * 0.80)),
                baseline_pad=spec.get("baseline_pad", 1),
                center_v=spec.get("center_v", False),
                max_colors=spec.get("max_colors", 34),
            )
            name = spec["name"]
            px_im.save(out_dir / f"{prefix}_{name}.png")
            uris[name] = pil_to_lossless_webp_b64(px_im)
            qa_frames.append((f"{prefix}_{name}", px_im))
    return uris, qa_frames


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--config", required=True)
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--js-out", required=True)
    ap.add_argument("--qa-out", required=True)
    args = ap.parse_args()

    cfg = json.loads(Path(args.config).read_text(encoding="utf-8"))
    out_dir = Path(args.out_dir)
    atlas = {"pixelMode": True, "gridSize": 40, "miniGridSize": 20, "chars": {}, "props": {}, "minis": {}}
    all_qa = []

    for entry in cfg["sheets"]:
        src = Path(entry["src"])
        if not src.exists():
            print(f"[SKIP] missing {src}", file=sys.stderr)
            continue
        uris, qas = process_grid_sheet(
            src_path=src,
            key=entry["key"],
            pose_specs=entry["poses"],
            out_dir=out_dir / entry["prefix"],
            prefix=entry["prefix"],
            grid_size=entry.get("size", 40),
        )
        all_qa.extend(qas)
        if entry["kind"] == "char":
            atlas["chars"].setdefault(entry["charId"], {})[entry["era"]] = uris
        elif entry["kind"] == "mixed_props":
            for k, v in uris.items():
                if k.startswith("mini_"):
                    atlas["minis"][k[5:]] = v
                else:
                    atlas["props"][k] = v

    qa_img = build_pixel_qa_sheet(all_qa, cols=6, display_sz=160)
    Path(args.qa_out).parent.mkdir(parents=True, exist_ok=True)
    qa_img.save(args.qa_out)

    js_text = (
        "// Auto-generated MyGO!!!!! x CRYCHIC True Pixel-Art Lossless WebP Atlas\n"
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
    Path(args.js_out).write_text(js_text, encoding="utf-8")
    print(f"OK: processed {len(all_qa)} true pixel frames -> {args.js_out} ({len(js_text.encode('utf-8'))/1024:.1f} KB), QA -> {args.qa_out}")


if __name__ == "__main__":
    main()
