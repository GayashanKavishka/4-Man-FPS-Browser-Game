# 4-MAN

A first-person shooter for the browser with four missions. You are Corporal Saradiyal, following Captain Lalith: first with the whole team through dense jungle to a hidden terrorist camp, then only the two of you into an abandoned town to rescue a hostage, then with the SF Riders, on motorcycles through a mountain jungle, and at last with the whole team again, over the open sea onto a weapons ship. The dialogue is in Sinhala, with Sinhala and English subtitles.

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
| 4 | Enemy rifle, when you have taken one (hold G at a fallen enemy) |
| 3 | Rocket launcher, once Captain Lalith has handed it to you (mission 2) |
| R | Reload |
| Shift | Sprint |
| C | Crouch (toggle) |
| Ctrl | Lie down, on level open ground only (Ctrl, C, Space or sprint to get up) |
| Space | Jump |
| T (hold) | Aim a grenade and see where it will land; let go to throw. A short press throws straight away (mission 4, three grenades) |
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

Hold G instead to take his rifle. It goes into slot 4 beside your own weapons: 30 rounds loaded and 30 spare, slower than the carbine, more recoil, more damage, open sights. While you have it, every body you search also gives 30 rounds for it (60 from a heavy gunner). It is kept at checkpoints, but not carried into the next mission.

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
3. **Enemy camp**: tents, a watchtower, a fuel store and an ammunition store around the road. The four machines swing across the road and everyone gets off and fights from behind them. When the enemies are down, blow up both stores: shoot them from a distance, or stand beside them and hold E, then get away within five seconds. The tents burn with them. If you do nothing for about 40 seconds, the riders shoot at the stores themselves. Then press F at your motorcycle to get back on. You ride on with enemy bikes behind you.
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

## Mission 4: Deep Water

A ship in the middle of the sea supplies the enemy with weapons. All four men cross the water in one small boat to sink it.

1. **Across the sea**: a scene in the boat. Lalith explains the job, until Hakka sees enemy boats ahead.
2. **Boat fight**: you are on the machine gun in the bow while Lalith steers. Five boats come in three groups: two, two, and a gunboat with rockets. Shoot the men or the engine, shoot rockets out of the air, duck with C. The gunboat comes last. It is beaten when its health bar is empty; if its whole crew falls first, its fuel catches fire and burns the rest of the bar down. Either way a short scene shows it blow up and sink. Your boat has its own health bar, and the mission fails when it is empty.
3. **Boarding**: a scene in which the team climbs the ship's ladder.
   You carry **three grenades** for the whole ship (T). One can hit several men standing together: it reaches 8 metres, and crates and walls stop nearly half of it. It also hurts you if you stand too close.
4. **Main deck**, then the **hold** below it, where you set the first charge beside the weapons.
5. **After deck**, with men firing from the higher decks, then the **engine room**, for the second charge.
6. **Bridge**, on the top deck, for the third charge. Hold E to set a charge once the enemies around it are down.
7. **Escape**: the charges go off 90 seconds after the third is set. Go back along the ship, past the last enemies, and hold E at the gate in the rail to climb down to the boat, or simply jump over the side beside it.
8. **Withdrawal**: a scene in which the ship explodes, burns and sinks behind you, until Galta sees boats ahead.
9. **Surrounded**: eight small boats attack from every side. When half of them are gone, or after 75 seconds, a helicopter joins them.
10. **Helicopter**: a boss fight with its own health bar. You shoot at the helicopter while the others take the boats, whose bullets now hurt you and your boat much less. Its engine, under the rotor, takes double damage. Duck from its rockets or shoot them down.
11. **The end**: when a quarter of its health is left, a scene shows how the team loses the boat. Only Lalith comes up again, and the enemy leader opens the helicopter's door. The mission counts as passed, and the story is "to be continued".

Every playable part is a checkpoint, and Space skips the scenes. When you start a new part with little ammunition, your team hands you magazines. If you fall overboard, you climb back up at the checkpoint with less health.

