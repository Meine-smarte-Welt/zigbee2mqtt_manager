| [🇩🇪<br>**Deutsch**](README.md) | 🇬🇧<br>**English** | [🇳🇱<br>**Nederlands**](README.nl.md) | [🇫🇷<br>**Français**](README.fr.md) | [🇪🇸<br>**Español**](README.es.md) | [🇮🇹<br>**Italiano**](README.it.md) | [🇷🇸<br>**Српски**](README.sr.md) | [🇷🇴<br>**Română**](README.ro.md) |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|

[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Follow-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Follow-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Follow-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Read-3b6642)](https://meinesmartewelt.de)
[![Support](https://img.shields.io/badge/Support-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Zigbee2MQTT Manager – banner](docs/images/zigbee2mqtt_manager.webp)

# Zigbee2MQTT Manager for Home Assistant

📖 **Detailed guide with background (German):** [Zigbee2MQTT Manager for Home Assistant on meinesmartewelt.de](https://meinesmartewelt.de/zigbee2mqtt-manager-home-assistant/)

Manage Zigbee2MQTT without leaving Home Assistant: devices, batteries, firmware updates, groups, bindings and the bridge in one dashboard card – as a HACS integration. Layout and design follow the card of [FRITZ!Box Anrufe](https://github.com/Meine-smarte-Welt/fritzbox_anrufe): icon categories, row lists, detail popup, accordion sections, graphical editor and freely adjustable colors.

## Contents

- [Features](#features)
- [New in 1.6.2](#new-in-162)
- [New in 1.6.1](#new-in-161)
- [New in 1.6.0](#new-in-160)
- [New in 1.5.1](#new-in-151)
- [New in 1.5.0](#new-in-150)
- [New in 1.4.0](#new-in-140)
- [New in 1.3.0](#new-in-130)
- [New in 1.2.1](#new-in-121)
- [Screenshots](#screenshots)
- [Requirements](#requirements)
- [Installation](#installation)
- [The card](#the-card)
- [Colors](#colors)
- [Multiple instances (several sticks)](#multiple-instances-several-sticks)
- [Services](#services)
- [Events for automations](#events-for-automations)
- [Sensors](#sensors)
- [Version display and update notice](#version-display-and-update-notice)
- [Notification Center (optional)](#notification-center-optional)
- [Integration settings](#integration-settings)
- [Security](#security)
- [Known limitations](#known-limitations)
- [Troubleshooting](#troubleshooting)
- [Version history](#version-history)
- [File integrity](#file-integrity)

## Features

The card has seven categories in an icon bar (icons only below roughly 480 px card width). Each category can be shown or hidden on its own.

| Category | What it does |
|---|---|
| **Devices** | List with reachability, model, signal, battery, "last seen"; statistic chips as filters (offline / low battery / updates); search; sorting; **grouping** by manufacturer or device class; **filters** (status, power, signal, …) |
| **Battery** | Battery devices, lowest first; colors by low and critical threshold |
| **Updates** | Installed vs. available firmware; "check all" and "install all one after another" as a background job with progress and cancel |
| **Groups** | Create, rename, delete; add and remove members |
| **Bindings** | Overview of all device bindings; unbind; bind again in the device popup |
| **Network** | **Network map** built from the routers' neighbour tables: coordinator, routers and end-device clouds on top, one accordion per router with its connections below; button to the Zigbee2MQTT interface |
| **Bridge** (cog) | **App and Zigbee2MQTT versions** (automatic update checks, colored release link and persistent HA notification), status, coordinator, pairing, bridge options, restart, event log, **Notification Center** |

**Device popup** (tap a row) with accordion sections: Information · **Features (expose)** · **Entities (for automations)** · Rename (with the list of affected HA entities) · Device options (form from the Z2M option schema) · Firmware · Bindings · Groups · Remove.

The **Features (expose)** section lists everything Zigbee2MQTT exposes for the device (switch, brightness, color, temperature, link quality …): name, property, **current value** with unit, access (read / write / get), value range or choices, description, and a configuration/diagnostic mark. Composite features (e.g. color x/y) and groups such as light or switch are resolved and grouped; from nine features on there is a filter field. While the section is open, values refresh when the device sends something (at most every 3 seconds). **Writable switches** (yes/no features, e.g. the state of a plug or light) can be toggled directly: the new value shows immediately and is confirmed by the device shortly after. If the value is still unknown, "On" and "Off" buttons appear instead. All other features are display only; control the device through its Home Assistant entities as before. With `read_only: true` the switches are hidden.

**Grouping and filters** (Devices, Battery and Updates): the **Group by** selector arranges the list as an accordion by **manufacturer** or **device class** (lights, plugs & switches, heating & climate, blinds & covers, locks, fans, buttons & remotes, sensors, other). Each group shows its count and, if any, its offline devices; the two icons beside the selector expand or collapse all groups. The collapsible **Filters** section narrows the list: status (online / offline), power source (battery only / mains only / low battery), signal (good / medium / weak), network role (router / end device), firmware (update available), last seen (more than 24 hours / 7 days ago), not in any Zigbee group, manufacturer and device class. Several filters apply together; active filters appear as small chips that a tap removes. The integration derives the device class from the device's features (Zigbee2MQTT provides no fixed class); devices without known features end up under "Other". Without Z2M availability enabled, online/offline is derived from "last seen", like the status dot. While grouping is active, `max_rows` does not apply.

**Area, HA device and description (since 1.2.0):** the device list shows the Home Assistant **area** after the model (found through the matching MQTT device; option `show_area`). The popup also shows the name of the **Home Assistant device** and, if set in Zigbee2MQTT, the device **description** (Z2M setting `description`). With `show_description: true` (default) it appears as a second line in the list and highlighted at the top of the popup. Search covers area, HA device and description, and **Group by** gains **Area**. If an area or device name changes in Home Assistant, the card follows. The description can be edited in the popup under **Description** (text field, up to 500 characters; **Save** writes it through Zigbee2MQTT into the device setting `description`, an empty field removes it; not in read-only mode).

**Disabled devices (since 1.2.0, issue #7):** devices disabled in Zigbee2MQTT (`disabled: true`) no longer count as offline. They are left out of "Offline", the sensors, the problem sensor and the Notification Center messages, and get their own status "Disabled" (badge, filter **Status → Disabled**, counter `disabled`). The **Disabled** chip (only visible when such devices exist) filters the list, and the **Disabled devices** sensor counts them and carries the names as an attribute.

**Not heard for long (since 1.2.0):** if Zigbee2MQTT reports a device as online but it has sent nothing for more than N hours (default 24, adjustable under **Configure**, 0 = off), it gets the orange badge "silent", an orange status dot and the time since its last message in orange. There is also the **Silent** chip (only visible when such devices exist) and the filter **Status → Not heard for long**. The time since the last message ("5 seconds ago", "3 minutes ago") is shown in every row; sort by **Last seen (oldest first)** to put the quietest devices on top. This needs `advanced.last_seen: ISO_8601` in Zigbee2MQTT. The display is informational; it only triggers the problem sensor if you switch that on.

**Copying entities:** the popup section **Entities (for automations)** lists the device's Home Assistant entities with a copy icon per row. The copy icon in the popup header writes all entity names (one per line) to the clipboard, for example to paste into automations and scripts. If the browser denies clipboard access (it requires HTTPS), the text appears selected in a field so you can copy it with Ctrl+C.

Further points:

- **Cache:** Battery, signal, OTA state and "last seen" survive a Home Assistant restart (Z2M does not send device states retained).
- **Groups are no longer devices:** group topics do not show up as phantom devices.
- **Two-click confirmation** instead of a browser dialog for risky actions (remove, update, restart, unbind, delete).
- **Read only:** `read_only: true` hides all controls that change something (wall tablets).
- **Zoom:** `zoom` scales the whole card.
- **Languages:** German, English, Dutch, French and Spanish (following the Home Assistant language).
- **Diagnostics download** with anonymized names and IEEE addresses.

## New in 1.6.2

- **All features are now verified:** hide categories, Notification Center and external MQTT broker ("works" feedback from the card). Badges, check mark and cross are gone, the features stay. New features will be marked experimental again.
- **Multi-column device list can be turned off (request from feedback):** Under **Settings → Categories** you can now pick the **device list columns** (As in the card editor, Automatic, 1 to 4). "1" turns the columns off. It applies to this browser and also to the sidebar entry, which always used "Automatic" before.
- **Meine smarte Welt:** **Settings** now also offers “Support” (Linktree), and the YouTube link opens the subscribe prompt. The setup and options dialogs show a short note. Every feature stays usable without subscribing or donating.

## New in 1.6.1

- **Five features are now verified:** setting numeric values, custom device pictures, multi-column device list, statistics, network tree (“works” feedback from the card). **Still experimental:** hiding categories, Notification Center, external MQTT broker.
- **Hide the label after feedback (issue #32):** For experimental features the badge disappears once you have given feedback, per Home Assistant user and version. They stay listed under **Settings**. The marker is stored in Home Assistant user data.

## New in 1.6.0

- **Experimental features are always visible and active.** The main switch, `show_experimental` and the per-feature switches are gone; stored values are ignored. This replaces the description under “New in 1.4.0”.
- **“Experimental” badge** with tick (works) and cross (problem); all experimental features are listed under **Settings** and in [EXPERIMENTELL.md](EXPERIMENTELL.md) (German).
- The **Bridge** tab is now called **Settings**, with feedback, wishes, categories and “Meine smarte Welt”.
- **Statistics** is a regular tab (`show_statistics`). Wide cards show several columns (`list_columns: 1` turns this off).
- **Setting numeric values** now asks for confirmation.

## New in 1.5.1

- **Statistics, online/offline (bug report):** If Zigbee2MQTT reports no availability, the tab showed "0 online, 0 offline" and the devices only appeared as "unknown" in the bar below. Now there is an **Unknown** tile and, as long as no device reports online or offline, a hint to enable `availability: true` in Zigbee2MQTT.
- **Take photo on Android (bug report):** The button opened the same file dialog as "Upload". Now the **own camera view** opens first, also on phones and tablets (HTTPS only). Without HTTPS or camera access the card falls back to the device's camera app via the file field. If the camera is explicitly denied, a hint appears.
- **Functions (Expose) in the popup (bug report):** The second scrollbar is gone (the list no longer scrolls on its own), and for number fields the label now sits **above** the slider. Before, it was squeezed next to the slider (for example "ti  mer" instead of `timer`).
- Fully backward compatible; the only addition is one card translation key (`st_avail_hint`).

## New in 1.5.0

> **Test status:** Backend (network tree, statistics, image checks) with test programs; card in Chrome (headless) with simulated data: all tabs, slider and direct entry (including negative values), statistics, image upload (large JPEG and PNG, scaled to at most 640 pixels), photo with a simulated camera, removing the image, all nine language variants, no JavaScript errors. **Not** on real hardware, not in a running Home Assistant installation, not with a real camera and not in the companion app.

- **Network map follows the reported parents (issue #31):** The router tree is now built from the `relationship` field of the neighbour tables (0 = parent); the LQI estimate is only a fallback for routers that report no parent. Cycles are resolved. The router accordion below the map shows where the parent comes from (reported or estimated) and, if different, the cheapest path. **This replaces the previous behaviour without a switch.**
- **Numbers with slider and direct entry, also negative (issue #26, still experimental `expose_numeric_edit`):** Writable numbers have a slider and an input field that follow each other. Negative values work (for example offset or calibration), also in the device options. Without bounds from Zigbee2MQTT the field stays free and the slider uses a soft range.
- **Statistics (new, experimental `statistics_tab`):** A tab with tiles and bars: device types, power source, vendors and models, signal quality (good/medium/weak), battery, last seen, firmware status and network data. The evaluation runs in the backend.
- **Custom device pictures (new, experimental `device_images`):** In the popup under **Picture**, **upload** a picture or **take a photo** with the camera. It is scaled down in the browser before upload (at most 640 pixels, thumbnail 160 pixels); the backend checks format and size again. The custom picture replaces the default image in the list and popup. On a phone the camera app opens, on a desktop a camera view (HTTPS only).
- **Logo as an icon:** The logo is available in Home Assistant as the icon `zmm:logo` (for example in tiles and buttons). An integration cannot add icons to the `mdi:` prefix, hence a separate icon set.
- **Serbian in the card (thanks to Brano, PR #29)** and **Romanian README (thanks to the author of PR #30)** merged.
- **1.4.0 → 1.5.0 is fully backward compatible:** Nothing was removed or renamed; new are the actions `set_image` and `remove_image`, the WebSocket command `zigbee2mqtt_manager/images`, the experimental features `device_images` and `statistics_tab`, and the icon `zmm:logo`.

## New in 1.4.0

> **Test status:** Verified with test programs (Python backend in a real Home Assistant test environment) and in Chrome (headless) using data produced by the backend itself. **Not** on real hardware, not in a running Home Assistant installation, not in the companion app (see [Known limitations](#known-limitations)).

- **Experimental functions (new):** New functions start out as **experimental** and are **hidden by default**. Three levels: (1) the **main switch** *Experimental functions* under **Configure** (default: off), (2) the card key `show_experimental` (default: off; in the editor under **Experimental**; the sidebar panel always enables it), (3) a **switch per function** in the card under **Bridge → Experimental** (default: off). If any of them is off, nothing changes compared to 1.3.1; the backend then behaves as if the function did not exist. The list of functions is in `EXPERIMENTELL.md`.
- **Set numeric values directly (issue #26, experimental `expose_numeric_edit`):** In the popup under **Functions (expose)**, writable numbers (e.g. brightness, calibration) get an input field with a **Set** button (Enter works too). Min, max and step come from Zigbee2MQTT; the backend checks number, range and step again and publishes to `<base topic>/<name>/set`. Administrators only, not in read-only mode; nested functions (e.g. color) are excluded. Enumerations and text fields are still not editable.
- **Device list in several columns (issue #24, experimental `list_columns`):** New card key `list_columns` (`auto`, `1`, `2`, `3`, `4`; default `auto`), effective only when the function is switched on. The number of columns follows the **width of the card** (not of the screen): 2 columns from 640 px, 3 from 960 px; a preset of 2 to 4 is reduced on a narrow card. Applies to grouped lists as well.
- **Italian (thanks to Salvatore Scalzi, PR #25):** New language `it` for the integration, the card and Notification Center texts. The Italian README is abridged. The texts come from the pull request; I added the texts of the new functions without a native speaker.
- **Serbian, Notification Center texts and entity names (thanks to Brano, PR #28):** `sr` and `sr-Latn` in the Notification Center, corrected entity names (offline). The card keeps distinguishing `sr-Latn` from `sr`. The card part of the pull request was not taken over because it only touched the obsolete file `frontend/zigbee2mqtt-manager-card.js` (see Known limitations).
- **1.3.1 → 1.4.0 is fully backward compatible:** Nothing was removed or renamed; new are only the action `experimental_set_feature`, the option `experimental_enabled` (and `experimental_features`), the card keys `show_experimental` and `list_columns`, and an `experimental` block in the diagnostics download.

## New in 1.3.0

> **Test status:** Everything described here was tested against simulated data, **not on real hardware** (details under [Known limitations](#known-limitations)).

- **Integration icon next to the title (request):** The card title now has the integration icon on its left. In the card editor under **Appearance** the switch **Show the integration icon next to the title** (`show_title_icon`, default: on) turns it on and off; in YAML: `show_title_icon: false`. It only has an effect while the title is shown. The image (`zigbee2mqtt-manager-icon.png`) lives in the integration's `www` folder; if it cannot be loaded, the title simply appears without an icon.
- **Card editor in several languages (issue #22, thanks to @robex2005):** labels, help texts, section titles, color fields and the version display in the editor follow the Home Assistant language: German (unchanged), English, Dutch, French, Spanish and Romanian. Serbian (`sr`, `sr-Latn`) and other languages fall back to English in the editor. The Dutch, French, Spanish and Romanian editor texts were written by me and are **not checked by native speakers**.
- **Romanian (thanks to @robex2005, PR #21):** new language `ro` for the integration (setup, options, entity names, services), the card, the welcome message and the Notification Center texts. The texts come from the pull request; the ten texts of the new features (zoom, lost devices), the texts for the description, the hint on moving the map and the two option texts were added by me without a native speaker. There is no Romanian README yet. The new texts of this version were also added without a native speaker.
- **Issues #19 and #20:** according to the comments they concern the *FRITZ!Box Netzwerk* integration, not this one; nothing was changed here.
- **Network map in the card (Network category):** The top shows a drawing modelled on [FRITZ!Box Network](https://github.com/Meine-smarte-Welt/fritzbox_netzwerk): the **coordinator** on the left, the **routers** to the right (one column per hop), and a dashed **cloud** at each router with the number of its end devices. The number on a line is the link quality (LQI). Tapping a router opens the device popup, tapping a cloud opens the matching accordion. Below there is **one accordion per coordinator and router** with **connections to routers** (name, relationship parent / child / neighbour, signal) and **end devices** (name, signal); end devices without a known connection get an accordion of their own. The **Refresh network** button (two-click confirmation, administrators only, not in read-only mode) asks Zigbee2MQTT for the network map. To do so Zigbee2MQTT queries **every device one by one**; depending on the network this takes several minutes and loads the Zigbee network (the integration gives up after 10 minutes). The result is stored and survives restarts; "Updated … ago" shows its age. The **Open Zigbee2MQTT interface** button stays (address as in 1.2.1). *Untested on real hardware:* the format and duration of Zigbee2MQTT's answer. **Note on accuracy:** Zigbee2MQTT delivers neighbour tables, not fixed routes. The card attaches each router to the path to the coordinator with the lowest cost (strong links, few hops) and each end device to the router that lists it as a child (otherwise to the best link). This is an **approximation**; the real routes may differ. The drawing is shown at full size and scrolls horizontally in narrow cards. **Zoom:** Above the drawing there is a **zoom bar** with buttons for zoom out, zoom in, **Fit** and 100 %; on a phone you zoom with **two fingers** (pinch apart / together), on desktop also with **Ctrl + mouse wheel**. Zoom ranges from 15 to 300 % and is remembered in the browser. **Moving:** hold the left mouse button and drag to move the drawing left, right, up and down (mouse only; on a phone you swipe as usual). On desktop the drawing has a fixed maximum height (78 % of the window height, at most 760 px) and then also scrolls vertically, which is needed at high zoom. A simple click on a router still opens the popup; after dragging, the click is suppressed. *Dragging was only tested with simulated mouse events in a headless browser (Chromium), not in a real Home Assistant installation.* *The two-finger gesture was only tested with simulated touch events in a headless browser, not on a real phone and not in the companion app.* Routers with no known path appear orange and dashed under the coordinator.
- **Ignore offline status (issue #15):** The device popup has a **Monitoring** section with the **Ignore offline status** switch (administrators only). A device marked this way does not count as offline: no problem sensor, no event, no Notification Center message, no entry under "Offline". Its status is **Offline, ignored** (badge and filter **Status → Offline ignored**). Meant for e.g. lamps behind a wall switch. The choice is per device and survives restarts.
- **Show the description (issue #16):** the **Description** field from Zigbee2MQTT (Z2M setting `description`, for example for the location and the battery change date) now appears in three places: as an **italic line in the device list**, **highlighted at the top of the device popup**, and for editing in the popup section **Description** (administrators only). Until now your own text was called *Comment* in the card while *Description* was the manufacturer's product text; that is now reversed: your text is called **Description**, the manufacturer text **Product description**. The card option is now `show_description` (default: on; in the editor **Show description from Zigbee2MQTT in the list**). The old key `show_comment` is ignored: it was off by default until 1.2.2 and the card editor wrote it into many cards as `false`, so the description stayed invisible despite the new default. To hide the line, set `show_description: false`. The integration reads the text from Zigbee2MQTT's settings (`bridge/info`); if the device is missing there, it uses the `description` field from the device list (`bridge/devices`).
- **Type numbers instead of only sliding (issue #17):** under **Settings → Devices & services → Zigbee2MQTT Manager → Configure** the sliders (battery low and critical in %, “not heard for long” in hours, “Lost” in days, the battery threshold during setup) now have an **input box next to them**: type the exact value or keep sliding. In the graphical card editor, `max_rows` and `zoom` are **input fields** as well. *Not tested:* the options dialog was not opened in a running Home Assistant installation. *Note:* the part of the issue about the *Matter Manager* belongs to another project and was not changed here.
- **External MQTT broker (issue #14, experimental):** Setup and **Reconfigure** optionally take the address, port, user name, password and TLS of **your own MQTT broker**. If the address is empty (default) the integration uses Home Assistant's MQTT integration as before. With an address it connects to that broker itself (paho-mqtt), e.g. for Zigbee2MQTT at a second site over VPN; setup tests the connection. Without Home Assistant's MQTT integration for this broker, Home Assistant does not know these devices: **area, HA device and the entity list stay empty**, only the Zigbee2MQTT data appear. Only one entry per broker and base topic is possible. The password is stored in Home Assistant's config entry (not in the diagnostics download). *Untested* against a real external broker.
- **Zigbee2MQTT update check (thanks to @seebaer1976, PR #18):** At start and every 12 hours the integration asks GitHub (Koenkk/zigbee2mqtt) whether a newer Zigbee2MQTT version exists. Under **Bridge → Status** the Z2M version is followed by a green **Up to date** or an orange **Update available: {version}** with a link to the release notes; **Check now** starts the query immediately (not in read-only mode). If there is an update, a persistent Home Assistant notification per instance appears as well and disappears once a check shows no update. Zigbee2MQTT is not installed automatically; update it manually on the Z2M server or in the Docker container. If GitHub is unreachable it says "Check not possible". Texts added in all languages. *Untested:* the query against GitHub and the notification in a real Home Assistant installation.
- **Detect lost devices:** Zigbee2MQTT only reports a vanished device when availability (`availability`) is active, and for battery devices only after hours; otherwise it keeps showing its last values. New under **Configure**: **“Lost” after (days)** (default 7, 0 = off). A device with no message for longer counts as **offline**: red dot, badge **lost**, note “last message …”. It counts under “Offline”, in the problem sensor, in events and in the Notification Center, and can be filtered with **Status → Lost**. The **Ignore offline status** switch (per device) turns this off, useful for buttons or contacts that send nothing for weeks. Retained values stored by the broker no longer count as a new message. The time comes from Zigbee2MQTT's `last_seen` (`advanced.last_seen: ISO_8601`), otherwise from the last received message. *Untested in Home Assistant and on real hardware; only the time calculation and the display were checked with simulated data. Devices that naturally send rarely may wrongly count as lost: raise the limit or ignore the offline status.*
- **Already fixed in 1.2.2:** issues #12 and #13 were resolved with 1.2.2 (see version history).

## New in 1.2.1

- **Network from the main view:** The card has its own **Network** category (icon in the bar, switch off with `show_network`); without a known address it explains how to enter it. The device list and **Bridge → Status** have a **Network** button that opens the Zigbee2MQTT network map. The address comes from (1) the card key `network_url`, (2) the integration option **Network map address**, (3) the Z2M setting `frontend.url` (with `/#/network` appended) or (4) the Zigbee2MQTT app in the sidebar (add-on with ingress). If no address is found, the button is hidden; `show_network_link: false` hides it too. *Unverified:* whether the path `/#/network` is right for every Z2M version and whether the add-on sidebar detection works on every setup – otherwise set `network_url` (e.g. `/a0d7b954_zigbee2mqtt`).
- **Links to the entity and the device:** In the popup, tapping an entity name (section **Entities**) opens that entity's dialog in Home Assistant; the copy icon stays. **Open device** (icon in the popup header and a button in the section) opens the device page in Home Assistant with all its entities. This needs Home Assistant to know the MQTT device.
- **Sidebar name:** Under **Configure** you can set the **sidebar name** (default "Zigbee2MQTT Manager", at most 40 characters). It is also the panel title, so the panel can be told apart from the Zigbee2MQTT app. The icon stays. The change applies immediately, no restart.
- **Missing devices:** The integration remembers every device Zigbee2MQTT has ever reported (name, vendor, model, picture, last values; survives restarts). If a device vanishes from the Z2M device list it stays visible **greyed out** with a **missing** badge. There is a **Missing** chip, the filter **Status → Missing in Zigbee2MQTT**, a **Missing devices** sensor (names as attribute), the event `zigbee2mqtt_manager_device_missing`, an entry in the event log and – if enabled – the Notification Center type `device_missing`. When the device returns, the marker disappears by itself. **Forget** (in the popup, or **Forget all missing** in the "Missing" filter) removes it from the memory for good; administrators only. Not counted as missing: devices you remove through the card or that Zigbee2MQTT reports as having left (10-minute grace period), and an empty device list (e.g. while the bridge starts). Missing devices are not counted under "Devices" and do not trigger the problem sensor.
- **innr sockets without picture (fixed):** For models with a space in the name (e.g. `SP 120`) the picture was missing because the card built the address differently from the Z2M frontend. It now replaces `:`, spaces and `/` with `-` like Z2M and also uses a picture reported by Zigbee2MQTT (`definition.icon`). *Unverified* on the affected sockets; if zigbee2mqtt.io has no picture for a model, the icon stays.
- **Base topic:** The option now shows the base topic in use in its description. Why the default topic `zigbee2mqtt` could apply after an update could not be traced in the code; the integration does not change the base topic itself. Check it under **Configure** if no devices appear after an update.
- **Languages:** New is **Српски (Cyrillic)** – README and card. The card has the key terms translated into Serbian; remaining texts show in English.

## Screenshots

The screenshots show version 1.1.0; the 1.2.x additions (network button, links, missing devices) are not visible yet.

![Device list in the card](docs/images/zigbee2mqtt_manager_karte.webp)

![Functions (expose) in the device popup](docs/images/zigbee2mqtt_manager_expose.webp)

![Grouping and filtering](docs/images/zigbee2mqtt_manager_gruppierung.webp)

![Graphical card editor](docs/images/zigbee2mqtt_manager_ui.webp)

## Requirements

- Home Assistant **2025.6** or newer
- Set-up **MQTT integration**
- **Zigbee2MQTT 2.x** (version 1.x is detected and reported in the card as unsupported)
- Recommended: set `availability: true` in Zigbee2MQTT, otherwise there is no online/offline status. For "last seen" also set `advanced.last_seen: ISO_8601`.

## Installation

1. HACS → ⋮ → **Custom repositories** → URL of this repository, category **Integration**
2. Install "Zigbee2MQTT Manager", restart Home Assistant
3. **Settings → Devices & services → Add integration → Zigbee2MQTT Manager**
4. Enter the base topic (default `zigbee2mqtt`) and choose the threshold for "low battery"

Manual: copy the folder `custom_components/zigbee2mqtt_manager` to `<config>/custom_components/`.

**Quick links (since 1.2.0):** [Add the repository in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&repository=zigbee2mqtt_manager&category=integration) · [Set up the integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=zigbee2mqtt_manager). After setup, Home Assistant shows a one-time notice, and the integration adds a **Zigbee2MQTT** entry to the sidebar (a Home Assistant panel, administrators only) that shows the card as a full page – no dashboard needed. It can be switched off under **Configure → Sidebar entry**. An integration cannot create a real Lovelace dashboard itself (Home Assistant offers no public interface for that); a ready-made template is in `examples/dashboard-zigbee.yaml`.

## The card

The integration serves the card and registers it as a Lovelace resource (persisted, with `?v=<version>` against stale browser caches). You do not have to add anything manually. If Lovelace runs in YAML mode, add `/zigbee2mqtt_manager_files/zigbee2mqtt-manager-card.js` as a resource of type `module`.

Add the card: **Edit dashboard → Add card → "Zigbee2MQTT Manager"**. The graphical editor groups all settings into collapsible sections (categories, appearance with columns, editing, network, colors). No YAML is needed, but possible:

```yaml
type: custom:zigbee2mqtt-manager-card
title: Zigbee2MQTT Manager   # empty ("") = no heading
show_title_icon: true        # integration icon next to the title
# entry_id: abc123            # only with several Z2M instances
show_devices: true
show_battery: true
show_updates: true
show_groups: true
show_bindings: true
show_bridge: true
default_tab: devices
max_rows: 0                   # 0 = all, otherwise "show more"
zoom: 1
show_stats: true
show_images: true             # device images from zigbee2mqtt.io
show_search: true
show_filter_bar: true         # sort selection
default_sort: name_asc        # name_asc | name_desc | battery_asc | lqi_asc | last_seen_desc | last_seen_asc | ota
show_group_by: true           # "Group by" selector
default_group_by: none        # none | vendor | class
show_filters: true            # filters section
show_model: true
show_vendor: true
show_ieee: false
show_lqi: true
show_description: true      # description from Zigbee2MQTT in the list
show_battery_value: true
show_last_seen: true
read_only: false
show_pairing: true
```

More examples: [`examples/`](examples/).

## Colors

In the editor under **Colors** (or via `color_*` keys). Each value may be hex (`#ff9800`), `rgb()`, `hsl()` or `var(--...)`. Empty means theme default. Invalid values are discarded. The swatch opens the color picker, the text field accepts any CSS value, "Reset all colors" clears everything.

| Key | Effect |
|---|---|
| `color_tab_active` | Active tab, primary buttons |
| `color_success` | Good: online, signal good, battery full, up to date |
| `color_warning` | Warning: battery low, signal medium, update running |
| `color_error` | Error: offline, battery critical, signal weak |
| `color_info` | Update available (firmware, new app or Zigbee2MQTT version) |
| `color_row_icon` | All list icons (overrides the category colors) |
| `color_live_banner` | Banner background (pairing, firmware job) |
| `color_icon_devices`, `_battery`, `_updates`, `_groups`, `_bindings`, `_bridge` | Category icon – colors tab icon and row icons |

If `color_row_icon` is set, this single color wins.

## Multiple instances (several sticks)

If more than one Zigbee2MQTT instance runs (e.g. three coordinator sticks, each with its own Z2M), set up each as its own entry: **Settings → Devices & services → Add integration → Zigbee2MQTT Manager**, each with the matching **base topic** (`mqtt.base_topic` of that Z2M instance, e.g. `zigbee2mqtt`, `zigbee2mqtt2`, `zigbee2mqtt3`). Base topics must differ and must not be nested (not `zigbee2mqtt` and `zigbee2mqtt/stick2`), otherwise setup rejects them. Each instance gets its own sensors, events (with `base_topic` in the data) and its own cache.

The card offers two ways:

- **Switcher (default):** with more than one instance and none fixed, a stick selector appears at the top of the card. The choice is remembered in the browser.
- **One card per stick:** choose the instance under **Instance (stick)** in the card editor, or in YAML:

```yaml
type: custom:zigbee2mqtt-manager-card
base_topic: zigbee2mqtt2     # or: entry_id: abc123
```

`base_topic` is the simpler variant because the `entry_id` is not visible anywhere. If both are set, `entry_id` wins.

## Services

Both services are meant for automations. With several instances, `base_topic` (or `entry_id`) selects the instance. `check_updates` checks **all** instances if none is given; `permit_join` requires a choice with several instances so pairing never opens on all sticks at once by accident.

```yaml
action: zigbee2mqtt_manager.permit_join
data:
  base_topic: zigbee2mqtt2   # only with several instances
  enabled: true
  duration: 120      # seconds, 10–254, optional
```

```yaml
action: zigbee2mqtt_manager.check_updates
```

`check_updates` checks all OTA-capable devices in the background, one after another with a pause.

## Events for automations

Can be switched off in the integration options ("Fire Home Assistant events"). At startup only the initial state is recorded, so there is no flood of events.

| Event | Data |
|---|---|
| `zigbee2mqtt_manager_device_offline` / `_device_online` | `name`, `ieee`, `base_topic` |
| `zigbee2mqtt_manager_battery_low` | `name`, `ieee`, `battery` – when the threshold is crossed |
| `zigbee2mqtt_manager_update_available` | `name`, `ieee`, `installed`, `latest` |
| `zigbee2mqtt_manager_device_joined` / `_device_left` | `name`, `ieee` |
| `zigbee2mqtt_manager_device_missing` | `name`, `ieee` – a known device is missing from the Z2M device list (since 1.2.1) |

```yaml
triggers:
  - trigger: event
    event_type: zigbee2mqtt_manager_battery_low
actions:
  - action: notify.mobile_app_phone
    data:
      message: "{{ trigger.event.data.name }}: battery {{ trigger.event.data.battery }} %"
```

## Sensors

`Devices`, `Offline devices`, `Devices with low battery`, `Devices with critical battery`, `Available firmware updates`, `Disabled devices` and `Groups`. The sensors for offline, battery, updates and disabled devices carry the device list as an attribute. Since 1.2.1 there is also the sensor `Missing devices` (names as attribute).

### Collective problem sensor (binary sensor "Problem", since 1.2.0)

A binary sensor (device class `problem`) sums up the network in one state. It is **on** as soon as the bridge is offline, an active device is offline, a battery is low or critical, or (can be switched off) a firmware update is pending or (can be switched on) a device has not been heard from for long. Disabled devices do not count. It is meant for a small tile on your home page that turns red and opens the Zigbee dashboard on tap (`examples/kachel-leitseite.yaml`).

Attributes: `reasons` (`bridge_offline`, `offline`, `battery_low`, `battery_critical`, `update_available`, `stale`), `bridge_online`, `devices`, `offline`, `low_battery`, `critical_battery`, `updates_available`, `stale`, `disabled`, `stale_hours` and the name lists `offline_devices`, `low_battery_devices`, `critical_battery_devices`, `update_devices`, `stale_devices`, `disabled_devices`.

Under **Configure** you choose whether firmware updates (default: yes) and "not heard for long" (default: no) trigger the problem. The entity ID depends on the language (with an English UI e.g. `binary_sensor.zigbee2mqtt_manager_zigbee2mqtt_problem`); look it up under Settings → Devices & services. An automation that lists the devices is in `examples/sensor-stoerung-automation.yaml`. The counter sensors above also exclude disabled devices.

## Version display and update notice

The app version is shown in the card under **Bridge → App version**, in the card editor and in the integration's **Configure** dialog. At startup and every 12 hours, the integration checks GitHub for newer app and Zigbee2MQTT versions. Under **Bridge → Status**, the installed Z2M version is followed by green **Up to date** or orange **Update available: {version}**. The orange notice links directly to the release notes. An update also creates a persistent Home Assistant notification per instance; it is dismissed after a successful check finds the installed version current. **Check now** starts an immediate check. Update Zigbee2MQTT manually on its server or in the Docker container, not via HACS. If GitHub is unreachable, "Check not possible" appears; the card keeps working.

If card and integration versions differ (stale browser cache), this is marked orange as well.

## Notification Center (optional)

**New in 1.2.0.** If the **Notification Center** integration is installed, Zigbee2MQTT Manager can send its notifications there. The Notification Center collects the notifications of all connected integrations and passes them on (push, voice, etc.). Without it nothing changes: the manager works as before, nothing is sent, and the switches have no effect.

The connection follows the shared interface (schema 1) over the Home Assistant event bus. The manager registers itself at startup and on request and reconciles its starting state. It is **on** by default and can be controlled in two places:

- **Card:** Bridge (gear) → **Notification Center** section with a main switch and one switch per notification type (administrators only, not in read-only mode). The change takes effect immediately, without reloading the integration.
- **Configure** dialog of the integration: "Send notifications to the Notification Center" and the choice of notification types.

| Notification type | Urgency | When |
|---|---|---|
| Bridge offline | critical | Zigbee2MQTT reports the bridge as offline; closed as soon as it is online again |
| Battery critical | critical | Battery level below the "critical battery" threshold |
| Device offline | warning | Zigbee2MQTT reports the device as offline |
| Battery low | warning | Battery level below the "low battery" threshold, but not below "critical" |
| Firmware update available | info | A firmware update is available for the device |
| New device | info | A device joined the network (once) |
| Device left the network | info | A device left the network (once) |

The existing thresholds from the integration options apply; there are no new thresholds. A device below the critical threshold appears only as "battery critical", not additionally as "low". A notification is created exactly once per change; when the condition ends (device back online, battery replaced), the notification is closed automatically. After startup the manager waits about 20 seconds after the device list before reporting the starting state; it is sent to the Notification Center as "initial" and does not cause a flood of push messages. The texts are available in German, English, Dutch, French and Spanish.

Privacy: the notifications contain device names and battery levels and stay inside Home Assistant. Diagnostics and logs contain only counters per notification type, no contents.

## Integration settings

Under **Configure** (showing the installed version): threshold "low battery", threshold "critical battery" (must be smaller or equal) events on/off, notifications to the Notification Center on/off and the choice of notification types. **Reconfigure** changes the base topic. Since 1.2.0 also: "Not heard for … hours" (0 = off), "Firmware updates trigger the problem" and "Not heard for long triggers the problem". Also: "Sidebar entry" (default: on). New in 1.3.0: optional **external MQTT broker** (address, port, user name, password, TLS; experimental). New in 1.3.0: **“Lost” after (days)** (default 7, 0 = off). The number fields (battery, hours, days) have a slider with an input box.

## Security

All write actions (rename, options, toggling features, remove, firmware, groups, bindings, pairing, restart, version check, Notification Center settings) and loading device details are restricted to **administrators** over WebSocket. Input is validated by the backend (duplicate names, unknown options, allowed bridge values). When toggling a feature, the backend also checks that it exists, is writable and that the value is exactly its on or off value. The card escapes all text; color values pass through an allowlist.

## Known limitations

- **Z2M payloads untested:** `device/options`, the bindings structure in `bridge/devices` and the bridge options (`log_level`, `last_seen`). If your Z2M version differs, the affected function stays without effect or reports an error.
- Device options support simple types (number, switch, choice, text), no nested options.
- The entity preview when renaming finds devices via MQTT identifiers and can stay empty with unusual discovery configurations.
- "Install all" waits up to two hours per device for the update to finish.
- After a restart, battery, signal and OTA state first come from the cache and are refreshed with the next device message.
- **Offline display (since 1.0.5) and test status:** the card takes availability from Zigbee2MQTT. If a device sent live after an offline report, the card shows it as reachable. This was checked against simulated data, **not on real hardware**. Whether this removes the false offline displays reported in 1.0.4 (sensors, a plug) is open: feedback is explicitly welcome.
- The popup and the "Features (expose)" section were fixed in 1.0.5 (endless redraw loop), but also not tested on real hardware or in the iOS/Android companion app.
- **New in 1.1.0, test status:** grouping, filters, switches in the features and copying were checked against simulated data and in a headless browser, **not on real hardware** and not in the iOS/Android companion app. Whether Zigbee2MQTT accepts every switch as expected (e.g. on devices with several endpoints) is open.
- The device class is an approximation derived from the device's features; special cases may end up under "Other" or "Sensors".
- Switches act immediately without confirmation (including configuration switches such as child lock). The clipboard requires HTTPS.
- **New in 1.2.0, test status:** the Notification Center connection, the problem sensor, the "Disabled devices" sensor, area/HA device mapping, comment (display and editing), disabled devices with their chip, "not heard for long" and the sidebar entry were checked with simulated MQTT messages and registries (pytest with the Home Assistant test environment) and in a simulated browser (jsdom), **not on real hardware, not against a real Notification Center, not in Safari, Chrome, Firefox or the companion app, and not with 75 real devices**. The same applies to the fixes for flicker and scroll jump (issue #5); display values such as "last seen" and signal therefore update at most every 2 seconds. If the bridge restarts, devices may briefly be reported as offline and then closed again, depending on Zigbee2MQTT's availability settings. The HA device mapping finds the IEEE address in the MQTT identifiers; with unusual discovery, area and HA device stay empty. The comment comes from the Z2M device configuration (`description`) and is set via `bridge/request/device/options` when you save; whether your Z2M version includes it in `bridge/info` and accepts saving as expected is unverified. "Not heard for long" is informational and not its own notification type in the Notification Center. The sidebar entry is a Home Assistant panel, not a Lovelace dashboard (issue #6); it was only checked against the panel registration of the test environment, not in a real sidebar.
- **New in 1.2.1, test status:** network button, entity and device links, greyed-out missing devices and the sidebar-name dialog were checked against simulated data, **not on real hardware or a real Home Assistant installation**. The Serbian card is only partly translated.
- **Test status 1.3.0:** Tested were the processing of the network map (parsing nodes and links, building the tree, broken answers) with a test program, and the card in a headless browser (Chromium) with simulated data (10 routers, 40 end devices, a router without connection): all tabs, the device popup with the switch, accordions, two-click confirmation, loading state and read-only mode in all seven languages. **Not tested:** on real hardware and with Zigbee2MQTT's real answer (format, duration, load on the network), with very large networks, in the iOS/Android companion app. The Python part (network map request, storage, ignoring offline, setup, **external broker**, **Z2M update check**) was only checked for syntax errors and unknown names with `py_compile` and `pyflakes` and **was not run in Home Assistant**; the same goes for the Notification Center side of the switch. The network drawing is an approximation of the real routes. The Serbian card is only partly translated. Also tested: the title icon (on/off, broken image file, empty or hidden title, title with special characters) and the card editor in all languages were checked in a headless browser; the editor inside a real Home Assistant installation (real `ha-form`) is **not** tested. Also tested in a headless browser with simulated data: dragging the network map with the mouse (horizontally and vertically, click suppressed after dragging, a normal click opens the popup), the description in list and popup (also with an old `show_comment: false` in the configuration), the card editor and all tabs in all eight language variants. **Not tested:** the options dialog with slider and input box in Home Assistant, dragging on real devices and with touch, and reading the description from `bridge/devices` against a real Zigbee2MQTT.
- **Test status 1.3.1:** In Chromium the jumping could only be reproduced by making `focus()` scroll like in Firefox/Safari (1.3.0 jumped, 1.3.1 did not). It is **not tested** in Firefox, Safari, the companion app or on a real Home Assistant installation with 97 devices. Feedback is explicitly welcome (please state the browser or app).
- **Test status 1.5.1:** statistics hint, camera flow (own view on a simulated touch device, fallback to the file field) and expose layout checked in a headless browser. **Not** on a real Android device, not in the companion app (there the camera depends on the app's permission).
- **Test status 1.5.0:** see "New in 1.5.0" above. **Not tested:** real hardware, the real camera (permissions, portrait/landscape), Firefox, Safari, companion app, the network map with the real data from issue #31. **Serbian in the card** and the **Romanian README** have not been checked by native speakers; `sr-Latn` is generated automatically from `sr`.
- **Test status 1.4.0:** Backend (number validation, main switch, per-function switch, staying silent when "off") with 50 test cases in a real Home Assistant test environment; card in Chrome (headless) with backend-generated data: all seven tabs, popup, all nine language variants, column count at seven widths, number field (invalid, valid, Enter, decimal), editor, without JavaScript errors. **Not verified:** real hardware (whether Zigbee2MQTT accepts the values), a running Home Assistant installation (options dialog with the new switch, real `ha-form` in the editor), Firefox, Safari, companion app. **Italian and Serbian** (card, integration, Notification Center) are **not checked by native speakers**; the Italian README is abridged and a Romanian README is still missing. The Notification Center was not tested against a real Notification Center. The file `frontend/zigbee2mqtt-manager-card.js` is a leftover of version 0.0.1 and is not loaded.

## Troubleshooting

- **Card not found:** clear the browser cache; check under Settings → Dashboards → Resources that `/zigbee2mqtt_manager_files/…` exists (add manually in YAML mode).
- **Device shown offline but reachable:** Zigbee2MQTT itself reports the status (`<base_topic>/<device>/availability`). Check the value there, e.g. with MQTT Explorer (Settings → Devices & services → MQTT → Configure). In case of problems, please send the diagnostics download and name your Z2M `availability` setting (e.g. `timeout`) and the device model. For battery devices Z2M only sets "offline" after hours without a message.
- **No online/offline status:** enable `availability: true` in Zigbee2MQTT. Without availability, the dot at the icon shows the state derived from "last seen": translucent green = heard within 25 hours, orange = nothing heard for longer, gray = no message yet. A tooltip on the dot explains the origin. Red ("offline") only exists with Z2M availability enabled.
- **Device images:** the card loads the images directly in the browser from `www.zigbee2mqtt.io` (same source as the Z2M frontend, file by model name). An `icon` set for the device in Z2M takes precedence. If there is no image or the site is not reachable (e.g. no internet), the icon is shown. With `show_images: false` no external requests are made.
- **"Last seen" missing:** set `advanced.last_seen: ISO_8601` or change the bridge option in the bridge category.
- **"No connection to the integration":** is the integration loaded? Do `base_topic` or `entry_id` match?
- **Features (expose) missing or showing "no value yet":** the value appears once the device has sent for the first time (Zigbee2MQTT does not keep device states). The section only appears for devices with a Zigbee2MQTT definition. Loading the details is reserved for administrators.
- **Popup or features (expose) cannot be operated (version 1.0.4 only):** update to 1.0.5, restart Home Assistant, clear the browser cache (Ctrl+F5) or reload the companion app.
- **Bridge banner "version not supported":** Zigbee2MQTT 1.x is not supported.
- **Copying does not work:** the browser only allows clipboard access over HTTPS (or `localhost`). Otherwise the text appears selected in a field in the popup: copy it with Ctrl+C.
- **A switch in the features does nothing:** the command goes to `<base_topic>/<device>/set`. Check in Zigbee2MQTT whether the device is reachable; the card shows the value the device reports back.
- **Nothing arrives in the Notification Center:** is the Notification Center integration installed and loaded? Are the main switch and the notification type turned on (card: Bridge → Notification Center)? After startup the manager waits about 20 seconds before sending the starting state.
- Logs: set `custom_components.zigbee2mqtt_manager` to `debug`.

## Version history

| Version | Changes |
|---|---|
| **1.6.2** | All features verified; device list columns selectable under "Settings", also in the sidebar entry (request from feedback). |
| **1.6.1** | Five features verified, three still experimental; badge hides after feedback (issue #32). |
| **1.6.0** | Experimental features always visible, tick and cross for feedback, “Settings” tab, `show_statistics`, confirmation when setting numbers. |
| **1.5.1** | Fixed: statistics show **Unknown** and an availability hint instead of only "0 online, 0 offline"; **Take photo** opens the camera view on Android; **Functions (Expose)** without a second scrollbar and with a readable label for number fields. |
| **1.5.0** | Fixed: **network map** follows the reported parents (issue #31). Numbers with **slider and direct entry**, also negative (issue #26). New (experimental): **Statistics** tab, **custom device pictures** (upload or camera). New: icon **`zmm:logo`**. Merged: Serbian in the card (PR #29), Romanian README (PR #30). |
| **1.4.0** | New (experimental, off by default): set **numeric values** of writable functions in the popup (issue #26) and **device list in several columns** (issue #24), controlled by a main switch, the card key `show_experimental` and a switch per function (see `EXPERIMENTELL.md`). New: language **Italian** (PR #25, Salvatore Scalzi), **Serbian** in the Notification Center (PR #28, Brano). |
| **1.3.1** | Fixed: the **device list kept jumping back to the top while scrolling** (hard to use with 97 devices). Suspected cause: on every redraw the card gave focus back to the last used field (search, sorting, grouping, filter) with `focus()`; Firefox, Safari and the companion app scroll that field into view, i.e. to the top. A field that still has focus is now left alone, a replaced one gets focus back without scrolling, and the card restores the scroll position after every redraw. |
| **1.3.0** | New: **network map** in the Network category (coordinator, routers and end-device clouds as a drawing, one accordion per router with its connections below; read with “Refresh network”), with **zoom** (zoom bar, two-finger pinch, Ctrl + mouse wheel) and **dragging with the mouse button held** in all directions. New: the Zigbee2MQTT **description** in the device list and at the top of the device popup (issue #16; card option now `show_description`, the manufacturer text is now called **Product description**). New: **number fields in the options dialog with an input box next to the slider** (issue #17); `max_rows` and `zoom` are input fields in the card editor. New: **lost devices** (no message for days) count as offline, setting “Lost” after (days). New: **ignore offline status** per device (issue #15). New: optional **external MQTT broker** (issue #14, experimental). New: **Zigbee2MQTT update check with notice and notification** (PR #18, @seebaer1976). New: **integration icon next to the card title** (`show_title_icon`). New: **card editor in several languages** (issue #22). New: **Romanian** language (PR #21, thanks to @robex2005). Issues #12 and #13 were already fixed in 1.2.2. |
| **1.2.2** | New: own **Network** category in the card bar (explains how to enter the network map address, `show_network`). Fixed: with Home Assistant language **Serbian (Latin, `sr-Latn`)** the card, welcome message and version notice showed Cyrillic because only the language part "sr" was evaluated; there is now a Latin text block. |
| **1.2.1** | New: **Network** button (Zigbee2MQTT network map), links from entities and the device to Home Assistant, configurable **sidebar name**, **missing devices** stay visible greyed out (chip, filter, sensor, event, Notification Center, "Forget"), language **Српски**, README with flag language bar, blog link and images. Fixed: missing pictures for models with spaces (e.g. innr sockets). |
| **1.2.0** | New: a device's **comment** can be **edited** in the popup (section "Comment", stored through Zigbee2MQTT in `description`, not in read-only mode). New: **Disabled** chip and **Disabled devices** sensor (counter and name list). New: **sidebar entry** (Home Assistant panel, administrators only, can be switched off under Configure) showing the card as a full page (issue #6). New: **Notification Center connection** (optional, interface schema 1) with seven notification types (bridge offline, battery critical, device offline, battery low, firmware update, new device, device left the network), main switch and a switch per type in the card and in the Configure dialog. New: **collective problem sensor** as a binary sensor (device class `problem`) with all counters and device lists as attributes; **area**, **HA device** and **comment** in list, popup and search, grouping by **area**; **"Not heard for long"** (chip, filter, badge, adjustable hours); setup aids (my.home-assistant.io links, one-time notice after setup, dashboard template in `examples`). Fixed (issue #7): devices **disabled** in Zigbee2MQTT no longer count as offline (own status "Disabled", excluded from counters, sensors and Notification Center). Fixed (issue #5): the card **flickered and jumped to the top while scrolling** because it was fully redrawn on every data update; now only changed parts are updated (images, rows, accordions and input focus stay in place, data-driven redraw at most every 2 seconds). Fixed: **typing in search and fields on the desktop** triggered Home Assistant keyboard shortcuts (e.g. "e" opened the entity search). Fixed (issue #4): HA device mapping without the deprecated `device_registry.devices` mapping. Changes to the Notification Center switches no longer reload the integration. English leftovers in the German texts (`strings.json`) corrected. **French** (thanks to @Locodice67, PR #3; adopted and adapted: informal address, new texts) and **Spanish** added. |
| **1.1.0** | New: **group** lists by manufacturer or device class (accordion) and **filter** them (status online/offline, power source, signal, network role, firmware, last seen, not in a Zigbee group, manufacturer, device class; active filters as chips). Writable **switches** under "Features (expose)" can be toggled directly. New popup section **Entities (for automations)** and copy buttons for the entity names. Editor: `show_group_by`, `default_group_by`, `show_filters`. Backend: new `set_expose` action (administrators only, values are validated) and a device class per device. |
| 1.0.5 | Fixed: popup and the "Features (expose)" section could not be operated (endless redraw loop, device image flickered). Offline display protected against stale reports. Dutch added (card, integration, README), LICENSE and `examples/` added. Thanks to @pr0xyzer (PR #2): matching HA entities via MQTT identifiers with more than two values (list when renaming). |
| 1.0.4 | All expose features in the device popup, several sticks (multiple instances), fix for the device options. |
| 1.0.3 | First official version. |

## File integrity

Every `.py`, `.js` and `.yaml` file carries a SHA-256 hash of its content from line 2 onward in its first line. Check: `tail -n +2 file.py | sha256sum`. JSON files cannot hold comments; their hashes (SHA-256 over the complete file) are listed here:

| File | SHA-256 |
|---|---|
| `custom_components/zigbee2mqtt_manager/manifest.json` | `37881992bdad5573649f51e7d0922056653f2cff380818527a2a2969117fd5e6` |
| `custom_components/zigbee2mqtt_manager/strings.json` | `54e0e39e27ea1339e1b6c548aa1a1c819e85b07b655fc0730468cf0aa0ba197e` |
| `custom_components/zigbee2mqtt_manager/icons.json` | `7edb380606df1bfbae5954235fcab84bed87d0b0d5a1c40834653dbd1a7c3d7e` |
| `custom_components/zigbee2mqtt_manager/translations/de.json` | `54e0e39e27ea1339e1b6c548aa1a1c819e85b07b655fc0730468cf0aa0ba197e` |
| `custom_components/zigbee2mqtt_manager/translations/en.json` | `908406c27dc634be8e5032a2723f20d93a70e4e146dcc475b64a8af7686ebb0b` |
| `custom_components/zigbee2mqtt_manager/translations/nl.json` | `8958ed4c0344c295b0111c963e945b869ff1fef07ce25b22b1b7406a4ed4fb99` |
| `custom_components/zigbee2mqtt_manager/translations/fr.json` | `00d6d115422f47705000ecb7a1609c9f9508f1a7f89ce64cb63efc58918a5021` |
| `custom_components/zigbee2mqtt_manager/translations/es.json` | `b0e716331073eda4032896aceb95883ae4befb72a345c6ef37d90020a539331f` |
| `custom_components/zigbee2mqtt_manager/translations/sr.json` | `4ba3af6b2f2a2c18a58d37ea7fee88703891126248817eec9c58e897395ad742` |
| `custom_components/zigbee2mqtt_manager/translations/ro.json` | `8106600448920acafa23c33d076049eae53cd647bab315d419742732d237f75d` |
| `custom_components/zigbee2mqtt_manager/translations/it.json` | `1689fed6bd9d127f01e7e147dc76086592379d2f0bac4adcba1ffb4d301f1612` |
| `custom_components/zigbee2mqtt_manager/translations/sr-Latn.json` | `5cc912f410e10eee2c32c669f642038e9444c744cdf6ee6707dffda4e2f73694` |
| `hacs.json` | `8939982e245783f7a41fb7f76e3da661b7250b5cec9385085ab68f19cea5cfda` |

## Privacy and feedback

Nothing is sent without a click. The tick first shows what is sent (project, version, feature, Home Assistant version) and sends it to https://feedback.meinesmartewelt.de/. The window for problems, feedback and wishes loads the page on feedback.meinesmartewelt.de only after a click; project, version, feature and Home Assistant version are part of the address. Individual help: [my tickets](https://meinesmartewelt.de/meine-tickets).

## Meine smarte Welt

Following supports my work: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de)

## License

MIT
