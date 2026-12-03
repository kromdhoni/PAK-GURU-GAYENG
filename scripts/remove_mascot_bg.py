import os
from collections import deque
from PIL import Image, ImageDraw

SRC_DIR = os.path.join("public", "mascot")
PREVIEW_OUT = r"C:\Users\kromd\.gemini\antigravity\brain\015f0bd7-d584-4c28-add3-9d7133b34bd2\mascot_cutout_4poses_preview.png"

FILES = [
    ("pak-guru-smile.jpg", "pak-guru-smile.png"),
    ("pak-guru-cta.jpg", "pak-guru-cta.png"),
    ("pak-guru-curious.jpg", "pak-guru-curious.png"),
    ("pak-guru-explain.jpg", "pak-guru-explain.png"),
]


def is_green_bg(r: int, g: int, b: int) -> bool:
    # Green-dominant background (covers bright green, dark emerald, lime stripes, green-tinted board)
    if g > 45 and g > r + 18 and g > b + 15:
        return True
    # Also catch very bright yellowish-green streaks
    if g > 130 and g >= r - 5 and g > b + 45:
        return True
    return False


def is_whiteboard_bg(r: int, g: int, b: int) -> bool:
    # In pak-guru-explain, the right-side whiteboard is pale cyan/mint-white or teal-gray bottom border
    if g > 175 and b > 175 and (g - r) >= 4:
        return True
    # Teal/greenish-slate whiteboard border bar behind his left hand
    if g > r + 8 and g >= b - 8 and r < 150:
        return True
    return False


def remove_bg_keep_character(src_path: str, out_path: str, has_whiteboard: bool = False):
    img = Image.open(src_path).convert("RGBA")
    w, h = img.size
    px = img.load()

    # Step 1: Mark background pixels
    is_bg = [[False] * h for _ in range(w)]
    for x in range(w):
        for y in range(h):
            r, g, b, _ = px[x, y]
            if is_green_bg(r, g, b):
                is_bg[x][y] = True

    # For explain pose, flood-fill the pale mint whiteboard starting from right/top-right border
    if has_whiteboard:
        q = deque()
        for y in range(int(h * 0.75)):
            for x in (w - 1, w - 2):
                r, g, b, _ = px[x, y]
                if not is_bg[x][y] and is_whiteboard_bg(r, g, b):
                    is_bg[x][y] = True
                    q.append((x, y))
        for x in range(int(w * 0.5), w):
            r, g, b, _ = px[x, 0]
            if not is_bg[x][0] and is_whiteboard_bg(r, g, b):
                is_bg[x][0] = True
                q.append((x, 0))
        while q:
            cx, cy = q.popleft()
            for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                if 0 <= nx < w and 0 <= ny < h and not is_bg[nx][ny]:
                    r, g, b, _ = px[nx, ny]
                    # Stop at dark outline of character/hand/shirt
                    if is_whiteboard_bg(r, g, b) or (r > 195 and g > 205 and b > 200):
                        is_bg[nx][ny] = True
                        q.append((nx, ny))

    # Step 2: Keep ONLY the main connected foreground component anchored to bottom-center (Pak Guru's body)
    # This automatically removes floating icons (?, lightbulb, thumbs-up badge, yellow sparks)!
    fg_keep = [[False] * h for _ in range(w)]
    q = deque()
    for x in range(int(w * 0.2), int(w * 0.8)):
        for y in range(h - 1, h - 20, -1):
            if not is_bg[x][y] and not fg_keep[x][y]:
                fg_keep[x][y] = True
                q.append((x, y))

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
            if 0 <= nx < w and 0 <= ny < h and not is_bg[nx][ny] and not fg_keep[nx][ny]:
                fg_keep[nx][ny] = True
                q.append((nx, ny))

    # Apply alpha mask
    for x in range(w):
        for y in range(h):
            if not fg_keep[x][y]:
                px[x, y] = (0, 0, 0, 0)

    # Step 3: Green-spill suppression & 1px soft edge feathering on boundary pixels
    edge_pixels = []
    for x in range(1, w - 1):
        for y in range(1, h - 1):
            if fg_keep[x][y]:
                transparent_neighbors = (
                    (not fg_keep[x + 1][y])
                    + (not fg_keep[x - 1][y])
                    + (not fg_keep[x][y + 1])
                    + (not fg_keep[x][y - 1])
                )
                if transparent_neighbors > 0:
                    edge_pixels.append((x, y, transparent_neighbors))

    for x, y, tn in edge_pixels:
        r, g, b, a = px[x, y]
        # Clamp green spill to max(r, b)
        if g > max(r, b):
            g = max(r, b)
        # Soften jagged outer 1px edge
        new_a = 170 if tn == 1 else (110 if tn == 2 else 40)
        px[x, y] = (r, g, b, new_a)

    # Crop horizontally with small padding, keep bottom anchored
    bbox = img.getbbox()
    if bbox:
        pad = 10
        left = max(0, bbox[0] - pad)
        top = max(0, bbox[1] - pad)
        right = min(w, bbox[2] + pad)
        bottom = h  # keep bottom flush
        img = img.crop((left, top, right, bottom))

    img.save(out_path, "PNG")
    print(f"[OK] {os.path.basename(out_path)}: {img.size[0]}x{img.size[1]}")
    return img


def main():
    cutouts = []
    for src_name, out_name in FILES:
        src_path = os.path.join(SRC_DIR, src_name)
        out_path = os.path.join(SRC_DIR, out_name)
        cut = remove_bg_keep_character(
            src_path, out_path, has_whiteboard=("explain" in src_name)
        )
        cutouts.append((out_name, cut))

    # Build 2x2 dark-mode preview grid so we can inspect cutout quality
    grid = Image.new("RGBA", (1000, 1000), (6, 10, 22, 255))
    draw = ImageDraw.Draw(grid)
    positions = [(0, 0), (500, 0), (0, 500), (500, 500)]
    for (name, cut), (gx, gy) in zip(cutouts, positions):
        draw.rectangle((gx + 14, gy + 14, gx + 486, gy + 486), fill=(12, 20, 38, 255), outline=(56, 189, 248, 120), width=2)
        thumb = cut.copy()
        thumb.thumbnail((440, 440), Image.Resampling.LANCZOS)
        tx = gx + (500 - thumb.size[0]) // 2
        ty = gy + 486 - thumb.size[1]
        grid.alpha_composite(thumb, (tx, ty))

    grid.convert("RGB").save(PREVIEW_OUT, "PNG")
    print(f"[OK] Preview saved: {PREVIEW_OUT}")


if __name__ == "__main__":
    main()
