import asyncio
import json
import os
import edge_tts
from voice_preset import PITCH, RATE, VOICE

SCENES = [
    {
        "id": "hook",
        "text": "Pernah nggak sih kamu bingung, kenapa huruf di keyboard HP dan laptop itu acak jadi Q W E R T Y, bukan urut A B C D E?",
    },
    {
        "id": "jam_1873",
        "text": "Jawabannya ada di tahun seribu delapan ratus tujuh puluh tiga! Mesin ketik zaman dulu memakai batang besi yang mengayun ke kertas. Kalau diketik cepat, batang besinya sering bertabrakan dan macet!",
    },
    {
        "id": "qwerty_fix",
        "text": "Akhirnya, sang penemu Christopher Latham Sholes memisahkan huruf yang sering dipakai berdekatan agar batang besinya tidak saling nyangkut. Dari situlah lahir susunan QWERTY!",
    },
    {
        "id": "quiz",
        "text": "Tebak cepat tiga detik! Tujuan awal susunan QWERTY adalah: A, biar keren, atau B, mencegah mesin ketik macet? Tiga, dua, satu... Betul, jawabannya B!",
    },
    {
        "id": "challenge",
        "text": "Fakta seru buat kamu cek sekarang di keyboard HP-mu: kata TYPEWRITER ternyata bisa diketik HANYA pakai baris huruf paling atas lho!",
    },
    {
        "id": "cta",
        "text": "Coba tes ketik kata TYPEWRITER di komentar pakai baris atas, berhasil nggak? Follow Pak Guru Gayeng untuk kisah teknologi 3D seru lainnya!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"qwerty-{scene_id}.mp3")
    for attempt in range(4):
        try:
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
                "audioFile": f"audio/qwerty-{scene_id}.mp3",
                "text": text,
                "durationMs": duration_ms,
                "words": timings,
            }
        except Exception:
            if attempt == 3:
                raise
            await asyncio.sleep(1.5)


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

    out_json = os.path.join(DATA_DIR, "qwerty1873Data.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
