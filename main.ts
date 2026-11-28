// make.fun "One Word for Your Wi-Fi" (program/v1) — entry: Ghosting
import { mkdir, writeFile } from "node:fs/promises";

// "Ghosting" captures Wi-Fi that vanishes without warning, like being ghosted.
// It is funny at once, true to home Wi-Fi, fresh as a network name, and works as a standalone word.
const entry = "Ghosting";

// The competition gate requires 1–20 characters, a single line, and at least one non-whitespace character.
if (entry.length < 1 || entry.length > 20 || /[\r\n]/.test(entry) || !/\S/.test(entry)) {
  throw new Error("Entry must be 1–20 characters, a single line, and not only whitespace");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", entry, { encoding: "utf8" });
