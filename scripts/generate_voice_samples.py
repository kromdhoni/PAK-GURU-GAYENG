import asyncio
import os
import subprocess
import edge_tts

VOICE = "id-ID-ArdiNeural"
SAMPLE_TEXT = (
    "Halo semuanya! Bersama Pak Guru Gayeng di sini. "
    "Yuk belajar tips teknologi dan jaringan komputer dengan cara yang seru dan gampang dipahami!"
)

OUT_DIR = os.path.join("out", "voice-samples")
os.makedirs(OUT_DIR, exist_ok=True)

PRESETS = [
    {
        "name": "1-hangat-berwibawa",
        "rate": "+4%",
        "pitch": "-5Hz",
        # Warm podcast bass boost + vocal presence + gentle compression
        "af": "equalizer=f=140:width_type=o:width=1.5:g=3.5,equalizer=f=3200:width_type=o:width=1.5:g=2,acompressor=threshold=-18dB:ratio=3:attack=10:release=120,loudnorm=I=-16:TP=-1.5:LRA=11",
    },
    {
        "name": "2-enerjik-tiktok",
        "rate": "+12%",
        "pitch": "+2Hz",
        # Bright energetic TikTok vocal clarity + punchy compressor
        "af": "highpass=f=85,equalizer=f=3800:width_type=o:width=1.5:g=3,acompressor=threshold=-16dB:ratio=4:attack=5:release=80,loudnorm=I=-15:TP=-1.5:LRA=9",
    },
    {
        "name": "3-santai-jelas",
        "rate": "+6%",
        "pitch": "-2Hz",
        # Balanced clean natural voice
        "af": "highpass=f=75,equalizer=f=220:width_type=o:width=1.5:g=1.5,acompressor=threshold=-20dB:ratio=2.5:attack=15:release=150,loudnorm=I=-16:TP=-1.5:LRA=11",
    },
]

NPX_CMD = r"C:\Program Files\nodejs\npx.cmd"


async def main():
    for p in PRESETS:
        raw_mp3 = os.path.join(OUT_DIR, f"{p['name']}-raw.mp3")
        final_mp3 = os.path.join(OUT_DIR, f"{p['name']}.mp3")

        comm = edge_tts.Communicate(
            SAMPLE_TEXT, VOICE, rate=p["rate"], pitch=p["pitch"]
        )
        await comm.save(raw_mp3)

        # Apply studio EQ/compressor via Remotion's bundled FFmpeg
        cmd = [
            NPX_CMD,
            "remotion",
            "ffmpeg",
            "-y",
            "-i",
            raw_mp3,
            "-af",
            p["af"],
            "-b:a",
            "192k",
            final_mp3,
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode == 0 and os.path.exists(final_mp3):
            os.remove(raw_mp3)
            print(f"[OK] {final_mp3} (mastered)")
        else:
            # Fallback to raw if ffmpeg fails
            os.replace(raw_mp3, final_mp3)
            print(f"[OK] {final_mp3} (raw fallback)")


if __name__ == "__main__":
    asyncio.run(main())
