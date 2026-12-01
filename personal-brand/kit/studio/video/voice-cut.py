# Dev-only: cuts his voice-memo takes into one voice track for a reel, beeps the cusses, and writes the word timing and
# the shot starts the reel engine and its sound read. Never ships.
#   python3 personal-brand/kit/studio/video/voice-cut.py <reel>/audio <reel>/edit
# needs <audio>/clean/*.wav (heavily denoised: used only to FIND the pauses) and <audio>/clean2/*.wav (the light, crisp
# clean that is actually heard; his note 2026-11-29: the heavy one was "muffled") plus faster-whisper's small.en.
# Pacing (his note 2026-12-01: "the pacing is bad i want to be slower sounds like iam rushing"): pauses are kept up to
# GAP inside a take and JOIN between takes, with longer holds on the beats that need them. Round 1 cut every pause to
# .18s and read as rushed.
import json, subprocess, sys, os
import numpy as np

AUD, ED = sys.argv[1], sys.argv[2]; SR = 48000; Wn = int(.01 * SR)
GAP, LEAD, TAIL, JOIN = .42, .12, .7, .62
# (take, drop speech before this source second, {first word after a pause: hold})
TAKES = [("1-flip-phone", 0, {"It": .5}), ("2-problem", 0, {"Which": .5, "But": .75}), ("3-template", 0, {"If": .45, "A": .8}),
         ("4-every-round", 3.0, {}), ("5-consume", 0, {"It": .6}), ("6-personal-identity", 1.2, {"if": .5}), ("7-find-out", 0, {})]
HOLD_BEFORE = {"2-problem": .7, "3-template": .7, "4-every-round": .75, "5-consume": .7, "6-personal-identity": .8, "7-find-out": 1.05}
BEEPS = [("4-every-round", 6.39, 6.89), ("7-find-out", 2.2, 2.41)]   # "ass", "fuck", found by their sounds (source seconds)
WORDS = json.load(open(os.path.join(AUD, 'words.json')))                 # whisper words per raw take (source seconds)

def load(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(r, dtype=np.float32).copy()
def envdb(x):
    n = len(x) // Wn; return 20 * np.log10(np.sqrt((x[:n * Wn].reshape(n, Wn) ** 2).mean(1) + 1e-12))

out, det, cmap = [], [], []; t = 0.0
def emit(seg, dseg):
    global t; out.append(seg); det.append(dseg); t += len(seg) / SR
for ti, (name, cut, ov) in enumerate(TAKES):
    d = load(f"{AUD}/clean/{name}.wav"); x = load(f"{AUD}/clean2/{name}.wav"); n = min(len(d), len(x)); d, x = d[:n], x[:n]
    for tk, a, b in BEEPS:                                               # the buzzing beep, laid over exactly that word
        if tk != name: continue
        A, B = int(a * SR), int(b * SR); tt = np.arange(B - A) / SR
        tone = (np.sign(np.sin(2 * np.pi * 1000 * tt)) * .55 + np.sin(2 * np.pi * 1000 * tt) * .45) * .33 * (1 + .3 * np.sign(np.sin(2 * np.pi * 60 * tt)))
        f = int(.005 * SR); e = np.ones(B - A); e[:f] = np.linspace(0, 1, f); e[-f:] = np.linspace(1, 0, f)
        x[A:B] = x[A:B] * (1 - e) + tone * e; d[A:B] = d[A:B] * (1 - e) + tone * e
    e = envdb(d); thr = max(e.max() - 38, -55); sp = e > thr; segs = []; i = 0
    while i < len(sp):
        if sp[i]:
            j = i
            while j < len(sp) and sp[j]: j += 1
            segs.append([i, j]); i = j
        else: i += 1
    m = []
    for s in segs:
        if m and s[0] - m[-1][1] < 6: m[-1][1] = s[1]
        else: m.append(s)
    m = [s for s in m if s[1] - s[0] >= 5 and s[1] * Wn / SR > cut]
    ws = [w for w in WORDS[name + ".m4a"] if w[0] >= cut - .05]
    hold = LEAD if ti == 0 else HOLD_BEFORE.get(name, JOIN)
    emit(np.zeros(int(hold * SR), np.float32), np.zeros(int(hold * SR), np.float32))
    prev_b = None
    for k, (a, b) in enumerate(m):
        a = max(0, a * Wn / SR - .04); b = min(n / SR, b * Wn / SR + .06)
        if k == 0: a = max(a, cut)
        if prev_b is not None:
            a = max(a, prev_b); nxt = [w for w in ws if w[0] >= prev_b - .05]; key = nxt[0][2].strip(" ,.?") if nxt else ""
            keep = min(a - prev_b, ov.get(key, GAP)); z = np.zeros(int(keep * SR), np.float32); emit(z, z)
        seg = x[int(a * SR):int(b * SR)].copy(); dseg = d[int(a * SR):int(b * SR)].copy(); f = int(.012 * SR)
        seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        cmap.append([name, round(a, 3), round(b, 3), round(t, 3)]); emit(seg, dseg); prev_b = b
z = np.zeros(int(TAIL * SR), np.float32); emit(z, z)
y = np.concatenate(out); dy = np.concatenate(det)
raw = os.path.join(ED, 'voice-cut.wav')
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af",
  "acompressor=threshold=-22dB:ratio=2.5:attack=6:release=100:makeup=3dB,loudnorm=I=-14:TP=-1.5:LRA=7,volume=1.8dB,alimiter=limit=0.82:level=false",
  "-c:a", "pcm_s24le", os.path.join(ED, 'voice-v3.wav')], input=y.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", raw], input=y.tobytes(), check=True)