| Part | Code |
|---|---|
| Order of the stages, seconds until the explosion (`FUSE`) | [src/mission/stages4.ts](src/mission/stages4.ts) |
| Scenes, enemy positions (`MEN`), charges | [src/mission/Mission4.ts](src/mission/Mission4.ts) |
| Boat fights and their difficulty numbers (`FIGHT`, `SWARM`) | [src/mission/SeaFight.ts](src/mission/SeaFight.ts) |
| Helicopter (`RAID`) and the enemy leader in it | [src/mission/Raider.ts](src/mission/Raider.ts) |
| Face and clothes of the enemy leader (`Villain`); his name in subtitles is in `RANKED` | [src/characters/looks.ts](src/characters/looks.ts), [src/characters/roster.ts](src/characters/roster.ts) |
| Fireballs, smoke, burning wreckage | [src/fx/Fx.ts](src/fx/Fx.ts), [src/fx/Debris.ts](src/fx/Debris.ts) |
| Grenades: number, fuse, reach, damage (`GRENADE`) | [src/fx/Grenades.ts](src/fx/Grenades.ts) |
| Plan of the ship: decks, stairs, cover, charges | [src/world/ship.ts](src/world/ship.ts) |
| Look of the ship | [src/world/shipBuild.ts](src/world/shipBuild.ts) |
| Boats, water | [src/world/boats.ts](src/world/boats.ts), [src/world/sea.ts](src/world/sea.ts) |

In development, `?m=4` in the address opens this mission directly.

## Changing the characters

Every man has an entry in [src/characters/looks.ts](src/characters/looks.ts): skin, hair, beard, moustache, face shape, hat, and the colours and camouflage of his uniform. Lalith wears a maroon beret, Hakka a near-black suit with an SF badge on both upper arms, a black bush hat and a scarf, Galta a black helmet and vest, the SF Riders of mission 3 (and Saradiyal while he rides with them) the same near-black suit and badge as Hakka, and Saradiyal otherwise a sand-coloured helmet and vest with goggles.

The four faces are in `FACES` at the top of that file, separate from the uniforms. To give one man another's face, swap the names in `LOOKS` (for example `man(FACES.galta, …)`).

With the development server running, `node scripts/look.mjs "a=squad.html?v=face&d=1&n=Lalith,Hakka"` takes a close-up picture into `test-output/a.png`.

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

Mission 3 on High: patrol 74 / 41, enemy camp 73 / 55, after the ambush 58 / 51, driving 64 / 40, mountain road 73 / 47, sky fight 75 / 53.

Mission 4 on High: boat fight 107 / 82, surrounded 82 / 59, helicopter 76 / 62, main deck 65 / 37, bow 59 / 21, hold 91 / 59, after deck 99 / 77, engine room 101 / 73, bridge 85 / 48.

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
| `node scripts/perf-game.mjs [town, riders or ship] high` | Frame rate with the full game running (`town` for mission 2, `riders` for mission 3, `ship` for mission 4); run it alone |

## Known limitations

- Gunshots come from one public-domain recording, varied per weapon. Footsteps, impacts and ambience are still synthesised. See [docs/ASSETS.md](docs/ASSETS.md).
- Voices are AI-generated Sinhala speech, not recorded actors. All of them are made from two male voices by changing pitch, pace and tone, and shouted lines sound calmer than a person would. The wording and pronunciation have not been checked by a Sinhala speaker.
- The three teammates share one base model and the enemies share another, told apart by clothing, face covering, gear, weapon and size.
- Hostiles notice you, not your squadmates, until fighting starts.
- Voices of the driver, the doctor and the SF Riders are made from the same two voices as the others.
- Mission 3's motorcycles, buildings and wrecks are modelled in code, and riders are posed on their seats by code instead of motion capture. The crashes follow fixed paths, so they look the same every time.
- Mission 4's ship, boats and sea are modelled in code. Each place on the ship has one floor, so its decks are stepped and you cannot walk under a higher deck.
- Squadmates can be wounded but not killed, so the mission can always be finished.
- Loading takes about 15 seconds, most of it preparing shaders so they do not stall play.
- A single hitch of about 0.2 seconds can occur once per browser launch.
- Keyboard and mouse only.
