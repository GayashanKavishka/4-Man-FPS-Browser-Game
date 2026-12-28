"""Speaks Sinhala lines offline with the two Dialog / University of Moratuwa voices.
Usage: python -I tts_si.py <models dir> <jobs.json> ; jobs: [{engine: m1|m2, text, speed, out}].
Checkpoints are loaded in PyTorch's weights-only mode, so they cannot run code. The text is romanised with the converter published with the models."""
import importlib.util, json, os, sys, warnings
warnings.filterwarnings("ignore")
import numpy as np, soundfile as sf, torch
from TTS.tts.configs.vits_config import VitsConfig
from TTS.tts.models.vits import Vits

torch.set_grad_enabled(False); torch.set_num_threads(4)
root, jobs = sys.argv[1], json.load(open(sys.argv[2], encoding="utf-8"))
cache = {}

def load(engine):
    if engine not in cache:
        d = os.path.join(root, engine); cfg = VitsConfig(); cfg.load_json(os.path.join(d, "config.json"))
        spec = importlib.util.spec_from_file_location("romanizer", os.path.join(d, "romanizer.py")); rom = importlib.util.module_from_spec(spec); spec.loader.exec_module(rom)
        model = Vits.init_from_config(cfg); state = torch.load(os.path.join(d, "model.pth"), map_location="cpu", weights_only=True, mmap=True)["model"]
        missing = [k for k in model.load_state_dict(state, strict=False).missing_keys if not k.startswith("disc")]
        if missing: raise SystemExit(f"{engine}: weights do not fit the model: {missing[:5]}")
        model.eval(); cache[engine] = (model, cfg.audio.sample_rate, rom.sinhala_to_roman)
    return cache[engine]

def pitch(w, sr):
    """Median fundamental in Hz over voiced frames, by autocorrelation."""
    n, out = int(sr * 0.04), []
    for i in range(0, len(w) - n, n // 2):
        f = w[i:i + n] - w[i:i + n].mean()
        if np.sqrt((f ** 2).mean()) < 0.02: continue
        a = np.correlate(f, f, "full")[n - 1:]; lo, hi = max(int(sr / 380), int(np.argmax(a < 0))), int(sr / 65)
        if lo >= hi: continue
        k = lo + int(a[lo:hi].argmax())
        if a[k] > 0.45 * a[0]: out.append(sr / k)
    return float(np.median(out)) if out else 0.0

for j in jobs:
    model, sr, roman = load(j["engine"]); text = " ".join(roman(j["text"]).split())
    vocab = set(model.tokenizer.characters.vocab); lost = sorted({c for c in text if c not in vocab})
    torch.manual_seed(j.get("seed", 7)); model.length_scale = 1.0 / j.get("speed", 1.0)
    w = model.inference(torch.tensor([model.tokenizer.text_to_ids(text)]), aux_input={"d_vectors": None, "speaker_ids": None})["model_outputs"][0, 0].cpu().numpy()
    w = w / max(1e-4, np.abs(w).max()) * 0.9; sf.write(j["out"], w, sr)
    print(json.dumps({"out": os.path.basename(j["out"]), "sec": round(len(w) / sr, 2), "hz": round(pitch(w, sr)), "text": text, "unspoken": lost}), flush=True)
