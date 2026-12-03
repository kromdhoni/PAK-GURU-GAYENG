import asyncio
import json
from pathlib import Path

import edge_tts
from voice_preset import PITCH, PRESET_NAME, RATE, VOICE

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
DATA_FILE = ROOT / "src" / "data" / "wifiHackData.json"

SCENES = [
    {
        "id": "hook",
        "title": "Hook: Bahaya M-Banking di Wi-Fi Kafe",
        "text": (
            "Asyik ngopi sambil pakai Wi-Fi gratis kafe, eh tahu-tahu saldo M-Banking bisa melayang?! "
            "Hati-hati, ini cara kerja hacker mengintip datamu secara diam-diam!"
        ),
    },
    {
        "id": "evil_twin",
        "title": "Trik 1: Evil Twin (Wi-Fi Kembaran Palsu)",
        "text": (
            "Trik pertama namanya Evil Twin alias Wi-Fi kembaran palsu! "
            "Hacker bikin hotspot gratisan tanpa password yang namanya mirip banget sama Wi-Fi kafe asli. "
            "Begitu HP kamu nyambung, semua jalur internetmu langsung dikuasai laptop hacker."
        ),
    },
    {
        "id": "mitm",
        "title": "Trik 2: Man in the Middle & Packet Sniffing",
        "text": (
            "Lanjut ke trik kedua, Man in the Middle! "
            "Hacker duduk di tengah antara HP kamu dan server bank. "
            "Saat kamu ketik username, PIN, atau kode OTP di halaman palsu atau tanpa gembok HTTPS, "
            "paket datanya lewat laptop hacker dan langsung terbaca mentah-mentah!"
        ),
    },
    {
        "id": "quiz",
        "title": "Kuis Interaktif 3 Detik",
        "text": (
            "Tes cepat tiga detik! Saat wajib transfer M-Banking di kafe, mana yang paling aman? "
            "A, pakai Wi-Fi gratis kafe tanpa password. "
            "Atau B, matikan Wi-Fi lalu pakai kuota seluler sendiri! "
            "Tiga, dua, satu! Betul banget, jawabannya B!"
        ),
    },
    {
        "id": "tips",
        "title": "3 Aturan Emas Aman di Kafe",
        "text": (
            "Catat tiga aturan emas biar rekening aman di kafe! "
            "Satu, selalu pakai kuota data seluler untuk M-Banking. "
            "Dua, matikan fitur auto connect Wi-Fi di HP. "
            "Tiga, kalau terpaksa pakai Wi-Fi umum, aktifkan VPN dan cek gembok HTTPS!"
        ),
    },
    {
        "id": "cta",
        "title": "Cheat Sheet & CTA Pak Guru Gayeng",
        "text": (
            "Simpan contekan anti sadap ini dan kirim ke teman nongkrongmu biar nggak jadi korban! "
            "Follow Pak Guru Gayeng untuk ilmu teknologi seru lainnya!"
        ),
    },
]

SCENE_PAUSE_MS = 450


async def generate_scene(scene: dict) -> dict:
    audio_path = AUDIO_DIR / f"wifihack-{scene['id']}.mp3"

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
        "audioFile": f"audio/wifihack-{scene['id']}.mp3",
        "durationMs": duration_ms,
        "words": words,
    }


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)

    print(f"Generating voiceover for Video #15 using {PRESET_NAME} ({VOICE})...")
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
