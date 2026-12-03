import asyncio
import json
from pathlib import Path

import edge_tts
from voice_preset import PITCH, PRESET_NAME, RATE, VOICE

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
DATA_FILE = ROOT / "src" / "data" / "juiceJackingData.json"

SCENES = [
    {
        "id": "hook",
        "title": "Hook: Charger Umum Bandara Bisa Nyedot Data?",
        "text": (
            "Cuma colok kabel cas di bandara atau mal, kok foto sama data HP bisa ikut tersedot?! "
            "Hati-hati, ini teknik Juice Jacking yang sering bikin korban kecolongan!"
        ),
    },
    {
        "id": "usb_anatomy",
        "title": "X-Ray Kabel USB: 4 Jalur Listrik & Data",
        "text": (
            "Kenapa bisa begitu? Lihat isi kabel USB kamu! "
            "Di dalamnya ada empat kawat utama: dua kawat untuk mengalirkan listrik baterai, "
            "dan dua kawat lagi khusus untuk mengirim data! "
            "Jadi saat kamu ngecas, pintu data HP-mu ikut terbuka!"
        ),
    },
    {
        "id": "hidden_chip",
        "title": "Chip Tersembunyi di Balik Port USB Publik",
        "text": (
            "Di balik port USB umum yang sudah dimodifikasi, hacker menyembunyikan chip komputer mini! "
            "Begitu kabel tercolok, selain mengisi baterai, chip itu diam-diam menyedot foto, kontak, "
            "bahkan menyusupkan malware ke HP kamu!"
        ),
    },
    {
        "id": "quiz",
        "title": "Kuis Interaktif 3 Detik",
        "text": (
            "Tes cepat tiga detik! Kalau baterai sekarat di bandara, cara ngecas mana yang paling aman? "
            "A, colok kabel USB langsung ke port USB tembok. "
            "Atau B, pakai kepala adaptor sendiri ke colokan listrik, atau pakai powerbank! "
            "Tiga, dua, satu! Betul banget, jawabannya B!"
        ),
    },
    {
        "id": "defense",
        "title": "3 Jurus Aman Anti Juice Jacking",
        "text": (
            "Biar HP selalu aman saat traveling, ingat tiga jurus ini! "
            "Satu, pakai powerbank atau kepala adaptor sendiri ke stopkontak. "
            "Dua, pakai USB Data Blocker yang memutus jalur data. "
            "Tiga, kalau muncul izin akses data di layar HP, langsung pilih tolak!"
        ),
    },
    {
        "id": "cta",
        "title": "Cheat Sheet & CTA Pak Guru Gayeng",
        "text": (
            "Simpan tips anti Juice Jacking ini dan bagikan ke teman yang hobi traveling! "
            "Follow Pak Guru Gayeng untuk edukasi teknologi seru lainnya!"
        ),
    },
]

SCENE_PAUSE_MS = 450


async def generate_scene(scene: dict) -> dict:
    audio_path = AUDIO_DIR / f"juice3d-{scene['id']}.mp3"

    for attempt in range(1, 5):
        words = []
        audio_chunks = bytearray()
        try:
            communicate = edge_tts.Communicate(
                scene["text"],
                VOICE,
                rate=RATE,
                pitch=PITCH,
                boundary="WordBoundary",
            )
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio_chunks.extend(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    start_ms = chunk["offset"] / 10000
                    dur_ms = chunk["duration"] / 10000
                    words.append(
                        {
                            "text": chunk["text"],
                            "startMs": round(start_ms, 1),
                            "endMs": round(start_ms + dur_ms, 1),
                        }
                    )
            if audio_chunks and words:
                audio_path.write_bytes(audio_chunks)
                break
        except Exception as exc:
            print(f"  [retry {attempt}/4] {scene['id']} error: {exc}")
            if attempt == 4:
                raise
            await asyncio.sleep(1.5)

    last_end_ms = words[-1]["endMs"] if words else 3000.0
    duration_ms = round(last_end_ms + SCENE_PAUSE_MS, 1)

    return {
        "id": scene["id"],
        "title": scene["title"],
        "text": scene["text"],
        "audioFile": f"audio/juice3d-{scene['id']}.mp3",
        "durationMs": duration_ms,
        "words": words,
    }


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)

    print(f"Generating voiceover for Video #16 (3D Juice Jacking) using {PRESET_NAME} ({VOICE})...")
    scenes_out = []
    total_ms = 0.0

    for scene in SCENES:
        result = await generate_scene(scene)
        result["startMs"] = round(total_ms, 1)
        total_ms += result["durationMs"]
        scenes_out.append(result)
        print(
            f"  [OK] {scene['id']}: {result['durationMs']/1000:.2f}s ({len(result['words'])} words)"
        )

    payload = {
        "voice": VOICE,
        "rate": RATE,
        "pitch": PITCH,
        "totalDurationMs": round(total_ms, 1),
        "scenes": scenes_out,
    }
    DATA_FILE.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {DATA_FILE} — Total raw duration: {total_ms/1000:.2f}s")


if __name__ == "__main__":
    asyncio.run(main())
