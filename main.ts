import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm at 3%, so choose wisely: your boarding pass, or one last look at that photo of soup you swore you'd cook.";
if (line.length > 140 || line.includes("\n")) throw new Error("invalid entry");
const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
console.log(line);
console.log(line.length + "/140");
