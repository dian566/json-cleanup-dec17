// Entry program for make.fun's "JSON Cleanup Sprint" bounty.
//
// The harness runs this file (Node 22) and the judge reads the single
// text it writes to /output/entry.txt. That text is the solution
// program itself: a Node.js 22, standard-library-only JavaScript
// program that reads a JSON array of objects from stdin, keeps the
// first record for each id, sorts the survivors by ascending numeric
// id, and writes the resulting JSON array to stdout with every field
// preserved.
//
// Design of the solution text, against the judge's criteria:
// - Correctness: a Map keyed by id records the first occurrence only,
//   so a later duplicate carrying different data is dropped whole and
//   the survivor keeps all of its fields untouched. The comparator
//   compares ids with < and > rather than subtracting, so negative
//   and large safe-integer ids order numerically, never as strings
//   and never through a rounded difference. An empty array (or empty
//   stdin) yields an empty array.
// - Efficiency: one pass over the records to index them by id, then a
//   single sort of the survivors: O(n log n) overall, O(n) extra
//   space, nothing quadratic on large inputs.
// - Clarity: readable names, one obvious structure, comments only
//   where the reason is not already plain from the code.
// - Output discipline: standard library only (in fact no imports at
//   all), nothing logged, and stdout is exactly the JSON array.

import { mkdirSync, writeFileSync } from "node:fs";

const solution = `// Keep the first record per id, then sort survivors by numeric id.
const chunks = [];
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const input = chunks.join("");
  const records = input.trim() === "" ? [] : JSON.parse(input);

  // One pass: index the first record per id. Later duplicates are
  // dropped whole, even if their other fields differ; survivors
  // keep every field exactly as read.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }

  // Compare ids with < and >, never as strings or by subtraction,
  // so negatives and large safe integers order numerically.
  const cleaned = [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
  );

  process.stdout.write(JSON.stringify(cleaned));
});
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", solution, "utf8");
