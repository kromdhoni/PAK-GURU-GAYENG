import asyncio
import json
import os
import edge_tts
from voice_preset import PITCH, RATE, VOICE

SCENES = [
    {
        "id": "hook",
        "text": "Tahu nggak, internet dulunya bukan buat main TikTok, dan Wi-Fi ternyata ditemukan gara-gara ilmuwan yang lagi nyari lubang hitam?",
    },
    {
        "id": "arpanet",
        "text": "Cerita internet dimulai tahun 1969 lewat proyek ARPANET di Amerika. Pesan pertama yang dikirim antar komputer seharusnya kata LOGIN, tapi sistemnya langsung crash setelah huruf L dan O!",
    },
    {
        "id": "www",
        "text": "Dua puluh tahun kemudian, tahun 1989, Tim Berners-Lee menciptakan World Wide Web. Sejak saat itu, internet punya halaman website dan link yang bisa kita klik sampai sekarang.",
    },
    {
        "id": "wifi_blackhole",
        "text": "Nah, kalau Wi-Fi justru lahir dari hal tak terduga! Tahun 1990-an, astronom Australia bernama John O'Sullivan meneliti gelombang radio dari lubang hitam. Rumus matematikanya malah sukses jadi teknologi inti Wi-Fi!",
    },
    {
        "id": "timeline",
        "text": "Tahun 1997, standar Wi-Fi resmi dirilis! Dari pesan error dua huruf dan riset luar angkasa, sekarang miliaran orang bisa terhubung tanpa kabel dalam sekejap!",
    },
    {
        "id": "cta",
        "text": "Fakta mana yang baru kamu tahu hari ini: pesan error L O atau Wi-Fi dari lubang hitam? Tulis di komentar dan follow Pak Guru Gayeng!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"history-{scene_id}.mp3")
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
        "audioFile": f"audio/history-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "sejarahWifiData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
