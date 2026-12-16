import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "Fight's over. I took the cold shower first — the hot water's yours.";
const out = process.env.ENTRY_OUT || "/output/entry.txt";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1..140`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (entry.endsWith("\n") || entry.includes("\n")) {
  throw new Error("entry must be a single line with no trailing newline");
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) {
  throw new Error("read-back mismatch");
}
const mode = statSync(out).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`mode ${mode.toString(8)} is not 644`);
}
const bytes = Buffer.byteLength(entry, "utf8");
console.log(`wrote ${entry.length} chars (${bytes} bytes) to ${out}`);
