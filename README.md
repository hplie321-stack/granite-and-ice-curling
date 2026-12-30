[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125) [![rank](https://make.fun/badge/best-curling-game-20261228-2125/hplie321-stack/granite-and-ice-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125) [![reward](https://make.fun/badge/best-curling-game-20261228-2125/hplie321-stack/granite-and-ice-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

Entry for the [make.fun bounty](https://make.fun/bounty/best-curling-game-20261228-2125). Play: https://hplie321-stack.github.io/granite-and-ice-curling/game/?v=24

# Granite & Ice — Championship Curling (v24)

A complete, original, single-file curling game for desktop and mobile
browsers. You (red handles, RED) face an AI rival (teal/blue handles, BLU)
over **four ends** — Round Robin, Quarterfinal, Semifinal, Final — on a
top-down championship sheet: hack, hog lines, guard zone, and the house
with its **four rings** (12ft blue, 8ft white, 4ft red, white button).
Manga cel shading, ink outlines, screentone and speed lines; an Edo
tournament atmosphere homage with no copied characters. No network, no
external assets — everything (ice texture, stones, sound) is generated
in code, so it works fully offline.

## Run

Open `game/index.html` in any browser — desktop or phone — or build a
distributable copy:

```sh
node main.ts        # copies game/ to out/game/, writes out/dossier.json
```

Showcase states (handy for screenshots): `index.html?demo=aim`,
`?demo=sweep`, `?demo=score`, `?demo=final`.

## How to play

| Action | Desktop | Touch (phone) |
| --- | --- | --- |
| Aim | Move the mouse (arrow keys for fine adjustment) | Drag a finger on the ice |
| Spin (curl) | **Q** left · **W** straight · **E** right (or click the chips) | Tap the 左弯 / 直线 / 右弯 buttons |
| Charge weight & deliver | Hold **Space** or mouse button, release to throw | Hold the red 按住蓄力 button, release to throw |
| Sweep | Scrub the mouse fast, or hold mouse / **Shift** / **S**, while your stone runs | Hold the 按住扫冰 button while your stone runs |
| Pause / restart / mute | **P** / **R** / **M** (or the buttons) | Buttons in the side panel |
| Continue after an end | **Enter** or the overlay button | Tap the overlay button |

Phones play in landscape; in portrait the whole stage rotates 90° so the
sheet stays wide — just turn the phone. Touch buttons are large
(52px+), disabled when it is not your turn, and a cancelled/interrupted
touch never throws by accident. End, final, and tutorial overlays are
fully opaque and swallow taps, so nothing behind them can be hit.

The dotted line predicts the stone's curling path and resting place at
the current weight; the tick on the weight meter marks draw weight to
the button (55–75% draws into the house, 75–84% is takeout weight,
85%+ runs through). Sweeping genuinely changes the physics: it lowers
friction and straightens the curl, leaving a glossy teal-and-white
brush trail on the ice — sweep a light draw home, or lay off and let
the stone bite.

## Tutorial, rules, and easy mode

- **新手教程 (Tutorial)** — a 12-step in-game walkthrough: aim, curl,
  charge, sweep, scoring, then the full rules (turn order, hammer,
  scoring, hog/back lines, sweeping, match format, tactics).
- **完整规则 (Full rules)** — jumps straight to the rules section.
- **简单模式 (Easy mode)** — the charge meter fills more slowly so weight
  is easier to judge. It does not weaken the AI.

## Rules (simplified, self-consistent)

- Four ends, four stones per team per end, alternating throws.
- The **hammer** (last stone) starts with you. The team that scores
  gives the hammer up for the next end; a blank end keeps it. Tied
  after four ends? A deciding extra end is played.
- Only the team with the stone closest to the button scores — one
  point for each of its stones closer than the rival's best. Counting
  stones are ringed in gold on the end screen.
- A stone stopping short of the far hog line is hogged and removed;
  guards live between the hog line and the house. Stones leaving the
  sides or crossing the back line are removed.
- Stone-on-stone collisions are near-elastic with spin transfer, so
  takeouts, raises, and freezes all work.

## The AI rival

Four difficulties with wide gaps — **Rookie**, **Club** (default),
**Elite**, **Legend** (near-unbeatable line search, same physics, no cheating) — with shrinking aim/weight error and rising tactical sense:
the AI draws to the button, throws guards when it holds shot stone,
and attempts takeouts when you do. Its intended line is previewed
before each delivery.

## Structure

- `game/index.html` — the entire game: inline CSS + JS, Canvas
  rendering, WebAudio-synthesized sound (release whoosh, granite
  click, sweep brush, score chime), mutable.
- `main.ts` — Node entry point; copies `game/` to `out/game/` and
  writes `out/dossier.json` (claim/evidence lines) using only
  built-in `fs`.
- `screenshots/` — four 1600×1000 screens: aim, sweep brush trail,
  end score, and championship final.

## License

MIT — see `LICENSE`.

## v8 additions

- **Stronger AI, 4 levels** — Rookie / Club (default) / Elite / Legend. The AI
  simulates many candidate lines (draw, takeout, guard, freeze) with the same
  physics and plays the best it finds; difficulty controls search size,
  decision quality and execution error. Easy mode now only slows the charge
  meter, it no longer weakens the AI.
- **Fun modes** — Classic, Blitz (2 ends, double points), Chaos Ice (slippery,
  double curl), Bullseye (red-ring counting stones score 2), Guard War
  (surviving guards +1 each), Practice (unlimited throws; draw / takeout /
  guard / free drills with feedback and success stats).
- **Opponents** — AI, local 2-player hotseat, or online pairing over WebRTC
  (exchange pairing codes through any chat app; host is red). Web Bluetooth
  cannot do phone-to-phone play (browsers are BLE central-only), so it is not
  used. Some networks may need a TURN relay, not included.
- **Venues** — Edo tea house, Sapporo (slow ice, more curl), Milan Olympic
  arena (fast ice, less curl), Beijing (slightly fast), each with its own
  banner, boards and ice tint.
- **Events** — Edo Cup, World Championship, Olympics, Mixed Doubles
  (pre-positioned house + guard stones, no removal before the 4th delivered
  stone), Grand Slam. Real formats are longer (10 ends team, 8 mixed
  doubles); the game shortens matches but keeps the defining rules.
- Brush only animates while actually sweeping; intro card has a short
  stone-slide animation. Watch real curling — paid live:
  https://curlingchannel.tv (paid season pass); free:
  https://www.youtube.com/@WorldCurling (free highlights/replays) and
  https://worldcurling.org (free news/scores).

## v24 additions

- **Five genuinely different gameplay modes** on top of Classic / Blitz /
  Chaos Ice / Bullseye / Guard War / Practice:
  - **Clash （对撞战）** — red throws from the left, blue from the right, both
    at the central circle; knock rival stones out, circle stones score.
  - **Endgame Puzzles （残局解谜）** — preset losing positions, limited stones,
    clear-the-level targets.
  - **Obstacle Course （障碍赛道）** — wooden obstacles and narrow gates on
    the sheet; route around or thread the gates into the house.
  - **Clear the House （清台挑战）** — preset blue stones fill the house;
    limited red stones must knock them all out.
  - **Timed Streak （限时连投）** — 60 seconds of continuous deliveries,
    combo scoring, no waiting for AI turns.
- **Difficulty gaps widened** — Rookie is weak, Club is solid, Elite plays
  guards/freezes/takeouts, Legend searches the most lines with minimal
  execution error under identical physics.
- **Four distinct manga venues** (Edo tea house, Sapporo snow, Cortina
  Olympic arena, Beijing Ice Cube) with different sheet geometry, line
  markings, ice speed and curl entering physics and scoring. Official
  sheets are standardized; in-game size differences are a gameplay adaptation.
- Animated layered poster opening card, scrollable sidebar/poster card on
  desktop and phone, no text-selection copy popup, player stones never
  auto-release, brush moves only while sweeping.
- Screenshots for the new modes are in the submission package
  (`screenshots/1-clash.png` … `5-timed.png`).
