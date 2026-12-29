# 4-MAN

A first-person shooter for the browser with three missions. You are Corporal Saradiyal, following Captain Lalith: first with the whole team through dense jungle to a hidden terrorist camp, then only the two of you into an abandoned town to rescue a hostage, and at last with the SF Riders, on motorcycles through a mountain jungle. The dialogue is in Sinhala, with Sinhala and English subtitles.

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

Open http://localhost:5188 and choose **New game**. For a production build: `npm run build`, then `npm run preview`.

## Controls

| Input | Action |
|---|---|
| W A S D, mouse | Move, look |
| Left / right mouse | Fire / aim |
| 1 / 2, or Q or mouse wheel | Rifle / silenced pistol. With the rocket launcher, Q and the wheel switch between it and the rifle |
| 3 | Rocket launcher, once Captain Lalith has handed it to you (mission 2) |
| R | Reload |
| Shift | Sprint |
| C | Crouch (toggle) |
| Ctrl | Lie down, on level open ground only (Ctrl, C, Space or sprint to get up) |
| Space | Jump |
| E (hold) | Take the documents, disable the radio, free the hostage, search bodies for ammunition (once each) |
| F | Get in the helicopter, at its open door, in the jeep, or back on the motorcycle |
| W S, A D, Space (on the motorcycle) | Faster, brake and reverse, steer, emergency brake. The mouse looks around |
| R (on the motorcycle) | Put it back on the road |
| Esc | Pause |

Browsers reserve Ctrl+W for closing the tab. The game goes fullscreen and asks the browser to pass the key through, which Chrome and Edge support. Elsewhere Ctrl+W may close the tab; lying down uses the same key.

## Menu and saved progress

**Continue** appears when there is a saved checkpoint. **New game** starts Mission 1. **Missions** starts any mission directly; all are always open. After Missions 1 and 2 the results screen counts down 12 seconds, then the next mission loads, shows its briefing and starts by itself. The browser hands over the mouse only after a click, so click once during the opening scene; if you don't, the game waits when the scene ends.

Every checkpoint is saved in the browser's local storage, one save at a time. It stays on that browser and computer, and clearing the site's data removes it. Only one mission's map is loaded at a time, so changing mission reloads the page and shows a briefing. The code is in [src/state/save.ts](src/state/save.ts).

## Mission 1: Silent Arrival

Insertion, jungle trek, two guards at the stream, a small camp at the old storehouse, two more guards, the ridge above the main camp, the main camp, recover the records, extraction, hold the landing zone, get in the helicopter. Each stage is a checkpoint. The guards before each camp and everyone in the small camp must be taken down before the team moves on. Before each camp the team gets behind cover and Captain Lalith explains the plan: until he has finished (Space skips) nobody can fire and no enemy notices you. At the camp the captain leads you round the quiet left side, then covers you while you go to the hut. If you head for the right side instead, he follows your choice: quicker and louder. If shooting starts, he pushes towards the hut. Disabling the radio in the hut prevents reinforcements.

An enemy who fires from more than 25 m away, or from behind leaves, gets a red outline while he is shooting. It does not show through walls or tree trunks.

### Ammunition

Stand next to a fallen enemy and hold E to search him: 30 rifle rounds and 8 pistol rounds (60 rifle rounds from a heavy gunner), once per body. The menu and the first kill both remind you.

### Going quietly

The pistol is silenced: enemies do not hear it beyond a few metres, and one hit in the head or body kills an ordinary man who has not noticed you. A dead man in plain view gives you away: whoever sees the body shouts, and every man nearby hunts for you for about 45 seconds. They guess your direction from the shot, so move away after a kill. If they find nothing they walk back to their posts. At the small camp the team stays in cover while you hold the pistol, and attacks once somebody notices or you take out the rifle. The five closed tents in the main camp block both sight and bullets.

Spotted deer and hares live beside the trail. They run from people and gunfire and never affect the mission.

### The ending

The mission opens with a live scene of about 40 seconds: two relaxed guards on patrol, two shots, then the four men rise from the bushes and step out from behind trees, and Captain Lalith's briefing. Space skips all of it. The main menu shows the four men and plays the theme music, which starts at the first click or key press because browsers do not allow sound before that. Settings has a switch for the menu music.

At the landing zone Captain Lalith calls the helicopter. You hold the clearing for 90 seconds against attacks from the west, north and south, then run to the open door and press F. The closing scene is played live in the game, not as a video, and Space skips it. Timing, flight path and camera shots are in [src/mission/Extraction.ts](src/mission/Extraction.ts); the attacks are the `WAVES` list in [src/mission/Mission.ts](src/mission/Mission.ts).

## Mission 2: The Old School

