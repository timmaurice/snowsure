# SnowSure Integration for Home Assistant

[![Marketplace / HACS](https://img.shields.io/badge/Marketplace%20%2F%20HACS-Default-41BDF5.svg?style=flat-square)](https://hacs.xyz/docs/marketplace/)
![GitHub release (latest by date)](https://img.shields.io/github/v/release/timmaurice/snowsure?style=flat-square)
[![GH-downloads](https://img.shields.io/github/downloads/timmaurice/snowsure/total?style=flat-square)](https://github.com/timmaurice/snowsure/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/timmaurice/snowsure.svg?style=flat-square)](https://github.com/timmaurice/snowsure/commits/main)
[![GH-code-size](https://img.shields.io/github/languages/code-size/timmaurice/snowsure.svg?style=flat-square)](https://github.com/timmaurice/snowsure)
![GitHub](https://img.shields.io/github/license/timmaurice/snowsure?style=flat-square)

This custom integration for Home Assistant fetches ski resort data from [SnowSure](https://www.snowsure.ai): snow depth, new snow, a 7-day forecast, the SnowSure score, lifts and runs, and the official avalanche bulletin. **It comes bundled with a Lovelace card** — no separate frontend install needed.

<img src="https://raw.githubusercontent.com/timmaurice/snowsure/main/image.png" alt="SnowSure card for Wolf Creek Ski Area: header with the resort photo, open status and an excellent score, a mountain with snow depth and temperature at valley and summit and the avalanche danger diamond at level 2, tiles for new snow, season, snow quality, 43 of 144 runs and 3 of 11 lifts open, a 7-day forecast with temperature curves, and three webcams" width="300">

## Features

- **Over 600 resorts worldwide**: Pick a country, then a resort; each resort becomes its own device.
- **Snow at three heights**: Snow depth at valley, mid-mountain and summit, new snow over 24 hours to a week, season snowfall.
- **7-day snow forecast**: Daily snowfall at valley, mid and summit, temperatures and the freezing level (14 days with SnowSure Pro), plus how much the forecast moved since yesterday.
- **Powder alarm and Kaiserwetter**: A binary sensor for enough new snow ahead (threshold, days and height in the options), and one for a clear, dry day after new snow.
- **Weather, calendar and map**: A `weather` entity with a daily forecast for Home Assistant's weather cards, a snow calendar with season dates, powder and Kaiserwetter days, and each resort on the map dashboard.
- **Official avalanche danger**: The level from the regional warning service where a bulletin exists — never guessed when there is none.
- **Webcams and trail maps**: Pick the webcams in the options. Webcams and trail maps open in a dialog; a panorama fills its height there and is dragged or swiped through. Pictures load through Home Assistant, so the browser makes no third-party requests.
- **Bundled Lovelace cards**: A resort card with a mountain picture (snow depth, temperatures, 0 °C line, the EAWS avalanche diamond), tiles, a tappable forecast and webcams; a compact variant; a compare card that ranks several resorts; and a badge and a small card that open the resort card in a wide dialog.
- **Localization**: English and German.

## Installation

<!-- ha-marketplace:exclude-start -->

The integration needs Home Assistant 2026.9.3 or newer.

### Marketplace or HACS (Recommended)

This integration is in the default catalog. From Home Assistant 2026.11, find it under **Settings** → **Marketplace**; on earlier versions, in the [Home Assistant Community Store (HACS)](https://hacs.xyz/). The button opens it in whichever of the two your Home Assistant has:

<a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=timmaurice&repository=snowsure&category=integration" target="_blank" rel="noreferrer noopener"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open this repository in the Marketplace or HACS of your Home Assistant instance." /></a>

<!-- ha-marketplace:exclude-end -->

After installing, restart Home Assistant.

<!-- ha-marketplace:exclude-start -->

<details>
<summary>Manual Installation</summary>

1.  Using the tool of your choice, copy the `snowsure` folder from `custom_components` in this repository into your Home Assistant's `custom_components` directory.
2.  Restart Home Assistant.

</details>

<!-- ha-marketplace:exclude-end -->

The card ships with the integration: it is served from the integration folder and registered as a Lovelace resource automatically (storage-mode dashboards). In YAML-mode dashboards add `/snowsure_frontend/snowsure-card.js` as a `module` resource yourself.

## Configuration

Configuration is done entirely through the Home Assistant UI:

1.  Navigate to **Settings > Devices & Services**.
2.  Click **Add Integration** and search for "SnowSure".
3.  Leave the **API key** empty unless you have SnowSure Pro: the read API is public, and a key only extends the forecast from 7 to 14 days.
4.  Select the **country**, then the **resort**. Each resort is its own entry and device.

Under **Configure** you can change the update interval (default 30 minutes), the powder alarm (threshold, days ahead, height) and the webcams. **Reconfigure** changes the API key.

### Webcams

Resorts list up to a dozen webcams. The options list them all; tick the ones you want. More than three asks for a confirmation, since each one downloads its picture on every update. Only the ticked ones become entities, all enabled, and the card shows them all. Panomax panoramas are fetched 800 px high (about 350 KB) instead of the 300 px strip SnowSure links; should Panomax rename that file, the strip is used.

### Powder alarm

On while a day in the look-ahead window forecasts at least the threshold of new snow at the chosen height. Defaults: 15 cm, today and tomorrow, mid-mountain. The attributes name the first such day (`date`, `snowfall`) and the biggest day in the window (`max_snowfall`), so a notification needs no template:

```yaml
triggers:
  - trigger: state
    entity_id: binary_sensor.matterhorn_ski_paradise_powder_alarm
    to: 'on'
actions:
  - action: notify.mobile_app_phone
    data:
      message: >-
        Powder: {{ state_attr(trigger.entity_id, 'snowfall') }} cm
        on {{ state_attr(trigger.entity_id, 'date') }}
```

### Bluebird day notification

An [automation blueprint](blueprints/automation/timmaurice/snowsure_bluebird_notify.yaml) sends a notification when one of the picked resorts gets a new bluebird day, without writing any YAML. It fires once per new day, not on every refresh or restart, and can require more new snow than the sensor's own 5 cm. Your notify action gets `title` and `message`, for example "Bluebird day at Matterhorn Ski Paradise" and "Saturday, 05 December: sun after 18 cm new snow." Blueprints cannot be translated, so the texts are English.

<a href="https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Ftimmaurice%2Fsnowsure%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Ftimmaurice%2Fsnowsure_bluebird_notify.yaml" target="_blank" rel="noreferrer noopener"><img src="https://my.home-assistant.io/badges/blueprint_import.svg" alt="Open your Home Assistant instance and show the blueprint import dialog with a specific blueprint pre-filled." /></a>

## Created Sensors

For each configured resort, a device with the following entities is created:

| Entity                                                                                                                                                | Unit     | Enabled by default |
| :---------------------------------------------------------------------------------------------------------------------------------------------------- | :------- | :----------------- |
| Weather (`weather.<resort>`: current conditions and a daily forecast)                                                                                 | weather  | yes                |
| Snow calendar (season start and end, powder and Kaiserwetter days by the powder alarm's threshold and height; texts in the server language)           | calendar | yes                |
| Open (with the resort's coordinates, so it shows on the map dashboard)                                                                                | on/off   | yes                |
| Powder alarm                                                                                                                                          | on/off   | yes                |
| Kaiserwetter, in English Bluebird day (on when a clear, dry day follows ≥ 5 cm new snow within the week; SnowSure's own bluebird predictions join in) | on/off   | yes                |
| SnowSure score                                                                                                                                        | 0–100    | yes                |
| Snow depth valley / summit                                                                                                                            | cm       | yes                |
| Snow depth mid-mountain                                                                                                                               | cm       | no                 |
| New snow last 24h / last 7 days, season snowfall                                                                                                      | cm       | yes                |
| New snow last 48h / last 72h                                                                                                                          | cm       | no                 |
| Snow forecast 7 days (attributes `daily`, `change_24h`, `change_48h`: change since the run a day / two days ago)                                      | cm       | yes                |
| Snow forecast 14 days (Pro only)                                                                                                                      | cm       | no                 |
| Lifts open / runs open (attribute `total`)                                                                                                            | –        | yes                |
| Terrain open                                                                                                                                          | %        | no                 |
| Temperature valley / summit                                                                                                                           | °C       | yes                |
| Temperature mid-mountain                                                                                                                              | °C       | no                 |
| Weather text, snow quality (from SnowSure's snowpack model where it shares it, attribute `source`; else the resort report)                            | text     | yes                |
| Avalanche danger level (1–5)                                                                                                                          | –        | yes                |
| Forecast confidence (low / medium / high)                                                                                                             | –        | yes                |
| Resort image                                                                                                                                          | image    | yes                |
| Webcam _name_ (picked in the options; default the first three)                                                                                        | image    | yes                |
| Trail map _name_                                                                                                                                      | image    | yes                |
| Season opening / closing, last updated                                                                                                                | date     | yes (diagnostic)   |

`unknown` means SnowSure has no value — for example no lift report, or no current avalanche bulletin. A missing bulletin is never a low danger rating.

## Lovelace Card

```yaml
type: custom:snowsure-card
device: <device id of the resort> # picked in the visual editor
title: Zermatt # optional
compact: false # true: header and mountain only, for small dashboards
show_score: true
show_image: true # resort photo as header background
show_weather: true
show_mountain: true # mountain with snow depth, temperature, 0 °C line and the avalanche diamond
show_stats: true
stats: # tiles, in this order
  - depth_base
  - depth_summit
  - snowfall_24h
  - snowfall_7d
  - snowfall_season
  - snow_quality
  - runs_open
  - lifts_open
show_forecast: true
forecast_days: 7 # 1–14
forecast_band: mid # base, mid or summit; unset = SnowSure's forecast point
show_avalanche: true
show_webcams: true # the webcams picked in the integration options
```

Available tiles: `depth_base`, `depth_mid`, `depth_summit`, `snowfall_24h`, `snowfall_7d`, `snowfall_season`, `forecast_7d`, `runs_open`, `lifts_open`, `temperature_base`, `temperature_summit`, `snow_quality`. Everything can be set in the visual editor, and the card is offered in the card picker for SnowSure entities.

### Layouts

The card follows its own width, and a compact variant and a compare card sit next to it:

| Wide (a section spanning two columns)                                                                                                                                                                                                                                                                                           | Slim (one column)                                                                                                                                                        |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="https://raw.githubusercontent.com/timmaurice/snowsure/main/docs/card-wide.png" alt="The wide card for Hintertux Glacier: header with photo and score, tiles left (11 of 32 runs, 14 of 20 lifts open) and the 7-day forecast right, the mountain as a panorama below, then three webcams of the glacier" width="480"> | <img src="https://raw.githubusercontent.com/timmaurice/snowsure/main/image.png" alt="The slim card: everything stacked, the mountain under the weather row" width="300"> |

| Compact (`compact: true`)                                                                                                                                 | Compare card                                                                                                                                                                                                                                                         |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="https://raw.githubusercontent.com/timmaurice/snowsure/main/docs/card-compact.png" alt="The compact card: header and mountain only" width="380"> | <img src="https://raw.githubusercontent.com/timmaurice/snowsure/main/docs/card-compare.png" alt="The compare card ranking twelve resorts by new snow in the next three days at mid-mountain, with open status, summit depth, avalanche level and score" width="380"> |

### Card Features

- **The mountain**: Snow depth and temperature at valley and summit, the 0 °C line from those temperatures, and the avalanche danger as the EAWS diamond. It replaces the depth tiles and the temperatures in the weather row.
- **A day on the mountain**: Tapping a day in the forecast shows that day on the mountain: new snow at valley, mid and summit, SnowSure's freezing level for the day and its temperatures. Tap it again, or the date badge, to go back to now.
- **Snowfall at three heights**: SnowSure's daily forecast is for one point, usually mid-mountain. The switch under the bars shows valley, mid or summit, each with its height; `forecast_band` picks where it starts. SnowSure has one temperature series only, so the temperature lines stay; a thermometer marks the height they belong to.
- **Kaiserwetter**: Days from the integration's sensor get a sun and a golden column in the forecast, a chip in the header for today or tomorrow, and a blue sky when picked on the mountain.
- **Forecast trend**: An arrow beside the forecast total shows how the 7-day forecast moved since yesterday.
- **Trail maps**: The trail map opens in a dialog over the dashboard; ctrl/cmd-click opens it in a new tab. Android's WebView, and so the companion app, cannot show PDFs inline — use the new-tab button there.
- **Says why there is no data**: When SnowSure turns requests away or cannot be reached, the card says so instead of showing empty tiles; the badge and the small card have the reason in their tooltip. The reason is known while a resort cannot be loaded at all, e.g. after a restart; an outage that begins later just reads "No data from SnowSure".
- **Follows its width**: In a normal section column everything stacks; from 640 px (a section spanning two columns, or a panel view) it switches to two columns with the mountain as a panorama below.

### Badge and Small Card

For a dashboard with little room: `custom:snowsure-badge` shows one resort in the badge row at the top of a view, `custom:snowsure-tile-card` has one row per resort. A tap opens the resort card in a wide dialog over the dashboard.

| Badges and the small card                                                                                                                                                                                               | The dialog                                                                                                                                                                                                |
| :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="https://raw.githubusercontent.com/timmaurice/snowsure/main/docs/tile-and-badges.png" alt="Two badges above a small card with four resorts, each with its score, name, summit depth and new snow" width="380"> | <img src="https://raw.githubusercontent.com/timmaurice/snowsure/main/docs/dialog.png" alt="The wide resort card in a dialog over the dimmed dashboard, with a close button above its corner" width="380"> |

```yaml
type: custom:snowsure-tile-card
devices: [] # optional: SnowSure resorts in the order of the rows, empty = all
stats: # optional: values by the resort card's tile names
  - depth_summit
  - snowfall_24h
card: # optional: options for the resort card in the dialog
  show_webcams: false
```

```yaml
type: custom:snowsure-badge
device: <device id of the resort> # picked in the visual editor
name: Zermatt # optional
show_name: true
stats:
  - depth_summit
```

The number on the disc is the SnowSure score in its colour. A closed resort has a grey disc and says "Closed", or when its season opens. A value without data is left out, and so is one that does not fit into the row. `card` works for the badge too.

### Compare Card

`custom:snowsure-compare-card` ranks several resorts side by side: new snow over the next days (or SnowSure score, or summit depth), with open/closed, summit depth, avalanche level and score per row. A tap opens the resort's forecast. The chips under the title (Valley, Mid, Summit) switch the height the new snow is read at and re-rank the list; `band` sets where it starts.

```yaml
type: custom:snowsure-compare-card
title: Where to ski? # optional
devices: [] # optional: SnowSure resorts, empty = all
sort: snowfall # snowfall, score or depth
days: 3 # days of new snow added up, from today
band: summit # optional start: base, mid or summit; unset = each resort's forecast point
```

## Data Source

All data comes from the [SnowSure](https://www.snowsure.ai) public API and is shown with the credit "Data by SnowSure.ai", as SnowSure's terms require. The credit stays in English in every language, because the terms name it word for word. SnowSure builds on weather models and station networks such as Open-Meteo, ECMWF, DWD and SLF, and its API lists their credits with every resort. The integration keeps that list in the `sources` attribute of each resort's "Last updated" sensor, and both cards show it behind the ⓘ in the footer's right corner, as a popover on hover or tap. Webcam tiles name the image owner SnowSure gives for each camera.

Each resort refreshes every 30 minutes by default (15–360 in the options). A refresh asks for the resort, the forecast trend and the snowpack. SnowSure's bluebird list covers all resorts and is fetched once for all of them. The avalanche bulletin comes out once or twice a day, so it is asked for every three hours; a new one can show up here up to three hours late. If it cannot be fetched, the last one stays for up to a day. Without access to a resort's snowpack model, the integration asks for it only once a day.

<!-- ha-marketplace:exclude-start -->

## Development

<details>
<summary>To contribute to the development, you'll need to set up a build environment.</summary>

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/timmaurice/snowsure.git
    cd snowsure
    ```

2.  **Install dependencies:**

    ```bash
    pip install .[dev] -c https://raw.githubusercontent.com/home-assistant/core/master/homeassistant/package_constraints.txt
    npm ci
    ```

    The constraints file holds the library versions the current Home Assistant ships. Without it pip picks newer ones that break the tests.

3.  **Run the backend tests:**

    ```bash
    PYTHONPATH=. pytest tests
    ruff check . && ruff format --check .
    ```

4.  **Build and test the frontend card:**
    This compiles `frontend/src/snowsure-card.ts` into `custom_components/snowsure/snowsure-card.js`, which is committed: the integration serves it and registers it as a Lovelace resource.

    ```bash
    npm run build
    npm run lint && npm run check-format && npm test
    ```

### Local Testing with Docker

To test your changes against a real Home Assistant instance without touching your production setup:

1.  Run `docker compose up -d` to start a local Home Assistant container with this integration mounted.
2.  Access Home Assistant at [http://localhost:8138](http://localhost:8138) (login `admin` / `password`) and complete onboarding if this is the first run.
3.  Add the "SnowSure" integration and the `snowsure-card` to a dashboard to verify your changes.
4.  After editing Python files under `custom_components/snowsure/`, run `docker restart ha-snowsure-test` to pick up the changes (no rebuild needed).
5.  After editing frontend files, run `npm run build` first, then restart the container the same way.

The container sets `SNOWSURE_DEMO=1`: the resort list then also offers **Kaiserberg (Demo)** (country "Demo"), a made-up resort answered locally by `custom_components/snowsure/demo.py`. Its dates follow today, so every case stays visible: powder alarm today, Kaiserwetter tomorrow, avalanche level 4, forecast trend and snowpack snow quality. Never set the variable outside development.

`npm run test:e2e` runs the Playwright suite in `test/e2e` against that container, on dashboards of its own; it uses the demo resort. From a fresh clone: `npm ci`, `npm run build`, `npx playwright install chromium` once, then `npm run test:e2e`. It starts the container, onboards an empty `test_config/` (user `admin` / `password`) and adds the demo resort through the config flow, so no API key and no manual setup are needed. CI runs the same in `.github/workflows/e2e.yml`.

When you're done, run `docker compose down` to stop the environment. Your configuration persists in the `test_config/` folder between runs.

</details>

<!-- ha-marketplace:exclude-end -->

## Credits

Data by [SnowSure.ai](https://www.snowsure.ai), with the upstream sources it lists (behind the ⓘ in the card footer). Avalanche danger icons by the [European Avalanche Warning Services (EAWS)](https://www.avalanches.org/downloads/), with colour and number in the lower half as on [lawinen.report](https://lawinen.report/education/danger-scale).

## Contributions

Contributions are welcome! If you find a bug or have a feature request, please open an issue on the GitHub repository.

<details>
<summary>Contributing Translations</summary>

This repo has two separate translation sets, both need updating for a new language:

1.  **Integration** (config flow, entity names): in `custom_components/snowsure/translations`, copy `en.json` and rename it to your language code (e.g., `fr.json` for French). Home Assistant picks up new translation files automatically — no code changes needed.
2.  **Lovelace card** (editor, card UI): in `frontend/src/translation`, copy `en.json` and rename it to your language code, then import the new file in `frontend/src/localize.ts` and add it to the `translations` object.

Translate all the values in both new files and submit a pull request with your changes.

</details>

## Disclaimer

This integration is not affiliated with or endorsed by [SnowSure.ai](https://www.snowsure.ai) or the [European Avalanche Warning Services (EAWS)](https://www.avalanches.org). It is a community project. SnowSure and the SnowSure logo are trademarks of Afore; the logo is used only to show where the data comes from.

---

For further assistance or to [report issues](https://github.com/timmaurice/snowsure/issues), please visit the [GitHub repository](https://github.com/timmaurice/snowsure).

## ☕ Support My Work

[<img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="30" />](https://www.buymeacoffee.com/timmaurice)
