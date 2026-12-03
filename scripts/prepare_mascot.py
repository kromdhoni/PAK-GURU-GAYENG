import os
from collections import deque
from PIL import Image, ImageDraw

SRC = r"C:\Users\kromd\.gemini\antigravity\brain\015f0bd7-d584-4c28-add3-9d7133b34bd2\mascot_explain_1795665989567.jpg"
OUT_PNG = os.path.join("public", "mascot", "pak-guru-gayeng.png")
PREVIEW_PNG = r"C:\Users\kromd\.gemini\antigravity\brain\015f0bd7-d584-4c28-add3-9d7133b34bd2\pak-guru-gayeng-preview.png"

os.makedirs(os.path.dirname(OUT_PNG), exist_ok=True)

img = Image.open(SRC).convert("RGBA")
w, h = img.size
pixels = img.load()

visited = [[False] * h for _ in range(w)]
q = deque()

def is_bg(r, g, b):
    return r >= 232 and g >= 232 and b >= 232

# Seed all border pixels
for x in range(w):
    for y in (0, h - 1):
        r, g, b, a = pixels[x, y]
        if is_bg(r, g, b):
            visited[x][y] = True
            q.append((x, y))

for y in range(h):
    for x in (0, w - 1):
        r, g, b, a = pixels[x, y]
        if not visited[x][y] and is_bg(r, g, b):
            visited[x][y] = True
            q.append((x, y))

# Flood fill outer white background
while q:
    cx, cy = q.popleft()
    pixels[cx, cy] = (0, 0, 0, 0)
    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
        if 0 <= nx < w and 0 <= ny < h and not visited[nx][ny]:
            r, g, b, a = pixels[nx, ny]
            if is_bg(r, g, b):
                visited[nx][ny] = True
                q.append((nx, ny))

# Soften 1px near-white fringe pixels adjacent to transparent pixels
to_soften = []
for x in range(1, w - 1):
    for y in range(1, h - 1):
        r, g, b, a = pixels[x, y]
        if a > 0 and r > 195 and g > 195 and b > 195:
            if (
                pixels[x + 1, y][3] == 0
                or pixels[x - 1, y][3] == 0
                or pixels[x, y + 1][3] == 0
                or pixels[x, y - 1][3] == 0
            ):
                to_soften.append((x, y, r, g, b))

for x, y, r, g, b in to_soften:
    lum = (r + g + b) / 3.0
    new_a = max(0, min(255, int((240 - lum) * 4)))
    pixels[x, y] = (r, g, b, new_a)

# Crop to non-transparent bounding box with small padding
bbox = img.getbbox()
if bbox:
    pad = 12
    left = max(0, bbox[0] - pad)
    top = max(0, bbox[1] - pad)
    right = min(w, bbox[2] + pad)
    bottom = min(h, bbox[3] + pad)
    img = img.crop((left, top, right, bottom))

img.save(OUT_PNG, "PNG")
print(f"[OK] Saved transparent mascot: {OUT_PNG} ({img.size[0]}x{img.size[1]})")

# Create a dark-mode preview image to verify clean cutout
preview = Image.new("RGBA", (800, 800), (7, 10, 22, 255))
draw = ImageDraw.Draw(preview)
draw.ellipse((120, 80, 680, 640), fill=(18, 42, 74, 255))
resized = img.copy()
resized.thumbnail((680, 680), Image.Resampling.LANCZOS)
px = (800 - resized.size[0]) // 2
py = 800 - resized.size[1]
preview.alpha_composite(resized, (px, py))
preview.convert("RGB").save(PREVIEW_PNG, "PNG")
print(f"[OK] Saved dark-mode preview: {PREVIEW_PNG}")
