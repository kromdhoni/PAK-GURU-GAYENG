import asyncio
import json
import os
import edge_tts
from voice_preset import PITCH, RATE, VOICE

SCENES = [
    {
        "id": "hook",
        "text": "Pernah kesel aplikasi error terus dibilang kena bug? Tahu nggak, istilah itu mendunia gara-gara seekor serangga beneran yang nyangkut di dalam komputer!",
    },
    {
        "id": "setup_1947",
        "text": "Kejadiannya sembilan September seribu sembilan ratus empat puluh tujuh di Universitas Harvard. Saat itu, komputer Mark Two ukurannya sebesar satu ruangan penuh dan memakai ribuan sakelar besi!",
    },
    {
        "id": "incident",
        "text": "Tiba-tiba komputer raksasa itu error dan macet total! Para insinyur bingung memeriksa kabel demi kabel, sampai mereka membuka Panel F, Relay nomor tujuh puluh.",
    },
    {
        "id": "discovery",
        "text": "Ternyata di sela sakelar itu terjepit seekor ngengat asli yang tertarik cahaya lampu hangat! Gara-gara satu serangga kecil, komputer segede ruangan langsung tumbang!",
    },
    {
        "id": "logbook",
        "text": "Ngengat itu langsung ditempel selotip di buku log resmi dengan catatan legendaris: kasus nyata pertama ditemukannya bug! Bukunya masih tersimpan di museum Smithsonian sampai hari ini.",
    },
    {
        "id": "cta",
        "text": "Lucu banget kan sejarah di balik kata debugging? Menurutmu kisah teknologi apa lagi yang seru dibikin diorama 3D? Komen dan follow Pak Guru Gayeng!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"bug1947-{scene_id}.mp3")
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
                "audioFile": f"audio/bug1947-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "bug1947Data.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
