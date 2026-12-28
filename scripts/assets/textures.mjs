import sharp from 'sharp'; import { readdir, copyFile } from 'node:fs/promises';
await Promise.all((await readdir('.asset-cache/tex')).flatMap((t) => ['diff', 'nor', 'arm'].map(async (m) => {
  await sharp(`.asset-cache/tex/${t}/${m}.jpg`).webp({ quality: m === 'nor' ? 92 : 86 }).toFile(`public/assets/tex/${t}_${m}.webp`); })));
await copyFile('.asset-cache/hdri/rainforest_trail.hdr', 'public/assets/hdri/rainforest_trail.hdr'); console.log('textures done');
