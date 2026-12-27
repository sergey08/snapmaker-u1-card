# Snapmaker U1 Card

[English](#english) · [Español](#español)

<a id="english"></a>

# English

A Home Assistant dashboard card for the Snapmaker U1: monitor printing, four toolheads, filament, cameras and energy, and use compatible printer controls from one card.

<p align="center"><img src="https://raw.githubusercontent.com/sergey08/snapmaker-u1-card/main/assets/snapmaker-u1-hacs-logo.svg" alt="Snapmaker U1 Card illustration" width="240"></p>

[![Open in Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=sergey08&repository=snapmaker-u1-card&category=plugin)

## Latest release: v0.3.5

**Native filament data without Spoolman!** The card now also auto-detects native `sensor.*_e0_filament_info` … `e3` entities — RGBA colour normalised to RGB, material from `type`, brand from `vendor`, subtype and official-spool flag — with `binary_sensor.*_e0_filament` … `e3` presence, even when their prefixes differ. Loaded spools show their colour and material in the dynamic photo, classic diagram and Mini Card, removing filament marks the slot empty, and unknown remaining grams are omitted rather than invented. Configured entities, Spoolman and the Lava fallback keep priority, and several printers are never guessed. See [v0.3.5 release notes](docs/releases/v0.3.5.md) and [GitHub Releases](https://github.com/sergey08/snapmaker-u1-card/releases).

<p align="center"><img src="assets/screenshots/en-native-filament.png" alt="Simulated spool properties showing native ABS, Basic subtype and Generic brand without Spoolman" width="520"></p>
**New in v0.2.0: dynamic realistic printer image, smarter blocks, editor search, adaptive finish time and smart alerts — visual card only!** The printer-image block shows a realistic U1 front whose four spools recolour live with each toolhead's filament colour, show each spool number 1–4 beside the spool, with Spoolman material and remaining grams stacked in the column outside the number — left of spools 1–2, right of 3–4, animate the spool in use with its top PTFE tube glowing in the filament colour, mark the spools used in the current job, show empty slots with no spool at all, sweep a simulated hotend carriage along the rail while printing, show the bed temperature on the build plate whenever the sensor has data, carry the active hotend temperature above the moving carriage, and grow the current job thumbnail (or a drawn benchy when no thumbnail is available) on the build plate with the print progress (the hotend temperature disappears when printing ends; the finished piece stays complete on the plate until the next print or power-off; after switching back on the plate is empty; tapping the piece opens the job thumbnail enlarged, like in Current job and alerts). By default the printer is a transparent cut-out sitting directly on your Home Assistant card background, blending with any theme; dark and light photo backgrounds remain selectable (editor: Visualisation and electricity → Printer image background; YAML `printer_image_background: auto | dark | light`, auto by default). The twelve reorderable blocks can now be collapsed by tapping their header and hidden from the editor; the visual editor gains search and detected-entity suggestions for empty fields. Adaptive finish time from the real progress rhythm, layer progress and smart visual alerts (long pause, finished but still consuming, estimate passed, insufficient filament). This is a dashboard plugin only: it needs no companion integration of ours and installs nothing besides the card. Only one printer image shows at a time and you choose it from a menu in the visual editor (Visualisation and electricity → Printer image style), no YAML editing needed: the new dynamic photo (default) or the recovered classic "Printer and spools" diagram with everything it had (spools, animated filament lines, head temperatures, in-use label, spool tap for details). The choice is stored as YAML `printer_image_style: photo | classic`; existing configurations without it keep the dynamic photo, and configurations referencing the old block keep working. The classic code also remains preserved in the GitHub branch `archive/old-printer-spools-block`. Switching the printer on from the card also turns the chamber light on at 100% when a light entity is configured. The live-camera block accepts several cameras (editor list with optional names and suggestions from Home Assistant; YAML `live_cameras:` list of entity IDs or `{entity, name}` objects, legacy `live_camera:` keeps working): one camera renders as before, several as a named grid, tapping any camera enlarges it, and an unavailable camera shows its tile without breaking the block. See [v0.2.0 release notes](docs/releases/v0.2.0.md) and [GitHub Releases](https://github.com/sergey08/snapmaker-u1-card/releases).

## Card languages

The card supports **English (`en`), Español (`es`), Français (`fr`), Deutsch (`de`), Italiano (`it`), Português (`pt`) and Nederlands (`nl`)**. It detects the Home Assistant language automatically, or you can choose a supported language in the editor. Unsupported languages fall back to English. The card, visual editor, setup wizard and block names are fully translated in all seven languages. This README is in English and Spanish.

## Features

- **Mini card:** a second compact card in the same plugin, `custom:snapmaker-u1-mini-card`, for summary dashboards: reduced printer photo with the four spools in their real colours (empty slots empty, the spool printing blinking), status shown once, progress percentage (no progress bar — the percentage already says it), estimated finish and remaining time, bed/hotend temperatures that wrap in full instead of truncating and without a dangling separator, the four spools with colour, material and grams (in-use spool marked, empty slots shown empty) and Pause/Resume + Stop with confirmation. It shares the same visual editor, entity configuration and seven languages as the main card, so you can keep the full card on your 3D dashboard and the mini on your home summary without configuring entities twice.
- **Reorderable, collapsible and hideable card blocks:** twelve individually framed sections (status/power, printer image, progress/temperatures, current job/alerts, filament, energy/costs, charts, print controls, live camera, printer GUI, lighting and Spoolman inventory). Tap a block header to collapse it (remembered per card in the browser); hide blocks or set them collapsed by default in the editor (`hidden_blocks`, `collapsed_blocks`). In the visual card editor, open **Block order** and drag each section by the six-dot `⠿` handle; use Alt + Up/Down or the arrow buttons for keyboard/touch navigation. Order is saved per card in `block_order`, and older cards retain the original order until changed. In Home Assistant's card editor, **all 12 framed sections remain visible even if the printer is powered off**, with placeholders for inactive/empty sections and disabled printer actions. The normal dashboard remains compact while the printer is off. Missing/optional sections stay hidden on the dashboard without losing their saved position.
- Four toolheads (T0–T3), temperatures, active tool and filament information.
- Print status, progress, layers, estimated time and current-job thumbnail.
- Optional camera, Spoolman inventory and filament colours and weights.
- Print charts visibility is controlled exclusively by the **Show print charts** checkbox in the visual editor (`show_print_charts: true/false`). There is no extra Show/Hide charts button on the card; when enabled, the charts have their standard expandable section header. Power, print energy and costs are shown or hidden only through the **Show power, energy and costs** checkbox in the visual editor (under Display and electricity), or `show_energy: true/false` in YAML; no extra button is rendered on the card. The per-tool required/remaining gram comparison is hidden when no Spoolman spool is mapped.
- Live printer camera uses Home Assistant's native camera display, without requiring a smart-plug power entity. **Click or tap the camera to enlarge it** in a modal live viewer, or press Enter on the camera. The image in **Current job** also opens in a viewer sized to the image when clicked or tapped, automatically trimming transparent or uniform opaque thumbnail backgrounds where possible. Both viewers close with the ✕ button or Escape. MJPEG IP Camera entities use Home Assistant's authenticated MJPEG stream proxy rather than a static picture; other camera types retain the native live-view component.
- Optional power, energy and estimated electricity cost.
- Compatible print controls, with confirmation for destructive actions.
- **Print speed presets 50/75/100%:** while printing or paused, the print controls (main card and Mini Card) show **Speed 50% · 75% · 100%** beside Pause/Resume and Stop, with the current preset highlighted and a non-preset current value shown as-is. It calls `number.set_value` on one optional speed-factor entity (**Speed factor (optional)** / `speed_factor_entity:`, auto-detected when a single `number.*speed_factor*` is unambiguous; ambiguous or unavailable means no row, never a guessed entity). A two-tap guard prevents accidental changes: the first tap arms the preset as **Confirm …%** for a few seconds, the second applies it. Hide with **Show speed controls** or `show_speed_controls: false`. The factor is global and persists across toolhead changes during the job; whether it resets at the next job or a Klipper restart depends on the printer/integration, so check the highlighted value before printing.
- Optional printer light control with a bulb button and 0–100% brightness slider.
- **Chamber light inside the printer image:** when the configured light is on, a simple warm beam falls from the top of the chamber onto the piece and plate (photo, classic diagram and Mini Card), in 4 strength degrees from the real brightness — no halo behind the image. Light off or unavailable means no beam, and the beam refreshes immediately when the light turns on or its brightness changes, with no tap or panel reload needed; editor toggle **Light halo on the printer image** (`show_light_halo: false` to hide).
- Optional update notice, shown only when the configured sensor indicates an update.
- **Emergency button and temperature entities:** the Emergency control uses a warning-triangle SVG aligned with Pause/Resume/Stop, with confirmation and failure notice in the card language; tapping the bed temperature on the plate or the active hotend temperature opens that Home Assistant entity. While printing, only the active spool tube flows (planned job spools keep a steady glow), with flow marks contrast-calculated against the filament colour so white and black both show movement.
- **Filament load/unload on tap:** no visible button row; tap a fitted spool in the photo, the classic diagram or the mini card chip and its options appear — **Load** when the filament is fitted but not loaded, **Unload** when loaded and ready, both with confirmation (the printer heats the toolhead). An empty/free slot shows no spool and no dot, only its number and **Empty**, and tapping it offers nothing. Load sends the printer `AUTO_FEEDING EXTRUDER=0..3 LOAD=1` macro and unload `TOOL_UNLOAD LANE=E0..E3`, through the existing `snapmaker_u1.send_gcode` service, or `moonraker.send_gcode` when `unload_device_id:` is set; custom macros with `load_command:` / `unload_command:` (`{lane}`/`{tool}` placeholders). Blocked while printing, paused or powered off. Load/unload macros take minutes: the affected spool itself shows an animated **Loading…/Unloading…** pill with spinner beside it, plus a ring/pulse on the spool, in the dynamic photo, classic diagram and Mini Card chip/photo while the printer works. The indicator is derived from the real machine state (`auto_load`/`auto_unload`) plus the active toolhead — so it survives a panel reload and also shows for a process started outside the card — and from the card's own pending order in the first moments; it disappears when the process finishes, and `prefers-reduced-motion` makes it static. A service timeout during the macro is not reported as a failure — only an immediate rejection with no sign of the macro running alerts. Three spool states, with only one dot left under the spool number: **loaded and ready = no dot**, **empty/free slot = no dot** (only number and **Empty**), **filament fitted but not loaded = orange dot** — combining the spool-presence sensor with the toolhead filament sensor (`binary_sensor.e0_filament…`, auto-detected, or `tool0_head_present:` … `tool3_head_present:`); with no sensor data no dot is shown rather than inventing a state. Hide with **Spool actions on tap (load/unload)** or `show_unload_buttons: false` (tapping then opens spool properties). No companion integration.
- **Advanced Spoolman spool properties:** **View spool properties** opens the card’s own panel with only the real fields Home Assistant exposes for that spool — filament name, brand, material and colour, remaining grams with percentage/bar, initial/used weight and lengths, diameter/density, recommended extruder/bed temperatures, price, empty-spool weight, location, lot, comment, registered/first/last use, Spoolman ID and tag UID when present — plus a secondary **Open entity in Home Assistant** button. The spool is identified first by the exact Lava tag UID (`sensor.slot_<n>_tag_manufactured_lava`, or `tool0_tag:` … `tool3_tag:`) against Spoolman `extra_card_uids`, so similar white/transparent spools do not cross; a configured `spoolman_spool_ids` value is only a fallback when no UID is known, and with no Spoolman detected/configured, no unique record for that spool, an ambiguous match or only a sparse record, **View spool properties** opens printer properties from Lava/configured entities (material, brand, colour, recommended extruder/drying temperatures, official spool and tag UID) when at least two real fields exist, or just the plain HA entity when data is sparse. **No Spoolman needed for spool material/colour:** one unambiguous Lava printer group is auto-detected per slot (presence, material, brand, colour, temperatures, official spool, UID), and so are native `sensor.*_e0_filament_info` … `e3` entities (RGBA colour normalised to RGB, `type`/`vendor`/`sub_type`/`official` attributes) with `binary_sensor.*_e0_filament` … `e3` presence, even when their prefixes differ. Configured entities and Spoolman keep priority, several printers are never guessed, and remaining grams are hidden rather than invented from Lava `spool_weight`. Optional YAML/editor fields per slot: `tool0_vendor`…`tool3_vendor`, `tool0_nozzle_temp`…, `tool0_drying_temp`… and `tool0_official`… . Works from the dynamic photo, classic diagram and Mini Card, in 7 languages.
- **Bed detection (parked, off by default):** the plate indicator under the printer image and the **Check bed** button under the live camera are hidden unless you explicitly enable **Show bed detection** / `show_bed_detection: true`. Reason: the standard camera cannot see the whole plate once the platform lowers, so it can only ever detect an occupied plate when a piece protrudes — it can never prove the plate is free, and a stale empty result once claimed **Plate free** with a disc still on the plate. Even when enabled, **Plate free** needs an extra top inspection camera that sees the whole plate (**Extra top bed-inspection camera (optional)** / `bed_inspection_camera:`, passed to your check script as the `bed_inspection_camera` variable), a result no older than 5 minutes and no print-state change since the check; otherwise the card shows nothing rather than inventing a state. The optional check script (**Bed check script (optional)** / `bed_check_script:`) only runs while stopped, never while printing or paused, and the analysis itself lives outside the card. The U1 native `clean_bed` detection runs on the printer when a print starts, but Home Assistant exposes no result entity for it.
- **Firmware version under the title** (main and mini card), with no companion integration and no new required entity: a configured or unambiguously auto-detected firmware entity wins (a sensor whose state is the version, or an update entity with `installed_version`); otherwise the card reads the Home Assistant device registry `sw_version` of the printer device behind your configured entities (Lava / U1 Companion sets it, and it refreshes when that integration reloads). With no source the line simply hides. Hide it with **Show firmware version** in the editor or `show_firmware: false`; point it at a live entity with **Firmware entity (optional)** or `firmware_entity:` in YAML.
- **Printer screen, its own section (main card):** the **Printer screen** block shows the **Controllable screen by default** when a hass_ingress printer panel is detected or `touch_screen_url: /api/ingress/<panel>/screen/` is set, with no Camera (image) selector; the **Control screen** hand button is present but locked until an administrator arms it. Saved `printer_screen_source: camera | touch | control` values migrate to controllable, while `show_controllable_screen: false` parks it and keeps the GUI camera. Without Ingress, the GUI camera is shown with no selector. The controllable source polls the paxx12 Remote Screen snapshot through hass_ingress (no iframe, no direct printer address in the browser) and a hand button arms touches for administrators only, auto-disarming after 60 seconds; collapsed/hidden blocks stop polling. It requires paxx12 firmware with Remote Screen enabled — stock firmware has no such screen — and the hass_ingress panel must use `require_admin: true`, because hiding the button in the card is not security. The card also expires the broad legacy `ingress_token` cookie beta.4 left behind, which could shadow the real panel cookie and keep the snapshot on the panel redirect. If the snapshot fails, the card says so and offers the GUI camera fallback. Still a visual card only, no companion integration.
- **Build-plate map (main card):** a folded-by-default **Build-plate map** block reuses the same hass_ingress panel to read Klipper `exclude_object` and toolhead data same-origin: the 271 × 335 mm plate with a grid, each labelled object's polygon (or a centre marker when no polygon is reported), the part printing now highlighted, excluded parts dashed, the nozzle position, layer and Z height. It refreshes while printing or paused and says honestly when the G-code carries no labelled objects. While printing, tapping an object opens a centred popup with **Cancel object**: admin only, blocked for the part printing now, the only part left or an already-cancelled part, with an irreversible confirmation naming it; the card sends `EXCLUDE_OBJECT` through Moonraker over the same Ingress panel and re-reads the map to verify. Hide it with `show_plate_map: false`; `plate_map_open_default: true` starts it expanded. The hass_ingress panel must use `require_admin: true`.
- **History, files and print again (main card):** a folded-by-default **History** block reuses the same hass_ingress panel to read Moonraker history and G-code files same-origin: **Recent / Files** tabs, search, the first 5 auto-loaded on expand (no refresh button; a transient Ingress session hiccup retries with a fresh session while showing "Loading history…", and the error only appears if every attempt fails), 5/10/20 page size with **Show more**, thumbnails, date, status, duration, grams and filament colour dots in this card's own layout. Tapping an item opens a centred popup comparing required material/grams per spool 1–4 with what is fitted now, marking missing filament. **Print again** is administrator-only, blocked while printing/paused/not ready or when the file no longer exists, re-checks the file, and asks for explicit confirmation that the bed is clear before starting. No upload, delete, queue, scheduling or filament remapping. Hide it with `show_history: false`; `history_open_default: true` starts it expanded. The hass_ingress panel must use `require_admin: true`.
- **Timelapses (main card):** a folded-by-default **Timelapses** block reuses the same hass_ingress panel to list Moonraker's timelapse videos same-origin, laid out like History: the first 5 auto-loaded on expand, 5/10/20 page size with **Show more**, cover thumbnails with a play badge, date and size. Tapping one opens a centred popup player (native controls, inline on mobile) with **Download**; playback is progressive: the card range-fetches the MP4 index, transmuxes H.264 samples to fragmented MP4 for MediaSource while the single Ingress download continues, and starts once the buffer cannot underrun at the measured rate, showing only a brief **Buffering video…** note until playback starts — no download percentage or bar (timelapse MP4s can be very high bitrate and plain Ingress streaming may jump); any MediaSource/codec failure falls back to playing the complete local blob, **Download** reuses that blob once complete, and closing the popup aborts the download and releases it, and the card never rebuilds the player under the open popup. No delete. Hide it with `show_timelapses: false`; `timelapses_open_default: true` starts it expanded. The hass_ingress panel must use `require_admin: true`.
- Visual editor with search, three-step setup wizard, read-only entity auto-detection and detected-entity suggestions on empty fields (applied only when you tap them).
- Adaptive finish time from the real progress rhythm, layer progress and smart visual alerts (long pause, finished but still powered on consuming, estimate passed, insufficient filament).
- Light and dark Home Assistant themes, with full and compact layouts.

## Requirements

| Component | Requirement | Purpose |
| --- | --- | --- |
| Home Assistant | Required | Dashboard and entities |
| [Moonraker for Home Assistant](https://github.com/marcolivierarsenault/moonraker-home-assistant) | Required for core printing features | Status, progress, temperatures and compatible controls |
| [Lava / U1 Companion](https://github.com/zkasuran/u1-companion) | Required for full U1-specific functionality | Toolhead and filament information |
| [Spoolman](https://github.com/Donkie/Spoolman) | Optional | Inventory, colours and remaining filament |
| Camera and electricity entities | Optional | Camera, energy and cost |

Installing the card does not install or configure these integrations. Without Spoolman, compatible core printing functions can still work and Lava or native e0–e3 spool material/brand/colour still show, without invented remaining grams.

## Install from the Marketplace

Snapmaker U1 Card is in the default catalog of the Marketplace, built into Home Assistant 2026.11 and later.

1. Open **Settings → Marketplace** and search for **Snapmaker U1 Card**, or use the **Open in Marketplace** badge above.
2. Open the card’s page, select **Install** and confirm.
3. Reload your browser, edit your dashboard and select **Snapmaker U1 Card** from the card picker. You can also add it in YAML.

```yaml
type: custom:snapmaker-u1-card
```

In the wizard, select **Auto-detect entities**, review the matches and configure optional entities in the editor.

If you manage dashboard resources in YAML, add the JavaScript module shown in the Marketplace install dialog.

Home Assistant 2026.11 automatically migrates existing HACS installations of this card to the Marketplace.

For a development preview, expose the JavaScript file as a Lovelace module resource. An isolated DEV build may use the separate `snapmaker-u1-card-dev` element. Load one resource per custom element.

## Screenshots

The setup preview may show unavailable values until entities are configured.

### Printer image with chamber light beam
![Printer image with chamber light beam and four spools](assets/screenshots/en-printer-image-light.png)

### Full dashboard
![Full dashboard with printer status and filaments](assets/screenshots/en-card-overview.jpg)

![Print graphs and printer camera](assets/screenshots/en-print-graphs-camera.jpg)

![Printer screen and light control](assets/screenshots/en-printer-screen.jpg)

### Mini card
![Snapmaker U1 Mini Card while printing](assets/screenshots/en-mini-card-printing.png)

![Snapmaker U1 Mini Card available](assets/screenshots/en-mini-card.png)

### Languages
![Language selector with seven languages](assets/screenshots/en-languages.jpg)

### Spoolman inventory
![Spoolman inventory with remaining filament in grams](assets/screenshots/en-spoolman-inventory.jpg)

### History, print again, plate map and timelapses (v0.3.4)

![History with Recent and Files, search and five jobs](assets/screenshots/en-v034-history.jpg)

![Print again popup comparing required and fitted filament](assets/screenshots/en-v034-print-again.jpg)

![Print again popup marking missing PETG filament](assets/screenshots/en-v034-reprint-missing.jpg)

![Build-plate map while printing](assets/screenshots/en-v034-plate-map.jpg)

![Timelapses block with cover, date and size](assets/screenshots/en-v034-timelapses.jpg)

## Configuration examples

All entities below are optional; replace them with your own. An empty title hides the title.

```yaml
type: custom:snapmaker-u1-card
# Optional: visual editor saves all 12 block IDs in your preferred order.
# block_order: [header, printer, progress, job, filament, energy, charts, controls, camera, gui, led, inventory]
# hidden_blocks: [gui]
# collapsed_blocks: [charts, inventory]
gui_camera: camera.gui_snapmaker_u1_despacho_2
gui_open_default: false
daily_energy_sensor: sensor.impresora3d_energy_today
led_light_entity: light.led_cavity_led_snapmaker_u1_despacho
update_available_sensor: binary_sensor.update_available_lava
# firmware_entity: sensor.snapmaker_u1_firmware  # optional; otherwise the device sw_version is used
# show_firmware: false  # optional; hides the firmware line under the title
title: ""
```

The mini card uses the same configuration with a different type: `type: custom:snapmaker-u1-mini-card`. Add it from the card picker as **Snapmaker U1 Mini Card** and reuse the same entity settings as the main card. It shows the reduced printer photo, status, progress, estimated finish, temperatures and the four spools, with the same power button as the main card at the top, plus Pause/Resume and Stop controls; if no power switch is configured, an unambiguous printer power switch is auto-detected so the button still appears. The power button is optional — not everyone has a smart plug: it only shows when a switch is configured or unambiguously auto-detected, and you can hide it in the visual editor (**Show power on/off button**) or with YAML `show_power_button: false`; the same option applies to the main card. Turning off asks for confirmation and is blocked during a print, and turning on from the card sets the chamber light to 100% when configured. The hotend temperature is the active toolhead's (auto-detection uses the Klipper names `extruder`/`extruder1`/`extruder2`/`extruder3` for T0–T3, and a configuration shifted by one head by older auto-detection is corrected automatically when the right sensor exists), and the remaining time is derived from the estimated finish when no remaining-time sensor is configured, so finish and remaining always agree.

The GUI camera is read-only. The LED entity must support Home Assistant light services; brightness depends on the integration. A brightness of 0% turns the light off. The update banner appears when the configured binary sensor is on.

**Coexisting with another Snapmaker U1 card:** if you also install a different Snapmaker U1 card/integration that registers the same `custom:snapmaker-u1-card` / `custom:snapmaker-u1-mini-card` element names, whichever loads first keeps those names and a dashboard can show the wrong card. This card therefore also registers unique aliases with exactly the same behaviour, editor and configuration: `type: custom:snapmaker-u1-card-sergey08` for the main card and `type: custom:snapmaker-u1-mini-card-sergey08` for the Mini Card. When both are installed, use the `sergey08` aliases for this card (change only the `type:` line; every other setting stays as it is) and the other card's own alias for theirs — for the Ironoxx integration that is `type: custom:snapmaker-u1-card-ironoxx`. The legacy names keep working unchanged when this is the only Snapmaker U1 card installed, and the aliases add no duplicate entries to the card picker.

## Safety, development and releases

Automatic detection only reads Home Assistant state. Printer controls can perform real actions: check entity mappings before using them. The wizard and automatic detection have been tested in one Home Assistant installation; translation coverage, browsers, live-print controls and multi-printer setups need further validation.

Develop on a separate branch and test in an isolated Home Assistant environment. The Marketplace entry point is the dashboard plugin `snapmaker-u1-card.js` and nothing else: this project is a visual card only and ships no companion integration. Do not publish development commits as releases. The beta workflow uses `v*-beta.*` tags and the manually triggered [stable release workflow](.github/workflows/stable-release.yml) publishes a versioned release after acceptance. See [BETA_CHECKLIST.md](BETA_CHECKLIST.md). Do not publish before review and acceptance are complete.

Earlier v0.1.2–v0.1.5 notes and previous documentation are preserved in [the README archive](docs/README-history-archive.md). For issues or suggestions use [GitHub Issues](https://github.com/sergey08/snapmaker-u1-card/issues).

**License:** MIT.

---

<a id="español"></a>

# Español

Tarjeta de Home Assistant para la Snapmaker U1: consulta la impresión, los cuatro cabezales, filamentos, cámaras y energía, y utiliza los controles compatibles desde un único panel.

<p align="center"><img src="https://raw.githubusercontent.com/sergey08/snapmaker-u1-card/main/assets/snapmaker-u1-hacs-logo.svg" alt="Ilustración de Snapmaker U1 Card" width="240"></p>

[![Abrir en Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=sergey08&repository=snapmaker-u1-card&category=plugin)

## Última versión: v0.3.5

**¡Datos nativos de filamento sin Spoolman!** La tarjeta autodetecta también las entidades nativas `sensor.*_e0_filament_info` … `e3` —color RGBA normalizado a RGB, material desde `type`, marca desde `vendor`, subtipo y bobina oficial— con presencia `binary_sensor.*_e0_filament` … `e3`, aunque los prefijos difieran. Las bobinas cargadas muestran color y material en foto dinámica, diagrama clásico y Mini Card, al retirar el filamento el hueco queda libre y los gramos restantes desconocidos se omiten en vez de inventarse. Las entidades configuradas, Spoolman y el respaldo Lava mantienen prioridad, y con varias impresoras no se adivina. Ver [notas de v0.3.5](docs/releases/v0.3.5.md) y [GitHub Releases](https://github.com/sergey08/snapmaker-u1-card/releases).

<p align="center"><img src="assets/screenshots/es-native-filament.png" alt="Propiedades de bobina simuladas con ABS nativo, subtipo Basic y marca Generic sin Spoolman" width="520"></p>
**¡Novedad v0.2.0: imagen realista dinámica de la impresora, bloques más inteligentes, buscador en el editor, hora de fin adaptativa y avisos inteligentes, solo tarjeta visual!** El bloque de imagen muestra una U1 frontal realista cuyas cuatro bobinas se recolorean en vivo con el color de filamento de cada cabezal, muestran el número de bobina 1–4 al lado de cada bobina, con el material y los gramos restantes de Spoolman apilados en la columna exterior al número: a la izquierda de las bobinas 1–2 y a la derecha de las 3–4, animan la bobina en uso con su tubo superior brillando en el color del filamento, marcan las que se van a usar en el trabajo, muestran los huecos libres sin bobina, desplazan un carro de hotend simulado por la guía mientras imprime, muestran la temperatura de la cama sobre la placa siempre que el sensor tenga dato llevan la temperatura del hotend activo sobre el carro en movimiento y hacen crecer la miniatura del trabajo en curso (o un benchy dibujado si no hay miniatura) sobre la placa según el progreso de impresión (la temperatura del hotend desaparece al terminar; la pieza terminada queda completa en la placa hasta la siguiente impresión o el apagado; al encender de nuevo la placa está vacía; al tocar la pieza se abre la miniatura del trabajo en grande, como en Trabajo actual y avisos). Por defecto la impresora es un recorte transparente directamente sobre el fondo de tu tarjeta de Home Assistant, fundiéndose con cualquier tema; los fondos de foto oscuro y claro siguen elegibles (editor: Visualización y electricidad → Fondo de la imagen de la impresora; YAML `printer_image_background: auto | dark | light`, automático por defecto). Los doce bloques reordenables ahora se pueden minimizar tocando su cabecera y ocultar desde el editor; el editor visual gana buscador y sugerencias de entidades detectadas en campos vacíos. Hora de fin adaptativa según el ritmo real de progreso, progreso por capas y avisos visuales inteligentes (pausa prolongada, terminada y consumiendo, estimación superada, filamento insuficiente). Es solo un plugin de panel: no necesita ninguna integración nuestra ni instala nada más que la tarjeta. Solo se ve una imagen de la impresora cada vez y se elige desde un menú del editor visual (Visualización y electricidad → Estilo de imagen de la impresora), sin editar YAML: la foto dinámica nueva (por defecto) o el diagrama clásico recuperado «Impresora y bobinas» con todo lo que tenía (bobinas, líneas de filamento animadas, temperaturas de cabezales, «En uso», toque en bobina para detalles). La elección se guarda como YAML `printer_image_style: photo | classic`; las configuraciones existentes sin la opción siguen con la foto dinámica, y las que referencian el bloque viejo siguen funcionando. El código clásico también queda conservado en la rama de GitHub `archive/old-printer-spools-block`. Al encender la impresora desde la tarjeta, la luz de la cámara queda encendida al 100% si hay entidad de luz configurada. El bloque de cámara en directo acepta varias cámaras (lista en el editor con nombre opcional y sugerencias de Home Assistant; YAML `live_cameras:` con IDs de entidad u objetos `{entity, name}`, y el antiguo `live_camera:` sigue funcionando): una cámara se ve como siempre, varias en rejilla con nombre, al tocar una se amplía, y una cámara no disponible muestra su hueco sin romper el bloque. Consulta las [notas de v0.2.0](docs/releases/v0.2.0.md) y [GitHub Releases](https://github.com/sergey08/snapmaker-u1-card/releases).

## Idiomas de la tarjeta

La tarjeta admite **inglés (`en`), español (`es`), francés (`fr`), alemán (`de`), italiano (`it`), portugués (`pt`) y neerlandés (`nl`)**. Detecta automáticamente el idioma de Home Assistant o permite elegir uno compatible en el editor. Si el idioma no es compatible, utiliza inglés. La tarjeta, el editor visual, el asistente de configuración y los nombres de bloque están traducidos por completo en los siete idiomas. Este README está disponible en inglés y español.

## Funcionalidades

- **Mini tarjeta:** una segunda tarjeta compacta en el mismo plugin, `custom:snapmaker-u1-mini-card`, para paneles resumen: foto reducida de la impresora con las cuatro bobinas en su color real (huecos libres vacíos, la que imprime parpadeando), estado una sola vez, porcentaje de progreso (sin barra de progreso: el porcentaje ya lo dice), fin estimado y tiempo restante, temperaturas de cama/hotend que se leen enteras envolviendo a la siguiente línea en vez de truncarse y sin punto colgando, las cuatro bobinas con color, material y gramos (en uso marcada, huecos libres vacíos) y Pausar/Reanudar + Parar con confirmación. Comparte editor visual, configuración de entidades y los siete idiomas con la tarjeta principal, así puedes dejar la grande en tu panel 3D y la mini en el resumen sin configurar entidades dos veces.
- **Bloques reordenables, minimizables y ocultables:** doce apartados claramente delimitados (estado/encendido, imagen de la impresora, progreso/temperaturas, trabajo actual/avisos, filamento, energía/costes, gráficos, controles, cámara, pantalla GUI, iluminación e inventario Spoolman). Toca la cabecera de un bloque para minimizarlo (se recuerda por tarjeta en el navegador); oculta bloques o déjalos minimizados por defecto desde el editor (`hidden_blocks`, `collapsed_blocks`). En el editor visual, abre **Orden de bloques** y arrastra cada apartado usando el tirador de seis puntos `⠿`; también puedes usar Alt + flechas o los botones de subir y bajar. El orden se guarda por tarjeta en `block_order` y las tarjetas anteriores mantienen el orden original hasta que lo modifiques. **En el editor de Home Assistant se ven los 12 bloques separados incluso con la impresora apagada**, con indicaciones en apartados sin datos y los controles de impresión deshabilitados. En el panel normal se conserva la vista compacta cuando la impresora está apagada. Los apartados opcionales siguen ocultándose en el panel cuando no están disponibles, sin perder su posición guardada.
- Cuatro cabezales (T0–T3), temperaturas, herramienta activa y filamento.
- Estado, progreso, capas, tiempo estimado y miniatura del trabajo actual.
- Cámara, inventario Spoolman, colores y pesos de filamento opcionales.
- La visibilidad de los gráficos se controla exclusivamente con la casilla **Mostrar gráficos de impresión** del editor visual (`show_print_charts: true/false`). La tarjeta no muestra un botón adicional para ocultarlos; si están habilitados, conservan la cabecera desplegable del apartado. La visualización de potencia, energía y costes se controla exclusivamente mediante la casilla **Mostrar potencia, energía y costes** del editor visual (en Visualización y electricidad), o `show_energy: true/false` en YAML; la tarjeta no muestra ningún botón adicional. La comparación de gramos necesarios/restantes T0–T3 se oculta cuando no hay ninguna bobina de Spoolman asociada.
- La cámara utiliza la visualización nativa de Home Assistant, sin depender de una entidad de enchufe inteligente. **Pulsa sobre la cámara para ampliarla** en un visor modal en directo o utiliza Intro con el foco en la cámara. La imagen de **Trabajo actual** también se amplía al pulsarla, con un visor que se ajusta a las proporciones de la imagen, recortando cuando es posible los márgenes transparentes o fondos opacos uniformes de la miniatura. Ambos visores se cierran con ✕ o Escape. Las entidades MJPEG IP Camera utilizan el proxy de vídeo MJPEG autenticado de Home Assistant para evitar mostrar solamente una imagen fija; las demás cámaras conservan el visor nativo.
- Potencia, energía y coste eléctrico estimado opcionales.
- Controles de impresión compatibles, con confirmación para acciones destructivas.
- **Velocidad de impresión 50/75/100 %:** imprimiendo o en pausa, los controles (tarjeta principal y Mini Card) muestran **Velocidad 50 % · 75 % · 100 %** junto a Pausar/Reanudar y Parar, con el ajuste actual resaltado y un valor actual que no sea ajuste mostrado tal cual. Llama a `number.set_value` sobre una única entidad opcional de factor de velocidad (**Factor de velocidad (opcional)** / `speed_factor_entity:`, autodetectada cuando un solo `number.*speed_factor*` es inequívoco; si es ambiguo o no está disponible no sale la fila, nunca se adivina una entidad). Una protección de dos toques evita cambios accidentales: el primer toque arma el ajuste como **Confirmar …%** durante unos segundos y el segundo lo aplica. Se oculta con **Mostrar controles de velocidad** o `show_speed_controls: false`. El factor es global y persiste entre cambios de cabezal durante el trabajo; si se reinicia en el siguiente trabajo o al reiniciar Klipper depende de la impresora/integración, así que comprueba el valor resaltado antes de imprimir.
- Control opcional de luz mediante bombilla y barra de brillo de 0 a 100 %.
- **Luz interior dentro de la imagen de la impresora:** con la luz configurada encendida, un haz cálido sencillo cae desde arriba de la cámara sobre la pieza y la placa (foto, diagrama clásico y Mini Card), en 4 grados de fuerza según el brillo real, sin halo tras la imagen. Luz apagada o no disponible, sin haz, y el haz se refresca al instante al encender la luz o cambiar su brillo, sin tocar nada ni recargar el panel; opción en el editor **Halo de luz en la imagen de la impresora** (`show_light_halo: false` para ocultarlo).
- Aviso de actualización opcional, visible solo cuando el sensor configurado la indica.
- **Botón de emergencia y entidades de temperatura:** el control de emergencia usa un SVG de triángulo de aviso alineado con Pausar/Reanudar/Parar, con confirmación y aviso de fallo en el idioma de la tarjeta; tocar la temperatura de cama sobre la placa o la del hotend activo abre esa entidad de Home Assistant. Al imprimir solo fluye el tubo de la bobina activa (las demás del trabajo conservan brillo fijo), con marcas de flujo de contraste calculado contra el color del filamento para que blanco y negro muestren movimiento.
- **Carga/descarga de filamento al tocar:** sin fila de botones visible; toca una bobina colocada en la foto, el diagrama clásico o el chip de la mini y salen sus opciones — **Cargar** si el filamento está colocado pero no cargado, **Descargar** si está cargado y listo, ambas con confirmación (la impresora calienta el cabezal). Un hueco libre/vacío no muestra bobina ni punto, solo su número y **Libre**, y al tocarlo no ofrece nada. La carga envía la macro `AUTO_FEEDING EXTRUDER=0..3 LOAD=1` de la impresora y la descarga `TOOL_UNLOAD LANE=E0..E3`, mediante el servicio existente `snapmaker_u1.send_gcode`, o `moonraker.send_gcode` si se configura `unload_device_id:`; macros personalizadas con `load_command:` / `unload_command:` (marcadores `{lane}`/`{tool}`). Bloqueadas imprimiendo, en pausa o apagada. Las macros de carga/descarga tardan minutos: la propia bobina afectada muestra junto a ella una pastilla animada **Cargando…/Descargando…** con spinner, más anillo/pulso sobre la bobina, en la foto dinámica, el diagrama clásico y el chip/foto de la Mini Card mientras la impresora trabaja. El indicador se deriva del estado real de la máquina (`auto_load`/`auto_unload`) más el cabezal activo —así sobrevive a recargar el panel y también sale si el proceso se inició fuera de la tarjeta— y de la orden pendiente de la propia tarjeta en los primeros momentos; desaparece al terminar el proceso, y `prefers-reduced-motion` lo deja estático. Un timeout del servicio durante la macro no se anuncia como fallo; solo avisa un rechazo inmediato sin señales de que la macro esté en curso. Tres estados de bobina, con un único punto restante bajo el número: **cargado y listo = sin punto**, **hueco libre/vacío = sin punto** (solo número y **Libre**), **filamento colocado pero no cargado = punto naranja** — combinando el sensor de presencia con el sensor de filamento en cabezal (`binary_sensor.e0_filament…`, autodetectado, o `tool0_head_present:` … `tool3_head_present:`); sin dato de sensor no se muestra punto antes que inventar un estado. Se ocultan con **Acciones de bobina al tocarla (cargar/descargar)** o `show_unload_buttons: false` (al tocar se abren entonces las propiedades de la bobina). Sin integración complementaria.
- **Propiedades avanzadas de bobina Spoolman:** **Ver propiedades de la bobina** abre un panel propio con solo los campos reales que Home Assistant expone para esa bobina: nombre del filamento, marca, material y color, gramos restantes con porcentaje/barra, peso inicial/usado y longitudes, diámetro/densidad, temperaturas recomendadas de extrusor/cama, precio, peso de bobina vacía, ubicación, lote, comentario, registro/primer/último uso, ID de Spoolman y UID de etiqueta si existe, más un botón secundario **Abrir entidad en Home Assistant**. La bobina se identifica primero por el UID exacto de la etiqueta Lava (`sensor.slot_<n>_tag_manufactured_lava`, o `tool0_tag:` … `tool3_tag:`) contra `extra_card_uids` de Spoolman, para que bobinas blancas/transparentes parecidas no se crucen; el `spoolman_spool_ids` configurado solo es respaldo cuando no hay UID, y sin Spoolman detectado/configurado, sin registro único para esa bobina, con coincidencia ambigua o solo un registro escaso, **Ver propiedades de la bobina** abre las propiedades de impresora desde Lava/entidades configuradas (material, marca, color, temperaturas recomendadas de extrusor/secado, bobina oficial y UID de etiqueta) cuando hay al menos dos campos reales, o solo la entidad normal de HA si los datos son escasos. **Sin Spoolman también se ven material y color:** se autodetecta un único grupo Lava inequívoco por hueco (presencia, material, marca, color, temperaturas, bobina oficial, UID) y también las entidades nativas `sensor.*_e0_filament_info` … `e3` (color RGBA normalizado a RGB, atributos `type`/`vendor`/`sub_type`/`official`) con presencia `binary_sensor.*_e0_filament` … `e3`, aunque sus prefijos difieran. Las entidades configuradas y Spoolman mantienen prioridad, con varias impresoras no se adivina, y los gramos restantes se ocultan antes que inventarlos desde el `spool_weight` de Lava. Campos YAML/editor opcionales por hueco: `tool0_vendor`…`tool3_vendor`, `tool0_nozzle_temp`…, `tool0_drying_temp`… y `tool0_official`… . Funciona desde foto dinámica, diagrama clásico y Mini Card, en 7 idiomas.
- **Detección de bandeja (aparcada, desactivada por defecto):** el indicador de placa bajo la imagen de la impresora y el botón **Comprobar bandeja** bajo la cámara en directo quedan ocultos salvo que actives expresamente **Mostrar detección de bandeja** / `show_bed_detection: true`. Motivo: la cámara estándar no ve la placa completa cuando la plataforma baja, así que solo puede detectar placa ocupada si una pieza sobresale — nunca puede asegurar que la placa está libre, y un resultado vacía antiguo llegó a afirmar **Placa libre** con un disco aún en la placa. Incluso activada, **Placa libre** exige una cámara extra superior que vea la placa completa (**Cámara extra superior de inspección de placa (opcional)** / `bed_inspection_camera:`, que la tarjeta pasa a tu script como variable `bed_inspection_camera`), un resultado de hace 5 minutos como máximo y ningún cambio de estado de impresión desde la comprobación; si no, la tarjeta no pone nada en vez de inventar un estado. El script opcional (**Script de comprobación de bandeja (opcional)** / `bed_check_script:`) solo actúa parado, nunca imprimiendo ni en pausa, y el análisis vive fuera de la tarjeta. La detección nativa `clean_bed` de la U1 actúa en la impresora al iniciar la impresión, pero Home Assistant no expone entidad de resultado.
- **Versión de firmware bajo el título** (tarjeta principal y mini), sin integración nuestra ni entidad nueva obligatoria: manda una entidad de firmware configurada o autodetectada sin ambigüedad (un sensor cuyo estado es la versión, o una entidad update con `installed_version`); si no, la tarjeta lee el `sw_version` del registro de dispositivos de Home Assistant del dispositivo de la impresora tras tus entidades configuradas (lo pone Lava / U1 Companion y se refresca al recargar esa integración). Sin fuente, la línea simplemente se oculta. Ocúltala con **Mostrar versión de firmware** en el editor o `show_firmware: false`; apúntala a una entidad en vivo con **Entidad de firmware (opcional)** o `firmware_entity:` en YAML.
- **Pantalla de la impresora, apartado propio (tarjeta principal):** el bloque **Pantalla de la impresora** muestra la **Pantalla controlable por defecto** cuando se detecta un panel hass_ingress de la impresora o se configura `touch_screen_url: /api/ingress/<panel>/screen/`, sin selector Cámara (imagen); el botón de mano **Controlar pantalla** está presente pero bloqueado hasta que un administrador lo arma. Los valores guardados `printer_screen_source: camera | touch | control` migran a controlable, y `show_controllable_screen: false` la aparca y conserva la cámara GUI. Sin Ingress se muestra la cámara GUI sin selector. La fuente controlable pide la imagen Remote Screen de paxx12 a través de hass_ingress (sin iframe y sin dirección directa de la impresora en el navegador) y un botón de mano arma los toques solo para administradores, desarmándose solo a los 60 segundos; con el bloque colapsado u oculto se para el refresco. Requiere firmware paxx12 con Remote Screen activado —el firmware de serie no tiene esa pantalla— y el panel hass_ingress debe usar `require_admin: true`, porque ocultar el botón en la tarjeta no es seguridad. La tarjeta también caduca la cookie amplia `ingress_token` que dejó la beta.4, que podía tapar la cookie real del panel y dejar la imagen en la redirección del panel. Si la imagen falla, la tarjeta lo dice y ofrece volver a la cámara GUI. Sigue siendo solo tarjeta visual, sin integración complementaria.
- **Mapa de placa (tarjeta principal):** un bloque **Mapa de placa**, plegado por defecto, reutiliza el mismo panel hass_ingress para leer en el mismo origen `exclude_object` de Klipper y los datos del cabezal: la placa de 271 × 335 mm con rejilla, el polígono de cada objeto etiquetado (o un marcador en su centro si no se comunica polígono), la pieza que se imprime ahora destacada, las excluidas a trazos, la posición de la boquilla, la capa y la altura Z. Se actualiza imprimiendo o en pausa y dice con honestidad cuando el G-code no lleva objetos etiquetados. Imprimiendo, tocar un objeto abre un popup centrado con **Cancelar objeto**: solo administrador, bloqueado para la pieza que se imprime ahora, la única que queda o una ya cancelada, con confirmación irreversible que la nombra; la tarjeta envía `EXCLUDE_OBJECT` por Moonraker a través del mismo panel Ingress y relee el mapa para verificarlo. Se oculta con `show_plate_map: false`; `plate_map_open_default: true` lo abre por defecto. El panel hass_ingress debe usar `require_admin: true`.
- **Historial, archivos e imprimir de nuevo (tarjeta principal):** un bloque **Historial**, plegado por defecto, reutiliza el mismo panel hass_ingress para leer historial y archivos G-code de Moonraker en el mismo origen: pestañas **Recientes / Archivos**, buscador, los primeros 5 cargados solos al desplegar (sin botón de refresco; un tropiezo transitorio de sesión Ingress reintenta con sesión nueva mostrando «Cargando historial…» y el error solo sale si fallan todos los intentos), tamaño 5/10/20 con **Seguir**, miniaturas, fecha, estado, duración, gramos y puntos de color por bobina, con el estilo propio de esta tarjeta. Al tocar un elemento abre un popup centrado que compara material y gramos necesarios por bobina 1–4 con lo colocado ahora y marca el filamento que falta. **Imprimir de nuevo** es solo para administradores, se bloquea imprimiendo/en pausa/sin estar lista o si el archivo ya no existe, vuelve a comprobar el archivo y pide confirmación explícita de cama despejada antes de empezar. Sin subida, borrado, cola, programación ni remapeo de filamento. Se oculta con `show_history: false`; `history_open_default: true` lo abre por defecto. El panel hass_ingress debe usar `require_admin: true`.
- **Timelapses (tarjeta principal):** un bloque **Timelapses**, plegado por defecto, reutiliza el mismo panel hass_ingress para listar en el mismo origen los vídeos timelapse de Moonraker, con el mismo estilo que Historial: los primeros 5 cargados solos al desplegar, tamaño 5/10/20 con **Seguir**, portadas con botón de reproducción, fecha y tamaño. Al tocar uno abre un popup centrado con reproductor (controles nativos, en línea en móvil) y **Descargar**; la reproducción es progresiva: la tarjeta pide por rango el índice del MP4, transmuxa las muestras H.264 a MP4 fragmentado para MediaSource mientras sigue la única descarga por Ingress y empieza cuando el buffer no puede quedarse corto al ritmo medido, mostrando solo un breve **Cargando vídeo…** hasta que empieza la reproducción, sin porcentaje ni barra de descarga (los MP4 timelapse pueden tener un bitrate muy alto y el streaming simple por Ingress puede ir a saltos); si MediaSource o el códec fallan, reproduce el blob local completo, **Descargar** reutiliza ese blob al completarse y al cerrar el popup se cancela la descarga y se libera, y la tarjeta nunca reconstruye el reproductor bajo el popup abierto. Sin borrado. Se oculta con `show_timelapses: false`; `timelapses_open_default: true` lo abre por defecto. El panel hass_ingress debe usar `require_admin: true`.
- Editor visual con buscador, asistente de tres pasos, detección de entidades de solo lectura y sugerencias de entidades detectadas en campos vacíos (se aplican solo al pulsarlas).
- Hora de fin adaptativa según el ritmo real de progreso, progreso por capas y avisos visuales inteligentes (pausa prolongada, terminada y encendida consumiendo, estimación superada, filamento insuficiente).
- Adaptación a temas claro y oscuro de Home Assistant, con modo completo y compacto.

## Requisitos

| Componente | Necesidad | Función |
| --- | --- | --- |
| Home Assistant | Obligatorio | Panel y entidades |
| [Moonraker para Home Assistant](https://github.com/marcolivierarsenault/moonraker-home-assistant) | Necesario para las funciones principales | Estado, progreso, temperaturas y controles compatibles |
| [Lava / U1 Companion](https://github.com/zkasuran/u1-companion) | Necesario para todas las funciones específicas de U1 | Información de cabezales y filamentos |
| [Spoolman](https://github.com/Donkie/Spoolman) | Opcional | Inventario, colores y filamento restante |
| Entidades de cámara y electricidad | Opcionales | Cámara, energía y coste |

Instalar la tarjeta no instala ni configura estas integraciones. Sin Spoolman pueden seguir funcionando las funciones principales compatibles y se siguen viendo material/marca/color de Lava o nativos e0–e3, sin gramos restantes inventados.

## Instalar desde el Marketplace

Snapmaker U1 Card está en el catálogo predeterminado del Marketplace, integrado en Home Assistant desde la versión 2026.11.

1. Abre **Ajustes → Marketplace** y busca **Snapmaker U1 Card**, o usa el botón **Abrir en Marketplace** de arriba.
2. Abre la ficha de la tarjeta, pulsa **Instalar** y confirma.
3. Recarga el navegador, edita tu panel y elige **Snapmaker U1 Card** en el selector de tarjetas. También puedes añadirla en YAML.

```yaml
type: custom:snapmaker-u1-card
```

En el asistente, selecciona **Detectar entidades automáticamente**, revisa las coincidencias y configura las entidades opcionales en el editor.

Si gestionas los recursos del panel en YAML, añade el módulo JavaScript que indica el cuadro de instalación del Marketplace.

Home Assistant 2026.11 migra automáticamente al Marketplace las instalaciones de esta tarjeta hechas con HACS.

Para una prueba de desarrollo, añade el archivo JavaScript como recurso Lovelace de tipo módulo. Una compilación DEV aislada puede utilizar el elemento independiente `snapmaker-u1-card-dev`. Carga un solo recurso por elemento personalizado.

## Capturas de pantalla

La vista previa del asistente puede mostrar valores no disponibles hasta configurar las entidades.

### Imagen de la impresora con haz de luz interior
![Imagen de la impresora con haz de luz interior y cuatro bobinas](assets/screenshots/es-printer-image-light.png)

### Vista completa
![Vista completa con el estado de la impresora y los filamentos](assets/screenshots/es-card-overview.jpg)

![Gráficos de impresión y cámara de la impresora](assets/screenshots/es-print-graphs-camera.jpg)

![Pantalla de la impresora y control de luz](assets/screenshots/es-printer-screen.jpg)

### Mini tarjeta
![Snapmaker U1 Mini Card imprimiendo](assets/screenshots/es-mini-card-printing.png)

![Snapmaker U1 Mini Card disponible](assets/screenshots/es-mini-card.png)

### Modo compacto
![Modo compacto](assets/screenshots/card-compact.png)

### Asistente de configuración
![Asistente de configuración](assets/screenshots/setup-wizard.png)

### Inventario Spoolman
![Inventario Spoolman con los gramos restantes de cada bobina](assets/screenshots/es-spoolman-inventory.jpg)

### Historial, imprimir de nuevo, mapa de placa y timelapses (v0.3.4)

![Historial con Recientes y Archivos, buscador y cinco trabajos](assets/screenshots/es-v034-history.jpg)

![Popup Imprimir de nuevo comparando filamento necesario y colocado](assets/screenshots/es-v034-print-again.jpg)

![Mapa de placa imprimiendo](assets/screenshots/es-v034-plate-map.jpg)

![Bloque Timelapses con portada, fecha y tamaño](assets/screenshots/es-v034-timelapses.jpg)

![Reproductor de timelapse con Cargando vídeo y Descargar](assets/screenshots/es-v034-timelapse-player.jpg)

## Ejemplos de configuración

Todas las entidades siguientes son opcionales; sustitúyelas por las tuyas. Un título vacío oculta el título.

```yaml
type: custom:snapmaker-u1-card
gui_camera: camera.gui_snapmaker_u1_despacho_2
gui_open_default: false
daily_energy_sensor: sensor.impresora3d_energy_today
led_light_entity: light.led_cavity_led_snapmaker_u1_despacho
update_available_sensor: binary_sensor.update_available_lava
# firmware_entity: sensor.snapmaker_u1_firmware  # opcional; si no, se usa el sw_version del dispositivo
# show_firmware: false  # opcional; oculta la línea de firmware bajo el título
title: ""
```

La mini tarjeta usa la misma configuración con otro tipo: `type: custom:snapmaker-u1-mini-card`. Añádela desde el selector de tarjetas como **Snapmaker U1 Mini Card** y reutiliza los mismos ajustes de entidades que la tarjeta principal. Muestra la foto reducida, estado, progreso, fin estimado, temperaturas y las cuatro bobinas, con el mismo botón de encendido/apagado de la tarjeta principal arriba, más Pausar/Reanudar y Parar; si no hay interruptor de alimentación configurado, se autodetecta el interruptor de la impresora cuando es inequívoco para que el botón aparezca igualmente. El botón de encendido/apagado es opcional —no todo el mundo pone un enchufe domótico—: solo aparece si hay un interruptor configurado o autodetectado sin ambigüedad, y puedes ocultarlo en el editor visual (**Mostrar botón de encendido/apagado**) o con YAML `show_power_button: false`; la misma opción vale para la tarjeta principal. Apagar pide confirmación y se bloquea durante una impresión, y encender desde la tarjeta pone la luz de la cámara al 100 % si está configurada. La temperatura de hotend es la del cabezal activo (la autodetección usa los nombres Klipper `extruder`/`extruder1`/`extruder2`/`extruder3` para T0–T3, y una configuración desplazada un cabezal por la autodetección anterior se corrige sola si existe el sensor correcto), y el tiempo restante se deriva del fin estimado cuando no hay sensor de tiempo restante configurado, para que fin y restante siempre cuadren.

La cámara GUI es de solo lectura. La entidad LED debe admitir los servicios de luz de Home Assistant; la regulación depende de la integración. El brillo al 0 % apaga la luz. El aviso aparece cuando el sensor binario configurado está activado.

**Convivir con otra tarjeta Snapmaker U1:** si también instalas otra tarjeta/integración Snapmaker U1 que registra los mismos nombres de elemento `custom:snapmaker-u1-card` / `custom:snapmaker-u1-mini-card`, la que cargue primero se queda con esos nombres y un panel puede mostrar la tarjeta equivocada. Por eso esta tarjeta registra además alias únicos con exactamente el mismo comportamiento, editor y configuración: `type: custom:snapmaker-u1-card-sergey08` para la principal y `type: custom:snapmaker-u1-mini-card-sergey08` para la Mini Card. Con las dos instaladas, usa los alias `sergey08` para esta tarjeta (cambia solo la línea `type:`; el resto de ajustes queda como está) y el alias propio de la otra para la suya: en la integración de Ironoxx es `type: custom:snapmaker-u1-card-ironoxx`. Los nombres de siempre siguen funcionando igual cuando esta es la única tarjeta Snapmaker U1 instalada, y los alias no añaden entradas duplicadas al selector de tarjetas.

## Seguridad, desarrollo y versiones

La detección automática solo consulta estados de Home Assistant. Los controles pueden ejecutar acciones reales: revisa las entidades antes de utilizarlos. El asistente y la detección se han probado en una instalación de Home Assistant; quedan por ampliar las pruebas de traducciones, navegadores, controles durante impresión y configuraciones con varias impresoras.

Desarrolla en una rama independiente y prueba en un entorno aislado de Home Assistant. El archivo que instala el Marketplace es el plugin de panel `snapmaker-u1-card.js` y nada más: este proyecto es solo una tarjeta visual y no incluye ninguna integración nuestra. No publiques commits de desarrollo como versiones. El flujo beta utiliza etiquetas `v*-beta.*` y el [flujo de versión estable](.github/workflows/stable-release.yml), de ejecución manual, publica una versión después de la aceptación. Consulta [BETA_CHECKLIST.md](BETA_CHECKLIST.md). No publiques antes de completar la revisión y la aceptación.

Las notas anteriores de v0.1.2–v0.1.5 y la documentación previa se conservan en el [archivo del README](docs/README-history-archive.md). Para errores o propuestas, utiliza [GitHub Issues](https://github.com/sergey08/snapmaker-u1-card/issues).

**Licencia:** MIT.
