import { useId } from "react";

import { cn } from "@/lib/cn";

const ROWS = 8;
const PITCH = 14;

/**
 * The seam between page stock and an inked spread: dots that swell row by row
 * until they close into solid black, the way halftone prints a fade. `flip`
 * runs it the other way, out of the spread.
 */
export function HalftoneEdge({ flip = false }: { flip?: boolean }) {
  const id = useId();
  const height = ROWS * PITCH;

  return (
    <svg
      aria-hidden="true"
      width="100%"
      height={height}
      className={cn("text-night block", flip && "-scale-y-100")}
    >
      <defs>
        <pattern
          id={id}
          width={PITCH}
          height={height}
          patternUnits="userSpaceOnUse"
        >
          {Array.from({ length: ROWS }, (_, row) => {
            const cy = (row + 0.5) * PITCH;
            const r = 1 + (row / (ROWS - 1)) * PITCH * 0.75;
            // Odd rows sit half a step across, so each needs both tile edges.
            const centers = row % 2 ? [0, PITCH] : [PITCH / 2];
            return centers.map((cx) => (
              <circle key={`${row}-${cx}`} cx={cx} cy={cy} r={r} />
            ));
          })}
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
}
