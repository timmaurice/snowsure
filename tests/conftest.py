"""Shared fixtures."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

try:
    from pytest_homeassistant.common import MockConfigEntry, async_fire_time_changed
    from pytest_homeassistant.test_util.aiohttp import AiohttpClientMocker
except ModuleNotFoundError:
    # Cores before 2026.11 have no pytest-homeassistant; CI tests the minimum with its predecessor.
    from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed  # noqa: F401
    from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

    @pytest.fixture(autouse=True)
    def _custom_integrations(enable_custom_integrations: None) -> None:
        """The predecessor hides custom_components/ unless a test asks for it."""


from custom_components.snowsure.const import API_URL, CONF_COUNTRY, CONF_RESORT, CONF_RESORT_NAME, DOMAIN

FIXTURES = Path(__file__).parent / "fixtures"
SLUG = "matterhorn-ski-paradise"
RESORT_URL = f"{API_URL}/resorts/{SLUG}"
AVALANCHE_URL = f"{RESORT_URL}/avalanche"
RUNS_URL = f"{RESORT_URL}/forecast-runs"
BLUEBIRD_URL = f"{API_URL}/bluebird-predictions"
SNOWPACK_URL = f"{RESORT_URL}/snowpack"
RESORTS_URL = f"{API_URL}/resorts"


def load_fixture(name: str) -> Any:
    return json.loads((FIXTURES / name).read_text(encoding="utf-8"))


@pytest.fixture
async def loaded_integration(hass: HomeAssistant) -> None:
    """Load the manifest, as Home Assistant does before any code of the integration runs."""
    await async_get_integration(hass, DOMAIN)


@pytest.fixture
def mock_entry() -> MockConfigEntry:
    return MockConfigEntry(
        domain=DOMAIN,
        title="Matterhorn Ski Paradise",
        unique_id=SLUG,
        data={CONF_RESORT: SLUG, CONF_RESORT_NAME: "Matterhorn Ski Paradise", CONF_COUNTRY: "Switzerland"},
    )


@pytest.fixture
def mock_api(aioclient_mock: AiohttpClientMocker) -> AiohttpClientMocker:
    """Answer the requests a refresh makes, plus the catalogue."""
    aioclient_mock.get(RESORT_URL, json=load_fixture("resort_detail.json"))
    aioclient_mock.get(AVALANCHE_URL, json=load_fixture("avalanche_bulletin.json"))
    aioclient_mock.get(RUNS_URL, json=load_fixture("forecast_runs.json"))
    aioclient_mock.get(BLUEBIRD_URL, json=load_fixture("bluebird_predictions.json"))
    aioclient_mock.get(SNOWPACK_URL, json=load_fixture("snowpack.json"))
    aioclient_mock.get(RESORTS_URL, json=load_fixture("resorts.json"))
    return aioclient_mock
