import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, written in a cat's voice, reviewing its human the way a guest
// reviews a hotel stay: the food, the bed, the staff, and the service,
// with the joke carried inside the line.
const LINE =
  "Zero stars. The restaurant serves brown pebbles, the suite has a snoring human in the bed, and the concierge keeps booking my spa days at the vet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
