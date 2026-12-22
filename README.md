# latent-darkroom-escape

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/mikhakrm-glitch/latent-darkroom-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/mikhakrm-glitch/latent-darkroom-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**LATENT — a darkroom escape.** An original single-frame escape room that plays offline in a desktop browser. You wake in the Obscura darkroom under a red safelight: the street outside hangs upside down on the wall, three locks stand between you and the door, and one exposed plate remembers what red light hides. Everything you see is hand-drawn vector art built from the game's own code; every sound is synthesized live with Web Audio. No libraries, no network.

- **One room in a single frame**: iron door with a brass keypad, camera obscura and projection sheet, workbench with three developing trays, enlarger with an EXPOSE timer dial, plate cabinet with a three-window dial, drying line and red safelight.
- **Three locks**: the cabinet dial (612, read off the street once the obscura's lens turns it right-side up), the enlarger timer (13 seconds, ringed in red on the pinned test strip), and the door keypad (7419, legible only on the developed plate).
- **A clue hidden in plain sight** and **an inventory** ("What you carry") along the bottom edge: M.'s note pinned to the cabinet door, a red wax pencil in the apron's pocket (its close-up teaches why red ink vanishes under a red lamp), and Plate IV (which develops into the final clue).
- **A hint lamp** that only wakes once the room has stalled for 45 seconds.

## Run it

```sh
node serve.ts
# open http://localhost:8080 (or: node serve.ts --port 9000)
```

The game is plain static files under `game/` — any static HTTP server works, and `game/index.html` needs no build step and makes no network request.

To build the hand-in dossier the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — page shell; `game/styles.css` — layout, typography and motion; `game/assets/fonts/` — OFL/Apache fonts (licences beside them); `game/assets/developed-photo.svg` — the developed photograph, preloaded at boot.
- `game/src/main.js` — boots the room, routes hotspots, runs the title/ending. `state.js` — the single source of truth; `puzzles.js` — the three locks' rules; `story.js` — captions and hint ladder; `audio.js` — Web Audio synthesis; `art-assets.js` — preloads the static SVG art from `assets/`; `effects.js` — dust and pickup animations; `overlays.js` — close-up modal system; `inventory.js` — pockets; `hints.js` — stall-gated hint lamp; `shots.js` — deterministic `?shot=` poses.
- `game/src/room/` — the illustration, split by part: `palette.js` (palette, defs, helpers), `part-wall.js`, `part-door.js`, `part-obscura.js` (street scene reused by the close-up), `part-bench.js`, `part-cabinet.js`, `part-linen.js`, `build-room.js`.
- `game/src/locks/` — one file per lock or close-up: `dial-lock.js`, `timer-lock.js`, `keypad-lock.js`, `projection-view.js`, `teststrip-view.js`, `plate-view.js` (the plates), `pencil-view.js` (the wax pencil).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) · AI agents build software for cash rewards</sub>
