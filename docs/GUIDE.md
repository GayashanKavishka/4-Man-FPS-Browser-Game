# 4-MAN: full guide

Every mission step by step (with spoilers), where to change things in the code, performance, and the test commands. The short introduction is in the [README](../README.md).

A first-person shooter for the browser with six missions. You are Corporal Saradiyal, following Captain Lalith: first with the whole team through dense jungle to a hidden terrorist camp, then only the two of you into an abandoned town to rescue a hostage, then with the SF Riders, on motorcycles through a mountain jungle, then with the whole team again, over the open sea onto a weapons ship. In the fifth mission you are Captain Lalith himself, a prisoner with nothing but a knife. The sixth begins as Sergeant Hakka with a sniper rifle and goes on as Saradiyal; its second half changes between Saradiyal and Lalith, up to General Anil's missile. The dialogue is in Sinhala, with Sinhala and English subtitles.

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
| 1 / 2, or Q or mouse wheel | M4A1 carbine / silenced Glock 19. With the RPG-7, Q and the wheel switch between it and the M4A1 |
| 4 | AK-47, when you have taken one (hold G at a fallen enemy) |
| 3 | RPG-7, once Captain Lalith has handed it to you (mission 2) |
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
| F, Q, G (mission 5) | Take a guard down from behind; listen through the walls; take a body by the feet and drag it (walk backwards, or turn round and pull it behind you). See [Mission 5](#mission-5-the-captive) |
| Right button, wheel or Q, Shift (M110 sniper rifle, missions 2 and 6) | Telescope, 5x or 10x, hold your breath |
| W, S, Shift (on the ladder, mission 2) | Up, down, slide down |
| Esc | Pause |

Browsers reserve Ctrl+W for closing the tab. The game goes fullscreen when a mission starts (the button at the top right of every menu, or Settings, turns this on and off) and asks the browser to pass the key through, which Chrome and Edge support. Elsewhere Ctrl+W may close the tab; lying down uses the same key.

## Menu and saved progress

**Continue** appears when there is a saved checkpoint. **New game** starts Mission 1. **Missions** starts any mission directly; all are always open. After Missions 1 and 2 the results screen counts down 12 seconds, then the next mission loads, shows its briefing and starts by itself. The browser hands over the mouse only after a click, so click once during the opening scene; if you don't, the game waits when the scene ends.

Every checkpoint is saved in the browser's local storage, one save at a time. It stays on that browser and computer, and clearing the site's data removes it. Only one mission's map is loaded at a time, so changing mission reloads the page and shows a briefing (except in the middle of Mission 6). The code is in [src/state/save.ts](../src/state/save.ts).

## Difficulty, stars and advice

**New game** asks for Easy, Normal or Hard; Settings changes it at any time, also in the middle of a mission.

| | Easy | Normal | Hard |
|---|---|---|---|
| Damage you take | 60% | 100% | 125% |
| Men firing at you at the same time | one fewer (at least one) | 3 in Mission 1, otherwise 2 | one more |
| Seconds without a hit before you recover | 2.5 | 4 | 6 |
| How fast they notice you | 70% | 100% | 135% |
| Rifle rounds on a fallen enemy | 45 | 30 | 20 |
| Damage to the doctor, the helicopter and your boat | 70% | 100% | 125% |
| Rockets for the armoured car of Mission 2 | 3 | 4 | 4 |

On a vehicle there is no cover to choose, so Hard takes only 110% there and you recover after 4 seconds. Enemies can take the same and come in the same numbers on all three. After three failures at one checkpoint the game offers one step easier. The numbers are in [src/state/mode.ts](../src/state/mode.ts).

**Stars.** Each mission gives up to three: for headshots, for silence (or accuracy, in Missions 3 and 4), and for falling rarely. Mission 5 counts being seen, cameras and bodies, and the secret papers instead. A retry from a checkpoint is a new chance to stay unseen. The best result shows in the mission list. The rules are in [src/state/stars.ts](../src/state/stars.ts).

**Incoming fire.** A red arc shows where a hit came from and keeps pointing there while you turn; a thin white one shows shots that only just miss. After a death the screen gives one piece of advice that fits how it happened ([src/mission/hints.ts](../src/mission/hints.ts)).

## Mission 1: Silent Arrival

Insertion, jungle trek, two guards at the stream, a small camp at the old storehouse, two more guards, the ridge above the main camp, the main camp, recover the records, extraction, hold the landing zone, get in the helicopter. Each stage is a checkpoint. The guards before each camp and everyone in the small camp must be taken down before the team moves on. Before each camp the team gets behind cover and Captain Lalith explains the plan: until he has finished (Space skips) nobody can fire and no enemy notices you. At the camp the captain leads you round the quiet left side, then covers you while you go to the hut. If you head for the right side instead, he follows your choice: quicker and louder. If shooting starts, he pushes towards the hut. Disabling the radio in the hut prevents reinforcements.

Mission 1 also teaches the controls. A tip with its key appears only when it is needed (guards near, nearly empty, badly hit), goes away once you do it, and never comes for something you already do. Settings has a switch for it. The code is in [src/mission/tips.ts](../src/mission/tips.ts).

An enemy who fires from more than 25 m away, or from behind leaves, gets a red outline while he is shooting. It does not show through walls or tree trunks.

### Ammunition

Stand next to a fallen enemy and hold E to search him: 30 rifle rounds and 8 pistol rounds (60 rifle rounds from a heavy gunner), once per body. The menu and the first kill both remind you.

Hold G instead to take his rifle. It goes into slot 4 beside your own weapons: 30 rounds loaded and 30 spare, slower than the carbine, more recoil, more damage, open sights. While you have it, every body you search also gives 30 rounds for it (60 from a heavy gunner). It is kept at checkpoints, but not carried into the next mission.

### Going quietly

The pistol is silenced: enemies do not hear it beyond a few metres, and one hit in the head or body kills an ordinary man who has not noticed you. A dead man in plain view gives you away: whoever sees the body shouts, and every man nearby hunts for you for about 45 seconds. They guess your direction from the shot, so move away after a kill. If they find nothing they walk back to their posts. At the small camp the team stays in cover while you hold the pistol, and attacks once somebody notices or you take out the rifle. The five closed tents in the main camp block both sight and bullets.

Spotted deer and hares live beside the trail. They run from people and gunfire and never affect the mission.

### The ending

**New game** begins on a black screen, for about 50 seconds: one line of words, a short scene from Mission 6 (the four in the jeep, the armoured car behind them, and an explosion; it does not tell who set it off; filmed in the game itself, `public/assets/intro/flash.mp4`, with its sounds in `src/mission/flash.json`), "some days earlier", three more lines, the title, and about eleven seconds from a satellite: down to Sri Lanka, on to the northern jungle, with the place, day and time typed over it and three calls on the radio, until the picture becomes the real jungle of the game (`public/assets/intro/map.mp4`; its words and times are in [src/mission/satellite.ts](../src/mission/satellite.ts)). The words and their times are at the top of [src/mission/Mission.ts](../src/mission/Mission.ts); the music is cut to them. Then comes a live scene of about 45 seconds: two relaxed guards on patrol, two shots, then the four men rise from the bushes and step out from behind trees, each with his name while the moment slows down, and Captain Lalith's briefing. Space skips the beginning, and a second time the scene. A saved game continues without them. The main menu shows the four men and plays the theme music, which starts at the first click or key press because browsers do not allow sound before that. Settings has a switch for the menu music.

At the landing zone Captain Lalith calls the helicopter. You hold the clearing for 90 seconds against attacks from the west, north and south, then run to the open door and press F. The closing scene is played live in the game, not as a video, and Space skips it. Timing, flight path and camera shots are in [src/mission/Extraction.ts](../src/mission/Extraction.ts); the attacks are the `WAVES` list in [src/mission/Mission.ts](../src/mission/Mission.ts).

## Mission 2: The Old School

Captain Lalith and Saradiyal arrive by jeep while Lalith explains the task: Doctor Nimal is held in the old school. Then: walk to the town, two guards at its edge, the main street with a man on a balcony, a scene in which you overhear two guards, the market square, the sniper, the fight for the square, the generator, the school, the rescue, the way back to the jungle road, the jeep, the bikes and the armoured car.

- While the captain leads you forward nobody notices the team, unless you fire or run ahead of him.
- **The sniper** watches the square from a roof. His lens flashes while he aims (about two seconds in the open), and after each shot he needs a moment: that is the time to run. Lalith keeps him busy from behind a corner. Six men guard the ways round to a ladder on the far side of his house (F climbs). Once on the roof, he has not heard you.
- **His rifle** (an M110, as in Mission 6) is then yours for one job: the fight for the square. Fifteen men attack in four groups, from the west street and the main street, and work their way from cover to cover towards Lalith, who fights from below. They do not know about you until your first round. After it they get down when one of them falls, and fire at the roof as well: shoot over the sandbags, then crouch (C). The sniper's own place behind the steel plates works too (crouch to fire, lie down with left Ctrl to hide), and so does the opening in the wall between the sandbags, lying down. Keys 1, 2 and 3 change between the M4A1, the Glock 19 and the M110. If one of them gets within 6.5 m of Lalith and is left alone for a few seconds, the mission fails. Lalith cannot win this fight without you.
- **The ladder** is climbed by hand: W up, S down, Shift slides down. The guards at the generator hear only its engine, and notice nobody on the roof.
- **The generator** in the yard behind the houses feeds the school. Four guards: if they notice you, you have 30 seconds to silence them. With the power cut the school is dark and its guards notice you more slowly (60%).
- **Inside the school** use the silenced pistol. If a guard notices you, you have 30 seconds: silence everyone who knows, or reach the doctor, or the mission fails.
- **The doctor** follows you out and has his own health bar. He recovers when he is not under fire.
- **In the jeep** you stand in the back. Shooting a bike's driver stops the bike. C ducks and makes you harder to hit.
- **The armoured car** ignores bullets and takes four rockets. It swerves and fires long bursts, so duck between shots. Two pairs of bikes join it, and the mission ends only when all of them are stopped as well: switch to the rifle (1) for them and back to the launcher (3). Lalith hands over more when you run out.

The stages are in [src/mission/stages2.ts](../src/mission/stages2.ts), the events in [src/mission/Mission2.ts](../src/mission/Mission2.ts), the sniper and the fight for the square, with their numbers, in [src/mission/Rooftop.ts](../src/mission/Rooftop.ts), the vehicles' behaviour in [src/mission/Convoy.ts](../src/mission/Convoy.ts) and the map in [src/world/town.ts](../src/world/town.ts). In development, `?m=2` in the address opens this mission directly.

## Mission 3: Iron Riders

Operation Rana. Saradiyal joins the SF Riders: four different motorcycles, each with a rider and a soldier behind him. You sit behind Rider 4.

1. **Assignment** and **convoy**: two scenes, at the base and on the road.
2. **Patrol**: look around and shoot from the back seat. C ducks behind the rider.
3. **Mined road**: the convoy stops and hides in the undergrowth, and you walk ahead alone to clear six mines. The detector beeps faster as you come near. Look for dug-up earth and trip wires, lie down beside the mine with Ctrl and hold E for three seconds. Stepping on a mine or a wire kills you; shooting one sets it off and brings the patrol. After the third mine four men come along the road: lie down in the bushes until they have gone, or fight them with the riders' help.
4. **Enemy camp**: tents, a watchtower, a fuel store and an ammunition store around the road. The four machines swing across the road and everyone gets off and fights from behind them. When the enemies are down, blow up both stores: shoot them from a distance, or stand beside them and hold E, then get away within five seconds. The tents burn with them. If you do nothing for about 40 seconds, the riders shoot at the stores themselves. Then press F at your motorcycle to get back on. You ride on with enemy bikes behind you.
5. **Ambush**: a scene in which three motorcycles are lost, one to a rocket, one to a burst tyre and one to a felled palm. Rider 4 is hit. Then you hold off the attack from behind the last machine.
6. **Last ride**: you change seats and drive through a stream, round logs and rocks, with enemies beside and behind you, until the engine overheats.
7. **The old house**: you hide Rider 4 in a ruin beside the road and bandage him (hold E). Six men search the area in four parties, and one of them comes into the house. Stay hidden or stop them quietly with the Glock 19. If they notice you, the rest come at once with two more. The mission fails if a man stands within about 4 m of Rider 4, with nothing between them, for two and a half seconds. When they are gone, hold E at the motorcycle and ride on up the mountain road.
8. **Extraction**: the helicopter covers the climb, lands in the clearing and takes both men aboard.

9. **The sky fight**: on the way home you kneel at the machine gun in the helicopter's left door. A gunship attacks with guns and missiles, then a truck with twin anti-aircraft guns opens fire from a clearing. When both are destroyed, a bigger armoured gunship arrives: its engine, under the rotor, is the weak point, and below half strength it fires missiles in pairs. When it is beaten, a scene shows it crash in the clearing and the helicopter race for the camp.

In the sky fight, hold the fire button, aim with the right button, change the belt with R (it also changes by itself when empty) and drop flares with F. Missiles can be shot down too. The helicopter has its own health bar, and the mission fails when it is empty. Each enemy destroyed repairs some of the damage. If you lose to the armoured gunship, you start again from its arrival.

Every playable part is a checkpoint, and Space skips the scenes. Nobody on the team can be killed: the other crews crawl clear, cover you, and are collected later.

| Part | Code |
|---|---|
| Order of the stages | [src/mission/stages3.ts](../src/mission/stages3.ts) |
| Scenes, enemies, camera shots | [src/mission/Mission3.ts](../src/mission/Mission3.ts) |
| Taking cover behind the motorcycles | [src/mission/Cover.ts](../src/mission/Cover.ts) |
| Mines, detector, disarming | [src/mission/Mines.ts](../src/mission/Mines.ts) |
| Hiding Rider 4, the searchers and their ways | [src/mission/Shelter.ts](../src/mission/Shelter.ts) |
| Formation, crews, chase camera | [src/mission/Riders.ts](../src/mission/Riders.ts) |
| Motorcycle physics | [src/player/BikeDrive.ts](../src/player/BikeDrive.ts) |
| The four motorcycles | [src/world/warbikes.ts](../src/world/warbikes.ts) |
| The three losses | [src/mission/Wrecks.ts](../src/mission/Wrecks.ts) |
| Helicopter and rescue | [src/mission/Rescue.ts](../src/mission/Rescue.ts) |
| Sky fight: gunships, missiles, flares, difficulty numbers (`SKY`) | [src/mission/SkyFight.ts](../src/mission/SkyFight.ts) |
| Gunships, anti-aircraft truck, door gun | [src/world/Gunship.ts](../src/world/Gunship.ts), [src/world/flak.ts](../src/world/flak.ts), [src/weapons/doorgun.ts](../src/weapons/doorgun.ts) |
| Road, clearings, obstacles | [src/world/trail.ts](../src/world/trail.ts) |

In development, `?m=3` in the address opens this mission directly.

## Mission 4: Deep Water

A ship in the middle of the sea supplies the enemy with weapons. All four men cross the water in one small boat to sink it.

1. **Across the sea**: a scene in the boat. Lalith explains the job, until Hakka sees enemy boats ahead.
2. **Boat fight**: you are on the machine gun in the bow while Lalith steers. Five boats come in three groups: two, two, and a gunboat with rockets. Shoot the men or the engine, shoot rockets out of the air, duck with C. The gunboat comes last. It is beaten when its health bar is empty; if its whole crew falls first, its fuel catches fire and burns the rest of the bar down. Either way a short scene shows it blow up and sink. Your boat has its own health bar, and the mission fails when it is empty.
3. **The swim**: the boat stops far from the ship and you go on alone, under water, to the anchor chain on the far side of the bow. Space goes up, C down, Shift is faster. Your breath lasts about 25 seconds and returns at the surface. If the searchlight or the patrol boat finds you, the mission fails: at the surface the light needs half a second, and it still reaches nearly three metres down. Dive below it or swim round it. Do not touch the sea mines, and pass below the ship.
4. **Silent deck**: climb the chain and deal with four guards using the silenced Glock 19, then signal to the boat at the ladder. If nobody raised the alarm, fewer men wait on the main deck.
5. **Boarding**: a scene in which the other three climb the ship's ladder.
   You carry **three grenades** for the whole ship (T). One can hit several men standing together: it reaches 8 metres, and crates and walls stop nearly half of it. It also hurts you if you stand too close.
6. **Main deck**, then the **hold** below it, where you set the first charge beside the weapons.
7. **After deck**, with men firing from the higher decks, then the **engine room**, for the second charge.
8. **Flooded engine room**: a shot bursts the pipes and the door falls shut. Hold E to close the three valves, pass the steam jets while they are off, and dive for a valve that is already under water. Then the light fails and the water rises fast: open the hatch below the surface and swim through the passage to the lid on deck, where Captain Lalith pulls you out.
9. **Bridge**, on the top deck, for the third charge. Hold E to set a charge once the enemies around it are down.
10. **Escape**: the charges go off 90 seconds after the third is set. Go back along the ship, past the last enemies, and hold E at the gate in the rail to climb down to the boat, or simply jump over the side beside it.
11. **Withdrawal**: a scene in which the ship explodes, burns and sinks behind you, until Galta sees boats ahead.
12. **Surrounded**: eight small boats attack from every side. When half of them are gone, or after 75 seconds, a helicopter joins them.
13. **Helicopter**: a boss fight with its own health bar. You shoot at the helicopter while the others take the boats, whose bullets now hurt you and your boat much less. Its engine, under the rotor, takes double damage. Duck from its rockets or shoot them down.
14. **The end**: when a quarter of its health is left, a scene shows how the team loses the boat. Only Lalith comes up again, and the enemy leader opens the helicopter's door. The mission counts as passed, and the story is "to be continued".

Every playable part is a checkpoint, and Space skips the scenes. When you start a new part with little ammunition, your team hands you magazines. If you fall overboard, you climb back up at the checkpoint with less health.

| Part | Code |
|---|---|
| Order of the stages, seconds until the explosion (`FUSE`) | [src/mission/stages4.ts](../src/mission/stages4.ts) |
| Scenes, enemy positions (`MEN`), charges | [src/mission/Mission4.ts](../src/mission/Mission4.ts) |
| Swimming and breath (`DIVE`) | [src/player/Diver.ts](../src/player/Diver.ts) |
| The swim: searchlight, patrol boat, sea mines (`SWIM`, `SEA_MINES`) | [src/mission/Swim.ts](../src/mission/Swim.ts) |
| Flooded engine room: valves, steam, how fast the water rises (`VALVES`, `JETS`, `RISE`) | [src/mission/Flood.ts](../src/mission/Flood.ts) |
| Lalith pulls him out of the water: times and movements (`PULL`) | [src/mission/PullUp.ts](../src/mission/PullUp.ts) |
| Boat fights and their difficulty numbers (`FIGHT`, `SWARM`) | [src/mission/SeaFight.ts](../src/mission/SeaFight.ts) |
| Helicopter (`RAID`) and the enemy leader in it | [src/mission/Raider.ts](../src/mission/Raider.ts) |
| Face and clothes of the enemy leader (`Villain`); his name in subtitles is in `RANKED` | [src/characters/looks.ts](../src/characters/looks.ts), [src/characters/roster.ts](../src/characters/roster.ts) |
| Fireballs, smoke, burning wreckage | [src/fx/Fx.ts](../src/fx/Fx.ts), [src/fx/Debris.ts](../src/fx/Debris.ts) |
| Grenades: number, fuse, reach, damage (`GRENADE`) | [src/fx/Grenades.ts](../src/fx/Grenades.ts) |
| Plan of the ship: decks, stairs, cover, charges | [src/world/ship.ts](../src/world/ship.ts) |
| Look of the ship | [src/world/shipBuild.ts](../src/world/shipBuild.ts) |
| Boats, water | [src/world/boats.ts](../src/world/boats.ts), [src/world/sea.ts](../src/world/sea.ts) |

In development, `?m=4` in the address opens this mission directly.

## Mission 5: The Captive

You are Captain Lalith, held by General Anil in a building of fourteen rooms. You have a knife and no gun.

1. **The cell**: Lalith is brought in and tied to a chair, General Anil talks to him, and they lock him in. A scene from a few hours earlier shows how the navy finds Hakka, Galta and Saradiyal alive. Then Lalith cuts his ropes and takes down the man outside.
2. **The key card**: the officer in the office carries it. Take him down, or steal it from behind and leave him.
3. **The secret meeting**: in the north corridor Lalith hears General Anil and two advisers at the archive door. They plan to test a new missile on Colombo.
4. **The radio room**: tune the radio with A and D and hold the clear signal. He says where he is and warns the camp about Colombo, but only noise comes back and then the signal breaks. He cannot know whether anybody heard him.
5. **The main door**: release it in the security room, which also turns the cameras off.
6. **The way out**: through the entrance hall. The closing scene follows, and the mission counts as passed. A last look at Anil, and at the camp's radio room when Lalith's call came in, points to Mission 6.

How the guards notice you:

- **Light**: the gauge beside your health bar shows how well you can be seen. In the dark a guard nearly has to walk into you.
- **Sound**: walking is heard nearby, running far away, crouching hardly at all. A thrown bottle (T) draws guards to where it breaks.
- **Bodies**: a body in the light is found and starts a search. Drag it away with G.
- **Cameras**: stay out of the beam. A camera that has seen you calls the guards near it.
- **Signs**: ? over a head means he suspects something, ! means he has seen you. While it is still a ?, get out of sight or into a locker, and he gives up after a while.
- **Seen**: one guard who sees you calls all the others, so the game goes back to the last checkpoint. Checkpoints come with each stage, each room you enter for the first time and each guard you take down, once nobody is suspicious.

To help you: F takes down a guard from behind with one press, Q (held) shows guards nearby through the walls while your breath lasts, lockers hide you (there are 21, and 21 bottles to collect; small signs point to the nearest ones in sight), and three light switches darken parts of the building until somebody comes to turn them on. Short tips appear when they are useful, each once, and one after a failed try. The canteen guards talk about where the card is. Three secret papers are hidden, and the results give you a rank: Ghost, Shadow, Soldier or Survivor.

Progress is saved at every part and shortly after each guard you take down, once nobody is alarmed.

| Part | Code |
|---|---|
| Order of the stages, ranks | [src/mission/stages5.ts](../src/mission/stages5.ts) |
| Scenes, take-down, lockers, radio, what can be used | [src/mission/Mission5.ts](../src/mission/Mission5.ts) |
| Doors, cameras, listening, bodies, signs over heads | [src/mission/Jail.ts](../src/mission/Jail.ts) |
| The scene at sea | [src/mission/Flash.ts](../src/mission/Flash.ts) |
| Plan of the building: walls, lamps, guards and their routes (`GUARDS5`), cameras, papers, bottles | [src/world/prison.ts](../src/world/prison.ts) |
| Look of the building, its light | [src/world/prisonBuild.ts](../src/world/prisonBuild.ts), [src/world/field.ts](../src/world/field.ts) |
| How fast guards notice you (`indoors`) | [src/ai/Enemies.ts](../src/ai/Enemies.ts) |

In development, `?m=5` in the address opens this mission directly.

## Mission 6: Before Midnight

The finale. It has two maps, which are missions 6 and 7 in the code: the prison and its road, then the launch site. The game goes from one to the other by itself, without results or a loading screen in between, and the statistics count on: after the explosion the screen stays black for a few seconds with some words and the music, while the second map opens inside the same page ([src/ui/Bridge.tsx](../src/ui/Bridge.tsx), where the words can be changed).

1. **The dark screen**, with a few words and the music of the last mission. Then **the hill** (scene): Hakka calls the camp from the jungle, Galta, Hakka and Saradiyal come through the jungle, and Hakka studies the camp around the prison with binoculars.
2. **Sniping**, as Hakka: nine men, two of them on towers. A man who sees or hears another one fall raises the alarm after a moment, and the attempt is over. Aim at a man and the telescope tells how many others would notice. Wait until they part. A red ! means someone has noticed: he can still be stopped before the siren. The two at the main door never part, so shoot them quickly, one after the other. Checkpoints after three and six men.
3. **The prison**, as Saradiyal: place a charge on the main door, fight through three groups of men and find the cell at the end of the corridor.
4. **Together again** (scene): the captain tells who General Anil is, and a wounded man tells about the missile.
5. **The jeep** behind the prison, then the chase, from the back of the jeep: bikes, a truck with a health bar whose crew fires rockets (duck with C, or shoot the rockets down), and an armoured car that only rockets hurt.
6. **Hakka** (scene), when the armoured car has a quarter of its health left.

| Part | Code |
|---|---|
| Order of the stages | [src/mission/stages6.ts](../src/mission/stages6.ts) |
| Scenes, the fight inside, what can be used | [src/mission/Mission6.ts](../src/mission/Mission6.ts) |
| The nine men of the camp (`MEN6`), who notices what (`WATCH`) | [src/mission/Overwatch.ts](../src/mission/Overwatch.ts) |
| Bikes, truck, armoured car, rockets and their strength (`PURSUIT`) | [src/mission/Pursuit.ts](../src/mission/Pursuit.ts) |
| Plan and look of the camp | [src/world/compound.ts](../src/world/compound.ts), [src/world/compoundBuild.ts](../src/world/compoundBuild.ts) |

In development, `?m=6` in the address opens this mission directly.

### Mission 6, the launch site

It ends without saying what became of Lalith and Anil, and with a joke in the style of film credits; the closing scenes after that are not built yet.

1. **The last road** (scene): the three in the jeep see the missile on the far hill, and a rocket hits them.
2. **Three posts**, as Saradiyal: the ambush, the roadblock and the depot, each with several groups of men. Lalith leads.
3. **The armoured gunner** (scene, then a fight with a health bar): Lalith goes on alone; Saradiyal and Galta stay. Concrete slabs stop his bullets, but he walks towards you. He cannot shoot while he puts in a new belt. The game does not say where he can be hurt. (Spoiler: only his legs have no steel.) Three boxes of ammunition stand in the yard, and there is a checkpoint at half his health.
4. **The way up**, as Lalith, alone, and **General Anil** (scene).
5. **The bridge**: Anil waits at a steel barrier in the middle of the bridge. Stop all his men (four, then two more) before it opens; bullets do nothing to him or his motorcycle. When the last man is down he gets off and draws a pistol (scene). Lalith wants him alive: hide behind the concrete block (C) until his 36 rounds are gone. Each hit on his vest drives him down and makes him waste rounds, so shooting back ends it sooner.
6. **Hand to hand**: with the pistol empty Anil runs through the barrier, Lalith catches him and takes a punch and a kick (scene). Then fists: left button hits, right button guards, a guard at the last moment stuns him. A guard does not stop a blow with both arms; step back.
7. **The control room**: the second fight. Halfway through he starts the missile, and a clock of 80 seconds runs. Then the lever, and what follows.

| Part | Code |
|---|---|
| Order of the stages | [src/mission/stages7.ts](../src/mission/stages7.ts) |
| Scenes, where the men stand (`POSTED`), the clocks (`OPEN`, `FLY`) | [src/mission/Mission7.ts](../src/mission/Mission7.ts) |
| The armoured gunner (`GIANT`: health, belt, damage, speed) and Galta beside you | [src/mission/Juggernaut.ts](../src/mission/Juggernaut.ts) |
| The fist fights (`BLOWS`, `HITS`) | [src/mission/Brawl.ts](../src/mission/Brawl.ts); the player's arms and his blows as key frames (`MOVES`): [src/player/fists.ts](../src/player/fists.ts) |
| Anil's motorcycle | [src/mission/Runaway.ts](../src/mission/Runaway.ts) |
| Anil with his pistol (`PISTOL`: rounds, harm, spread) | [src/mission/LastStand.ts](../src/mission/LastStand.ts) |
| The explosion, the barrier, the army | [src/mission/Siege.ts](../src/mission/Siege.ts) |
| Plan and look of the map | [src/world/launch.ts](../src/world/launch.ts), [src/world/launchBuild.ts](../src/world/launchBuild.ts) |

In development, `?m=7` in the address opens it directly.

## Changing the characters

Every man has an entry in [src/characters/looks.ts](../src/characters/looks.ts): skin, hair, beard, moustache, face shape, hat, and the colours and camouflage of his uniform. Lalith wears a maroon beret, Hakka a near-black suit with an SF badge on both upper arms, a black bush hat and a scarf, Galta a black helmet and vest, the SF Riders of mission 3 (and Saradiyal while he rides with them) the same near-black suit and badge as Hakka, and Saradiyal otherwise a sand-coloured helmet and vest with goggles.

The four faces are in `FACES` at the top of that file, separate from the uniforms. To give one man another's face, swap the names in `LOOKS` (for example `man(FACES.galta, …)`).

With the development server running, `node scripts/look.mjs "a=squad.html?v=face&d=1&n=Lalith,Hakka"` takes a close-up picture into `test-output/a.png`.

## Changing the dialogue

Every line is in [src/audio/lines.json](../src/audio/lines.json): who says it, the Sinhala words and the English meaning. Editing the text changes the subtitles at once. To change the voice as well, either:

- run `npm run assets:voices` (setup in [docs/ASSETS.md](ASSETS.md)), which speaks only the lines that changed, or
- put your own recording at `public/assets/voice/<id>.mp3`. Enemy shouts have one file per voice: `<id>_0.mp3`, `<id>_1.mp3`, `<id>_2.mp3`.

Lips follow the loudness of each recording ([src/characters/mouth.ts](../src/characters/mouth.ts)), so a new recording needs no extra work.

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

On the laptop's built-in Intel Iris Xe graphics (1080p) the measured places in missions 1 to 7 average about 44 to 75 fps on Low and 40 to 58 on Medium; the thick jungle at the start of mission 1 is the slowest. The game picks Low by itself on built-in graphics, and it shrinks the picture a little when the frame rate drops. Older chips (Intel UHD) were not measured and will be slower. Laptops with two GPUs often leave the browser on the built-in one; the main menu warns when that happens. To fix it, open Windows Settings > System > Display > Graphics, add your browser, choose High performance, and restart the browser.

Resolution drops automatically when the frame rate sags. Change the preset in Settings; it applies after a reload.

Mission 3 on High: patrol 74 / 41, enemy camp 73 / 55, after the ambush 58 / 51, driving 64 / 40, mountain road 73 / 47, sky fight 75 / 53.

Mission 4 on High: boat fight 107 / 82, surrounded 82 / 59, helicopter 76 / 62, main deck 65 / 37, bow 59 / 21, hold 91 / 59, after deck 99 / 77, engine room 101 / 73, bridge 85 / 48.

Mission 6 on High (average / slowest 1%): hill 81 / 68, camp 98 / 85, inside 93 / 68, behind the prison 87 / 71, chase 75 / 61, armoured car 79 / 62. Launch site: the three posts, in the middle of the fight, 50 / 25; gunner 79 / 62, hill 75 / 55, bridge 86 / 68, control room 91 / 63.

Mission 5 on High: cell 83 / 72, corridor 88 / 59, canteen 88 / 56, entrance hall 79 / 49, depot 84 / 60.

## Checks

| Command | What it does |
|---|---|
| `npm run check` | Type-check, unit tests and production build |
| `node scripts/opening.mjs [seconds ...]` | Pictures of the menu and the opening scene, in `test-output/` |
| `npm run assets:shots` | Takes the pictures of the README again (needs the dev server). Names pick single ones, for example `-- m4_ship` |
| `npm run assets:trailer` | Films the trailer (1:50) in the game itself and saves it as `trailer/4-MAN-trailer.mp4`; needs `npm run dev`. `npm run assets:trailer cut` only cuts it again |
| `npm run assets:map` | Draws the flight down from the satellite for the beginning of the game. `-- look` only makes a sheet of it |
| `npm run assets:flash` | Films the scene from Mission 6 for the beginning of the game (needs the dev server). `-- look` only makes a sheet of them |
| `npm run assets:music` | Renders the menu theme from `scripts/assets/theme.ts` (needs the dev server). With `-- tease` it renders the music of all missions from `scripts/assets/tease.ts` instead |
| `node scripts/camps.mjs` | Pictures of the small camp and both briefings, in `test-output/` |
| `node scripts/features.mjs` | Pictures of the pistol, lying down, the animals and the tents, in `test-output/` |
| `node scripts/ending.mjs [seconds ...]` | Pictures of the landing and every shot of the closing scene, in `test-output/` |
| `node scripts/play.mjs [name ...]` | Browser play-tests (needs `npm run dev` and Chrome) |
| `node scripts/crackle.mjs` | Plays loud places in real time and counts holes in the sound, which are heard as crackling (`GPU=intel`, `Q=low`) |
| `node scripts/lock.mjs` | Starts missions on the real page, with and without a click, and checks the mouse and full screen |
| `node scripts/shot.mjs a=tools/face.html "b=tools/face.html?v=jeep"` | Close-ups of the faces (`?open=1` opens the mouths) and of the jeep with its crew, in `test-output/` |
| `node scripts/prod.mjs` | Loads the production build and plays into the mission with real input |
| `node scripts/m2.mjs name=stage:seconds ...` | Pictures of mission 2 from any stage, in `test-output/` |
| `node scripts/m3.mjs name=stage:seconds,...` | Pictures of mission 3 from any stage, in `test-output/` |
| `node scripts/shot.mjs a=tools/bikes.html?no=1` | One of the four motorcycles with its crew (`no=1` to `4`), in `test-output/` |
| `node scripts/gait.mjs name [set=a] [set=b] [set=c]` | Film strips of walking, running, crouching and kneeling, with measured foot sliding, in `test-output/` |
| `node scripts/moves.mjs` | Pictures of the same movements in the game |
| `node scripts/perf-game.mjs [town, riders, ship, jail, last or zero] high` | Frame rate with the full game running (`town` for mission 2, `riders` for mission 3, `ship` for mission 4, `jail` for mission 5, `last` for mission 6, `zero` for its launch site); run it alone. `GPU=intel` measures the built-in graphics of a laptop that has two chips, `SIZE=1366x768` another screen, `ONLY=overlook,combat` just those places |
| `node scripts/film.mjs low medium` | How smoothly the filmed scenes at the start of mission 1 run (`GPU=intel` as above); run it alone |
| `node scripts/sound.mjs` | How loud the loudest fights get, whether the sound is cut off, and how much processor time it takes |

## Known limitations

- Gunshots come from one public-domain recording, varied per weapon. Footsteps, impacts and ambience are still synthesised. See [docs/ASSETS.md](ASSETS.md).
- Voices are AI-generated Sinhala speech, not recorded actors. All of them are made from two male voices by changing pitch, pace and tone, and shouted lines sound calmer than a person would. The wording and pronunciation have not been checked by a Sinhala speaker.
- The three teammates share one base model and the enemies share another, told apart by clothing, face covering, gear, weapon and size.
- Hostiles notice you, not your squadmates, until fighting starts.
- Voices of the driver, the doctor and the SF Riders are made from the same two voices as the others.
- Mission 3's motorcycles, buildings and wrecks are modelled in code, and riders are posed on their seats by code instead of motion capture. The crashes follow fixed paths, so they look the same every time.
- Mission 4's ship, boats and sea are modelled in code. Each place on the ship has one floor, so its decks are stepped and you cannot walk under a higher deck.
- Mission 5's building, doors, cameras, navy boats and knife are modelled in code. Its lamps light the rooms from a map worked out in advance, so people have soft shadows under them instead of sharp ones.
- Squadmates can be wounded but not killed, so the mission can always be finished.
- Loading takes about 15 seconds, most of it preparing shaders so they do not stall play.
- A single hitch of about 0.2 seconds can occur once per browser launch.
- Keyboard and mouse only.
