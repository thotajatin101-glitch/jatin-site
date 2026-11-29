# Dev-only: the identity reel's sound effects, synthesised and placed on his words (edit/timing.json). Never ships.
# No whooshes or noise sweeps anywhere (his rule, 2026-11-15). The cuss beeps are already in his voice track.
#   python3 personal-brand/kit/studio/video/sfx-identity.py <reel>/edit
# writes <edit>/sfx.wav (48k mono) and <edit>/mix.wav (voice + sfx)
import json, sys, wave, subprocess
import numpy as np

E = sys.argv[1]; SR = 48000; DUR = 43.3; N = int(DUR * SR) + SR
rng = np.random.default_rng(11)
W = json.load(open(f'{E}/timing.json'))
def wt(s, after=0):
    for q in W:
        if q['t'] >= after and ''.join(ch for ch in q['word'].lower() if ch.isalnum() or ch == "'") == s: return q['t']
    return after
out = np.zeros(N)
def put(x, t, g=1.0):
    i = int(t * SR); x = x[:max(0, N - i)]; out[i:i + len(x)] += x * g
def tt(d): return np.arange(int(d * SR)) / SR
def env(d, a, dec): t = tt(d); return np.minimum(1, t / a) * np.exp(-t / dec)

def ring():        # a desk phone's bell-ish electronic ring: two tones trading at 20Hz
    t = tt(.8); f = np.where((t * 20).astype(int) % 2, 1250, 1500)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .01) * np.clip((.8 - t) / .25, 0, 1) * .35
def blip(f, d=.035, g=.25):
    t = tt(d); return np.sign(np.sin(2 * np.pi * f * t)) * env(d, .001, d / 3) * g
def click(g=.5):   # a mouse click: two tiny transients
    x = np.zeros(int(.04 * SR)); n = rng.standard_normal(200) * np.exp(-np.arange(200) / 30); x[:200] += n; x[480:680] += n * .6
    return x * g
def chime():       # a cheap little success chime: two bright notes
    a = tt(.5); n1 = np.sin(2 * np.pi * 1568 * a) * env(.5, .003, .12); n2 = np.sin(2 * np.pi * 2093 * a) * env(.5, .003, .18)
    x = np.zeros(int(.6 * SR)); x[:len(n1)] += n1 * .3; x[int(.09 * SR):int(.09 * SR) + len(n2)] += n2 * .3; return x
def thud(f0=120, f1=45, d=.35, g=.7):
    t = tt(d); f = f1 + (f0 - f1) * np.exp(-t / .05); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, .002, .09) * g
def ding():        # flat, a little off
    t = tt(.7); return (np.sin(2 * np.pi * 880 * t) + .4 * np.sin(2 * np.pi * 1763 * t)) * env(.7, .002, .2) * .22
def crack():       # the whip: one hard transient, no sweep
    d = .09; t = tt(d); n = rng.standard_normal(len(t)); n = np.diff(np.concatenate([[0], n]))   # bright
    return n * env(d, .0005, .012) * .9 + np.sin(2 * np.pi * 2600 * t) * env(d, .0005, .01) * .3
def snap():        # metal snap + the chain coming apart
    d = .9; t = tt(d); x = rng.standard_normal(len(t)) * env(d, .0005, .015) * .8
    for f, a in ((2140, .25), (3310, .18), (5230, .12), (1180, .2)): x += np.sin(2 * np.pi * f * t) * env(d, .0005, .25) * a
    for k in range(22):                                              # links hitting each other as they fly
        i = int((.05 + rng.random() * .6) * SR); m = rng.standard_normal(300) * np.exp(-np.arange(300) / 40) * (.25 + rng.random() * .2)
        x[i:i + 300] += m * (1 - i / len(t))
    return x
def keys(n, t0, t1):
    for i in range(n): put(click(.18), t0 + (t1 - t0) * i / n)

TROUNDS = wt('rounds'); TDONE = wt('done', 8); TPROB = wt('problem', 10); TTEMP = wt('template', 18); TWHIP = wt('whipping', 19)
TTHIS = wt('this', 23); TTHAT = wt('that', 23.9); TPER = wt('persona', 28); TCYB = wt('cyberpunk', 30); TGO = wt('go', 40.5)
TFK = next((q['t'] for q in W if q.get('beep') and q['t'] > 40), 42.15)
S = [0, 2.95, 4.55, 6.45, 8.2, 10.42, 12.3, 15.2, 19.4, 24.9, 28.6, 32.8, 36.5, 38.8, 40.55]

put(ring(), 0.0); put(ring(), .95, .5)                                  # S1 the phone rings
for i in range(27): put(blip(1800 + 40 * i, .02, .12), S[1] + .05 + i * (TROUNDS + .25 - S[1] - .05) / 27)   # S2 each round lands
keys(14, S[3] + .1, S[3] + .8)                                          # S4 typing the ask
put(chime(), TDONE)                                                     # S5 done
put(thud(), TPROB); put(click(.4), TPROB)                               # S6 problem.
put(ding(), TTEMP + .45)                                                # S8 a template. *ding*
for i in range(7): put(blip(620, .045, .2), S[8] + .25 + i * .32)      # S9 error pops
put(crack(), TWHIP); put(click(.6), TTHIS); put(click(.6), TTHAT)       # whip, this, that
put(thud(90, 50, .25, .45), TPER); put(thud(90, 50, .25, .45), TCYB)   # S11 titles land
put(snap(), TGO, .9); put(thud(160, 40, .5, .8), TGO)                   # S15 the phone snaps open
put(thud(110, 40, .4, .6), TFK + .12)                                   # JATIN lands

pk = np.abs(out).max(); out = out / pk * .7 if pk > .7 else out
def wav(p, x):
    with wave.open(p, 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
wav(f'{E}/sfx.wav', out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{E}/voice-v2.wav', '-i', f'{E}/sfx.wav', '-filter_complex',
  '[1]volume=-9dB[s];[0][s]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=9,alimiter=limit=0.84:level=false', '-ar', '48000', '-c:a', 'pcm_s24le', f'{E}/mix.wav'], check=True)
print('sfx + mix ->', E)
