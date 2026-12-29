import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { chats, claimsOf } from "./chat.ts";
import { readFireDay } from "./fire.ts";
import { dominantColors } from "./palette.ts";
import { scores, verdict } from "./vak.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url));

test("the packed map data matches the peak day and the published recall", () => {
  const peak = JSON.parse(read("./fire-peak.json").toString());
  const { buffer, byteOffset, byteLength } = read(
    "../public/karhutla-2025.bin",
  );
  const data = buffer.slice(byteOffset, byteOffset + byteLength) as ArrayBuffer;

  assert.deepEqual(readFireDay(data, peak.day), {
    events: peak.events,
    marks: peak.marks,
  });

  let hits = 0;
  let events = 0;
  for (let day = 0; day < peak.days; day++) {
    const { marks, events: total } = readFireDay(data, day);
    hits += marks.filter(([, , hit]) => hit).length;
    events += total;
  }
  assert.equal(Math.round((100 * hits) / events), 36);
});

test("dominantColors orders by share, repeats, and handles flat images", () => {
  const paint = (...runs: [number, number[]][]) =>
    new Uint8ClampedArray(
      runs.flatMap(([n, rgba]) => Array.from({ length: n }, () => rgba).flat()),
    );

  const image = paint(
    [70, [255, 0, 0, 255]],
    [30, [0, 0, 255, 255]],
    [50, [0, 255, 0, 0]],
  );
  assert.deepEqual(dominantColors(image), [
    { hex: "#ff0000", share: 0.7 },
    { hex: "#0000ff", share: 0.3 },
  ]);
  assert.deepEqual(dominantColors(paint([10, [0, 0, 0, 0]])), []);
});

test("every recorded claim opens a page that exists and quotes it", () => {
  assert.ok(chats.some((chat) => chat.checks?.some((check) => !check.kept)));
  for (const chat of chats) {
    if (chat.type !== "answer") continue;
    const claims = claimsOf(chat.text);
    assert.deepEqual(
      claims.map((claim) => claim.source),
      chat.sources?.map((_, i) => i),
    );
    for (const source of chat.sources ?? []) {
      assert.ok(read(`../public${source.image}`).byteLength > 0);
      assert.ok(
        chat.checks?.some((c) => c.kept && c.quote.trim() === source.quote),
      );
    }
  }
});

test("verdict waits for every answer and refuses to force a tie", () => {
  assert.equal(verdict([5, 1, 1, 5, 1, null]), null);
  assert.equal(verdict([5, 1, 1, 5, 1, 2]), "Visual");
  assert.equal(verdict([3, 3, 3, 3, 3, 3]), "Inconclusive");
  assert.equal(scores([4, null, null, 5, null, null]).Visual, 4.5);
});
