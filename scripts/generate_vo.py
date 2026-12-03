"""Config-driven edge-tts voiceover engine.

Unified replacement for the 16 legacy per-video VO generator scripts.
One engine + one JSON config per video under scripts/vo/<key>.json.

CLI:
    python scripts/generate_vo.py --list                 # print 16 keys
    python scripts/generate_vo.py <key> [--dry-run]      # generate | plan only
    python scripts/generate_vo.py                        # usage (exit 0)

--dry-run prints the payload plan (scene ids, output paths, resolved voice)
WITHOUT any network call or file writes. Normal mode streams edge-tts
(WordBoundary), writes MP3s to public/audio/, and rewrites dataFile with a
structure identical to the existing JSON. `edge_tts` is imported lazily.
"""

import asyncio
import json
import sys
from pathlib import Path

# --dry-run / --list must not write any files (incl. __pycache__).
sys.dont_write_bytecode = True

SCRIPTS_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPTS_DIR.parent

# Local import; scripts/ is sys.path[0] when run as `python scripts/generate_vo.py`.
sys.path.insert(0, str(SCRIPTS_DIR))

from vo_loader import CONFIG_KEYS, load_config, resolve_voice  # noqa: E402

AUDIO_DIR = REPO_ROOT / "public" / "audio"
SCENE_PAUSE_FALLBACK_MS = 3000  # duration fallback when no word timings (old scripts used 3000)
RETRY_SLEEP_S = 1.5


# ---------------------------------------------------------------------------
# rounding
# ---------------------------------------------------------------------------

def _round(value: float, decimals: int):
    """Round to `decimals`; return int when decimals == 0 (matches old scripts)."""
    if decimals <= 0:
        return int(round(value))
    return round(value, decimals)


# ---------------------------------------------------------------------------
# edge-tts scene generation (network) — `edge_tts` imported lazily here
# ---------------------------------------------------------------------------

async def generate_scene(scene: dict, cfg: dict, voice: dict, mp3_path: Path) -> tuple:
    import edge_tts  # lazy: loader/tests must work without edge-tts

    decimals = cfg["decimalPlaces"]
    scene_pause = cfg["scenePauseMs"]
    attempts = cfg["retryAttempts"]

    communicate_kwargs = {"rate": voice["rate"], "boundary": "WordBoundary"}
    if voice["pitch"] is not None:
        communicate_kwargs["pitch"] = voice["pitch"]

    words = []
    sentences = []
    audio_bytes = bytearray()

    last_error = None
    for attempt in range(1, attempts + 1):
        words = []
        sentences = []
        audio_bytes = bytearray()
        try:
            communicate = edge_tts.Communicate(
                scene["text"], voice["voice"], **communicate_kwargs
            )
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio_bytes.extend(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    start_ms = chunk["offset"] / 10_000
                    dur_ms = chunk["duration"] / 10_000
                    words.append(
                        {
                            "text": chunk["text"],
                            "startMs": _round(start_ms, decimals),
                            "endMs": _round(start_ms + dur_ms, decimals),
                        }
                    )
                elif chunk["type"] == "SentenceBoundary":
                    start_ms = chunk["offset"] / 10_000
                    dur_ms = chunk["duration"] / 10_000
                    sentences.append(
                        {
                            "text": chunk["text"],
                            "startMs": _round(start_ms, decimals),
                            "endMs": _round(start_ms + dur_ms, decimals),
                        }
                    )
            last_error = None
            break
        except Exception as exc:  # noqa: BLE001 — retry any transient failure
            last_error = exc
            print(
                f"  [retry {attempt}/{attempts}] {scene['id']} error: {exc}",
                file=sys.stderr,
            )
            if attempt < attempts:
                await asyncio.sleep(RETRY_SLEEP_S)
    if last_error is not None:
        raise last_error

    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    mp3_path.write_bytes(bytes(audio_bytes))

    timings = words if words else sentences
    if timings:
        last_end_ms = timings[-1]["endMs"]
        duration_ms = _round(last_end_ms + scene_pause, decimals)
    else:
        duration_ms = SCENE_PAUSE_FALLBACK_MS

    return duration_ms, timings


# ---------------------------------------------------------------------------
# payload assembly (no network) — shared by dry-run + real mode structure
# ---------------------------------------------------------------------------

def scene_audio_relpath(cfg: dict, scene_id: str) -> str:
    return f"audio/{cfg['audioPrefix']}{scene_id}.mp3"


def scene_audio_abspath(cfg: dict, scene_id: str) -> Path:
    return AUDIO_DIR / f"{cfg['audioPrefix']}{scene_id}.mp3"


def build_scene_shell(cfg: dict, scene: dict) -> dict:
    """Scene dict sans timings/duration (added later)."""
    out = {"id": scene["id"]}
    if "title" in scene:
        out["title"] = scene["title"]
    out["text"] = scene["text"]
    out["audioFile"] = scene_audio_relpath(cfg, scene["id"])
    return out


# ---------------------------------------------------------------------------
# real generation
# ---------------------------------------------------------------------------

async def run_generation(key: str) -> None:
    cfg = load_config(key)
    voice = resolve_voice(cfg)
    timing_style = cfg["timingStyle"]
    decimals = cfg["decimalPlaces"]
    tail_ms = cfg["tailMs"]

    scenes_out = []
    cursor_ms = 0

    for scene in cfg["scenes"]:
        shell = build_scene_shell(cfg, scene)
        mp3_path = scene_audio_abspath(cfg, scene["id"])
        duration_ms, timings = await generate_scene(scene, cfg, voice, mp3_path)

        entry = dict(shell)
        entry["durationMs"] = duration_ms
        entry["words"] = timings
        if timing_style == "global":
            entry["globalStartMs"] = _round(cursor_ms, decimals)
            entry["globalEndMs"] = _round(cursor_ms + duration_ms, decimals)
            cursor_ms = entry["globalEndMs"]
        else:  # cumulative
            entry["startMs"] = _round(cursor_ms, decimals)
            cursor_ms = _round(cursor_ms + duration_ms, decimals)
        scenes_out.append(entry)
        print(f"[OK] {scene['id']}: {duration_ms}ms ({len(timings)} word boundaries)")

    payload = {
        "voice": voice["voice"],
        "rate": voice["rate"],
    }
    if voice["pitch"] is not None:
        payload["pitch"] = voice["pitch"]
    payload["totalDurationMs"] = _round(cursor_ms + tail_ms, decimals)
    payload["scenes"] = scenes_out

    data_path = REPO_ROOT / cfg["dataFile"]
    data_path.parent.mkdir(parents=True, exist_ok=True)
    data_path.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"Saved {data_path} | Total duration: {payload['totalDurationMs']}ms")


