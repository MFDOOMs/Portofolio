export type Swatch = { hex: string; share: number };

/**
 * K-Means over RGBA pixels, largest cluster first. Centers start at evenly
 * spaced brightness ranks rather than at random, so results repeat.
 */
export function dominantColors(
  rgba: Uint8ClampedArray,
  count = 5,
  maxRounds = 24,
): Swatch[] {
  const pixels: number[][] = [];
  for (let i = 0; i < rgba.length; i += 4) {
    // Transparent pixels carry no visible color.
    if (rgba[i + 3] > 127) pixels.push([rgba[i], rgba[i + 1], rgba[i + 2]]);
  }
  if (pixels.length === 0) return [];

  // Duplicates are removed first, so a flat image cannot seed two centers alike.
  const distinct = [...new Map(pixels.map((p) => [p.join(), p])).values()].sort(
    (a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]),
  );
  const k = Math.min(count, distinct.length);
  let centers = Array.from(
    { length: k },
    (_, i) => distinct[Math.floor(((i + 0.5) * distinct.length) / k)],
  );
  let sizes: number[] = [];

  for (let round = 0; round < maxRounds; round++) {
    const sums = centers.map(() => [0, 0, 0, 0]);
    for (const [r, g, b] of pixels) {
      let best = 0;
      let bestDistance = Infinity;
      for (let c = 0; c < k; c++) {
        const [cr, cg, cb] = centers[c];
        const distance = (r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2;
        if (distance < bestDistance) {
          bestDistance = distance;
          best = c;
        }
      }
      const sum = sums[best];
      sum[0] += r;
      sum[1] += g;
      sum[2] += b;
      sum[3] += 1;
    }

    const next = sums.map((s, c) =>
      s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : centers[c],
    );
    sizes = sums.map((s) => s[3]);
    const settled = next.every((n, c) =>
      n.every((value, channel) => Math.abs(value - centers[c][channel]) < 0.5),
    );
    centers = next;
    if (settled) break;
  }

  return centers
    .map((center, c) => ({
      hex: `#${center.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`,
      share: sizes[c] / pixels.length,
    }))
    .filter((swatch) => swatch.share > 0)
    .sort((a, b) => b.share - a.share);
}
