/* A guilloche rosette, the pattern printed on banknotes, drawn as one closed line. */
export type Shape = { petals: number; turns: number; depth: number; ripple: number };

const pairs: [number, number][] = [[89, 13], [97, 12], [101, 16], [83, 14], [113, 15], [79, 11], [127, 17], [107, 13]];

export function shapeFor(seed: number): Shape {
  const [petals, turns] = pairs[seed % pairs.length];
  return { petals, turns, depth: 0.24 + ((seed >> 3) % 8) * 0.012, ripple: 3 + ((seed >> 6) % 6) };
}

export function rosette(shape: Shape, size: number, bend = 0, steps = 260): [number, number][] {
  const { petals, turns, depth, ripple } = shape;
  const n = steps * turns, half = size / 2, out: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 * turns;
    const wave = Math.sin((petals / turns) * a) * (depth + bend * Math.sin(ripple * a));
    const r = half * 0.98 * (0.66 + wave + 0.035 * Math.sin(ripple * a));
    out.push([half + r * Math.sin(a), half + r * Math.cos(a)]);
  }
  return out;
}

export const toPath = (points: [number, number][]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
