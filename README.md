[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/hplie321-stack/granite-and-ice-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/hplie321-stack/granite-and-ice-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

Entry for the [make.fun best curling game bounty](https://make.fun/bounty/best-curling-game-20261228-2125).

# Granite & Ice — Championship Curling

A complete, original, single-file curling game for the desktop browser.
You (ruby handles) face an AI rival (teal handles) over **four ends** on a
top-down championship sheet: hack, hog lines, guard zone, and the house
with its four rings and button. No network, no external assets — everything
(ice texture, stones, sound) is generated in code.

## Run

Open `game/index.html` in any desktop browser — it works fully offline —
or build a distributable copy:

```sh
node main.ts        # copies game/ to out/game/ and prints instructions
```

Showcase states (handy for screenshots): `index.html?demo=aim`,
`?demo=sweep`, `?demo=score`, `?demo=final`.

## How to play

| Action | Control |
| --- | --- |
| Aim | Move the mouse (↑ / ↓ for fine adjustment) |
| Charge weight & deliver | Hold **Space** or mouse button, release to throw |
| Spin (curl) | **Q** in-turn · **W** straight · **E** out-turn (or click the chips) |
| Sweep | Scrub the mouse fast, or hold **Shift** / **S**, while your stone runs |
| Pause / restart / mute | **P** / **R** / **M** (or the buttons) |
| Continue after an end | **Enter** or the overlay button |

The dotted line predicts the stone's curling path and resting place at the
current weight; the tick on the weight meter marks draw weight to the button.
Sweeping genuinely changes the physics: it lowers friction and straightens
the curl, leaving glossy brush marks on the ice — sweep a light draw home,
or lay off and let the stone bite.

## Rules (simplified, self-consistent)

- Four ends, four stones per team per end, alternating throws.
- The **hammer** (last stone) starts with you. The team that scores gives
  the hammer up for the next end; a blank end keeps it. Tied after four
  ends? A deciding extra end is played.
- Only the team with the stone closest to the button scores — one point
  for each of its stones closer than the rival's best. Counting stones are
  ringed in gold on the end screen.
- A stone stopping short of the far hog line is hogged and removed;
  guards live between the hog line and the house. Stones leaving the
  sides or crossing the back line are removed.
- Stone-on-stone collisions are near-elastic with spin transfer, so
  takeouts, raises, and freezes all work.

## The AI rival

Three difficulties — **Rookie**, **Club**, **Elite** — with shrinking
aim/weight error and rising tactical sense: the AI draws to the button,
throws guards when it holds shot stone, and attempts takeouts when you do.
Its intended line is previewed before each delivery.

## Structure

- `game/index.html` — the entire game: inline CSS + JS, Canvas rendering,
  WebAudio-synthesized sound (release whoosh, granite click, sweep brush,
  score chime), mutable.
- `main.ts` — Node entry point; copies `game/` to `out/game/` using only
  built-in `fs`.
- `screenshots/` — aim, sweep, end-score, and championship screens.

## License

MIT — see `LICENSE`.
