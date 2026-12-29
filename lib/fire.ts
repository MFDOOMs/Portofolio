/** One flagged cell in map units; `hit` is 1 when fire escalated there. */
export type Mark = readonly [x: number, y: number, hit: number];

export type FireDay = { events: number; marks: readonly Mark[] };

const TOP = 100;
const BYTES_PER_DAY = 2 + TOP * 3;

/** Reads one day out of `public/karhutla-2025.bin`; see build-fire-map.py. */
export function readFireDay(data: ArrayBuffer, day: number): FireDay {
  const view = new DataView(data, day * BYTES_PER_DAY, BYTES_PER_DAY);
  return {
    events: view.getUint16(0, true),
    marks: Array.from({ length: TOP }, (_, i) => {
      const at = 2 + i * 3;
      const flags = view.getUint8(at + 2);
      return [
        view.getUint8(at + 1) | ((flags & 1) << 8),
        view.getUint8(at),
        flags >> 1,
      ] as const;
    }),
  };
}
