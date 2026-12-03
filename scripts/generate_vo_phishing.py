import asyncio
import json
import os
import edge_tts
from voice_preset import PITCH, RATE, VOICE

SCENES = [
    {
        "id": "hook",
        "text": "Hati-hati! Satu klik di link palsu bisa bikin akun WhatsApp atau M-Banking kamu langsung bobol! Ini tiga cara cepat membedakan link asli dan link penipu.",
    },
    {
        "id": "check1",
        "text": "Pertama, cek ejaan alamat websitenya dengan teliti! Penipu sering memakai huruf mirip angka atau akhiran aneh seperti titik X Y Z dan tambahan kata promo.",
    },
    {
        "id": "check2",
        "text": "Kedua, waspada kalau link langsung menyuruh download file titik A P K, atau meminta PIN dan kode O T P. Pihak resmi tidak pernah meminta kode rahasia lewat link.",
    },
    {
        "id": "check3",
        "text": "Ketiga, tahan linknya sebentar untuk melihat alamat aslinya, atau lebih aman langsung buka aplikasi resmi dan ketik sendiri alamat website di browser.",
    },
    {
        "id": "quiz",
        "text": "Tes cepat tiga detik! Mana link yang aman: A, hadiah gratis bca titik X Y Z, atau B, bca titik co titik id? Tiga, dua, satu... Betul, jawabannya B!",
    },
    {
        "id": "cta",
        "text": "Bagikan video ini ke orang tua dan temanmu biar nggak ada yang ketipu! Follow Pak Guru Gayeng untuk tips keamanan digital lainnya!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"phishing-{scene_id}.mp3")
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
        "audioFile": f"audio/phishing-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "phishingData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
