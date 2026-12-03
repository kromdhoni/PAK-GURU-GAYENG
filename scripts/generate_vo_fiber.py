import asyncio
import json
import os
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "+6%"

SCENES = [
    {
        "id": "hook",
        "text": "Tahu nggak, internet ngebut di rumah dan sekolahmu ternyata dikirim pakai cahaya di dalam kabel kaca setipis rambut?",
    },
    {
        "id": "structure",
        "text": "Kabel Fiber Optik punya inti kaca super bening bernama Core, yang dibungkus lapisan pemantul bernama Cladding supaya cahaya tidak bocor keluar.",
    },
    {
        "id": "reflection",
        "text": "Data internet diubah menjadi kedipan cahaya biner nol dan satu, lalu dipantulkan terus-menerus di dalam kaca dengan kecepatan hampir secepat cahaya.",
    },
    {
        "id": "compare",
        "text": "Beda dengan kabel tembaga yang memakai listrik dan gampang terganggu, fiber optik tahan gangguan elektromagnetik, bisa menempuh puluhan kilometer, dan jauh lebih cepat!",
    },
    {
        "id": "cta",
        "text": "Keren banget kan teknologi di balik kabel tipis ini? Follow Pak Guru Gayeng untuk belajar jaringan dan teknologi seru lainnya!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"fiber-{scene_id}.mp3")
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
        "audioFile": f"audio/fiber-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "fiberOptikData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
