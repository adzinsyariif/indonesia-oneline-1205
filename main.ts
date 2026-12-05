import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Indonesia tastes like Padang rendang: beef simmered eight hours in coconut and chili, so good your first bite extends the trip.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");

// Keep script-relative resolution available for any future shipped files.
void fileURLToPath(import.meta.url);
