#!/usr/bin/env python3
"""
MyGO!!!!! x CRYCHIC Chibi Sprite Sheet Processor
- Adaptive seam-finding 3x2 grid slicing (never clips hair/shoes)
- Edge-seeded flood-fill + enclosed chroma-hole removal (preserves character interior colors!)
- VFX-grade color despill (zero green/magenta fringe on dark & light themes)
- Consistent baseline & scale normalization into 192x192 (@2x for 96x96 CSS) WebP frames
- Generates split dark/light QA contact sheet + JS WebP data-URI atlas
"""
import argparse
import base64
import io
import json
import os
import subprocess
import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image


def rgb_to_hsv_np(rgb: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """rgb: float32 array (..., 3) in [0, 1]. Returns H in [0, 360), S, V in [0, 1]."""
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


def detect_chroma_mask(arr: np.ndarray, key: str) -> tuple[np.ndarray, np.ndarray]:
    """
    Returns (definite_bg_bool, soft_key_strength_float [0..1])
    key: 'green' or 'magenta'
    """
    rgb = arr[..., :3].astype(np.float32) / 255.0
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    h, s, v = rgb_to_hsv_np(rgb)

    if key == "green":
        # Pure chroma green sits around H=120 deg; generous range 78..162 deg
        in_hue = (h >= 78.0) & (h <= 162.0)
        dom = g - np.maximum(r, b)
        # Definite background: strongly green-dominant and saturated
        definite = in_hue & (s >= 0.35) & (v >= 0.25) & (dom >= 0.14)
        # Soft spill/edge region
        soft_mask = in_hue & (s >= 0.18) & (v >= 0.15) & (dom > 0.02)
        strength = np.clip((dom - 0.02) / 0.22, 0.0, 1.0) * soft_mask.astype(np.float32)
    elif key == "magenta":
        # Pure magenta sits around H=300 deg; range 270..332 deg
        in_hue = (h >= 270.0) & (h <= 332.0)
        dom = np.minimum(r, b) - g
        definite = in_hue & (s >= 0.32) & (v >= 0.25) & (dom >= 0.14)
        soft_mask = in_hue & (s >= 0.16) & (v >= 0.15) & (dom > 0.02)
        strength = np.clip((dom - 0.02) / 0.22, 0.0, 1.0) * soft_mask.astype(np.float32)
    else:
        raise ValueError(f"Unsupported chroma key: {key}")

    return definite, strength


def flood_fill_bg(definite_bg: np.ndarray, soft_strength: np.ndarray) -> np.ndarray:
    """
    Flood fill from image borders + detect enclosed pure chroma pockets (like between legs/arms).
    Returns background mask (bool).
    """
    H, W = definite_bg.shape
    bg = np.zeros((H, W), dtype=bool)
    q = deque()

    # Seed from all 4 borders where pixel is definite_bg or strong soft chroma
    seed_ok = definite_bg | (soft_strength > 0.45)
    for x in range(W):
        if seed_ok[0, x]:
            bg[0, x] = True
            q.append((0, x))
        if seed_ok[H - 1, x]:
            bg[H - 1, x] = True
            q.append((H - 1, x))
    for y in range(H):
        if seed_ok[y, 0] and not bg[y, 0]:
            bg[y, 0] = True
            q.append((y, 0))
        if seed_ok[y, W - 1] and not bg[y, W - 1]:
            bg[y, W - 1] = True
            q.append((y, W - 1))

    # BFS 4-connected over definite_bg | strong soft pixels
    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < H and 0 <= nx < W and not bg[ny, nx] and seed_ok[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))

    # Also remove enclosed super-pure chroma pockets (e.g. gap between legs/arms/hair loops)
    # Only where definite_bg is very strong (strength > 0.72)
    enclosed = definite_bg & (soft_strength > 0.72) & (~bg)
    bg |= enclosed
    return bg


def dilate_bool(mask: np.ndarray, radius: int = 2) -> np.ndarray:
    H, W = mask.shape
    out = mask.copy()
    for _ in range(radius):
        p = np.pad(out, 1, mode="constant", constant_values=False)
        out = (
            p[1:-1, 1:-1]
            | p[:-2, 1:-1]
            | p[2:, 1:-1]
            | p[1:-1, :-2]
            | p[1:-1, 2:]
            | p[:-2, :-2]
            | p[:-2, 2:]
            | p[2:, :-2]
            | p[2:, 2:]
        )
    return out


