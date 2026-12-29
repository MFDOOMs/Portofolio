type IndonesiaMapProps = React.ComponentProps<"svg"> & {
  /** `ink` is every grid cell; `fire` is only the cells that burned most. */
  layer: "ink" | "fire";
};

/** Matches the drawing written by `scripts/build-fire-map.py`. */
export const MAP_VIEW_BOX = "-3 -3 516 193";

/**
 * One printing plate of the dot map in `public/indonesia.svg`. The file is
 * referenced rather than inlined, so its 15,000 dots stay out of the HTML and
 * are cached once for every plate on the page; it draws in `currentColor`.
 */
export function IndonesiaMap({ layer, ...props }: IndonesiaMapProps) {
  return (
    <svg viewBox={MAP_VIEW_BOX} aria-hidden="true" {...props}>
      <use href={`/indonesia.svg#${layer}`} />
    </svg>
  );
}
