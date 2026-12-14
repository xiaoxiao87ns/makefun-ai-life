import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Final line for "One Line, Real Laughs: Life With AI Assistants" (v2, tightened from v1):
// v1 was "I asked my AI assistant to proofread my breakup text, and it offered
// three tones: ..."; v2 drops the framing clause so the three-tones list and
// the punchline ("let him find out from the group chat") arrive sooner.
// See docs/candidates.md for the full comparison.
const LINE =
  "My AI assistant proofread my breakup text and offered three tones: kind, firm, and 'let him find out from the group chat.'";

function assertValid(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`Line must be 1-140 characters, got ${line.length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be all whitespace.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Line must be a single line.");
  }
}

assertValid(LINE);

const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, "output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${outPath} (${LINE.length} characters)`);
