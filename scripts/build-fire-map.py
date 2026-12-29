"""Build the KarhutlaGuard map files from the model's 2025 test predictions.

Run by hand when the predictions change; the outputs are committed.

    pip install pyarrow
    python scripts/build-fire-map.py <predictions.parquet>

Writes, relative to the repository root:

    public/indonesia.svg       every grid cell as a dot, sized by 2025 escalations
    public/karhutla-2025.bin   the 100 highest-ranked cells of every day
    lib/fire-peak.json         the day with the most hits, for the first render

Row 0 of a grid id (`g_ROW_COL`) is the southern edge in this data.
"""

import json
import struct
import sys
from collections import Counter, defaultdict
from datetime import date, timedelta
from itertools import groupby
from pathlib import Path

import pyarrow.compute as pc
import pyarrow.parquet as pq

ROOT = Path(__file__).resolve().parent.parent
TOP = 100

table = pq.read_table(sys.argv[1], columns=["grid_id", "date", "y", "daily_rank"])


def cell(grid_id):
    return tuple(int(part) for part in grid_id.split("_")[1:])


cells = [cell(g) for g in pc.unique(table["grid_id"]).to_pylist()]
rows = max(r for r, _ in cells)
cols = max(c for _, c in cells)

events = table.filter(pc.equal(table["y"], 1))
per_cell = Counter(cell(g) for g in events["grid_id"].to_pylist())
per_day = Counter(d.date() for d in events["date"].to_pylist())

days = defaultdict(list)
top = table.filter(pc.less_equal(table["daily_rank"], TOP)).sort_by("daily_rank")
for g, d, y in zip(*(top[c].to_pylist() for c in ("grid_id", "date", "y"))):
    days[d.date()].append((*cell(g), y))

# The page quotes these two figures, so the data has to reproduce them.
hits = sum(y for marks in days.values() for *_, y in marks)
assert len(cells) == 14838, len(cells)
assert round(100 * hits / events.num_rows) == 36, hits / events.num_rows

ordered = sorted(days)
assert ordered == [ordered[0] + timedelta(i) for i in range(len(ordered))], "day gap"
assert ordered[0] == date(2025, 1, 1)
assert all(len(m) == TOP for m in days.values())
assert rows < 256 and cols < 512


def dots(wanted):
    """Cells as horizontal strokes; a "0 1" dash with round caps draws the dots."""
    out = []
    for r, group in groupby(sorted((rows - r, c) for r, c in wanted), lambda p: p[0]):
        run = []
        for _, c in [*group, (r, None)]:
            if run and c != run[-1] + 1 if c is not None else run:
                out.append(f"M{run[0]} {r}h{run[-1] - run[0]}.1")
                run = []
            if c is not None:
                run.append(c)
    return "".join(out)


def layer(low, high, width):
    chosen = [c for c in cells if low <= per_cell[c] <= high]
    return f'<path stroke-width="{width}" d="{dots(chosen)}"/>'


ink = layer(0, 0, 0.52) + layer(1, 2, 0.78) + layer(3, 9999, 1.05)
fire = layer(6, 11, 1.7) + layer(12, 29, 2.8) + layer(30, 9999, 4.6)
stroke = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-dasharray="0 1"'
(ROOT / "public/indonesia.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 {cols + 6} {rows + 6}">'
    f'<g id="ink" {stroke}>{ink}</g><g id="fire" {stroke}>{fire}</g></svg>\n',
    encoding="utf-8",
    newline="\n",
)

packed = bytearray()
for d in ordered:
    packed += struct.pack("<H", per_day[d])
    for r, c, y in days[d]:
        packed += bytes((rows - r, c & 255, c >> 8 | y << 1))
(ROOT / "public/karhutla-2025.bin").write_bytes(packed)

peak = max(ordered, key=lambda d: sum(y for *_, y in days[d]))
(ROOT / "lib/fire-peak.json").write_text(
    json.dumps(
        {
            "day": ordered.index(peak),
            "days": len(ordered),
            "events": per_day[peak],
            "marks": [[c, rows - r, y] for r, c, y in days[peak]],
        }
    )
    + "\n",
    encoding="utf-8",
    newline="\n",
)
print(peak, "viewBox", cols + 6, rows + 6)
print("fire cells", sum(v >= 6 for v in per_cell.values()))
print("median hits", sorted(sum(y for *_, y in days[d]) for d in ordered)[len(ordered) // 2])
