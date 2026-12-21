import { SYMBOL_PATHS, WORDMARK_PATHS } from "@/components/brand/logo-geometry";

// Build a bevel from a softened copy of the actual silhouette. The sharp alpha
// channel remains untouched, including the counters and negative space in the M.
export function createChrome(canvas: HTMLCanvasElement, curve: SVGPathElement) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const w = canvas.width = 1184;
  const h = canvas.height = 186;
  const mask = new Path2D();
  for (const path of [...Object.values(SYMBOL_PATHS), ...Object.values(WORDMARK_PATHS)]) {
    mask.addPath(new Path2D(path));
  }
  ctx.scale(2, 2);
  ctx.fill(mask, "evenodd");
  const image = ctx.getImageData(0, 0, w, h);
  const pixels = image.data;
  ctx.clearRect(0, 0, w, h);
  ctx.filter = "blur(7px)";
  ctx.fill(mask, "evenodd");
  const depth = ctx.getImageData(0, 0, w, h).data;
  const bevel = new Float32Array(w * h);
  const inside: number[] = [];
  for (let i = 0; i < bevel.length; i++) {
    const k = 4 * i + 3;
    if (!pixels[k]) continue;
    inside.push(i);
    bevel[i] = (depth[k + 8] - depth[k - 8] + 1.6 * (depth[k + 8 * w] - depth[k - 8 * w])) / 120;
  }
  const length = curve.getTotalLength();
  const glow = (v: number) => 1 / (1 + v * v);

  return (t: number, cx: number, cy: number, hover: boolean) => {
    // Hold the leading reflection at the double-o while the light follows its centre line.
    const progress = Math.min(1, Math.max(0, (t - .43) / .34));
    const pt = curve.getPointAtLength(length * progress);
    const front = t < .43 ? -60 + 507 * t / .43 : 447 + Math.max(0, t - .77) * 1080;
    for (const i of inside) {
      const x = (i % w) * .5, y = Math.floor(i / w) * .5;
      const distance = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
      const local = hover ? glow(distance / 49) : glow((distance - t * 360) / 32) * Math.max(0, 1 - t * 3);
      const sweep = glow((x - front) / 111) + (hover ? .8 * glow((x - cx) / 86) : 0);
      const copper = Math.sin(progress * Math.PI) * glow(((x - pt.x) ** 2 + (y - pt.y) ** 2) / 290);
      const n = bevel[i] + .6 * Math.sin(x * .046 + y * .054 - 12 * t) + local * 1.2;
      const reflection = 36 + 177 * glow((n - .36) * 3.7) + 172 * glow((n + .63) * 12);
      const heat = local + copper * 1.65 + .65 * glow((n + .35) * 6);
      const mix = Math.min(1, sweep * 1.52 + local + copper + .33 * Math.min(1, t * 3));
      const base = 255 + (reflection - 255) * mix;
      pixels[4 * i] = base + heat * mix * 166;
      pixels[4 * i + 1] = base + heat * mix * 63;
      pixels[4 * i + 2] = base + heat * mix * 14;
    }
    ctx.putImageData(image, 0, 0);
  };
}
