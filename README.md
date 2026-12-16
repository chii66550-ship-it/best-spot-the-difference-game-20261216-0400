# Postcard Pairs

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounties/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chii66550-ship-it/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounties/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chii66550-ship-it/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounties/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game played on five illustrated postcards. Two cards
arrive from every trip — and somebody has retouched one of them. Ring every
difference before the par time runs out.

![Postcard Pairs](screenshots/1-harbor.jpg)

## The five postcards

1. **Harbor Market at Dawn** — easy, 8 differences
2. **Botanical Glasshouse** — gentle, 8 differences
3. **Night Train Platform** — medium, 8 differences
4. **Alpine Village Fair** — tricky, 9 differences
5. **Undersea Observatory** — expert, 10 differences

Every scene is painted procedurally on a canvas — no image assets, no
libraries, no network requests. The two panels of a pair are drawn by the
same code; the right-hand "retouched" card switches on its differences
(colour swaps, vanished cats, repainted signs, a clock that jumped ahead…).

## How to play

- **Mouse:** click either card where the pair disagrees. A correct click
  rings the difference on both cards with a numbered marker, particles and
  a chime that climbs as your combo grows. Wrong guesses cost 30 points.
- **Keyboard:** arrow keys move the reticle (Shift for bigger steps),
  Enter guesses, `H` hint, `R` restart, `P`/`Esc` pause, `M` menu,
  `1`–`5` choose a postcard, `N` next card after a win, `S` sound on/off.
- **Hints:** three per card. A hint pulses around a remaining difference
  but costs 50 points and 10 seconds.
- **Scoring:** 100 points per find plus a combo bonus, a time bonus for
  beating the par time, and up to three stars per card. Stars and best
  scores are kept in `localStorage`.

A showcase mode stages a card mid-game (used for the screenshots):
`?demo=<scene 1-5>,<found>,<seconds>` — e.g. `?demo=1,4,37` opens the
harbor card with four differences already ringed; append `,win` with all
differences found for the completion screen.

## Run it

Static files, no build step:

```sh
node serve.ts        # http://localhost:8080
```

or open `game/index.html` through any static file server.

## Layout

- `game/index.html` — page shell and canvas
- `game/src/main.js` — game state, HUD, input, overlays
- `game/src/scenes.js` — the five postcard scenes and their differences
- `game/src/draw.js` — shared painting helpers (people, lamps, signs…)
- `game/src/audio.js` — WebAudio synth for chimes and effects
- `main.ts` — hands the entry in: copies `game/` + `screenshots/` to
  `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged
- `screenshots/` — four real browser screenshots; the first is the cover

## License

MIT — see [LICENSE](LICENSE).
