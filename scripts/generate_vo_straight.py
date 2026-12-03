import asyncio
import json
import os
import edge_tts
from voice_preset import PITCH, RATE, VOICE

SCENES = [
    {
        "id": "hook",
        "text": "Masih sering ketuker urutan warna pas praktik merakit kabel LAN Straight? Sini, Pak Guru Gayeng ajarkan cara gampangnya dalam satu menit!",
    },
    {
        "id": "alat",
        "text": "Kabel Straight dipakai untuk menghubungkan perangkat berbeda, seperti PC ke Switch atau Router. Siapkan empat alat wajib: kabel UTP, konektor RJ-45, tang crimping, dan LAN tester.",
    },
    {
        "id": "urutan",
        "text": "Ini urutan warna standar T568B yang wajib kamu hafal, dan kedua ujungnya sama persis! Satu: putih oranye. Dua: oranye. Tiga: putih hijau. Empat: biru. Lima: putih biru. Enam: hijau. Tujuh: putih cokelat. Delapan: cokelat!",
    },
    {
        "id": "crimping",
        "text": "Caranya: kupas kulit kabel sekitar dua sentimeter, luruskan dan susun warnanya, lalu potong rata. Masukkan ke konektor RJ-45 dengan klip pengunci di bawah sampai mentok, lalu jepit pakai tang crimping sampai bunyi klik!",
    },
    {
        "id": "tester",
        "text": "Terakhir, colokkan kedua ujung kabel ke LAN tester! Kalau lampu satu sampai delapan menyala berurutan dan serempak tanpa ada yang mati, berarti kabel Straight-mu sukses!",
    },
    {
        "id": "cta",
        "text": "Simpan video ini buat contekan pas praktik lab atau ujian UKK TJKT! Next mau dibahas kabel Crossover? Komen dan follow Pak Guru Gayeng!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"straight-{scene_id}.mp3")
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
                "audioFile": f"audio/straight-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "kabelStraightData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