# ---------------------------------------------------------------------------
# dry-run (no network, no writes)
# ---------------------------------------------------------------------------

def run_dry_run(key: str) -> None:
    cfg = load_config(key)
    voice = resolve_voice(cfg)
    plan = {
        "key": key,
        "dryRun": True,
        "dataFile": str(REPO_ROOT / cfg["dataFile"]),
        "audioDir": str(AUDIO_DIR),
        "voice": voice,
        "timingStyle": cfg["timingStyle"],
        "tailMs": cfg["tailMs"],
        "scenePauseMs": cfg["scenePauseMs"],
        "retryAttempts": cfg["retryAttempts"],
        "decimalPlaces": cfg["decimalPlaces"],
        "audioPrefix": cfg["audioPrefix"],
        "sceneCount": len(cfg["scenes"]),
        "scenes": [
            {
                "id": s["id"],
                **({"title": s["title"]} if "title" in s else {}),
                "audioFile": scene_audio_relpath(cfg, s["id"]),
                "mp3Path": str(scene_audio_abspath(cfg, s["id"])),
                "textChars": len(s["text"]),
            }
            for s in cfg["scenes"]
        ],
    }
    print(json.dumps(plan, ensure_ascii=False, indent=2))
    print(f"[dry-run] {key}: {len(cfg['scenes'])} scenes, no network, no files written")


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

USAGE = """\
Usage:
  python scripts/generate_vo.py --list                 # print all 16 config keys
  python scripts/generate_vo.py <key> [--dry-run]      # generate VO | print plan only
  python scripts/generate_vo.py                        # this help

Keys:
  {keys}
""".format(keys="\n  ".join(CONFIG_KEYS))


def main(argv=None) -> int:
    args = list(sys.argv[1:] if argv is None else argv)

    if "--list" in args:
        for key in CONFIG_KEYS:
            print(key)
        return 0

    dry_run = "--dry-run" in args
    positional = [a for a in args if not a.startswith("--")]
    key = positional[0] if positional else None

    if key is None:
        # bare invocation OR `--dry-run` without a key -> usage, exit 0
        print(USAGE)
        return 0

    if key not in CONFIG_KEYS:
        print(f"error: unknown key {key!r}\n", file=sys.stderr)
        print(USAGE, file=sys.stderr)
        return 1

    if dry_run:
        run_dry_run(key)
        return 0

    asyncio.run(run_generation(key))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
