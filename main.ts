// Dave's Brain Replays 2019 in 4K — entry for make.fun.
// Writes one line of patch notes to /output/entry.txt.
//
// The line: Dave's brain keeps replaying his most embarrassing moment
// from 2019 at 2:47 a.m. — in 4K, with director's commentary.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beat 1 (the fix): the brain stops replaying the embarrassing moment.
// Beat 2 (the turn): it happens at 2:47 a.m., when Dave needs sleep most.
// Beat 3 (the closer): the replay is in 4K, with director's commentary.
// Specificity kit: a name (Dave), numbers (2019, 2:47 a.m., 4K), and a
// concrete scene everyone recognises — lying awake while your own brain
// reruns the worst moment of your life, now with deluxe extras.
const PATCH_NOTE =
  "v2.1.0: fixed a bug where Dave's brain replayed his most embarrassing moment from 2019 at 2:47 a.m., in 4K, with director's commentary.";

// The line is 135 characters: inside the 160-character gate, long
// enough for three beats, short enough to win the smaller-text tie-break.
// The gate allows one line of 1-160 characters, UTF-8, no newline. Fail
// loudly instead of shipping a line the scorer would refuse.
function buildEntry(): string {
  const line = PATCH_NOTE.trim();
  if (line.length === 0 || line.length > 160 || line.includes("\n")) {
    throw new Error(`entry must be one line of 1-160 characters, got ${line.length}`);
  }
  return line;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), buildEntry(), "utf8");
