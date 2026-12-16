# Implementation checklist
## 1.0.4
- [x] Place neutral Wi-Fi band indicators at the bottom right of Local wireless clients and reserve space alongside readings.
- [x] Use the WAN color and outage indicator in Global, with zoom controls in navigation.
- [x] Align Global panels, compact Home and mobile details, and separate Docker stack grids from standalone rows.
- [ ] Confirm responsive spacing, HA icons and click targets on deployed mobile and desktop dashboards.

## 1.0.3
- [x] Route rack WAN links below the outer rack to the LAN shaft, preserving rates and direction.
- [x] Select a television media player and display the active source with optional volume and title.
- [x] Expire stale FRITZ!Box reachability using a configurable 30–300 second deadline.
- [x] Remember automatic WLAN associations locally and omit the synthetic Unassigned floor.
- [ ] Confirm deployed tracker timestamps, media attributes and WLAN roaming after reload.

## 1.0.2
- [x] Limit automatic Global magnification on wide cards and adapt panels, links and VPN lanes to card width.
- [x] Arrange Docker groups side by side where space permits, keeping stack members together.
- [ ] Confirm desktop and fullscreen Global layout on a deployed Home Assistant dashboard.

## 1.0.1
- [x] Add a live font size slider (80–150%, reset to 100%) for Local, Table and Global.
- [x] Adapt device heights, metric wrapping, Global panel spacing and table address widths to the selected scale.
- [ ] Confirm large text in deployed mobile and desktop dashboards.

## 1.0.0
- [x] Adapt Local WLAN columns to the available card width, including fullscreen.
- [x] Balance clients per AP and unassigned floor group in numeric IP order, preserving nested devices.
- [x] Provide automatic and fixed column counts (1–4), automatic limit and per-column width in Layout.
- [ ] Confirm responsive sizing on a deployed Home Assistant dashboard and phone.

## 0.9.9
- [x] Add per-diagram touch and mouse zoom, pan, reset and fullscreen with an overlay fallback.
- [x] Show available Mobile App connection, cellular technology, battery and charging details alongside HA zones.
- [x] Show running/total counts for visual Docker groups in Local and Global.
- [ ] Verify gestures, fullscreen and Companion App sensor metadata on deployed phones.

## 0.9.8
- [x] Add a responsive Table tab with IP sorting, saved column preferences, expandable details and default-view support.
- [x] Group Docker containers visually per host by prefix, import containers without stack devices and read legacy placements.
- [x] Skip automatic local trackers and AP detection for global-only devices.
- [x] Keep ASUSTOR disk warnings without automatic HDD rows.
- [ ] Confirm responsive table layout and Docker grouping on a deployed Home Assistant dashboard.
- [x] Show Mobile App presence and known HA zone names in Global and the editor without exposing addresses or coordinates.
- [x] Sort Local WLAN clients numerically by IP within each AP and the remaining unassigned group, with missing addresses last and names breaking ties.

## 0.9.7
- [x] Import Portainer stacks and containers directly from Devices, including required parents.
- [x] Place away mobiles outside Home in available Global space; keep unknown locations separate.
- [x] Add TaHoma through Overkiz with an optional count of distinct connected shutters.
- [ ] Confirm the import and gateway metadata in a deployed Home Assistant installation.

## 0.9.6
- [x] Support HA Core Portainer endpoint, stack and container devices with selective hierarchical import, status and metrics.
- [ ] Confirm Portainer device relationships and readings on a deployed Home Assistant installation.
- [x] Sort device type options alphabetically by their localized labels.
- [x] Add live LAN and WLAN device width sliders with individual default resets in Local layout.

## 0.9.5
- [x] Use available FRITZ!Box hostnames for initial device IDs, including imports and linked sources.
- [x] Resolve names by device-specific integration priority and move editable identity fields to Manual overrides.
- [x] Preview cleanup with selectable ID and name changes, default removal and empty-entry removal.
- [x] Allocate collision-free IDs and rewrite references in one pass, preserving manual choices.
- [ ] Confirm registry-provided names and cleanup in a deployed Home Assistant dashboard.

## 0.9.4
- [x] Sort the editor inventory by name and group searchable, collapsible branches by parent ID.
- [x] Place WLAN imports and eligible unplaced clients via AP. Respect explicit removal and fixed placements.
- [x] Use LAN for desktops and skip automatic UniFi links for desktops and wired Reolink devices.
- [x] Prefer OMV filesystem free percentage; allow manual selection for ties.
- [x] Separate router and WAN health and show warnings for UPS, storage, active updates and manual states.
- [ ] Confirm placement and status behavior in a deployed Home Assistant dashboard.

