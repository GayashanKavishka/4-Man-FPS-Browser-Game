// npm run assets:voices : speaks every line in src/audio/lines.json with its speaker's voice from src/audio/cast.json and writes public/assets/voice/<id>.mp3
// (hostile shouts: <id>_0.mp3, <id>_1.mp3 ... one per hostile voice). Only new or changed lines are made again, so a recording you put in place of a
// file is kept until you edit that line. Setup (Python environment, voice models) is described in docs/ASSETS.md.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const json = (f) => JSON.parse(readFileSync(f, 'utf8')); const lines = json('src/audio/lines.json'), cast = json('src/audio/cast.json');
const OUT = 'public/assets/voice', MODELS = '.asset-cache/sinhala', TMP = `${MODELS}/out`, MADE = `${MODELS}/made.json`; mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
const ffmpeg = createRequire(path.resolve('.asset-cache/tools/package.json'))('ffmpeg-static');
const all = Object.entries(lines).flatMap(([id, l]) => (l.who === 'Hostile' ? cast.hostiles.map((v, i) => ({ id: `${id}_${i}`, text: l.si, ...v })) : [{ id, text: l.si, ...cast.voices[l.who] }]));
const made = existsSync(MADE) ? json(MADE) : {}; const key = (l) => createHash('sha1').update(JSON.stringify([l.text, l.engine, l.pitch, l.speed, l.muffle ?? false, ...(l.clear ? ['clear'] : [])])).digest('hex').slice(0, 12);
const refilter = process.argv.includes('--refilter'); // redo only trimming, pitch and loudness from the speech already generated
const todo = all.filter((l) => refilter || made[l.id] !== key(l) || !existsSync(`${OUT}/${l.id}.mp3`));

// One Python process per voice model, side by side.
const py = path.resolve(`${MODELS}/venv/${process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python'}`);
const speak = (engine) => new Promise((ok, bad) => { const jobs = todo.filter((l) => l.engine === engine).map((l) => ({ engine, text: l.text, speed: l.speed / l.pitch, out: `${TMP}/${l.id}.wav` })); if (!jobs.length) return ok([]); const f = `${TMP}/jobs_${engine}.json`; writeFileSync(f, JSON.stringify(jobs)); let out = '', err = ''; const p = spawn(py, ['-I', 'scripts/assets/tts_si.py', MODELS, f], { env: { ...process.env, PYTHONUTF8: '1' } }); p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (err += d)); p.on('close', (c) => (c ? bad(new Error(err.slice(-1500))) : ok(out.split('\n').filter((l) => l.startsWith('{')).map((l) => JSON.parse(l))))); });
const spoken = refilter ? [] : (await Promise.all(['m1', 'm2'].map(speak))).flat();
for (const s of spoken) if (s.unspoken.length) console.warn(`${s.out}: the voice cannot say ${s.unspoken.join(' ')} in "${s.text}"`);

for (const l of todo) { // Pitch and vocal size shift together by resampling; pace was compensated above. Then trim silence and level the loudness.
  const f = [`asetrate=${Math.round(22050 * l.pitch)}`, 'aresample=24000', 'highpass=f=75', ...(l.muffle ? ['lowpass=f=4200', 'equalizer=f=900:t=q:w=1:g=3'] : []), ...(l.clear ? ['equalizer=f=260:t=q:w=1:g=-4', 'equalizer=f=2600:t=q:w=0.9:g=6', 'equalizer=f=5200:t=q:w=1:g=4', 'acompressor=threshold=-24dB:ratio=3:attack=8:release=120'] : []), 'silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.05', 'areverse', 'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.1', 'areverse', 'loudnorm=I=-16:TP=-1.5:LRA=7', 'aresample=24000'];
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', `${TMP}/${l.id}.wav`, '-af', f.join(','), '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '56k', `${OUT}/${l.id}.mp3`]); made[l.id] = key(l); }
const keep = new Set(all.map((l) => `${l.id}.mp3`)); let removed = 0; const others = []; /* only what this script once made; a file somebody else put here stays */ for (const f of readdirSync(OUT)) if (!keep.has(f)) { const id = f.replace(/\.mp3$/, ''); if (!made[id]) { others.push(f); continue; } rmSync(path.join(OUT, f)); delete made[id]; removed++; }
writeFileSync(MADE, JSON.stringify(made)); if (spoken.length) writeFileSync(`${TMP}/report.json`, JSON.stringify(spoken, null, 1)); console.log({ lines: all.length, made: todo.length, removed, ...(others.length ? { 'not used by any line, left alone': others } : {}) });
