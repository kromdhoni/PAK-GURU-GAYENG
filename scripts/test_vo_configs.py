"""Equivalence tests: every scripts/vo/<key>.json config must match the
already-published source of truth — src/data/*.json and public/audio/*.mp3.

Offline only: no network, no edge-tts. Run:
    python -m unittest discover -s scripts -p "test_vo_configs.py" -v
"""

import json
import unittest
from pathlib import Path

import voice_preset
from vo_loader import CONFIG_KEYS, load_config

REPO_ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = REPO_ROOT / "scripts"
AUDIO_DIR = REPO_ROOT / "public" / "audio"

# The 16 video keys (see .superpowers brief, Step 3 mapping table).
EXPECTED_KEYS = [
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

SCENE_PAUSE_MS = 450

# Legacy (non-preset) voice used by the 5 old scripts.
LEGACY_VOICE = {"voice": "id-ID-ArdiNeural", "rate": "+6%", "pitch": None}


def resolve_voice(voice_cfg: dict) -> dict:
    """Resolve a config `voice` block to {voice, rate, pitch}."""
    if voice_cfg["preset"]:
        return {
            "voice": voice_preset.VOICE,
            "rate": voice_preset.RATE,
            "pitch": voice_preset.PITCH,
        }
    return {
        "voice": voice_cfg["voice"],
        "rate": voice_cfg["rate"],
        "pitch": voice_cfg["pitch"],
    }


class TestVoConfigs(unittest.TestCase):
    # ---- global: 16 configs, unique keys / prefixes / data files ----

    def test_16_configs_exist(self):
        self.assertEqual(len(CONFIG_KEYS), 16)
        self.assertEqual(sorted(CONFIG_KEYS), sorted(EXPECTED_KEYS))
        for key in CONFIG_KEYS:
            with self.subTest(key=key):
                self.assertTrue(
                    (SCRIPTS_DIR / "vo" / f"{key}.json").is_file(),
                    f"missing scripts/vo/{key}.json",
                )
                cfg = load_config(key)
                self.assertEqual(cfg["key"], key)

    def test_config_keys_unique(self):
        self.assertEqual(len(set(CONFIG_KEYS)), len(CONFIG_KEYS))
        keys_on_disk = sorted(p.stem for p in (SCRIPTS_DIR / "vo").glob("*.json"))
        self.assertEqual(keys_on_disk, sorted(CONFIG_KEYS))

    def test_audio_prefix_unique(self):
        prefixes = [load_config(k)["audioPrefix"] for k in CONFIG_KEYS]
        self.assertTrue(all(isinstance(p, str) and p for p in prefixes))
        self.assertEqual(len(set(prefixes)), len(prefixes))

    def test_datafile_unique_and_exists(self):
        datafiles = []
        for key in CONFIG_KEYS:
            with self.subTest(key=key):
                datafile = load_config(key)["dataFile"]
                self.assertTrue(
                    (REPO_ROOT / datafile).is_file(),
                    f"missing dataFile {datafile}",
                )
                datafiles.append(datafile)
        self.assertEqual(len(set(datafiles)), len(datafiles))

    # ---- per-config validation against existing JSON data ----

    def test_scene_ids_match_order_and_text(self):
        for key in CONFIG_KEYS:
            cfg = load_config(key)
            data = self._data(key)
            cfg_scenes = cfg["scenes"]
            json_scenes = data["scenes"]
            self.assertEqual(len(cfg_scenes), len(json_scenes), key)
            for i, (cs, js) in enumerate(zip(cfg_scenes, json_scenes)):
                with self.subTest(key=key, index=i):
                    self.assertEqual(cs["id"], js["id"])
                    self.assertEqual(cs["text"], js["text"])
                    # order & identity: nth config scene == nth JSON scene id
                    self.assertEqual(cfg_scenes[i]["id"], json_scenes[i]["id"])

    def test_scene_title_matches(self):
        for key in CONFIG_KEYS:
            cfg = load_config(key)
            data = self._data(key)
            for cs, js in zip(cfg["scenes"], data["scenes"]):
                with self.subTest(key=key, scene=cs["id"]):
                    if "title" in js:
                        self.assertEqual(cs.get("title"), js["title"])
                    else:
                        self.assertNotIn("title", cs)

    def test_audiofile_and_mp3_exist(self):
        for key in CONFIG_KEYS:
            cfg = load_config(key)
            data = self._data(key)
            prefix = cfg["audioPrefix"]
            for cs, js in zip(cfg["scenes"], data["scenes"]):
                with self.subTest(key=key, scene=cs["id"]):
                    expected = f"audio/{prefix}{cs['id']}.mp3"
                    self.assertEqual(expected, js["audioFile"])
                    # MP3 lives under public/, audioFile is relative to public/
                    mp3 = AUDIO_DIR / f"{prefix}{cs['id']}.mp3"
                    self.assertTrue(mp3.is_file(), f"missing {mp3}")

    def test_top_level_voice_matches_resolved_voice(self):
        for key in CONFIG_KEYS:
            cfg = load_config(key)
            data = self._data(key)
            resolved = resolve_voice(cfg["voice"])
            with self.subTest(key=key):
                self.assertEqual(data["voice"], resolved["voice"])
                self.assertEqual(data["rate"], resolved["rate"])
                # legacy JSON has no `pitch` key -> None
                self.assertEqual(data.get("pitch"), resolved["pitch"])

    def test_voice_block_schema(self):
        for key in CONFIG_KEYS:
            cfg = load_config(key)
            voice = cfg["voice"]
            with self.subTest(key=key):
                self.assertIsInstance(voice["preset"], bool)
                if voice["preset"]:
                    # preset carries no explicit voice/rate/pitch
                    self.assertEqual(resolve_voice(voice), {
                        "voice": voice_preset.VOICE,
                        "rate": voice_preset.RATE,
                        "pitch": voice_preset.PITCH,
                    })
                else:
                    self.assertEqual(voice["voice"], LEGACY_VOICE["voice"])
                    self.assertEqual(voice["rate"], LEGACY_VOICE["rate"])
                    self.assertIsNone(voice["pitch"])

    def test_timing_style_consistent(self):
        for key in CONFIG_KEYS:
            cfg = load_config(key)
            data = self._data(key)
            scenes = data["scenes"]
            has_global = all("globalStartMs" in s and "globalEndMs" in s for s in scenes)
            has_cumulative = all("startMs" in s for s in scenes)
            actual = "global" if has_global else "cumulative"
            with self.subTest(key=key):
                self.assertTrue(has_global or has_cumulative)
                self.assertEqual(cfg["timingStyle"], actual)
                if actual == "global":
                    self.assertNotIn("startMs", scenes[0])
                else:
                    self.assertNotIn("globalStartMs", scenes[0])

    def test_tail_ms(self):
        for key in CONFIG_KEYS:
            cfg = load_config(key)
            data = self._data(key)
            total = data["totalDurationMs"]
            dur_sum = sum(s["durationMs"] for s in data["scenes"])
            computed_tail = round(total - dur_sum, 0)
            with self.subTest(key=key):
                self.assertEqual(cfg["tailMs"], computed_tail)
                self.assertEqual(cfg["tailMs"], 600 if cfg["timingStyle"] == "global" else 0)

    def test_scene_pause_ms_450(self):
        for key in CONFIG_KEYS:
            cfg = load_config(key)
            data = self._data(key)
            self.assertEqual(cfg["scenePauseMs"], SCENE_PAUSE_MS, key)
            verified = False
            for scene in data["scenes"]:
                words = scene.get("words") or []
                if not words:
                    continue
                last_end = max(w["endMs"] for w in words)
                gap = round(scene["durationMs"] - last_end, 0)
                if gap == SCENE_PAUSE_MS:
                    verified = True
                    break
            self.assertTrue(
                verified,
                f"{key}: no scene verifies durationMs - lastWord.endMs == {SCENE_PAUSE_MS}",
            )

    # ---- helper ----

    def _data(self, key: str) -> dict:
        cfg = load_config(key)
        return json.loads((REPO_ROOT / cfg["dataFile"]).read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
