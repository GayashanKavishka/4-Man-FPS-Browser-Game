# Assets and licences

Downloaded assets are free to use; the licence of each is listed below, and most are CC0 (public domain dedication). `npm run assets:download` fetches the originals into `.asset-cache/` (not shipped) and `npm run assets:build` writes the optimised versions to `public/assets/`.

## AI disclosure

- The soldier and enemy models are **AI-assisted**: the publisher generated the base meshes and textures with AI and then cleaned them up.
- All voices are **AI-generated** Sinhala speech. The model cards do not say whose recordings the voices were trained on, or on what terms; ask the publishers if that matters for where you publish.

Some stores, Steam among them, require AI content to be disclosed.

## Downloaded

| Asset | Source | Licence | Changes made |
|---|---|---|---|
| Soldier (the team) | [Grab3D soldier](https://grab3d.com/models/characters/soldier/) | CC0, see the publisher's `LICENSE.txt` | Reduced to three detail levels, textures resized, recoloured per character at run time |
| Enemies: "Casual Man" | [Grab3D man](https://grab3d.com/models/characters/man/) | CC0 | Hair flattened under the mask, three detail levels (the two far ones use baked vertex colours), recoloured in three clothing sets at run time |
| Character animation | Quaternius, Universal Animation Library Standard, from [OpenGameArt](https://opengameart.org/) | CC0 | Retargeted to both skeletons |
| Plants: `fern_02`, `calathea_orbifolia_01`, `pachira_aquatica_01`, `anthurium_botany_01`, `shrub_02`, `shrub_03`, `shrub_04` | [Poly Haven](https://polyhaven.com/models) | CC0 | Simplified, detail levels added |
| Rocks and wood: `rock_moss_set_01`, `rock_moss_set_02`, `rock_07`, `rock_09`, `boulder_01`, `root_cluster_01`, `dead_tree_trunk` | Poly Haven | CC0 | Simplified, detail levels added |
| Camp props: `old_military_crate`, `wooden_military_crate`, `ammo_box`, `vintage_radio_transceiver`, `classic_laptop`, `metal_jerrycan_green`, `barrel_03`, `Lantern_01` | Poly Haven | CC0 | Simplified |
| Town and school props (mission 2): `SchoolDesk_01`, `SchoolChair_01`, `standing_chalkboard_01`, `wooden_bookshelf_worn`, `metal_office_desk`, `plastic_monobloc_chair_01`, `concrete_road_barrier`, `covered_car`, `street_lamp_01`, `plastic_crate_01`, `cardboard_box_01`, `old_tyre`, `trashbag`, `cement_bag`, `planter_pot_clay`, `utility_box_01` | Poly Haven | CC0 | Simplified |
| Faces, beards, skin tones, uniforms, hats and scarf of the individual men | Made in code from the two character models above (`src/characters/looks.ts`): the captain and the marksman wear the head of the second model. The four main faces were shaped by hand to resemble photos supplied by the project owner; no photo is included in the game. The SF badge is an original design, not a real unit's emblem | Project | None |
| Weapon pictures beside the ammunition (`public/assets/ui`) | Rendered from the game's own weapon models by `scripts/assets/icons.mjs`; run it again after changing a weapon | Project | None |
| Houses, school, jeep, bikes, armoured car, rocket launcher; the four SF Riders motorcycles, base, ruins and huts of mission 3; its two enemy gunships, anti-aircraft truck and door machine gun; mission 4's cargo ship, sea, boats, explosive charges, hand grenades and enemy helicopter; mission 5's building with its doors, lockers, bunks, screens and cameras, the map and missile model of the secret meeting, the camp's radio room, the navy's boats, the knife and the bottles; the armoured gunner's steel, the bridge, the missile, its tower and the control room at mission 6's launch site; mission 6's camp with its towers, tents and siren, the enemy truck, the sniper rifle, the binoculars and the door charge | Built in code for this game | Project | None |
| Surfaces: `brown_mud_leaves_01`, `forest_leaves_03`, `muddy_tracks`, `mossy_rock`, `palm_bark`, `corrugated_iron_02`, `weathered_planks`, `concrete_moss`, `bark_brown_02`, `worn_asphalt`, `worn_plaster_wall`, `clay_roof_tiles_02`, `concrete_floor_worn_001`, `painted_metal_shutter` | [Poly Haven](https://polyhaven.com/textures) | CC0 | Resized and repacked |
| Sky light: `rainforest_trail` | [Poly Haven](https://polyhaven.com/hdris) | CC0 | None |
| Gunshots (all weapons) | ["Gunshots 8.ogg"](https://commons.wikimedia.org/wiki/File:Gunshots_8.ogg) by aradlaw, from PDsounds.org, via Wikimedia Commons | Public domain | Cut into 8 single shots, peak-normalised (`npm run assets:sfx`); each weapon pitches and filters them differently in the game |
| Voices of the team and enemies | Generated with [SinhalaVITS-TTS-M1](https://huggingface.co/dialoglk/SinhalaVITS-TTS-M1) and [M2](https://huggingface.co/dialoglk/SinhalaVITS-TTS-M2) (Dialog and University of Moratuwa) | MPL-2.0 (models; they are not shipped) | Pitch and pace changed per character, trimmed, loudness-normalised, MP3; radio effect added in the game |
| Sri Lankan flag (uniforms, helicopter) | ["Flag of Sri Lanka.svg"](https://commons.wikimedia.org/wiki/File:Flag_of_Sri_Lanka.svg), Wikimedia Commons | Public domain | Resized (`node scripts/assets/flags.mjs`) |
| Sri Lanka Air Force roundel (helicopter) | ["Roundel of Sri Lanka.svg"](https://commons.wikimedia.org/wiki/File:Roundel_of_Sri_Lanka.svg), Wikimedia Commons | Public domain | Resized |
| Sinhala subtitle font: Noto Sans Sinhala | npm package `@fontsource/noto-sans-sinhala` | SIL Open Font License | None |

## Making the voices again

`npm run assets:voices` needs, once:

1. `uv venv --python 3.11 .asset-cache/sinhala/venv`
2. `uv pip install --python .asset-cache/sinhala/venv/Scripts/python.exe "coqui-tts==0.27.*" "torch<2.9" "torchaudio<2.9" "transformers<5" soundfile numpy six`
3. From each model page above, download the checkpoint as `model.pth`, its settings as `config.json`, and `romanizer.py`, into `.asset-cache/sinhala/m1/` (Sanjaya) and `m2/` (Roshan). About 2 GB in total.
4. `ffmpeg-static` installed with npm in `.asset-cache/tools/`

Checkpoints are loaded in PyTorch's weights-only mode, so they cannot run code. The cast is in `src/audio/cast.json`. The 16-speaker model `deathlegionteam/sinhala-tts-vits` was also tried and rejected: every voice came out as noise.

## Made in code for this project

The menu theme, an original piece written as code in `scripts/assets/theme.ts` and rendered with `npm run assets:music`, and the music of the missions (the beginning of the game, sneaking, fights, cutscenes, the end), made the same way from `scripts/assets/tease.ts`. The pictures at the beginning of the game (`public/assets/intro/flash.mp4`), filmed in the game itself by `scripts/assets/flash.mjs`. The flight down from the satellite (`public/assets/intro/map.mp4`), drawn by `scripts/assets/map.mjs`: it is not a real satellite picture. Only the coastline is real (`scripts/assets/lanka.json`, cut from Natural Earth 1:10m, public domain, through the npm package world-atlas 2.0.2, ISC); land, lakes, clouds and forest are made in code. Face coverings, ammunition rigs, bandoliers and satchels of the enemies (a fictional group: no flags, slogans or symbols), the helicopter (a fictional type, carrying the flag, roundel and name of the Sri Lanka Air Force) and its sound, canopy trees, palms, banana plants, vines, grass, water, the deer and hares, camp buildings, tents, ruins, the pistol and its sound, all rifles, packs and gear, first-person arms, effects, and every sound except the gunshots and voices.

## Placeholders to replace

| Placeholder | Where | Replace with |
|---|---|---|
| Footsteps, impacts and ambience (synthesised) | `src/audio/Audio.ts` | Recorded audio |
| Reloading: magazine out and in, bolt, charging handle (calculated, no recording: `npm run assets:reload`) | `public/assets/sfx/reload_{out,in,bolt,rack}_1..3.wav` | Recordings with the same file names |
| One gunshot recording shared by all weapons | `public/assets/sfx/shot_1..8.wav` | Weapon-specific recordings with the same file names |
| Synthetic Sinhala voices | `public/assets/voice/<line id>.mp3` | Recorded actors; keep the file names |
| One shared body for the team and one for the enemies | `scripts/assets/soldier.mjs`, `src/characters/roster.ts` | Individual character models |
| The four SF Riders motorcycles | `src/world/warbikes.ts` | Artist-made models; keep the seat, grip and peg positions in `WAR` |
| Enemy gunships, anti-aircraft truck, door machine gun | `src/world/Gunship.ts`, `src/world/flak.ts`, `src/weapons/doorgun.ts` | Artist-made models; keep them free of real markings |
| Sitting, mounting and falling poses of the riders | `src/mission/seat.ts`, `src/mission/Wrecks.ts` | Motion-captured animation |
| Rifles and first-person arms | `src/weapons/carbine.ts`, `src/player/arms.ts` | Artist-made models |
