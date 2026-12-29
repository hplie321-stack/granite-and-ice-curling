// Granite & Ice — entry point.
// Copies the static game into out/game/ so it can be served or opened offline.
// Uses only Node built-ins; no third-party dependencies.
import { cpSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const src: string = join(here, "game");
const dest: string = join(here, "out", "game");

if (!existsSync(join(src, "index.html"))) {
  console.error("game/index.html not found next to main.ts — nothing to build.");
  process.exit(1);
}

mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });

console.log("Granite & Ice — Championship Curling");
console.log("Built static game to: " + dest);
console.log("Play it by opening out/game/index.html in a desktop browser (works fully offline),");
console.log("or serve the out/ folder with any static file server.");
console.log("Showcase states: index.html?demo=aim | ?demo=sweep | ?demo=score | ?demo=final");
