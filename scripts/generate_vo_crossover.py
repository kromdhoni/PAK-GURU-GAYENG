import asyncio
import json
import os
import edge_tts
from voice_preset import PITCH, RATE, VOICE

SCENES = [
    {
        "id": "hook",
        "text": "Setelah paham kabel Straight, sekarang giliran pasangannya: Kabel LAN Crossover! Nggak perlu hafal mati, ada trik super gampangnya!",
    },
    {
        "id": "fungsi",
        "text": "Kabel Crossover dipakai untuk menghubungkan perangkat sejenis, seperti PC ke PC, Switch ke Switch, atau Router ke Router. Ujung A memakai standar T568B, sedangkan Ujung B memakai T568A!",
    },
    {
        "id": "urutan_a",
        "text": "Trik hafalnya gampang banget: cukup tukar warna Oranye dan Hijau di pin satu-tiga dan dua-enam! Jadi urutan T568A adalah: putih hijau, hijau, putih oranye, biru, putih biru, oranye, putih cokelat, cokelat!",
    },
    {
        "id": "tester",
        "text": "Pas dites pakai LAN tester, lampunya beda dengan Straight! Saat Master menyala satu sampai delapan, lampu Remote menyala berurutan: tiga, enam, satu, empat, lima, dua, tujuh, delapan! Kalau cocok, berarti sukses!",
    },
    {
        "id": "cta",
        "text": "Simpan video ini bareng video kabel Straight tadi biar makin siap praktik lab dan ujian! Follow Pak Guru Gayeng untuk materi jaringan lainnya!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"cross-{scene_id}.mp3")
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
                "audioFile": f"audio/cross-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "kabelCrossoverData.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