Captain Lalith and Saradiyal arrive by jeep while Lalith explains the task: Doctor Nimal is held in the old school. Then: walk to the town, two guards at its edge, the main street with a man on a balcony, a scene in which you overhear two guards, the market square, the school, the rescue, the way back to the jungle road, the jeep, the bikes and the armoured car.

- While the captain leads you forward nobody notices the team, unless you fire or run ahead of him.
- **Inside the school** use the silenced pistol. If a guard notices you, you have 30 seconds: silence everyone who knows, or reach the doctor, or the mission fails.
- **The doctor** follows you out and has his own health bar. He recovers when he is not under fire.
- **In the jeep** you stand in the back. Shooting a bike's driver stops the bike. C ducks and makes you harder to hit.
- **The armoured car** ignores bullets and takes four rockets. It swerves and fires long bursts, so duck between shots. Two pairs of bikes join it, and the mission ends only when all of them are stopped as well: switch to the rifle (1) for them and back to the launcher (3). Lalith hands over more when you run out.

The stages are in [src/mission/stages2.ts](src/mission/stages2.ts), the events in [src/mission/Mission2.ts](src/mission/Mission2.ts), the vehicles' behaviour in [src/mission/Convoy.ts](src/mission/Convoy.ts) and the map in [src/world/town.ts](src/world/town.ts). In development, `?m=2` in the address opens this mission directly.

## Mission 3: Iron Riders

Operation Rana. Saradiyal joins the SF Riders: four different motorcycles, each with a rider and a soldier behind him. You sit behind Rider 4.

1. **Assignment** and **convoy**: two scenes, at the base and on the road.
2. **Patrol**: look around and shoot from the back seat. C ducks behind the rider.
3. **Roadblock**: the four machines swing across the road and everyone gets off and fights from behind them. When the road is clear, press F at your motorcycle to get back on. You ride on with enemy bikes behind you.
4. **Ambush**: a scene in which three motorcycles are lost, one to a rocket, one to a burst tyre and one to a felled palm. Rider 4 is hit. Then you hold off the attack from behind the last machine.
5. **Last ride**: you change seats and drive about 500 m through a stream, round logs and rocks and up the mountain road, with enemies beside and behind you.
6. **Extraction**: the helicopter covers the climb, lands in the clearing and takes both men aboard.

7. **The sky fight**: on the way home you kneel at the machine gun in the helicopter's left door. A gunship attacks with guns and missiles, then a truck with twin anti-aircraft guns opens fire from a clearing. When both are destroyed, a bigger armoured gunship arrives: its engine, under the rotor, is the weak point, and below half strength it fires missiles in pairs. When it is beaten, a scene shows it crash in the clearing and the helicopter race for the camp.

In the sky fight, hold the fire button, aim with the right button, change the belt with R (it also changes by itself when empty) and drop flares with F. Missiles can be shot down too. The helicopter has its own health bar, and the mission fails when it is empty. Each enemy destroyed repairs some of the damage. If you lose to the armoured gunship, you start again from its arrival.

Every playable part is a checkpoint, and Space skips the scenes. Nobody on the team can be killed: the other crews crawl clear, cover you, and are collected later.

| Part | Code |
|---|---|
| Order of the stages | [src/mission/stages3.ts](src/mission/stages3.ts) |
| Scenes, enemies, camera shots | [src/mission/Mission3.ts](src/mission/Mission3.ts) |
| Taking cover behind the motorcycles | [src/mission/Cover.ts](src/mission/Cover.ts) |
| Formation, crews, chase camera | [src/mission/Riders.ts](src/mission/Riders.ts) |
| Motorcycle physics | [src/player/BikeDrive.ts](src/player/BikeDrive.ts) |
| The four motorcycles | [src/world/warbikes.ts](src/world/warbikes.ts) |
| The three losses | [src/mission/Wrecks.ts](src/mission/Wrecks.ts) |
| Helicopter and rescue | [src/mission/Rescue.ts](src/mission/Rescue.ts) |
| Sky fight: gunships, missiles, flares, difficulty numbers (`SKY`) | [src/mission/SkyFight.ts](src/mission/SkyFight.ts) |
| Gunships, anti-aircraft truck, door gun | [src/world/Gunship.ts](src/world/Gunship.ts), [src/world/flak.ts](src/world/flak.ts), [src/weapons/doorgun.ts](src/weapons/doorgun.ts) |
| Road, clearings, obstacles | [src/world/trail.ts](src/world/trail.ts) |

In development, `?m=3` in the address opens this mission directly.

## Changing the dialogue

Every line is in [src/audio/lines.json](src/audio/lines.json): who says it, the Sinhala words and the English meaning. Editing the text changes the subtitles at once. To change the voice as well, either:

