# 4-MAN

**Four soldiers. Six missions. One missile.**
A story-driven first-person shooter that runs in the browser, set in the jungles and seas of Sri Lanka and spoken in Sinhala, with Sinhala and English subtitles.

![The main menu of 4-MAN: the four men of the team in the jungle](docs/screenshots/menu.jpg)

## The team

| ![Captain Lalith](docs/screenshots/lalith.jpg) | ![Sergeant Hakka](docs/screenshots/hakka.jpg) | ![Sergeant Galta](docs/screenshots/galta.jpg) | ![Corporal Saradiyal](docs/screenshots/saradiyal.jpg) |
|:---:|:---:|:---:|:---:|
| **Captain Lalith**<br>Leads the way | **Sergeant Hakka**<br>Scout and marksman | **Sergeant Galta**<br>Heavy support | **Corporal Saradiyal**<br>You, most of the time |

## The missions

### 1. Silent Arrival
Follow the captain through the jungle to a hidden camp, take the documents, and hold the landing zone until the helicopter comes.

| ![Two guards in the jungle](docs/screenshots/m1_guards.jpg) | ![The team boards the helicopter](docs/screenshots/m1_helicopter.jpg) |
|---|---|

### 2. The Old School
Two men, an abandoned town and a hostage. Get Doctor Nimal out, then fight off bikes and an armoured car from the back of a jeep.

| ![The jeep on the jungle road](docs/screenshots/m2_jeep.jpg) | ![The fight in the market square](docs/screenshots/m2_square.jpg) |
|---|---|

### 3. Iron Riders
Ride with the SF Riders, take the handlebars yourself, and defend the helicopter from its open door.

| ![The motorcycle convoy](docs/screenshots/m3_convoy.jpg) | ![The sky fight from the helicopter door](docs/screenshots/m3_sky.jpg) |
|---|---|

### 4. Deep Water
Cross the open sea in one small boat, board a weapons ship, and get off again before the charges explode.

| ![The team in the boat](docs/screenshots/m4_boat.jpg) | ![The boat beside the weapons ship](docs/screenshots/m4_ship.jpg) |
|---|---|

### 5. The Captive
You are Captain Lalith, a prisoner with nothing but a knife. Stay in the dark, take guards down from behind, and hide the bodies.

| ![Lalith is brought into the cell](docs/screenshots/m5_cell.jpg) | ![A guard is laid down without a sound](docs/screenshots/m5_takedown.jpg) |
|---|---|

### 6. Before Midnight
The finale: clear a camp through Hakka's telescope, break into the prison, race down the jungle road, and stop the launch.

| ![The view through the sniper telescope](docs/screenshots/m6_sniper.jpg) | ![The armoured car behind the jeep](docs/screenshots/m6_chase.jpg) |
|---|---|
| ![The missile on its launch pad](docs/screenshots/m7_missile.jpg) | ![The armoured gunner](docs/screenshots/m7_gunner.jpg) |

## What is in it

- **Live cutscenes**, played in the game itself, with moving lips and original music
- **Many ways to fight**: on foot, from a jeep, on a motorcycle, on a boat, in a helicopter, with a sniper rifle and with bare fists
- **Real stealth**: light, sound, bodies and cameras all give you away
- **Teammates** who lead, take cover and cover you
- **Checkpoints** saved in your browser, and all missions open from the start

## Play it

