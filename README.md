# 4-MAN: Mission 01, Silent Arrival

A single-mission first-person shooter for the browser. You are Corporal Saradiyal, following Captain Lalith through dense jungle to a hidden terrorist camp. The dialogue is in Sinhala, with Sinhala and English subtitles.

| Team | Role |
|---|---|
| Captain Lalith | Leads the way in every stage |
| Sergeant Hakka | Scout and marksman; covers from the ridge |
| Sergeant Galta | Heavy support and demolitions |
| Corporal Saradiyal | You |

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

Insertion, jungle trek, patrol, overlook, camp, recover the records, extraction, hold the landing zone, get in the helicopter. Each stage is a checkpoint. At the camp the captain leads you round the quiet left side, then covers you while you go to the hut. If you head for the right side instead, he follows your choice: quicker and louder. If shooting starts, he pushes towards the hut. Disabling the radio in the hut prevents reinforcements.

### The ending

At the landing zone Captain Lalith calls the helicopter. You hold the clearing for 90 seconds against attacks from the west, north and south, then run to the open door. The closing scene is played live in the game, not as a video, and Space skips it. Timing, flight path and camera shots are in [src/mission/Extraction.ts](src/mission/Extraction.ts); the attacks are the `WAVES` list in [src/mission/Mission.ts](src/mission/Mission.ts).

## Changing the dialogue

Every line is in [src/audio/lines.json](src/audio/lines.json): who says it, the Sinhala words and the English meaning. Editing the text changes the subtitles at once. To change the voice as well, either:

- run `npm run assets:voices` (setup in [docs/ASSETS.md](docs/ASSETS.md)), which speaks only the lines that changed, or
- put your own recording at `public/assets/voice/<id>.mp3`. Enemy shouts have one file per voice: `<id>_0.mp3`, `<id>_1.mp3`, `<id>_2.mp3`.

Subtitles can be set to both languages, Sinhala only or English only in Settings.

## Performance

Average / slowest 1% frames per second, 1920 × 1080, RTX 3050 Ti Laptop GPU, full game running:

| Preset | Jungle | Stream | Overlook | Camp combat |
|---|---|---|---|---|
| High | 99 / 84 | 101 / 73 | 63 / 57 | 73 / 60 |
| Medium | 124 / 106 | 130 / 105 | 75 / 66 | 79 / 62 |
| Low | 159 / 130 | 169 / 129 | 93 / 82 | 94 / 67 |

Medium and Low were measured before the team was reduced to four.

On the laptop's built-in Intel graphics the same scene runs at about 8 fps on High and 20 on Low. Laptops with two GPUs often leave the browser on the built-in one; the main menu warns when that happens. To fix it, open Windows Settings > System > Display > Graphics, add your browser, choose High performance, and restart the browser.

Resolution drops automatically when the frame rate sags. Change the preset in Settings; it applies after a reload.

## Checks

| Command | What it does |
|---|---|
| `npm run check` | Type-check, unit tests and production build |
| `node scripts/ending.mjs [seconds ...]` | Pictures of the landing and every shot of the closing scene, in `test-output/` |
| `node scripts/play.mjs [name ...]` | Browser play-tests (needs `npm run dev` and Chrome) |
| `node scripts/prod.mjs` | Loads the production build and plays into the mission with real input |
| `node scripts/perf-game.mjs high` | Frame rate with the full game running; run it alone |

## Known limitations

- Gunshots come from one public-domain recording, varied per weapon. Footsteps, impacts and ambience are still synthesised. See [docs/ASSETS.md](docs/ASSETS.md).
- Voices are AI-generated Sinhala speech, not recorded actors. All eight voices are made from two male voices by changing pitch, pace and tone, and shouted lines sound calmer than a person would. The wording and pronunciation have not been checked by a Sinhala speaker.
- The three teammates share one base model and the enemies share another, told apart by clothing, face covering, gear, weapon and size.
- Hostiles notice you, not your squadmates, until fighting starts.
- Squadmates can be wounded but not killed, so the mission can always be finished.
- Loading takes about 15 seconds, most of it preparing shaders so they do not stall play.
- A single hitch of about 0.2 seconds can occur once per browser launch.
- Keyboard and mouse only.
