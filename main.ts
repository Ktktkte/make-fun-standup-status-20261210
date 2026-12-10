import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The standup status lives next to this script, so resolve it relative to
// the script file itself — never relative to the working directory.
function loadStatus(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(scriptDir, "entry.txt"), "utf8").trim();
}

function saveStatus(status: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) return;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "standup-status.txt"), status + "\n");
}

function main(): void {
  const status = loadStatus();
  console.log(status);
  saveStatus(status);
}

main();
