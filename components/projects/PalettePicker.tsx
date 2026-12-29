"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import { dominantColors, type Swatch } from "@/lib/palette";

// shortcut: clustered at 160px on the main thread, move to a worker if larger.
const MAX_SIDE = 160;

/** The project's idea running in the page: five dominant colors of any image. */
export function PalettePicker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [swatches, setSwatches] = useState<Swatch[]>([]);
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);

  async function show(source: Blob) {
    const url = URL.createObjectURL(source);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();

      const scale = Math.min(
        1,
        MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight),
      );
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d", { willReadFrequently: true });
      if (!canvas || !context) return;
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      setSwatches(dominantColors(data));
      setMessage("");
    } catch {
      setMessage("That file couldn’t be read as an image. Try a JPG or PNG.");
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  useEffect(() => {
    // The sample is only a starting point: without it the picker still works.
    fetch("/sample.svg")
      .then((response) => (response.ok ? response.blob() : null))
      .then((blob) => blob && show(blob))
      .catch(() => {});
  }, []);

  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setMessage(`${hex} copied.`);
    } catch {
      setMessage(`Couldn’t copy ${hex}.`);
    }
  }

  return (
    <div
      className={cn(
        "border-ink bg-plate shadow-hard border-2",
        dragging && "outline-fire outline-4",
      )}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        const file = event.dataTransfer.files[0];
        if (file) show(file);
      }}
    >
      <canvas
        ref={canvasRef}
        width={160}
        height={90}
        role="img"
        aria-label="The image being analyzed"
        className="bg-paper block aspect-video w-full object-contain"
      />

      <ul className="border-ink flex h-32 border-y-2">
        {swatches.map(({ hex, share }) => (
          <li
            key={hex}
            className="min-w-12 overflow-hidden"
            style={{ flexGrow: share * 100 }}
          >
            <button
              type="button"
              onClick={() => copy(hex)}
              className="flex h-full w-full items-end p-1.5 transition hover:p-3 focus-visible:-outline-offset-4"
              style={{ backgroundColor: hex }}
            >
              <span className="bg-paper text-ink px-1 text-left text-xs font-semibold max-[360px]:px-0 max-[360px]:text-[0.625rem]">
                <span className="sr-only">Copy </span>
                {hex}
                <span className="block font-normal">
                  {Math.round(share * 100)}%
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="p-panel">
        <label className="block font-semibold">
          Drop in an image, or choose one
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) show(file);
            }}
            className="file:border-ink file:bg-paper file:text-ink mt-3 block w-full cursor-pointer text-sm font-normal file:mr-3 file:cursor-pointer file:border-2 file:border-solid file:px-3 file:py-1.5 file:font-semibold"
          />
        </label>
        <p className="mt-3 text-sm">
          This is a small in-browser version. The image never leaves your
          device. Click a color to copy it.
        </p>
        <p role="status" className="mt-2 text-sm font-semibold empty:hidden">
          {message}
        </p>
      </div>
    </div>
  );
}