- run `npm run assets:voices` (setup in [docs/ASSETS.md](docs/ASSETS.md)), which speaks only the lines that changed, or
- put your own recording at `public/assets/voice/<id>.mp3`. Enemy shouts have one file per voice: `<id>_0.mp3`, `<id>_1.mp3`, `<id>_2.mp3`.

Lips follow the loudness of each recording ([src/characters/mouth.ts](src/characters/mouth.ts)), so a new recording needs no extra work.

Subtitles can be set to both languages, Sinhala only or English only in Settings.

## Performance

Average / slowest 1% frames per second, 1920 × 1080, RTX 3050 Ti Laptop GPU, full game running:

| Preset | Jungle | Stream | Overlook | Camp combat |
|---|---|---|---|---|
| High | 99 / 84 | 101 / 73 | 63 / 57 | 73 / 60 |
| Medium | 124 / 106 | 130 / 105 | 75 / 66 | 79 / 62 |
| Low | 159 / 130 | 169 / 129 | 93 / 82 | 94 / 67 |

Medium and Low were measured before the team was reduced to four.

Mission 2 on High: main street 105 / 87, market square fight 78 / 56, school 70 / 53, bikes 81 / 62, armoured car 88 / 70.

On the laptop's built-in Intel graphics the same scene runs at about 8 fps on High and 20 on Low. Laptops with two GPUs often leave the browser on the built-in one; the main menu warns when that happens. To fix it, open Windows Settings > System > Display > Graphics, add your browser, choose High performance, and restart the browser.

Resolution drops automatically when the frame rate sags. Change the preset in Settings; it applies after a reload.

Mission 3 on High: patrol 74 / 41, roadblock 73 / 55, after the ambush 58 / 51, driving 64 / 40, mountain road 73 / 47, sky fight 75 / 53.

## Checks

| Command | What it does |
|---|---|
| `npm run check` | Type-check, unit tests and production build |
| `node scripts/opening.mjs [seconds ...]` | Pictures of the menu and the opening scene, in `test-output/` |
| `npm run assets:music` | Renders the menu theme from `scripts/assets/theme.ts` (needs the dev server) |
| `node scripts/camps.mjs` | Pictures of the small camp and both briefings, in `test-output/` |
| `node scripts/features.mjs` | Pictures of the pistol, lying down, the animals and the tents, in `test-output/` |
| `node scripts/ending.mjs [seconds ...]` | Pictures of the landing and every shot of the closing scene, in `test-output/` |
| `node scripts/play.mjs [name ...]` | Browser play-tests (needs `npm run dev` and Chrome) |
| `node scripts/lock.mjs` | Starts missions on the real page, with and without a click, and checks the mouse and full screen |
| `node scripts/shot.mjs a=tools/face.html "b=tools/face.html?v=jeep"` | Close-ups of the faces (`?open=1` opens the mouths) and of the jeep with its crew, in `test-output/` |
| `node scripts/prod.mjs` | Loads the production build and plays into the mission with real input |
| `node scripts/m2.mjs name=stage:seconds ...` | Pictures of mission 2 from any stage, in `test-output/` |
| `node scripts/m3.mjs name=stage:seconds,...` | Pictures of mission 3 from any stage, in `test-output/` |
| `node scripts/shot.mjs a=tools/bikes.html?no=1` | One of the four motorcycles with its crew (`no=1` to `4`), in `test-output/` |
| `node scripts/gait.mjs name [set=a] [set=b] [set=c]` | Film strips of walking, running, crouching and kneeling, with measured foot sliding, in `test-output/` |
| `node scripts/moves.mjs` | Pictures of the same movements in the game |
| `node scripts/perf-game.mjs [town or riders] high` | Frame rate with the full game running (`town` for mission 2, `riders` for mission 3); run it alone |

## Known limitations

- Gunshots come from one public-domain recording, varied per weapon. Footsteps, impacts and ambience are still synthesised. See [docs/ASSETS.md](docs/ASSETS.md).
- Voices are AI-generated Sinhala speech, not recorded actors. All of them are made from two male voices by changing pitch, pace and tone, and shouted lines sound calmer than a person would. The wording and pronunciation have not been checked by a Sinhala speaker.
- The three teammates share one base model and the enemies share another, told apart by clothing, face covering, gear, weapon and size.
- Hostiles notice you, not your squadmates, until fighting starts.
- Voices of the driver, the doctor and the SF Riders are made from the same two voices as the others.
- Mission 3's motorcycles, buildings and wrecks are modelled in code, and riders are posed on their seats by code instead of motion capture. The crashes follow fixed paths, so they look the same every time.
- Squadmates can be wounded but not killed, so the mission can always be finished.
- Loading takes about 15 seconds, most of it preparing shaders so they do not stall play.
- A single hitch of about 0.2 seconds can occur once per browser launch.
- Keyboard and mouse only.
