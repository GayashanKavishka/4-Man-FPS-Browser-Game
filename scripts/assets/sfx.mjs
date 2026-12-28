// node scripts/assets/sfx.mjs : cuts single shots out of the public-domain "Gunshots 8" recording (Wikimedia Commons, by aradlaw, via PDsounds.org)
// into public/assets/sfx/shot_N.wav. 16-bit WAV keeps the attack sample-accurate (MP3 adds leading silence, which delays every shot).
import { execFileSync, spawnSync } from 'node:child_process'; import { mkdirSync, existsSync } from 'node:fs'; import { createRequire } from 'node:module'; import path from 'node:path';
const ffmpeg = createRequire(path.resolve('.asset-cache/tools/package.json'))('ffmpeg-static');
const SRC = '.asset-cache/sfx-commons/gunshots_8.ogg', URL = 'https://upload.wikimedia.org/wikipedia/commons/e/ee/Gunshots_8.ogg';
if (!existsSync(SRC)) { mkdirSync(path.dirname(SRC), { recursive: true }); const r = await fetch(URL, { headers: { 'user-agent': 'asset-downloader/1.0' } }); if (!r.ok) throw new Error('download ' + r.status); (await import('node:fs')).writeFileSync(SRC, Buffer.from(await r.arrayBuffer())); }
// Onsets: where silencedetect (-30 dB) reports each shot starting.
const log = spawnSync(ffmpeg, ['-hide_banner', '-i', SRC, '-af', 'silencedetect=noise=-30dB:d=0.12', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const on = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]).filter((t, i, a) => i < a.length - 1 || t < 5.7);
mkdirSync('public/assets/sfx', { recursive: true }); let n = 0;
for (const t of on) { const s = Math.max(0, t - 0.012); execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', s.toFixed(3), '-t', '0.5', '-i', SRC, '-af', 'afade=t=out:st=0.32:d=0.18,aresample=44100', '-ac', '1', '-c:a', 'pcm_s16le', `public/assets/sfx/shot_${++n}.wav`]); const peak = +spawnSync(ffmpeg, ['-hide_banner', '-i', `public/assets/sfx/shot_${n}.wav`, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.match(/max_volume: ([-\d.]+)/)[1]; execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', `public/assets/sfx/shot_${n}.wav`, '-af', `volume=${(-1 - peak).toFixed(2)}dB`, '-c:a', 'pcm_s16le', `public/assets/sfx/tmp.wav`]); (await import('node:fs')).renameSync('public/assets/sfx/tmp.wav', `public/assets/sfx/shot_${n}.wav`); }
console.log({ shots: n, onsets: on });
