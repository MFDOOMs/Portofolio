"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { IndonesiaMap, MAP_VIEW_BOX } from "@/components/ui/IndonesiaMap";
import { cn } from "@/lib/cn";
import { readFireDay, type FireDay } from "@/lib/fire";
import peak from "@/lib/fire-peak.json";

const MS_PER_DAY_SHOWN = 90;

const longDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const dateOf = (day: number) =>
  longDate.format(new Date(Date.UTC(2025, 0, 1 + day)));

/**
 * The model's 100 highest-ranked cells for any day of the 2025 test year, over
 * the grid it ranks. Filled dots are cells where fire did escalate.
 *
 * The first day shown ships with the page. The other 363 are one 110 KB file,
 * fetched only once somebody moves the slider or presses play.
 */
export function FireMap() {
  const [day, setDay] = useState(peak.day);
  const [playing, setPlaying] = useState(false);
  const [data, setData] = useState<ArrayBuffer | null>(null);
  const [failed, setFailed] = useState(false);
  const request = useRef<Promise<void> | null>(null);

  function load() {
    request.current ??= fetch("/karhutla-2025.bin")
      .then((response) => {
        if (!response.ok) throw new Error(`responded ${response.status}`);
        return response.arrayBuffer();
      })
      .then((buffer) => {
        setData(buffer);
        setFailed(false);
      })
      .catch(() => {
        // Forget the request so the next touch of a control tries again.
        request.current = null;
        setFailed(true);
        setPlaying(false);
        setDay(peak.day);
      });
  }

  const atEnd = day >= peak.days - 1;
  const running = playing && data !== null && !atEnd;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setDay((current) => Math.min(current + 1, peak.days - 1)),
      MS_PER_DAY_SHOWN,
    );
    return () => clearInterval(timer);
  }, [running]);

  function togglePlay() {
    load();
    if (playing && !atEnd) {
      setPlaying(false);
      return;
    }
    // The year plays from January unless it was paused part-way.
    if (atEnd || day === peak.day) setDay(0);
    setPlaying(true);
  }

  // Until the file arrives the map stays on the day it has.
  const shownDay = data ? day : peak.day;
  const shown: FireDay = data
    ? readFireDay(data, day)
    : { events: peak.events, marks: peak.marks as unknown as FireDay["marks"] };
  const hits = shown.marks.filter(([, , hit]) => hit).length;

  return (
    <figure>
      <div className="relative">
        <IndonesiaMap layer="ink" className="w-full opacity-75" />
        <svg
          viewBox={MAP_VIEW_BOX}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          {shown.marks.map(([x, y, hit]) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={2.4}
              className={cn(
                "[r:4.5px] sm:[r:2.4px]",
                hit
                  ? "fill-fire"
                  : "stroke-ink fill-none stroke-1 sm:stroke-[0.6]",
              )}
            />
          ))}
        </svg>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button size="sm" className="w-32" onClick={togglePlay}>
          {playing && !atEnd ? "Pause" : "Play 2025"}
        </Button>
        <input
          type="range"
          aria-label="Day of 2025"
          aria-valuetext={`${dateOf(shownDay)}, ${hits} of 100 flagged cells escalated`}
          min={0}
          max={peak.days - 1}
          value={day}
          onChange={(event) => {
            load();
            setPlaying(false);
            setDay(event.target.valueAsNumber);
          }}
          className="accent-fire h-8 min-w-48 flex-1 cursor-pointer"
        />
        <p className="font-display w-56 text-xl">{dateOf(shownDay)}</p>
      </div>

      <figcaption className="mt-4 grid gap-x-10 gap-y-3 lg:grid-cols-2">
        <p className="text-lg">
          The model flagged 100 cells. Fire escalated the next day in{" "}
          <strong className="text-fire-deep">{hits}</strong> of them, out of{" "}
          {shown.events} escalations nationwide.
        </p>
        <p className="text-sm">
          <span className="text-fire-deep font-semibold">Red</span> cells
          escalated, hollow ones didn’t. The map opens on 31 July, the model’s
          best day of the year; on a typical day about 5 of the 100 escalate.
        </p>
      </figcaption>

      <p role="status" className="mt-3 text-sm font-semibold empty:hidden">
        {failed ? "Couldn’t load the other days. Try again in a moment." : ""}
      </p>
    </figure>
  );
}
