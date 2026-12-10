# Project plan
## Goals
One generic card with independently configurable views; optional tabs or separate card instances. Home view shows a four-storey house, physical LAN and WLAN topology, rack and virtual services. Global view shows home as black box, VPS/Docker and away mobile devices. No new HA integration.
## Roadmap
- 0.1.0: Home view, arbitrary floors, automatic sizing, physical connections, nested groups, native icons, names/IP, optional online status, YAML, light/dark, dynamic IP and AP-based client placement.
- 0.2.0: optional extra device metrics after IP and visibility toggles.
- 0.3.0: global topology and tabs; independent view instances.
- 0.4.0: Portainer and Mobile App mapping.
- 0.5.0: visual editor, optional entity detail interaction/discovery.
- 1.0: HACS packaging/release after validation.
## Explicit exclusions for MVP
No extra metrics, global renderer, visual editor, backend, polling or automatic network scanning. Plan shared interfaces now, avoid speculative implementation.
