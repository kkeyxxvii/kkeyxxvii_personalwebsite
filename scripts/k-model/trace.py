"""Trace the K monogram's silhouette into clean outline polygons.

Input: the reference render (glossy K on black). Output: outline.json with
one closed polygon per separate piece, in a y-up unit space ready to extrude.
Run: python3 trace.py <reference.png> outline.json
"""
import json, math, sys
from collections import deque
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
S = 540                                   # working resolution
im = im.resize((S, S), Image.LANCZOS)
px = im.load()

# Background = near-black region connected to the border.
bg = [[False] * S for _ in range(S)]
q = deque((x, y) for x in range(S) for y in (0, S - 1))
q.extend((x, y) for y in range(S) for x in (0, S - 1))
while q:
    x, y = q.popleft()
    if not (0 <= x < S and 0 <= y < S) or bg[y][x] or max(px[x, y]) > 14:
        continue
    bg[y][x] = True
    q.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
fg = lambda x, y: 0 <= x < S and 0 <= y < S and not bg[y][x]

# Connected components of the foreground.
seen = [[False] * S for _ in range(S)]
comps = []
for y in range(S):
    for x in range(S):
        if fg(x, y) and not seen[y][x]:
            n, start = 0, (x, y)
            dq = deque([(x, y)]); seen[y][x] = True
            while dq:
                cx, cy = dq.popleft(); n += 1
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if fg(nx, ny) and not seen[ny][nx]:
                        seen[ny][nx] = True; dq.append((nx, ny))
            if n > 200:
                comps.append(start)

# Moore-neighbour boundary trace from each component's first (top-left) pixel.
DIRS = [(1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1), (0, -1), (1, -1)]
def trace(start):
    pts, cur, back = [start], start, 4          # came from the west
    for _ in range(S * S):
        for i in range(8):
            d = (back + 1 + i) % 8
            nx, ny = cur[0] + DIRS[d][0], cur[1] + DIRS[d][1]
            if fg(nx, ny):
                back = (d + 4) % 8
                cur = (nx, ny)
                break
        if cur == start:
            break
        pts.append(cur)
    return pts

def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    (ax, ay), (bx, by) = pts[0], pts[-1]
    L = math.hypot(bx - ax, by - ay) or 1e-9
    best, idx = 0, 0
    for i in range(1, len(pts) - 1):
        d = abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / L
        if d > best:
            best, idx = d, i
    if best > eps:
        return rdp(pts[: idx + 1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]

def chaikin(pts, it=2):
    for _ in range(it):
        out = []
        for i in range(len(pts)):
            p, n = pts[i], pts[(i + 1) % len(pts)]
            # keep sharp tips sharp: skip smoothing at acute corners
            out += [(0.75 * p[0] + 0.25 * n[0], 0.75 * p[1] + 0.25 * n[1]),
                    (0.25 * p[0] + 0.75 * n[0], 0.25 * p[1] + 0.75 * n[1])]
        pts = out
    return pts

shapes = []
for c in comps:
    raw = trace(c)
    # a closed loop: split at the point farthest from the start, simplify both halves
    k = max(range(len(raw)), key=lambda i: math.hypot(raw[i][0] - raw[0][0], raw[i][1] - raw[0][1]))
    simp = rdp(raw[: k + 1], 1.5)[:-1] + rdp(raw[k:] + [raw[0]], 1.5)[:-1]
    smooth = chaikin(simp, 2)
    # y-up, centred unit space
    shapes.append([[(x - S / 2) / S, -(y - S / 2) / S] for x, y in smooth])

json.dump({"shapes": shapes}, open(dst, "w"))
print(len(shapes), "pieces;", [len(s) for s in shapes], "points")