You need [Node.js](https://nodejs.org) 20.15 or newer and a desktop browser with hardware acceleration (tested in Chrome), a keyboard and a mouse.

```
npm install
npm run dev
```

Open http://localhost:5188 and choose **New game**.

If it runs slowly on a laptop with two graphics chips, set your browser to **High performance** in Windows Settings > System > Display > Graphics, or choose a lower preset in the game's settings.

## Controls

| Key | Action |
|---|---|
| **W A S D**, mouse | Move, look |
| **Left / right button** | Fire / aim |
| **1, 2** or **Q** | Rifle, silenced pistol |
| **R** | Reload |
| **Shift**, **Space** | Sprint, jump |
| **C**, **Ctrl** | Crouch, lie down |
| **E** (hold) | Take, open, search a body for ammunition |
| **F** | Get in a vehicle; take a guard down from behind (mission 5) |
| **G** (hold) | Take a fallen enemy's rifle; drag a body (mission 5) |
| **T** (hold) | Aim a grenade or a bottle, let go to throw |
| **Esc** | Pause |

Special controls, such as those for the motorcycle, the door gun and the sniper rifle, are shown in the game when you need them, and listed in the [full guide](docs/GUIDE.md#controls).

## Technologies

The whole game runs in the browser. There is no game engine and no server: it is a static site built on Three.js, with its own systems for enemies, missions, animation and sound.

| Area | Built with | What it does here |
|---|---|---|
| Language | [TypeScript](https://www.typescriptlang.org) 5.9, strict mode | All of the game code |
| 3D graphics | [Three.js](https://threejs.org) (WebGL), [React Three Fiber](https://github.com/pmndrs/react-three-fiber), [drei](https://github.com/pmndrs/drei) | Scenes, lights, shadows, models and custom shaders |
| Post effects | [postprocessing](https://github.com/pmndrs/postprocessing), [react-postprocessing](https://github.com/pmndrs/react-postprocessing) | Ambient occlusion (N8AO), bloom, SMAA anti-aliasing, tone mapping, colour and vignette |
| Physics | [Rapier](https://rapier.rs) (Rust compiled to WebAssembly) | Character movement, collisions and ray casts |
| Interface | [React](https://react.dev) 19, CSS | Menus, HUD, subtitles and cutscene overlays |
| State and saves | [Zustand](https://github.com/pmndrs/zustand), `localStorage` | Shared game state, settings and progress |
| Sound | [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) | Positional sound, echo, radio voices and music |
| Voices | [Coqui TTS](https://github.com/coqui-ai/TTS) | Sinhala speech, generated ahead of time and shipped as MP3 |
| Asset tools | [glTF Transform](https://gltf-transform.dev), [meshoptimizer](https://github.com/zeux/meshoptimizer), [sharp](https://sharp.pixelplumbing.com), [FFmpeg](https://ffmpeg.org) | Smaller models, WebP textures, compressed audio and video |
| Build | [Vite](https://vite.dev) 6 | Development server and production bundle |
| Tests | [Vitest](https://vitest.dev), [Playwright](https://playwright.dev) | Unit tests, and scripts that play the missions in a real browser |
| Hosting | [Render](https://render.com) static site | Serves the built files |

### How it works

**Graphics**
- Plants, buildings and effects are drawn with instancing, so many copies cost few draw calls.
- Characters and plants have three levels of detail and switch to simpler models with distance.
- Low, Medium and High presets change the shadow maps, plant density, particles and post effects. If the frame rate drops, the game lowers its resolution by itself.

**Enemies**
- They find their way with A* on a 1 m navigation grid, then smooth the path so they do not walk in zigzags.
- Each one moves between six states: idle, patrol, alert, investigate, engage and defeated.
- Whether they see you depends on distance, viewing angle, line of sight, leaves in between, light, your stance and your speed. They also react to gunfire and to bodies.

**Animation**
- Motion clips are blended together, and inverse kinematics keeps the feet on the ground.
- Limp bodies are a small physics simulation of 15 linked points (Verlet integration), which is what you see when a guard is dragged away.
- Lips follow the loudness of each voice recording. The first-person arms and hands are posed in code.

**Sound**
- Most sound effects are synthesised while you play.
- The music is written as code and rendered to audio files with an `OfflineAudioContext`.
- Voices pass through a radio filter when a teammate is far away.

### Project structure

| Folder | Contents |
|---|---|
| [src/mission](src/mission) | The six missions and their cutscenes |
| [src/ai](src/ai) | Navigation, enemy senses and decisions, and the squad |
| [src/characters](src/characters) | Soldiers, animation, lip movement and limp bodies |
| [src/player](src/player) | Movement, first-person arms, fists and motorcycles |
| [src/weapons](src/weapons) | Weapons |
| [src/world](src/world) | Terrain, plants, buildings and post effects |
| [src/fx](src/fx) | Particles, debris and grenades |
| [src/audio](src/audio) | Sound engine and every line of dialogue |
| [src/ui](src/ui) | Menus, HUD and overlays |
| [src/core](src/core), [src/game](src/game), [src/state](src/state) | Asset loading, physics, quality presets, game loop and saves |
| [scripts](scripts) | Asset pipeline and browser play-tests |
| [tests](tests) | Unit tests |

### Models, music and voices

Most vehicles, buildings and weapons are modelled in code, and the music is written in code. The voices are mostly computer-generated Sinhala speech, and the character models are AI-assisted. Every source and licence is listed in [docs/ASSETS.md](docs/ASSETS.md).

## More

- [Full guide](docs/GUIDE.md): every mission step by step (spoilers), how to change characters and dialogue, performance, and tests
- [Assets and licences](docs/ASSETS.md)

---

A work of fiction. The enemy group, its people and the events are invented.