def remove_chroma_and_despill(img: Image.Image, key: str) -> Image.Image:
    rgba = np.array(img.convert("RGBA"), dtype=np.uint8)
    definite_bg, soft_strength = detect_chroma_mask(rgba, key)
    bg = flood_fill_bg(definite_bg, soft_strength)

    # Edge band within 3px of background gets smooth alpha & color despill
    near_bg_1 = dilate_bool(bg, 1) & (~bg)
    near_bg_3 = dilate_bool(bg, 3) & (~bg)

    out = rgba.astype(np.float32)
    alpha = np.where(bg, 0.0, 255.0)

    # Smooth feathering on pixels directly touching bg that still carry chroma tint
    edge_alpha = np.clip(1.0 - soft_strength * 1.45, 0.0, 1.0) * 255.0
    alpha = np.where(near_bg_1 & (soft_strength > 0.05), np.minimum(alpha, edge_alpha), alpha)
    alpha = np.where(near_bg_3 & (soft_strength > 0.35), np.minimum(alpha, edge_alpha), alpha)

    # VFX despill ONLY on edge band (preserves interior colors like Raana's green eye or cucumber!)
    r, g, b = out[..., 0], out[..., 1], out[..., 2]
    if key == "green":
        cap = np.maximum(r, b)
        spill = np.maximum(0.0, g - cap)
        g_clean = np.where(near_bg_3, g - spill * 0.92, g)
        # Slightly darken overly bright green fringe pixels so they blend cleanly on dark UI
        out[..., 1] = g_clean
        # Also subtly neutralize remaining neon tint on 1px border
        out[..., 0] = np.where(near_bg_1 & (spill > 10), r * 0.92, out[..., 0])
        out[..., 2] = np.where(near_bg_1 & (spill > 10), b * 0.92, out[..., 2])
    elif key == "magenta":
        # Magenta spill has R & B >> G
        avg_rb = 0.5 * (r + b)
        spill = np.maximum(0.0, np.minimum(r, b) - g)
        r_clean = np.where(near_bg_3 & (spill > 8), r - spill * 0.85, r)
        b_clean = np.where(near_bg_3 & (spill > 8), b - spill * 0.85, b)
        out[..., 0] = r_clean
        out[..., 2] = b_clean

    # Drop stray alpha < 18
    alpha = np.where(alpha < 18.0, 0.0, alpha)
    out[..., 3] = alpha
    # Zero RGB on fully transparent pixels for better WebP compression
    zero = alpha == 0.0
    out[zero, 0] = 0
    out[zero, 1] = 0
    out[zero, 2] = 0
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGBA")


