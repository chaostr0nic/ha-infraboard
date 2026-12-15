# Project plan
## 0.9.0 — current scope
One frontend-only release replaces the previous per-view schema. Local diagram,
Local table and Global share configured logical devices and resolved state.
Home Assistant registries and explicit overrides feed integration adapters.
General, Devices, Local and Global are the only editor categories. Every device
has a green, red or gray status indicator. Dedicated switch and Docker adapters
are deferred; manual devices and HA container lists remain supported.

The earlier milestones below are historical.
## Goals
One generic card with independently configurable views; optional tabs or separate card instances. Home view shows a four-storey house, physical LAN and WLAN topology, rack and virtual services. Global view shows home as black box, VPS/Docker and away mobile devices. No new HA integration.
## Roadmap
- 0.1.0: Home view, arbitrary floors, automatic sizing, physical connections, nested groups, native icons, names/IP, optional online status, YAML, light/dark, dynamic IP and AP-based client placement.
- 0.1.1: HACS custom repository installation.
- 0.2.0: device metrics and visibility toggles; global topology, optional tabs
  and independent card instances; Portainer and Mobile App state mappings;
  visual configuration editor, entity selection and optional more-info actions.
- 0.3.0: task-based bilingual editor, hostname IDs, optional display names,
  safe reference edits, HA registry-assisted input, network diagnostics,
  port assignments, hierarchy management and appearance options.
- 0.4.0: compact hostname-first building rows, expandable metrics and optional animated PoE links.
- 0.5.0: aligned compact device rows, local address abbreviations, roof subnet and simplified wireless clients.
- 0.5.4: responsive building width and independently mapped WAN link status.
- 0.6.0: automatic wireless roaming by AP MAC or BSSID with optional manual overrides.
- 0.6.2: click-to-edit navigation and selection in the visual preview.
- 0.7.0: tracker-based setup and import, automatic status and configuration simplification.
- 0.8.0: live counters, throughput, WLAN telemetry, editor tools and linked global views.

Future release scope and numbering are decided by the maintainer. The card
consumes existing Home Assistant frontend state without polling, vendor APIs
or network scanning.
