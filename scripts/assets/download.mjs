// Downloads source assets into isolated folders in .asset-cache (concurrently, resumable).
import { mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
const ROOT = path.resolve('.asset-cache');
const UA = { 'user-agent': 'game-asset-pipeline/1.0' };
export const PH_MODELS = ['fern_02','calathea_orbifolia_01','pachira_aquatica_01','anthurium_botany_01','shrub_02','shrub_03','shrub_04','rock_moss_set_01','rock_moss_set_02','root_cluster_01','dead_tree_trunk','old_military_crate','wooden_military_crate','ammo_box','vintage_radio_transceiver','classic_laptop','metal_jerrycan_green','barrel_03','Lantern_01','rock_07','rock_09','boulder_01','SchoolDesk_01','SchoolChair_01','plastic_monobloc_chair_01','concrete_road_barrier','covered_car','street_lamp_01','plastic_crate_01','cardboard_box_01','wooden_bookshelf_worn','standing_chalkboard_01','old_tyre','trashbag','cement_bag','planter_pot_clay','metal_office_desk','utility_box_01'];
export const PH_TEX = ['brown_mud_leaves_01','forest_leaves_03','muddy_tracks','mossy_rock','palm_bark','corrugated_iron_02','weathered_planks','concrete_moss','bark_brown_02','worn_asphalt','worn_plaster_wall','clay_roof_tiles_02','concrete_floor_worn_001','painted_metal_shutter'];
const jobs = [];
const add = (dir, name, url) => jobs.push({ file: path.join(ROOT, dir, name), url });
const json = async (u) => { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); };
await Promise.all([
  ...PH_MODELS.map(async (id) => {
    const g = (await json(`https://api.polyhaven.com/files/${id}`)).gltf['1k'].gltf;
    add(`ph/${id}`, `${id}.gltf`, g.url);
    for (const [k, v] of Object.entries(g.include ?? {})) add(`ph/${id}`, k, v.url);
  }),
  ...PH_TEX.map(async (id) => {
    const f = await json(`https://api.polyhaven.com/files/${id}`);
    for (const [map, out] of [['Diffuse', 'diff'], ['nor_gl', 'nor'], ['arm', 'arm'], ['Rough', 'rough']]) {
      const u = f[map]?.['1k']?.jpg?.url; if (u) add(`tex/${id}`, `${out}.jpg`, u);
    }
  }),
  (async () => { const f = await json('https://api.polyhaven.com/files/rainforest_trail'); add('hdri', 'rainforest_trail.hdr', f.hdri['2k'].hdr.url); })(),
]);
add('soldier', 'soldier-rigged.glb', 'https://grab3d.com/dl/soldier-rigged/soldier-rigged.glb');
add('soldier', 'LICENSE.txt', 'https://grab3d.com/dl/soldier/LICENSE.txt');
add('militant', 'man-rigged.glb', 'https://grab3d.com/dl/man-rigged/man-rigged.glb');
add('ual', 'ual.zip', 'https://opengameart.org/sites/default/files/universal_animation_librarystandard.zip');
let ok = 0, bad = 0, bytes = 0;
const worker = async () => {
  for (let j; (j = jobs.pop());) {
    if (!path.resolve(j.file).startsWith(ROOT + path.sep)) { console.log('UNSAFE PATH', j.file); bad++; continue; }
    if ((await stat(j.file).catch(() => null))?.size) { ok++; continue; }
    try {
      const r = await fetch(j.url, { headers: UA, signal: AbortSignal.timeout(240000) });
      if (!r.ok) throw new Error(r.status);
      const b = Buffer.from(await r.arrayBuffer());
      await mkdir(path.dirname(j.file), { recursive: true }); await writeFile(j.file, b); ok++; bytes += b.length;
    } catch (e) { bad++; console.log('FAIL', j.url, e.message); }
  }
};
await Promise.all(Array.from({ length: 10 }, worker));
console.log({ ok, bad, MB: (bytes / 1e6).toFixed(1) });
if (bad) process.exitCode = 1;