def find_adaptive_splits(alpha: np.ndarray, count: int, axis: int) -> list[int]:
    """
    Find optimal split coordinates along axis (0=rows/Y, 1=cols/X) near nominal equal divisions.
    """
    length = alpha.shape[axis]
    fg = (alpha > 20).astype(np.int32)
    density = fg.sum(axis=1 - axis)
    splits = [0]
    margin = int(length * 0.08)
    for k in range(1, count):
        nom = int(round(length * k / count))
        lo = max(splits[-1] + 20, nom - margin)
        hi = min(length - 20, nom + margin)
        window = density[lo:hi + 1]
        best_rel = int(np.argmin(window))
        # If there is a wide zero band, pick its center!
        zeros = np.where(window == 0)[0]
        if len(zeros) > 0:
            best_rel = int(zeros[len(zeros) // 2])
        splits.append(lo + best_rel)
    splits.append(length)
    return splits


def drop_tiny_islands(rgba_pil: Image.Image, min_ratio: float = 0.008) -> Image.Image:
    """Remove tiny stray dust blobs (<0.8% of main sprite area) inside a single cell."""
    arr = np.array(rgba_pil)
    fg = arr[..., 3] > 20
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
    max_len = max(len(c) for c in comps)
    thresh = max(25, int(max_len * min_ratio))
    keep = np.zeros((H, W), dtype=bool)
    for c in comps:
        if len(c) >= thresh:
            ys, xs = zip(*c)
            keep[ys, xs] = True
    # Keep soft anti-aliased pixels adjacent to kept components
    keep_pad = dilate_bool(keep, 2)
    arr[~keep_pad, 3] = 0
    arr[~keep_pad, :3] = 0
    return Image.fromarray(arr, "RGBA")


def normalize_cell(
    cell: Image.Image,
    out_size: int = 192,
    target_h: int = 168,
    baseline_pad: int = 6,
    center_v: bool = False,
) -> Image.Image:
    cell = drop_tiny_islands(cell)
    bbox = cell.getbbox()
    if not bbox:
        return Image.new("RGBA", (out_size, out_size), (0, 0, 0, 0))
    crop = cell.crop(bbox)
    cw, ch = crop.size
    max_w = out_size - 12
    scale = min(target_h / max(1, ch), max_w / max(1, cw))
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    resized = crop.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (out_size, out_size), (0, 0, 0, 0))
    ox = (out_size - nw) // 2
    oy = (out_size - nh) // 2 if center_v else (out_size - baseline_pad - nh)
    canvas.alpha_composite(resized, (ox, max(2, oy)))
    return canvas


def pil_to_webp_b64(img: Image.Image, quality: int = 88) -> str:
    buf = io.BytesIO()
    img.save(buf, format="WEBP", quality=quality, method=6)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def build_qa_sheet(frames: list[tuple[str, Image.Image]], cols: int = 6, cell_sz: int = 192) -> Image.Image:
    rows = (len(frames) + cols - 1) // cols
    sheet = Image.new("RGBA", (cols * cell_sz, rows * cell_sz), (14, 14, 17, 255))
    arr = np.array(sheet)
    # Split each cell diagonally/vertically: left half Obsidian Dark (#0E0E11), right half Warm Alabaster (#F6F4EE)
    for r in range(rows):
        for c in range(cols):
            x0, y0 = c * cell_sz, r * cell_sz
            arr[y0:y0 + cell_sz, x0:x0 + cell_sz // 2] = (14, 14, 17, 255)
            arr[y0:y0 + cell_sz, x0 + cell_sz // 2:x0 + cell_sz] = (246, 244, 238, 255)
            # Baseline indicator line at bottom - 6px
            arr[y0 + cell_sz - 6, x0:x0 + cell_sz] = (255, 80, 120, 180)
    sheet = Image.fromarray(arr, "RGBA")
    for idx, (_name, im) in enumerate(frames):
        r, c = divmod(idx, cols)
        sheet.alpha_composite(im, (c * cell_sz, r * cell_sz))
    return sheet


def process_grid_sheet(
    src_path: Path,
    key: str,
    pose_specs: list[dict],
    out_dir: Path,
    prefix: str,
    out_size: int = 192,
) -> tuple[dict[str, str], list[tuple[str, Image.Image]]]:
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
            norm = normalize_cell(
                cell,
                out_size=spec.get("size", out_size),
                target_h=spec.get("target_h", int(out_size * 0.875)),
                baseline_pad=spec.get("baseline_pad", 6),
                center_v=spec.get("center_v", False),
            )
            name = spec["name"]
            norm.save(out_dir / f"{prefix}_{name}.png")
            norm.save(out_dir / f"{prefix}_{name}.webp", format="WEBP", quality=88, method=6)
            uris[name] = pil_to_webp_b64(norm, quality=88)
            qa_frames.append((f"{prefix}_{name}", norm))
    return uris, qa_frames


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--config", required=True, help="JSON config describing sheets to process")
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--js-out", required=True)
    ap.add_argument("--qa-out", required=True)
    args = ap.parse_args()

    cfg = json.loads(Path(args.config).read_text(encoding="utf-8"))
    out_dir = Path(args.out_dir)
    atlas = {"chars": {}, "props": {}, "minis": {}}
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
            out_size=entry.get("size", 192),
        )
        all_qa.extend(qas)
        kind = entry["kind"]
        if kind == "char":
            cid = entry["charId"]
            era = entry["era"]
            atlas["chars"].setdefault(cid, {})[era] = uris
        elif kind == "mixed_props":
            for k, v in uris.items():
                if k.startswith("mini_"):
                    atlas["minis"][k[5:]] = v
                else:
                    atlas["props"][k] = v

    qa_img = build_qa_sheet(all_qa, cols=6, cell_sz=192)
    Path(args.qa_out).parent.mkdir(parents=True, exist_ok=True)
    qa_img.save(args.qa_out)

    js_text = (
        "// Auto-generated MyGO!!!!! x CRYCHIC Chibi Sprite WebP Atlas\n"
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
    total_kb = len(js_text.encode("utf-8")) / 1024.0
    print(f"OK: processed {len(all_qa)} frames -> {args.js_out} ({total_kb:.1f} KB), QA -> {args.qa_out}")


if __name__ == "__main__":
    main()
