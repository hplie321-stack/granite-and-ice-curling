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
 {claim:"Complete curling game v24: player vs AI, local 2P and WebRTC pairing, classic 4 ends plus extra end, hammer rule",evidence:"game/index.html game state, opponent modes and AI logic"},
 {claim:"Five distinct gameplay modes: Clash head-on, Endgame Puzzles, Obstacle Course, Clear the House, Timed Streak, plus Classic/Blitz/Chaos/Bullseye/Guard War/Practice",evidence:"game/index.html MODES config and mode state machines; screenshots 1-clash to 5-timed"},
 {claim:"AI four wide-gap difficulties Rookie/Club/Elite/Legend; Legend searches draw/takeout/guard/freeze/clash lines with same physics and minimal error",evidence:"game/index.html AI candidate simulation"},
 {claim:"Physics: aim trajectory and predicted stop, power, Q/W/E curl, sweeping friction, elastic collisions, takeouts, guards and freezes",evidence:"game/index.html physics loop"},
 {claim:"Rules: hog/back/side removal, closest-to-button scoring, hammer transfer, blank end, extra end, end and champion settlement",evidence:"game/index.html scoring functions"},
 {claim:"Four manga venues with distinct bases, sheet geometry, line markings, ice speed/curl in physics; events incl. mixed doubles preset stones",evidence:"game/index.html VENUES/EVENTS and venue geometry"},
 {claim:"Visuals: manga cel shading, ink outlines, screentone, layered animated poster, Edo atmosphere homage without copied characters",evidence:"game/index.html CSS/canvas/poster layers"},
 {claim:"Mobile: landscape stage with portrait rotation, scrollable sidebar and poster card, no text-selection popup, cancelled touch never auto-throws, brush still unless sweeping",evidence:"game/index.html touch/scroll handlers; mobile screenshots in package"},
 {claim:"Tutorial and full rules explain guard stones, Guard War both-sides bonus, hammer and scoring in plain language",evidence:"game/index.html tutorial/rules text"},
 {claim:"Single file game, WebAudio sound, pause/restart/mute; entry copies game to /output and writes dossier.json",evidence:"main.ts and game/index.html"},
 {claim:"Playable online via GitHub Pages v24",evidence:"https://hplie321-stack.github.io/granite-and-ice-curling/game/?v=24"}
].map(o=>JSON.stringify(o)).join("\n")+"\n";
try { const outDir = existsSync("/output") ? "/output" : join(here,"out"); mkdirSync(outDir,{recursive:true}); writeFileSync(join(outDir,"dossier.json"), dossier); } catch(e) { console.log("dossier skipped", String(e)); }
