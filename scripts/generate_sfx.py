import math
import os
import random
import struct
import wave

OUT_DIR = os.path.join("public", "sfx")
os.makedirs(OUT_DIR, exist_ok=True)
SR = 44100


def write_wav(path: str, samples: list[float]):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in samples:
            clamped = max(-1.0, min(1.0, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(frames)


def gen_pop():
    """Crisp soft UI pop for cards & badges appearing."""
    dur = 0.14
    n = int(SR * dur)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 320 + 480 * math.exp(-t * 28)
        phase += 2 * math.pi * freq / SR
        env = math.sin(min(1.0, t / 0.008) * math.pi / 2) * math.exp(-t * 30)
        out.append(0.55 * env * math.sin(phase))
    write_wav(os.path.join(OUT_DIR, "pop.wav"), out)


def gen_click():
    """Tactile mechanical keycap click for keyboard shortcuts."""
    dur = 0.07
    n = int(SR * dur)
    rng = random.Random(42)
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 85)
        body = math.sin(2 * math.pi * 1200 * t) * 0.45
        snap = (rng.uniform(-1, 1)) * 0.35 * math.exp(-t * 140)
        out.append((body + snap) * env)
    write_wav(os.path.join(OUT_DIR, "click.wav"), out)


def gen_whoosh():
    """Smooth airy transition whoosh between scenes."""
    dur = 0.32
    n = int(SR * dur)
    rng = random.Random(7)
    out = []
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        env = math.sin(p * math.pi) ** 1.6
        # Sweep filter cutoff smoothly
        alpha = 0.04 + 0.18 * math.sin(p * math.pi)
        noise = rng.uniform(-1, 1)
        lp = lp + alpha * (noise - lp)
        tone = math.sin(2 * math.pi * (140 + 220 * p) * t) * 0.12
        out.append((lp * 0.9 + tone) * env * 0.65)
    write_wav(os.path.join(OUT_DIR, "whoosh.wav"), out)


def gen_ding():
    """Bright pleasant chime for correct answers & completion."""
    dur = 0.55
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        env = math.sin(min(1.0, t / 0.006) * math.pi / 2) * math.exp(-t * 6.5)
        s = (
            0.5 * math.sin(2 * math.pi * 880 * t)
            + 0.3 * math.sin(2 * math.pi * 1318.5 * t)
            + 0.2 * math.sin(2 * math.pi * 1760 * t)
        )
        out.append(s * env * 0.55)
    write_wav(os.path.join(OUT_DIR, "ding.wav"), out)


if __name__ == "__main__":
    gen_pop()
    gen_click()
    gen_whoosh()
    gen_ding()
    print("[OK] Generated 4 SFX files in public/sfx/: pop.wav, click.wav, whoosh.wav, ding.wav")