# words on the new timeline: whisper on the cut, then each start pushed to where his voice really begins
# (whisper puts a word's start back into the pause before it: "And" and "if" landed in the shot before theirs)
from faster_whisper import WhisperModel
mdl = WhisperModel('small.en', device='cpu', compute_type='int8')
segs, _ = mdl.transcribe(raw, word_timestamps=True, initial_prompt='Persona 5 Royale, Cyberpunk 2077, Claude.')
W = [{'word': w.word.strip(), 't': round(w.start, 2), 'end': round(w.end, 2)} for s in segs for w in s.words]
de = envdb(dy); dthr = de.max() - 38
for w in W:
    i0, i1 = int(w['t'] * 100), int(w['end'] * 100)
    if i0 < len(de) and de[i0] < dthr:
        for i in range(i0, min(i1, len(de))):
            if de[i] >= dthr: w['t'] = round(i / 100, 2); break
BT = []
for tk, a, b in BEEPS:
    for nm, sa, sb, t0 in cmap:
        if nm == tk and sa - .01 <= a <= sb: BT.append((round(t0 + a - sa, 2), round(t0 + b - sa, 2)))
for w in W:                                                              # whisper hears a beep as "****": snap it to the nearest beep
    if '*' in w['word'] and BT:
        a, b = min(BT, key=lambda q: abs(q[0] - w['t'])); w['t'], w['end'], w['beep'] = a, b, True
json.dump(W, open(os.path.join(ED, 'timing.json'), 'w'), indent=0)

# shot starts: each shot cuts on the first word it carries (persona: a beat of black before the title lands)
# each anchor is the shot's first two words, so a common word ("and", "if") can't match the wrong place
ANCH = [("the contact", 0), ("it took", .08), ("and i", .08), ("claude wrote", .08), ("which sounds", .08), ("but that's", .08),
        ("because it'll", .08), ("if you", .08), ("so every", .08), ("and if", .08), ("persona 5", .4), ("it is", .08),
        ("what's so", .08), ("if you", .08), ("so go", .08)]
S = []; idx = 0; low = [w['word'].lower().strip(".,?!") for w in W]
for k, (a, pre) in enumerate(ANCH):
    a1, a2 = a.split()
    while idx < len(low) - 1 and not (low[idx] == a1 and low[idx + 1] == a2): idx += 1
    S.append(0 if k == 0 else round(W[idx]['t'] - pre, 2)); idx += 1
dur = round(len(y) / SR, 2)
json.dump({'shots': S, 'dur': dur, 'beeps': BT}, open(os.path.join(ED, 'shots.json'), 'w'))
os.remove(raw)
print('dur', dur, 'shots', S, 'beeps', BT)
