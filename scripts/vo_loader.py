"""Loader + minimal schema validation for scripts/vo/<key>.json VO configs.

Offline only. No edge-tts import here. Produces:
    load_config(key: str) -> dict
    CONFIG_KEYS: list[str]
"""

import json
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
VO_DIR = SCRIPTS_DIR / "vo"
REPO_ROOT = SCRIPTS_DIR.parent

# Brief (Step 3) table order; any extra on-disk config is appended.
_ORDER = [
    "klik-link",
    "wifi-lemot",
    "laptop-lemot",
    "fiber-optik",
    "perangkat-jaringan",
    "wifi-hack",
    "kabel-crossover",
    "kabel-straight",
    "cloud-3d",
    "bug-1947",
    "sinyal-5g",
    "qwerty-1873",
    "phishing",
    "ip-subnet-24",
    "sejarah-wifi",
    "juice-jacking",
]

TIMING_STYLES = ("global", "cumulative")

_REQUIRED_STR = ("key", "audioPrefix", "dataFile", "timingStyle")
_REQUIRED_INT = ("tailMs", "scenePauseMs", "retryAttempts", "decimalPlaces")


def _config_keys() -> list:
    on_disk = sorted(p.stem for p in VO_DIR.glob("*.json")) if VO_DIR.is_dir() else []
    ordered = [k for k in _ORDER if k in on_disk]
    ordered += [k for k in on_disk if k not in _ORDER]
    return ordered


CONFIG_KEYS: list = _config_keys()


def _validate(cfg: dict, key: str) -> dict:
    if not isinstance(cfg, dict):
        raise ValueError(f"vo config {key!r}: root must be an object")
    for field in _REQUIRED_STR:
        if not isinstance(cfg.get(field), str) or not cfg[field]:
            raise ValueError(f"vo config {key!r}: field {field!r} must be a non-empty string")
    if cfg["key"] != key:
        raise ValueError(f"vo config {key!r}: key field {cfg['key']!r} does not match filename")
    if cfg["timingStyle"] not in TIMING_STYLES:
        raise ValueError(
            f"vo config {key!r}: timingStyle must be one of {TIMING_STYLES}, got {cfg['timingStyle']!r}"
        )
    for field in _REQUIRED_INT:
        if not isinstance(cfg.get(field), int) or isinstance(cfg.get(field), bool):
            raise ValueError(f"vo config {key!r}: field {field!r} must be an integer")
    if cfg["retryAttempts"] < 1:
        raise ValueError(f"vo config {key!r}: retryAttempts must be >= 1")
    if cfg["decimalPlaces"] < 0:
        raise ValueError(f"vo config {key!r}: decimalPlaces must be >= 0")
    if cfg["scenePauseMs"] < 0 or cfg["tailMs"] < 0:
        raise ValueError(f"vo config {key!r}: scenePauseMs/tailMs must be >= 0")

    voice = cfg.get("voice")
    if not isinstance(voice, dict) or not isinstance(voice.get("preset"), bool):
        raise ValueError(f"vo config {key!r}: voice.preset must be a boolean")
    if not voice["preset"]:
        if not isinstance(voice.get("voice"), str) or not voice["voice"]:
            raise ValueError(f"vo config {key!r}: voice.voice must be a non-empty string")
        if not isinstance(voice.get("rate"), str) or not voice["rate"]:
            raise ValueError(f"vo config {key!r}: voice.rate must be a non-empty string")
        if "pitch" not in voice:
            raise ValueError(f"vo config {key!r}: voice.pitch must be present (null allowed)")
        if voice["pitch"] is not None and not isinstance(voice["pitch"], str):
            raise ValueError(f"vo config {key!r}: voice.pitch must be a string or null")

    scenes = cfg.get("scenes")
    if not isinstance(scenes, list) or not scenes:
        raise ValueError(f"vo config {key!r}: scenes must be a non-empty list")
    seen_ids = set()
    for i, scene in enumerate(scenes):
        if not isinstance(scene, dict):
            raise ValueError(f"vo config {key!r}: scenes[{i}] must be an object")
        sid = scene.get("id")
        if not isinstance(sid, str) or not sid:
            raise ValueError(f"vo config {key!r}: scenes[{i}].id must be a non-empty string")
        if sid in seen_ids:
            raise ValueError(f"vo config {key!r}: duplicate scene id {sid!r}")
        seen_ids.add(sid)
        if not isinstance(scene.get("text"), str) or not scene["text"]:
            raise ValueError(f"vo config {key!r}: scenes[{i}].text must be a non-empty string")
        if "title" in scene and not isinstance(scene["title"], str):
            raise ValueError(f"vo config {key!r}: scenes[{i}].title must be a string")
    return cfg


def load_config(key: str) -> dict:
    """Read and validate scripts/vo/<key>.json. Raises KeyError/ValueError."""
    if key not in CONFIG_KEYS:
        raise KeyError(f"unknown vo config key {key!r}; known keys: {CONFIG_KEYS}")
    path = VO_DIR / f"{key}.json"
    cfg = json.loads(path.read_text(encoding="utf-8"))
    return _validate(cfg, key)


def resolve_voice(cfg: dict) -> dict:
    """Resolve a config `voice` block to {voice, rate, pitch}."""
    voice = cfg["voice"]
    if voice["preset"]:
        # Lazy import so loader/tests work without edge-tts; voice_preset is stdlib-only.
        import voice_preset

        return {
            "voice": voice_preset.VOICE,
            "rate": voice_preset.RATE,
            "pitch": voice_preset.PITCH,
        }
    return {
        "voice": voice["voice"],
        "rate": voice["rate"],
        "pitch": voice["pitch"],
    }
