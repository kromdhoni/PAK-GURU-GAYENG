import asyncio
import json
import os
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "+6%"

SCENES = [
    {
        "id": "hook",
        "text": "Pernah kepikiran, apa yang sebenarnya terjadi dalam satu detik saat kamu klik sebuah link?",
    },
    {
        "id": "dns",
        "text": "Begitu jari kamu menyentuh layar, HP langsung mengirim permintaan lewat router ke DNS Server, alias buku teleponnya internet, untuk mengubah nama website menjadi alamat IP.",
    },
    {
        "id": "https",
        "text": "Setelah alamat IP ketemu, browser membangun koneksi aman dengan enkripsi HTTPS, lalu mengirim paket data melewati puluhan router hingga ribuan kilometer jauhnya.",
    },
    {
        "id": "server",
        "text": "Server tujuan langsung membalas dengan memecah teks, gambar, dan video menjadi ratusan paket data kecil yang meluncur balik ke HP kamu.",
    },
    {
        "id": "render",
        "text": "Terakhir, browser merakit semua paket itu menjadi tampilan website yang utuh. Semua proses rumit ini terjadi kurang dari satu detik! Follow akun ini untuk belajar jaringan dan teknologi seru lainnya.",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"klik-link-{scene_id}.mp3")
    communicate = edge_tts.Communicate(
        text, VOICE, rate=RATE, boundary="WordBoundary"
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
        "audioFile": f"audio/klik-link-{scene_id}.mp3",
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
        "totalDurationMs": cursor_ms + 600,
        "scenes": results,
    }

    out_json = os.path.join(DATA_DIR, "klikLinkData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
