# The Gilded Trick — Madame Vesper's Salon of Knives and Roses

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/nyaa-desu/makefun-card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/nyaa-desu/makefun-card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

An original open-hand lane-duel card game for the desktop browser: static files,
no network requests, keyboard + mouse, synthesized WebAudio sound (mutable).

![The Gilded Trick cover](screenshots/01-cover-title.jpg)
![Mid-duel table](screenshots/02-table-mid-duel.jpg)

## The salon in numbers

- **52 cards** in **4 houses** — Knives ♠, Roses ♥, Mirrors ♦, Thorns ♣ — every card
  showing a readable rank (A–K) and suit glyph
- **16 named court cards** (J/Q/K/A of each house), from Casimir the Smiling
  Cutpurse to Madame Vesper herself, each worth +1 prestige
- **5 rival duelists** with escalating AI, from Perrin the Page to Madame Vesper
- **3 lanes** with distinct effects: ⚔ Knife (highest single card +3),
  🌹 Rose (pairs +4), 🪞 Mirror (trump counts double)
- A **draft** (pick 1 of 3), a rotating **trump house**, a campaign ladder,
  a codex of courts, house rules, pause/restart, and win, loss and champion screens

## How to play

Draft one card to complete your hand of nine — hands are open, so read your
rival's cards and counter. Each round, commit one card to a lane; your rival
answers. After nine rounds the lanes resolve: take a lane for its points
(Knife 3, Rose 2, Mirror 2) plus up to +3 for a wide margin. Outscore each
duelist to climb the ladder; lose and you may rematch with a fresh shuffle.

Controls: click a card then a lane, or `1`–`9` + `Q`/`W`/`E`; arrow keys move
selection, `Enter` commits, `Esc` pauses, `M` mutes.

## Run it

Serve `game/` with any static file server and open `index.html`, or just open
the file in desktop Chrome. Deterministic scenes for screenshots and testing:
`?seed=7&screen=table`, `?seed=7&screen=draft`, `?seed=7&screen=victory`,
and `?autotest=1` plays a full duel and reports PASS/FAIL.

For the make.fun entry, `node main.ts` copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` via the vendored
`vendor/makefun-game.ts`.

## Layout

- `game/index.html` + `game/style.css` — gilded-salon presentation
- `game/src/data.js` — houses, sixteen courts, lanes, five rivals
- `game/src/engine.js` — seeded deck, lane scoring, rival AI, resolution
- `game/src/render.js` — card faces and screen fragments
- `game/src/audio.js` — synthesized sounds, no audio files
- `game/src/main.js` — screens, input, autotest, screenshot scenes
- `screenshots/` — four real browser renders; the first is the cover

MIT licensed. All names, art direction and sounds are original.
