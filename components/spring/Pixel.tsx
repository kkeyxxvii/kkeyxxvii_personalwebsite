/* Pixel glyphs: tiny bitmap icons drawn from strings, one character per
   cell ("#" on, anything else off). Rendered as crisp SVG rects so they
   stay sharp at any size — no anti-aliased curves, no rounded corners. */

export const GLYPHS = {
  k: [
    "##....##",
    "##...##.",
    "##..##..",
    "####....",
    "####....",
    "##..##..",
    "##...##.",
    "##....##",
  ],
  braces: [
    "..##..##..",
    ".#......#.",
    ".#......#.",
    "#........#",
    ".#......#.",
    ".#......#.",
    "..##..##..",
  ],
  lock: [
    "..####..",
    ".#....#.",
    ".#....#.",
    "########",
    "###..###",
    "###..###",
    "########",
    "########",
  ],
  grid: [
    "###.###",
    "###.###",
    "###.###",
    ".......",
    "###.###",
    "###.###",
    "###.###",
  ],
  link: [
    ".###....",
    "#...#...",
    "#...#...",
    "#..###..",
    "..###..#",
    "...#...#",
    "...#...#",
    "....###.",
  ],
  spark: [
    "...#...",
    "...#...",
    "..###..",
    "#######",
    "..###..",
    "...#...",
    "...#...",
  ],
  door: [
    "######",
    "#....#",
    "#....#",
    "#...##",
    "#....#",
    "#....#",
    "######",
  ],
  eye: [
    "..####..",
    ".#....#.",
    "#..##..#",
    "#..##..#",
    ".#....#.",
    "..####..",
  ],
  arrow: [
    "...#...",
    "...##..",
    "#######",
    "...##..",
    "...#...",
  ],
} as const;

export type GlyphName = keyof typeof GLYPHS;

export default function Pixel({ name, size = 48, className }: { name: GlyphName; size?: number; className?: string }) {
  const rows = GLYPHS[name];
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  const cells: [number, number][] = [];
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c === "#") cells.push([x, y]); }));
  return (
    <svg
      className={className}
      width={size}
      height={(size * h) / w}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" />)}
    </svg>
  );
}
