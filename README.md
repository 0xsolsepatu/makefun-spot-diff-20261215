# Twin Lanterns — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/0xsolsepatu/makefun-spot-diff-20261215/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/0xsolsepatu/makefun-spot-diff-20261215/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun bounty "Make the best spot the difference game"](https://make.fun/c/best-spot-the-difference-game-20261215-0400).
Two near-identical hand-drawn pictures sit side by side; click a difference
on either picture to light its marker, and watch the remaining counter fall.

## The three scenes

- **Harbor Dawn** (Easy, 7 differences) — a fishing boat, a lighthouse and
  one jumping fish at sunrise.
- **Night Market** (Medium, 9 differences) — lantern stalls, a roof cat and
  a vendor who may or may not be wearing a hat.
- **Observatory Garden** (Hard, 11 differences) — a telescope dome, an owl,
  a fountain and a ringed planet at twilight.

Every scene is painted in code on a canvas — no image files, no network
requests, no libraries. Sounds are small synthesized chimes.

## How to play

- **Mouse:** click a difference on either picture. Found differences get a
  glowing ring on both pictures; a wrong click costs 5 seconds and 30 points.
- **Keyboard:** arrow keys move the dashed ring, Enter or Space marks,
  H spends a hint, 1/2/3 switch scene, R restarts.
- **Hints:** three per scene; a golden ring circles one remaining difference.
- **Scoring:** 100 points per find plus a combo bonus for streaks, and a
  time bonus for finishing with seconds to spare. Each scene is timed, and
  the time bar turns red in the last 30 seconds.

## Run it

Serve the `game/` folder with any static server, or from this repository:

```sh
node serve.ts
# then open http://localhost:8080/
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory (`/output`, or `$MAKEFUN_OUTPUT_DIR`
outside the grader) and writes `dossier.json` with `buildDossier` from the
kit's `vendor/makefun-game.ts`, unchanged. The build is deterministic:
running it twice writes the same bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` + `game/style.css` — page shell and styling
- `game/src/levels.js` — scenes, time limits, difference coordinates
- `game/src/scene-harbor.js`, `scene-market.js`, `scene-garden.js` — the
  three painted scenes, each able to paint its altered twin
- `game/src/draw-helpers.js` — shared canvas shapes (lanterns, clouds, stars)
- `game/src/audio.js` — synthesized chimes, no audio files
- `game/src/main.js` — state, input, markers, timer, hints, scoring
- `screenshots/` — four real renders of the game in a browser

## License

MIT — see [LICENSE](LICENSE).
