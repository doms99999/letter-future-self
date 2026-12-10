import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Letter to Your Future Self: One Crypto Lesson (gate: 1-500 chars).
// Twelve letters built on distinct lessons entered a blind pairwise
// tournament judged in both label orders against the published brief:
// letter form first, then clarity, originality, emotional impact, craft.
// The screenshot letter won the bracket; a revision pass then tested
// variants, and the version with the concrete rule (sell your original
// stake back) beat every finalist in every game. The letter stays inside
// the 500-character gate.
const entryText =
  "Dear future me, Remember the screenshot. You took it at the top, sent it to everyone, and felt like a genius for exactly one week. The money was never really yours until it was in the bank, but the screenshot was forever. Next time something doubles, sell your original stake back and make the screenshot boring. Boring is the goal. Boring pays rent. Love, the version of you who learned this at full price.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText, "utf8");
