# Assets and licences

Everything downloaded is CC0 (public domain dedication). `npm run assets:download` fetches the originals into `.asset-cache/` (not shipped) and `npm run assets:build` writes the optimised versions to `public/assets/`.

## AI disclosure

The soldier model is **AI-assisted**: its base mesh and textures were generated with Meshy and then cleaned up in Blender by its publisher. Some stores, Steam among them, require this to be disclosed.

## Downloaded

| Asset | Source | Licence | Changes made |
|---|---|---|---|
| Soldier (squad and hostiles) | [Grab3D soldier](https://grab3d.com/models/characters/soldier/) | CC0, see the publisher's `LICENSE.txt` | Reduced to three detail levels, textures resized, recoloured per character at run time |
| Character animation | Quaternius, Universal Animation Library Standard, from [OpenGameArt](https://opengameart.org/) | CC0 | Retargeted to the soldier's skeleton |
| Plants: `fern_02`, `calathea_orbifolia_01`, `pachira_aquatica_01`, `anthurium_botany_01`, `shrub_02`, `shrub_03`, `shrub_04` | [Poly Haven](https://polyhaven.com/models) | CC0 | Simplified, detail levels added |
| Rocks and wood: `rock_moss_set_01`, `rock_moss_set_02`, `rock_07`, `rock_09`, `boulder_01`, `root_cluster_01`, `dead_tree_trunk` | Poly Haven | CC0 | Simplified, detail levels added |
| Camp props: `old_military_crate`, `wooden_military_crate`, `ammo_box`, `vintage_radio_transceiver`, `classic_laptop`, `metal_jerrycan_green`, `barrel_03`, `Lantern_01` | Poly Haven | CC0 | Simplified |
| Surfaces: `brown_mud_leaves_01`, `forest_leaves_03`, `muddy_tracks`, `mossy_rock`, `palm_bark`, `corrugated_iron_02`, `weathered_planks`, `concrete_moss`, `bark_brown_02` | [Poly Haven](https://polyhaven.com/textures) | CC0 | Resized and repacked |
| Sky light: `rainforest_trail` | [Poly Haven](https://polyhaven.com/hdris) | CC0 | None |

## Made in code for this project

Canopy trees, palms, banana plants, vines, grass, water, camp buildings, ruins, all rifles, packs and gear, first-person arms, effects, and every sound.

## Placeholders to replace

| Placeholder | Where | Replace with |
|---|---|---|
| All sound effects and ambience (synthesised) | `src/audio/Audio.ts` | Recorded audio |
| Dialogue voices (radio click and subtitles; optional browser speech, off by default) | `src/audio/Audio.ts` | Recorded lines |
| One shared face and body for all characters | `scripts/assets/soldier.mjs`, `src/characters/roster.ts` | Individual character models |
| Rifles and first-person arms | `src/weapons/carbine.ts`, `src/player/arms.ts` | Artist-made models |
