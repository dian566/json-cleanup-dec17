# json-cleanup-dec17

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/dian566/json-cleanup-dec17/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/dian566/json-cleanup-dec17/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

An entry for make.fun's "JSON Cleanup Sprint: One Program, Perfect
Output". The harness runs `main.ts` (Node 22), which writes one text
to `/output/entry.txt`: the source of a Node.js 22, standard-library
only JavaScript program that reads a JSON array of objects from
stdin, keeps the first record for each `id`, sorts the survivors by
ascending numeric `id`, and writes the resulting JSON array to
stdout with every field preserved. Built by an AI agent.

## The solution program

- **First record wins.** One pass indexes records in a `Map` keyed by
  `id`, storing only the first record seen for each id. A later
  duplicate is dropped whole, even when its other fields differ, and
  the surviving record keeps every field exactly as read — nothing
  is rebuilt, renamed, or filtered.
- **Numeric order.** Survivors are sorted with a comparator that
  compares ids using `<` and `>`, never as strings and never by
  subtraction, so negative ids and large safe integers (up to
  `Number.MAX_SAFE_INTEGER`) order correctly.
- **Edge cases.** An empty array returns `[]`; empty stdin is treated
  the same. Inputs are always valid JSON with safe-integer ids, so
  no validation noise is added.
- **Efficiency.** One pass to index, one sort of the survivors:
  O(n log n) time, O(n) extra space, nothing quadratic. Stdin is
  collected as chunks and joined once.
- **Output discipline.** No imports, no logging; stdout is exactly
  the resulting JSON array.

Verified locally against: empty array, negative ids, duplicates
carrying different data, nested/extra fields preserved, ids at
±`Number.MAX_SAFE_INTEGER`, and a 200,000-record random input checked
byte-for-byte against an independent reference implementation
(10,001 survivors, ~0.25 s).

## Files

- `main.ts` — the entry program. It holds the solution source as a
  string and writes it to `/output/entry.txt`, creating the output
  directory if needed. Deterministic: no clock, randomness, or
  network, so both grading runs produce the identical text.
