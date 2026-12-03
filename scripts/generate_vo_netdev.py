import asyncio
import json
import os
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "+6%"

SCENES = [
    {
        "id": "hook",
        "text": "Bentuknya sama-sama kotak dengan banyak kabel, tapi masih sering ketuker bedanya Hub, Switch, Router, dan Access Point? Yuk pahami pakai analogi super gampang!",
    },
    {
        "id": "hub_switch",
        "text": "Pertama, Hub itu ibarat toa masjid. Kalau ada data masuk, dia teriak kirim ke semua komputer sekaligus, jadi gampang macet. Nah, kalau Switch itu kurir pintar, data langsung diantar tepat ke satu komputer tujuan saja!",
    },
    {
        "id": "router",
        "text": "Ketiga, Router itu ibarat GPS dan polisi lalu lintas. Tugasnya menghubungkan jaringan rumah atau sekolahmu ke internet, lalu mencarikan jalan paling cepat untuk paket data.",
    },
    {
        "id": "ap",
        "text": "Keempat, Access Point itu pemancar Wi-Fi. Dia mengubah internet dari kabel LAN menjadi sinyal tanpa kabel, supaya HP dan laptopmu bisa langsung konek!",
    },
    {
        "id": "quiz",
        "text": "Sekarang tebak cepat dalam tiga detik! Alat mana yang bikin HP kamu bisa konek ke Wi-Fi tanpa kabel? Tiga, dua, satu... Jawabannya C, Access Point!",
    },
    {
        "id": "cta",
        "text": "Benar nggak tebakanmu? Tulis di komentar ya! Follow Pak Guru Gayeng untuk belajar jaringan dan teknologi dengan cara yang seru!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"netdev-{scene_id}.mp3")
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
        "audioFile": f"audio/netdev-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "perangkatJaringanData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
