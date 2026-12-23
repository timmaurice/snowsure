"""The minimum Home Assistant version is promised in three places; CI has to test the one users see."""

from __future__ import annotations

import json
from pathlib import Path

import yaml

ROOT = Path(__file__).parent.parent


def test_minimum_core_is_the_same_everywhere() -> None:
    minimum = json.loads((ROOT / "hacs.json").read_text(encoding="utf-8"))["homeassistant"]
    workflow = yaml.safe_load((ROOT / ".github/workflows/tests.yml").read_text(encoding="utf-8"))
    matrix = workflow["jobs"]["test-backend"]["strategy"]["matrix"]["include"]
    assert [run["core"] for run in matrix] == ["newest", minimum]
    assert f"Home Assistant {minimum} or newer" in (ROOT / "README.md").read_text(encoding="utf-8")
