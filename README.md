# Eight Man: Mission 01, Silent Arrival

A single-mission first-person shooter for the browser. You are Operator 08, following Captain Dilan and six squadmates through dense jungle to a hidden camp.

## Run it

Needs Node 20.15 or newer and a desktop browser with hardware acceleration (tested in Chrome).

```
npm install
npm run dev
```

Open http://localhost:5188 and choose **Start mission**. For a production build: `npm run build`, then `npm run preview`.

## Controls

| Input | Action |
|---|---|
| W A S D, mouse | Move, look |
| Left / right mouse | Fire / aim |
| R | Reload |
| Shift | Sprint |
| Ctrl or C | Crouch (C toggles) |
| Space | Jump |
| E (hold) | Interact |
| Esc | Pause |

Browsers reserve Ctrl+W for closing the tab. The game goes fullscreen and asks the browser to pass the key through, which Chrome and Edge support. Elsewhere, crouch with C.

## The mission

Insertion, jungle trek, patrol, overlook, camp, recover the records, extraction. Each stage is a checkpoint. The left route into the camp suits stealth; the right is quicker and louder. Disabling the radio in the hut prevents reinforcements.

## Performance

Average / slowest 1% frames per second, 1920 × 1080, RTX 3050 Ti Laptop GPU, full game running:

| Preset | Jungle | Stream | Overlook | Camp combat |
|---|---|---|---|---|
| High | 90 / 76 | 96 / 83 | 60 / 54 | 69 / 47 |
| Medium | 124 / 106 | 130 / 105 | 75 / 66 | 79 / 62 |
| Low | 159 / 130 | 169 / 129 | 93 / 82 | 94 / 67 |

Resolution drops automatically when the frame rate sags. Change the preset in Settings; it applies after a reload.

## Checks

| Command | What it does |
|---|---|
| `npm run check` | Type-check, unit tests and production build |
| `node scripts/play.mjs [name ...]` | Browser play-tests (needs `npm run dev` and Chrome) |
| `node scripts/prod.mjs` | Loads the production build and plays into the mission with real input |
| `node scripts/perf-game.mjs high` | Frame rate with the full game running; run it alone |

## Known limitations

- All sound is synthesised placeholder audio, and dialogue is subtitles with a radio click. See [docs/ASSETS.md](docs/ASSETS.md).
- Every character shares one base model, told apart by gear, camouflage, weapon, size and name tag.
- Hostiles notice you, not your squadmates, until fighting starts.
- Squadmates can be wounded but not killed, so the mission can always be finished.
- Loading takes about 15 seconds, most of it preparing shaders so they do not stall play.
- A single hitch of about 0.2 seconds can occur once per browser launch.
- Keyboard and mouse only.
