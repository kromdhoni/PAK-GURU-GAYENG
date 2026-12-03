import asyncio
import json
import os
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "+6%"

SCENES = [
    {
        "id": "hook",
        "text": "Pernah kesel nggak, pas lagi rebahan di pojok kamar, sinyal Wi-Fi tiba-tiba cuma satu bar dan muter-muter terus?",
    },
    {
        "id": "walls",
        "text": "Ternyata, penyebab utamanya bukan cuma jarak dari router, tapi karena tembok beton, kaca, dan lemari yang menyerap gelombang radio Wi-Fi.",
    },
    {
        "id": "bands",
        "text": "Selain itu, ada dua jenis frekuensi Wi-Fi. Lima gigahertz itu kencang banget, tapi susah menembus tembok. Sedangkan dua koma empat gigahertz lebih kuat menembus tembok, tapi kecepatannya lebih pelan.",
    },
    {
        "id": "tips",
        "text": "Solusinya gampang! Pindahkan router ke posisi tengah dan agak tinggi, jangan taruh di balik lemari, atau pasang Access Point dan Mesh Wi-Fi tambahan.",
    },
    {
        "id": "cta",
        "text": "Sekarang sudah paham kan kenapa Wi-Fi di pojok kamar sering lemot? Follow Pak Guru Gayeng untuk belajar jaringan dan teknologi dengan cara yang seru!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"wifi-{scene_id}.mp3")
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
        "audioFile": f"audio/wifi-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "wifiLemotData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
