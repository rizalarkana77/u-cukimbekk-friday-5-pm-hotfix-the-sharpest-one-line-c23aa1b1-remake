import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One commit subject, written the way a tired engineer would want to
// read it in the log: what broke, that it stopped, and why the hour
// matters. Imperative mood, no ticket noise, no exclamation mark.
const line =
  "fix(checkout): stop prod 500s; Friday 5pm, weekend intact";

if (line.length < 1 || line.length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${line.length}`);
}
if (line.includes("\n") || line.trim() !== line || line.includes("  ")) {
  throw new Error("entry must be one trimmed line, single-spaced");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
