import asyncio
import json
import os
import edge_tts
from voice_preset import PITCH, RATE, VOICE

SCENES = [
    {
        "id": "hook",
        "text": "Baru dengar kata IP Address dan Subnetting slash dua puluh empat langsung pusing? Tenang! Pak Guru Gayeng jelaskan pakai analogi kompleks perumahan!",
    },
    {
        "id": "anatomy",
        "text": "Lihat contoh IP ini: 192 titik 168 titik 1 titik 10 slash 24. Tiga angka depan itu Network ID, ibarat nama kompleks perumahan. Sedangkan angka sepuluh di belakang itu Host ID, ibarat nomor rumahmu!",
    },
    {
        "id": "conflict",
        "text": "Di dalam satu jaringan, semua perangkat wajib punya nama kompleks yang sama, tapi nomor rumahnya harus beda! Kalau ada dua perangkat pakai nomor rumah yang sama, terjadilah IP Conflict dan internetnya langsung macet!",
    },
    {
        "id": "range_254",
        "text": "Kenapa slash dua puluh empat hanya muat 254 perangkat aktif? Dari angka nol sampai dua ratus lima puluh lima totalnya 256 alamat. Nol dipakai sebagai gerbang kompleks, dua ratus lima puluh lima untuk toa pengumuman Broadcast, sisanya satu sampai 254 bebas dipakai!",
    },
    {
        "id": "quiz",
        "text": "Tes cepat tiga detik! Alamat mana yang dipakai untuk mengirim pesan Broadcast ke semua perangkat: A, titik satu, atau B, titik dua ratus lima puluh lima? Tiga, dua, satu... Betul, jawabannya B!",
    },
    {
        "id": "cta",
        "text": "Gampang banget kan paham IP Address dan slash dua puluh empat? Simpan video ini buat bekal ujian dan follow Pak Guru Gayeng untuk materi TJKT seru lainnya!",
    },
]

OUTPUT_DIR = os.path.join("public", "audio")
DATA_DIR = os.path.join("src", "data")
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


async def generate_scene(scene_id: str, text: str):
    out_mp3 = os.path.join(OUTPUT_DIR, f"ip24-{scene_id}.mp3")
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
                "audioFile": f"audio/ip24-{scene_id}.mp3",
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

    out_json = os.path.join(DATA_DIR, "ipSubnet24Data.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_json} | Total duration: {payload['totalDurationMs']}ms")


if __name__ == "__main__":
    asyncio.run(main())
