# Implementation checklist
- [x] Inspect design and confirm tooling; initialize npm/TypeScript/Lit build and tests.
- [x] Define typed generic config, validation and fixture loader.
- [x] Implement pure building layout and orthogonal cable routing; test geometry.
- [x] Implement static renderer matching home SVG, native MDI and theme support.
- [ ] Load personal example locally in HA; compare against reference at desktop/mobile sizes.
- [x] Implement optional entity resolver for IP and status.
- [ ] Verify actual entity IDs, attributes and AP identifiers with user.
- [x] Implement dynamic clients and AP floor assignment using existing HA state.
- [x] Test unavailable entities, unknown AP, duplicates, resizing, no polling; build bundle.
- [ ] Review with user and tag 0.1.0 only after approval.
- [x] Prepare the manifest and built card for HACS custom repository installation.
- [ ] Verify HACS download from a public GitHub repository and load the card in HA.
- [ ] Later milestones: metrics/toggles, global layout/tabs, Portainer/mobile, editor, HACS default listing.

The standalone browser check uses the production bundle and static home YAML.
At 480 units wide the diagram is 850 units tall; at 320 CSS pixels it scales
proportionally. No status dots or roaming sample devices are fabricated.
Home Assistant theme variables and `ha-icon` bindings are used; actual MDI
glyph rendering and live entity mappings still need an in-dashboard check.
