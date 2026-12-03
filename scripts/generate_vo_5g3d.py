import asyncio
import json
import os
import edge_tts
from voice_preset import PITCH, RATE, VOICE

SCENES = [
    {
        "id": "hook",
        "text": "Pernah kepikiran nggak, pas kamu lagi di jalan tanpa Wi-Fi, gimana caranya sinyal 4G dan 5G bisa sampai ke HP-mu secepat kilat?",
    },
    {
        "id": "hp_to_bts",
        "text": "Saat kamu kirim pesan atau buka video, antena kecil di dalam HP langsung memancarkan gelombang radio ke menara tinggi di sekitar kotamu yang bernama Menara BTS.",
    },
    {
        "id": "bts_to_core",
        "text": "Dari Menara BTS, datamu tidak melayang lagi di udara, melainkan langsung meluncur super cepat lewat kabel fiber optik bawah tanah menuju pusat jaringan operator dan internet dunia!",
    },
    {
        "id": "4g_vs_5g",
        "text": "Nah, bedanya 4G dan 5G itu ibarat jalan raya! 5G memakai frekuensi gelombang lebih rapat dan jalur jauh lebih lebar, sehingga kecepatan unduh bisa berkali-kali lipat lebih ngebut dan nyaris tanpa jeda!",
    },
    {
        "id": "cta",
        "text": "Keren kan perjalanan sinyal di balik satu klik HP-mu? Di kotamu sekarang sudah dapat sinyal 5G belum? Tulis di komentar dan follow Pak Guru Gayeng!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"sinyal5g-{scene_id}.mp3")
    communicate = edge_tts.Communicate(
        text, VOICE, rate=RATE, pitch=PITCH, boundary="WordBoundary"
    )
    words = []
    sentences = []
    audio_bytes = bytearray()

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start_ms = round(chunk["offset"] / 10_000)
            dur_ms = round(chunk["duration"] / 10_000)
            words.append(
                {
                    "text": chunk["text"],
                    "startMs": start_ms,
                    "endMs": start_ms + dur_ms,
                }
            )
        elif chunk["type"] == "SentenceBoundary":
            start_ms = round(chunk["offset"] / 10_000)
            dur_ms = round(chunk["duration"] / 10_000)
            sentences.append(
                {
                    "text": chunk["text"],
                    "startMs": start_ms,
                    "endMs": start_ms + dur_ms,
                }
            )

    with open(out_mp3, "wb") as f:
        f.write(audio_bytes)

    timings = words if words else sentences
    duration_ms = (timings[-1]["endMs"] + 450) if timings else 3000
    return {
        "id": scene_id,
        "audioFile": f"audio/sinyal5g-{scene_id}.mp3",
        "text": text,
        "durationMs": duration_ms,
        "words": timings,
    }


async def main():
    results = []
    cursor_ms = 0
    for scene in SCENES:
        res = await generate_scene(scene["id"], scene["text"])
        res["globalStartMs"] = cursor_ms
        res["globalEndMs"] = cursor_ms + res["durationMs"]
        cursor_ms = res["globalEndMs"]
        results.append(res)
        print(
            f"[OK] {scene['id']}: {res['durationMs']}ms ({len(res['words'])} word boundaries)"
        )

    payload = {
        "voice": VOICE,
        "rate": RATE,
        "pitch": PITCH,
        "totalDurationMs": cursor_ms + 600,
        "scenes": results,
    }

    out_json = os.path.join(DATA_DIR, "sinyal5gData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