## 0.9.3
- [x] Set usage at creation and leave subsequent scope edits to YAML.
- [x] Show automatic tracker links as read-only entries under the originating source.
- [x] Filter entity choices by integration and move ambiguous or explicit bindings and Add source to Manual overrides.

## 0.9.2
- [x] Follow HA language, default to automatic height and allow direct editing of grid rows.
- [x] Preserve preview navigation across configuration changes and preview replacement.
- [x] Separate usage from placement, infer existing schema 2 usage and filter eligible devices.
- [x] Add Local/Global placement boards, pointer dragging, batch moves and creation at a destination.
- [x] Sort connections by endpoint names; keep manual port and traffic options YAML-only.
- [x] Exercise browser preview switching, row input, scope filtering and pointer placement with fixture data.
- [ ] Check native Sections dashboard sizing and touchscreen behavior on a deployed HA instance.

## 0.9.1
- [x] Keep the preview bridge separate from HA's boolean preview property; route metric clicks by key.
- [x] Add Local, Global and Both filters, inherited visibility and placement-based parent selection.
- [x] Prepare source selectors by device type and guest application, including automatic tracker selections.
- [x] Remove icon and linked-device controls. Nest metric configuration under manual overrides.
- [x] Check navigation with simulated HA data, nested shadow roots and a host-assigned preview flag.
- [ ] Confirm the native dialog in a deployed Home Assistant dashboard.

## 0.9.0
- [x] Replace views and client lists with schema 2; reject legacy input with conversion guidance.
- [x] Add registry discovery, linked tracker matching and connected storage/guest selection.
- [x] Resolve all eleven source domains, manual overrides, metrics and three-state indicators.
- [x] Share Local diagram, table and Global data; separate presence and connectivity.
- [x] Replace history and tools with a four-category editor and inline selection.
- [x] Exercise routing, editor helpers, adapter fixtures, registry lifecycle and browser navigation.
- [ ] Confirm deployed integration metadata, edit permissions, native icons and tablet layout in Home Assistant.

## Earlier milestones
- [x] Inspect design and confirm tooling; initialize npm/TypeScript/Lit build and tests.
- [x] Define typed generic config, validation and fixture loader.
- [x] Implement pure building layout and orthogonal cable routing; test geometry.
- [x] Implement static renderer matching home SVG, native MDI and theme support.
- [ ] Load personal example locally in HA; compare against reference at desktop/mobile sizes.
- [x] Implement optional entity resolver for IP and status.
- [x] Verify a live AP status mapping in HA (user confirmed the green dot for `connected`).
- [ ] Deferred: verify roaming client placement when a client association entity is available.
- [x] Implement dynamic clients and AP floor assignment using existing HA state.
- [x] Test unavailable entities, unknown AP, duplicates, resizing, no polling; build bundle.
- [ ] Review with user and tag 0.1.0 only after approval.
- [x] Prepare the manifest and built card for HACS custom repository installation.
- [x] Verify HACS download and dashboard loading (user confirmed 0.1.1 works).
- [x] 0.2.0: optional status lists, view visibility toggles and live metrics on AP and ordinary device cards.
- [ ] Verify metric display with a real dashboard sensor.
- [x] 0.2.0: standalone and tabbed building/global views, container lists and explicit away presence.
- [x] 0.2.0: visual configuration editor with HA entity suggestions and opt-in more-info actions.
- [x] Browser check of the built bundle: independent tab selection, container rendering,
  more-info keyboard event, entity suggestions and visual editor change event.
- [ ] Verify the combined scope in HA with actual Portainer and Mobile App entity mappings.

The standalone browser check uses the production bundle and static home YAML.
At 480 units wide the diagram is 850 units tall; at 320 CSS pixels it scales
proportionally. No status dots or roaming sample devices are fabricated.
Home Assistant theme variables and `ha-icon` bindings are used; actual MDI
glyph rendering still needs an in-dashboard check.

