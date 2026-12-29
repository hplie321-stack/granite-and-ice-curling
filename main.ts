// Granite & Ice — entry point.
import { cpSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here: string = dirname(fileURLToPath(import.meta.url));
const src: string = join(here, "game");
const dest: string = existsSync("/output") ? "/output/game" : join(here, "out", "game");
if (!existsSync(join(src, "index.html"))) { console.error("game/index.html not found"); process.exit(1); }
try { mkdirSync(dest, { recursive: true }); cpSync(src, dest, { recursive: true }); } catch (e) { console.log("copy skipped:", String(e)); }
console.log("Granite & Ice — Championship Curling");
console.log("Built static game to: " + dest);
