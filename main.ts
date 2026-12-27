// Whitespace normalizer: collapse every run of spaces/tabs to one space
// and trim each line, without adding or removing newlines.
//
// The file is read as latin1 so every byte round-trips exactly; only the
// ASCII bytes for space, tab, and newline are ever matched or changed,
// so UTF-8 content passes through untouched. Two native regex passes do
// the work: first collapse runs, then remove the single space that can
// remain at either end of a line.
// Collapse space/tab runs and trim each line.
import { readFileSync } from "node:fs";

const text = readFileSync(process.argv[2], "latin1");
const normalized = text
  .replace(/[ \t]+/g, " ")
  .replace(/^ | (?=\r?\n|$)/gm, "");
process.stdout.write(normalized, "latin1"); // bytes round-trip