## 0.3.0
- [x] Replace the recursive form with task-based building and topology screens.
- [x] Add ID fallback, reference updates, hierarchy moves and dependency-aware deletion.
- [x] Add HA entity/device selection, state previews, metric templates and IP/port diagnostics.
- [x] Support German and English, keyboard alternatives to drag and drop, and optional appearance overrides.
- [x] Check rename, registry-assisted device creation, status capture, link editing and narrow layout using a browser fixture.
- [ ] Verify native HA selectors, actual registry contents and touch interactions in a real dashboard.
- [ ] Wishlist: edit directly from the card preview; configuration import/export; undo/redo.

## 0.4.0
- [x] Compact building rows with right-aligned addresses and individual/per-view metric expansion.
- [x] Direction-aware LAN (PoE) overlays, configurable color and motion, with reduced-motion support.
- [ ] Verify device expansion, more-info actions and PoE animation in Home Assistant.

## 0.4.1
- [x] Restore visible display names independently of metrics and give building rows more label space and padding.
- [x] Show the project logo in the repository README and HACS detail page.

## 0.5.0
- [x] Add compact device and rack columns, local /24 address labels and an optional roof subnet.
- [x] Simplify WLAN client rows and omit explicitly offline clients and their cables.
- [x] Remove the LAN shaft background and device detail entity; retain individual and view-wide metric expansion.
- [x] Add an optional wide building layout with inline display names when space permits.

## 0.5.1
- [x] Show display names and full addresses, with hostname tooltips and left-aligned readings.
- [x] Reserve the right column for wireless clients and animate active AP radio arcs at the PoE cadence.

## 0.5.2
- [x] Use the wide compact building layout exclusively and enlarge device labels and readings.
- [x] Support native Sections grid resizing and proportional scaling below tabs and controls.

## 0.5.3
- [x] Increase device padding and align branch cables with the resized rows.
- [x] Document placement requirements for Home Assistant's native Layout tab.

## 0.5.4
- [x] Widen wired rows and racks and adapt the house and both columns to dashboard width changes.
- [x] Route WAN around the rack to its last row and show independent online, offline and unknown states on the cable.

## 0.5.5
- [x] Animate simultaneous inbound and outbound pulses for online WAN links.
- [x] Configure independent LAN and WLAN widths per view and size the house and racks accordingly.

## 0.5.6
- [x] Show all available metrics inline with separators, wrapping and individual more-info actions.
- [x] Remove device expansion, the global metrics button and its editor setting.

## 0.5.7
- [x] Enlarge online and offline dots and improve contrast in both building and topology views.
- [x] Round numeric metrics to at most two decimal places in the card and editor preview.
- [x] Use short, slow bidirectional WAN dashes with a constant speed across cable lengths.

## 0.6.0
- [x] Match roaming clients to static and live AP MACs and additional BSSIDs per building view.
- [x] Preview the detected AP and floor, flag conflicting addresses and retain manual overrides.
- [ ] Confirm real AP association attributes and roaming between floors in Home Assistant.

## 0.6.1
- [x] Align wired AP clients and rack frames with the LAN column's right edge.
- [x] Use white WAN dashes in both directions and increase their speed by about 10%.

## 0.6.2
- [x] Link preview clicks to visual editor sections and metrics within the same card dialog.
- [x] Synchronize view selection and highlight editable building and topology elements.
- [ ] Confirm click-to-edit in Home Assistant's standard and Sections card dialogs.

## 0.7.0
- [x] Support automatic and inverted status, explicit overrides and optional WAN inheritance.
- [x] Resolve tracker attributes, show WLAN dots and optionally retain offline wireless rows.
- [x] Add tracker previews, existing client conversion, filtered multi-import and cleanup preview.
- [x] Add metric shorthand and label suggestions, Nintendo Switch and television device types.
- [ ] Verify native picker, roaming, batch import and cleanup in Home Assistant.

## 0.8.0
- [x] Add per-counter roof summary, independent WLAN band and signal, and directional WAN/LAN throughput.
- [x] Support editor history, batch changes, copying, YAML import/export, saved templates and entity suggestions.
- [x] Report missing and unavailable entities across views.
- [x] Link building summaries, hosts, services and away mobiles to Global IT, show VPN status and Portainer list states.
- [ ] Confirm real sensor units, WLAN attributes, editor workflows and global links in Home Assistant.

## 0.8.1
- [x] Add native LAN, Wi-Fi and access point icons to the roof counters.
- [x] Remove signal strength, retain band detection and offer legacy field cleanup.
- [x] Group device settings by task with compact live summaries, contextual suggestions and preview navigation.
- [ ] Confirm native icons and collapsed editor sections in Home Assistant.
