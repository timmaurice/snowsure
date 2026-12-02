"""Shared fixtures.

pytest-homeassistant-custom-component pins one exact core and lags behind its
releases, so the suite could not follow Home Assistant. The `hass` fixture
builds the same kind of instance with the steps bootstrap runs, against
whatever core is installed, and the HTTP mock below stands in for its
`aioclient_mock`.
"""

from __future__ import annotations

import json
from contextlib import asynccontextmanager
from datetime import UTC, datetime
from pathlib import Path
from types import MappingProxyType, SimpleNamespace
from typing import TYPE_CHECKING, Any
from unittest.mock import Mock

import pytest
from homeassistant import config_entries, loader
from homeassistant.bootstrap import async_load_base_functionality
from homeassistant.components.http import HomeAssistantHTTP
from homeassistant.core import HomeAssistant
from homeassistant.helpers import aiohttp_client
from homeassistant.util import dt as dt_util
from multidict import CIMultiDict
from yarl import URL

from custom_components.snowsure.const import API_URL, CONF_COUNTRY, CONF_RESORT, CONF_RESORT_NAME, DOMAIN

if TYPE_CHECKING:
    from collections.abc import AsyncGenerator, AsyncIterator

FIXTURES = Path(__file__).parent / "fixtures"
SLUG = "matterhorn-ski-paradise"
RESORT_URL = f"{API_URL}/resorts/{SLUG}"
AVALANCHE_URL = f"{RESORT_URL}/avalanche"
RUNS_URL = f"{RESORT_URL}/forecast-runs"
BLUEBIRD_URL = f"{API_URL}/bluebird-predictions"
SNOWPACK_URL = f"{RESORT_URL}/snowpack"
RESORTS_URL = f"{API_URL}/resorts"

# dt_util.utcnow binds datetime.now at import, out of the `freezer` fixture's reach.
# The core's own test suite replaces it the same way.
dt_util.utcnow = lambda: datetime.now(UTC)


def load_fixture(name: str) -> Any:
    return json.loads((FIXTURES / name).read_text(encoding="utf-8"))


@pytest.fixture
async def hass(tmp_path: Path) -> AsyncGenerator[HomeAssistant]:
    """Return a running-loop Home Assistant that loads custom_components/."""
    hass = HomeAssistant(str(tmp_path))
    hass.config.skip_pip = True
    hass.config_entries = config_entries.ConfigEntries(hass, {})
    loader.async_setup(hass)
    assert await async_load_base_functionality(hass)
    # The integration depends on http and registers the card's static path. No
    # test serves HTTP, and a real http setup binds port 8123 and probes the
    # network, so count it as loaded and let a stand-in take the registration.
    hass.config.components.add("http")
    hass.http = Mock(spec=HomeAssistantHTTP)
    yield hass
    await hass.async_stop(force=True)


class MockConfigEntry(config_entries.ConfigEntry):
    """A config entry with defaults for every field a test does not care about."""

    def __init__(
        self,
        *,
        domain: str,
        data: dict[str, Any] | None = None,
        options: dict[str, Any] | None = None,
        title: str = "Mock Title",
        unique_id: str | None = None,
        version: int = 1,
        minor_version: int = 1,
        source: str = config_entries.SOURCE_USER,
    ) -> None:
        """Initialize."""
        super().__init__(
            data=data or {},
            discovery_keys=MappingProxyType({}),
            domain=domain,
            minor_version=minor_version,
            options=options or {},
            source=source,
            subentries_data=None,
            title=title,
            unique_id=unique_id,
            version=version,
        )

    def add_to_hass(self, hass: HomeAssistant) -> None:
        """Register the entry without setting it up, as a stored entry would be.

        The manager has no public call for that: `async_add` also sets it up.
        """
        hass.config_entries._entries[self.entry_id] = self

    async def start_reauth_flow(self, hass: HomeAssistant) -> Any:
        """Start a reauth flow for this entry and return its first step."""
        return await hass.config_entries.flow.async_init(
            self.domain,
            context={
                "source": config_entries.SOURCE_REAUTH,
                "entry_id": self.entry_id,
                "title_placeholders": {"name": self.title},
                "unique_id": self.unique_id,
            },
            data=self.data,
        )

    async def start_reconfigure_flow(self, hass: HomeAssistant) -> Any:
        """Start a reconfigure flow for this entry and return its first step."""
        return await hass.config_entries.flow.async_init(
            self.domain, context={"source": config_entries.SOURCE_RECONFIGURE, "entry_id": self.entry_id}
        )


class AiohttpClientMocker:
    """Answer GET requests from registered responses and record each request."""

    def __init__(self) -> None:
        self._answers: list[tuple[URL, dict[str, Any]]] = []
        # (method, url, data, headers), as the integration sent them.
        self.mock_calls: list[tuple[str, URL, Any, Any]] = []

    @property
    def call_count(self) -> int:
        return len(self.mock_calls)

    def get(self, url: str, *, params: dict[str, str] | None = None, **answer: Any) -> None:
        """Register an answer (status, json, text, headers or exc); the first match wins.

        A request matches when it has the same path and at least the registered query.
        """
        self._answers.append((URL(url).update_query(params or {}), answer))

    @asynccontextmanager
    async def request(
        self, method: str, url: str, *, params: dict[str, str] | None = None, headers: Any = None, **kwargs: Any
    ) -> AsyncIterator[SimpleNamespace]:
        request_url = URL(url).update_query(params or {})
        answer = next(
            (
                answer
                for mock_url, answer in self._answers
                if mock_url.with_query(None) == request_url.with_query(None)
                and all(request_url.query.get(key) == value for key, value in mock_url.query.items())
            ),
            None,
        )
        if answer is None:
            raise AssertionError(f"No mock registered for {method} {request_url}")
        self.mock_calls.append((method, request_url, kwargs.get("data"), headers))
        if "exc" in answer:
            raise answer["exc"]
        body = answer.get("text", json.dumps(answer.get("json")))

        async def read_json(content_type: str | None = "application/json") -> Any:
            return json.loads(body)

        yield SimpleNamespace(
            status=answer.get("status", 200), headers=CIMultiDict(answer.get("headers") or {}), json=read_json
        )


@pytest.fixture
def aioclient_mock(monkeypatch: pytest.MonkeyPatch) -> AiohttpClientMocker:
    """Hand every Home Assistant client session to the mocker instead of the network."""
    mocker = AiohttpClientMocker()
    # shortcut: the session stand-in only has get(), the one call the integration makes.
    session = SimpleNamespace(get=lambda url, **kwargs: mocker.request("GET", url, **kwargs))
    monkeypatch.setattr(aiohttp_client, "_async_create_clientsession", lambda *args, **kwargs: session)
    return mocker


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
