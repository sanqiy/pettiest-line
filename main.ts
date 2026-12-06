import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My music app waited until I hit shuffle, then blasted the one song I'd skipped seventeen times — in a silent library.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry must not be empty");
  if (text.length > 140)
    throw new Error(`entry is ${text.length} characters, over the 140 limit`);
  if (text.trim() !== text) throw new Error("entry has leading or trailing whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(LINE);
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, LINE + "\n", "utf8");
