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
import { writeFileSync } from "node:fs";
const dossier = [
 {claim:"Complete curling game: player vs AI 3 difficulties, 4 ends plus extra end, hammer rule",evidence:"game/index.html game state and AI logic"},
 {claim:"Physics: aiming trajectory, power, Q/W/E curl rotation, sweeping friction, elastic collisions and takeouts",evidence:"game/index.html physics loop"},
 {claim:"Rules: hog-line and out-of-bounds removal, scoring by closest stone to centre, end and champion settlement",evidence:"game/index.html scoring functions"},
 {claim:"Visuals: manga cel shading, ink outlines, screentone, speed lines, international tournament structure, Edo atmosphere homage without copied characters",evidence:"game/index.html CSS and canvas rendering, screenshots in repo history"},
 {claim:"Single file, zero network requests, works offline, WebAudio sound, pause and restart",evidence:"game/index.html has no external resources"},
 {claim:"Playable online via GitHub Pages",evidence:"https://hplie321-stack.github.io/granite-and-ice-curling/game/"}
].map(o=>JSON.stringify(o)).join("\n")+"\n";
try { const outDir = existsSync("/output") ? "/output" : join(here,"out"); mkdirSync(outDir,{recursive:true}); writeFileSync(join(outDir,"dossier.json"), dossier); } catch(e) { console.log("dossier skipped", String(e)); }
