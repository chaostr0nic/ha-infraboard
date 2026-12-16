# InfraBoard

<p align="center"><img src="docs/images/infraboard.png" alt="InfraBoard" width="160"></p>

InfraBoard is a Home Assistant dashboard card for a local network and remote infrastructure. One logical device can combine several HA integrations. Local shows the building diagram or a searchable network table. Global shows Home, remote hosts, VPNs, containers and mobile devices.

**0.9.0 is a breaking release.** Back up your dashboard YAML before upgrading. The card requires `schema: 2`. There is no automatic conversion from 0.8.x.

## Installation

1. In HACS, add `https://github.com/chaostr0nic/ha-infraboard` as a custom **Dashboard** repository. Download InfraBoard and reload the dashboard.
2. If resources are managed manually, register `/hacsfiles/ha-infraboard/infraboard-card.js` as a JavaScript module. Alternatively copy the release asset into `config/www` and register `/local/infraboard-card.js` instead.
3. Add **InfraBoard** from the card picker or start with this manual card:

```yaml
type: custom:infraboard-card
schema: 2
general: {default_view: local}
local:
  floors: [Ground]
  groups: [{id: rack, name: Rack, floor: Ground}]
  wan: {router: gateway}
  connections:
    - {from: core, to: gateway}
devices:
  - id: gateway
    type: router
    name: Router
    local: {group: rack}
    global: {placement: home}
  - id: core
    type: switch
    name: Switch
    local: {group: rack}
```

The gray dots in this example are intentional. Choose a device in **Devices → Data sources** to connect live data. InfraBoard only reads HA states and registries; it does not scan your network or require credentials.

Complete examples: [static four-floor building](examples/home.yaml), [combined integration setup](examples/integrations.yaml) and [Global with VPN and nested Docker services](examples/global.yaml). Replace angle-bracket placeholders with your own HA references. Documentation addresses are fixtures.

## Moving from 0.8.x

- Replace `views` with `local`, `global` and a single `devices` list. Move the initial view to `general.default_view` (`local`, `table` or `global`).
- Merge old devices and clients by identity. Assign each a unique logical `id` and `type`. Use the same entry for both views instead of `from_view` or `from_device`. Do not copy integration peers into the inventory.
- Move floor or rack references into `device.local.floor` or `device.local.group`. Use `parent` for logical nesting and `local.placement: parent` for guests. Rename floor `label` to `name`. Change connection endpoints from `source`/`target` to `from`/`to`.
- Move static addresses, manual entity mappings and status lists under `overrides`. Move manual metrics into `metrics.custom`. `local.wan.router` references the logical router. Move WAN sources to that router's overrides and remove `inherit_status`.
- Use `global.placement` on each device and `global.connections` for VPNs. Remove history, tools, optional status dots, Internet label and band settings. The band appears automatically when available.

Invalid paths, conflicting ports, broken references and cycles produce configuration errors. The visual editor keeps invalid changes as a draft; correct or discard them before saving. Unknown properties are rejected. Keep the original YAML for rollback to 0.8.1.

## Editor and dashboard

- **General**: default view, dashboard height, animations, shared appearance and **CleanUp Config...**. InfraBoard follows the current HA user's language (German or English fallback); legacy `general.language` is ignored. In Sections dashboards, clear the height for automatic sizing or enter a row count, e.g. 22. This writes `grid_options.rows` without changing the configured column count.
- **Devices**: Local, Global and Both filter by permitted usage. New devices inherit the active tab. The alphabetized list nests guests under their actual parent. Search expands matching branches without reordering YAML. Device type sets the default icon and prepares optional integration selectors. Empty selectors do not create sources. For VMs, containers and services, select an application to prepare its additional source. Choose OMV storage or the UniFi controller's WLAN where applicable. WLAN imports follow the current AP.
- **Local / Global → Placement**: drag a device by its handle, choose a destination in the row, or check several devices to move them together. Use **+** to add eligible unplaced devices or create a new device at that destination. Moving a parent moves its children. Removing a placement detaches the branch and clears its connections in that view, including affected WAN, AP and VPN references. Devices remain in the inventory. To change permitted usage after creation, edit `scope` in YAML and remove any incompatible placements.
- **Manual overrides → Metrics** lets you adjust, hide or supplement readings supplied by selected sources. In the native visual editor preview, click a device to edit it or click a reading to open that specific metric. Outside the editor, metric clicks still open HA more-info.
- **Local**: floors, groups, subnet, roof counts, layout, connections, router and placement. LAN width 180–500, WLAN width 140–400, in steps of 10. Floors accept `min_height`, `lan_gap`, `wlan_gap`. Connections are sorted by resolved endpoint names in the editor. Configure endpoints, LAN/WLAN and LAN power (`poe`). Legacy port and throughput fields remain supported in YAML.
- **Global**: Home, mobile devices, locations, remote servers, nested services and VPNs. A VPN runs from `home` or a location to a server. Optional `status` uses a mapping. A device can read a Portainer list with `global.containers: {entity: "<entity ID>", attribute: "<list attribute>", name_key: name, domain_key: domain}`.

Since 0.9.2, `scope: local`, `scope: global` or `scope: both` controls where a device may be placed. Without `scope`, usage is inferred from the existing `local` and `global` blocks (Local if neither exists). For example, `{id: laptop, type: laptop, scope: both, local: {placement: automatic}}` follows the current AP in Local and is available for placement in Global. No schema 2 migration is needed.

**Local | Table | Global** are independent tabs. Table includes local clients without a known floor and sorts by numeric IP, with missing addresses last and names breaking ties. Local uses this order within each access point and for unassigned wireless clients. Click a heading to sort, filter or search, and expand a row for readings, diagnostics and fields hidden on narrow screens. **Columns** and display preferences are saved in the browser per user, dashboard path and building title. Switch views in the preview without changing the default dashboard view. The gear uses the native editor for administrators on storage dashboards with a discoverable card path. Otherwise use HA's dashboard editor.

When the router is inside a rack, its WAN link runs around the outer rack and below it to the Internet globe aligned with the LAN cable bundle.

### FRITZ!Box reachability

**General → Network settings** sets `general.fritz_timeout` in seconds (30–300, default 60). For selected or automatically linked FRITZ!Box trackers, `not_home` or a `home` state with an expired `last_time_reachable` means offline. A missing or unreadable timestamp leaves the tracker state in effect. The browser schedules the next expiry without polling. Manual status mappings take precedence. Mobile location is independent of network presence.

### Television sources

On a **Television**, select a **Media player** from Home Assistant. The active `source` (or `app_name` when absent) appears as `tv.source`. Volume and media title are opt-in. Media readings disappear when the player is off, on standby or unavailable. The player does not determine network status. In YAML, set `media_player` on the device to an entity ID or a mapping with `entity` and optional `volume: true` and `title: true`.

### Font size

Use **General → Appearance → Font size** to scale the text in Local, Table and Global from 80% to 150% in 5% steps. Reset restores 100%. This setting is independent of diagram zoom. In YAML, set `font_scale` under `appearance` to a number such as `120`.

### Responsive WLAN columns

Under **Local → Layout**, choose **Automatic** (default) or a fixed 1–4 WLAN columns. Automatic uses the actual card width, including fullscreen, with up to three columns by default. It reserves no more columns than the busiest AP or unassigned group needs. If the dashboard leaves empty space beside the card, widen its Home Assistant section or use panel view.

```yaml
local:
  layout:
    wlan_columns: auto
    max_wlan_columns: 3
    lan_width: 370
    wlan_width: 320
```

`wlan_width` applies to each column. Clients stay grouped by AP, sorted by numeric IP down each column and then across. Unassigned clients form a separate group on their floor. A fixed count also applies on phones; use automatic mode to keep a single column on narrow cards. Existing schema 2 dashboards require no migration.

Local shows a neutral Wi-Fi icon at the lower right of each wireless client, with the band when UniFi reports it. This is not a signal-strength reading. Offline connections use a muted icon. Disable the footer under **Manual overrides → Metrics → WLAN band** or exclude `wifi.band`. Explicit legacy metric overrides still render as readings.

### Diagram navigation

Global keeps the compact two-sided diagram on narrow screens. Above 600 px of card width, Home and server panels widen instead of magnifying the entire diagram. Docker hosts can show up to four groups side by side, keeping each stack together. The layout follows dashboard and fullscreen width independently of manual zoom.

Global uses the configured WAN color for the Internet link and globe. A reported outage breaks the line and uses the offline color. VPNs retain independent states. Home shows network counts and mobile devices with zone, connection and battery icons. Battery icons indicate low charge (20% or less), intermediate charge (up to 50%) or higher charge; device status dots remain independent. Docker groups share aligned rows, followed by standalone containers.

Local and Global each remember their zoom and pan position while the card is mounted. Pinch, double-tap, use Ctrl + mouse wheel or use the zoom controls (lower right in Local, navigation bar in Global) to zoom from 100% to 400%. Drag to pan when enlarged. Reset to fit the diagram and restore single-finger dashboard scrolling. The fullscreen button uses browser fullscreen where supported, otherwise an expanded dashboard overlay. Use the exit button or Escape to return.

## Device identity and cleanup

New and imported devices use the FRITZ!Box Tools hostname as their local InfraBoard ID when available. Provisional IDs (`id_mode: generated`) can be replaced when a source is selected. Conflicts receive numeric suffixes. Established IDs stay stable during dashboard updates.

Global-only devices skip automatic FRITZ!Box and UniFi tracker linking and AP discovery. IDs use a hostname reported by the selected integration when available. Explicit tracker sources remain accessible in manual overrides.

Automatic names follow the device's primary integration, independently of source order. Examples include Alexa Devices for speakers, UniFi Network for APs, Proxmox VE for guests and Mobile App for phones. A hostname or ID provides the fallback. The device header is read-only. Edit or restore each field under **Manual overrides → Device identity**. Explicit editor choices are protected from cleanup by `id_mode: manual` and `manual_name: true`.

For existing configurations, open **General → CleanUp Config...**. Review individual ID and name changes, especially older names without manual flags. Applying a name suggestion removes the stored name so it follows HA. Applying an ID change rewrites parent, AP, WAN, local connection and VPN references together. HA registry and entity IDs stay unchanged. Removing defaults and empty entries is optional and requires equivalent parsed settings. Cancel discards the preview.

## Sources and automatic readings

`sources` contains `{integration, device_id}` records. Use HA device registry IDs, not names. An optional `entity` selects a specific tracker, media player or Core update. Registry access varies by HA version and permissions. Missing, disabled or ambiguous readings are reported in the editor; enable sensors in HA if needed.

| Integration | Automatic data |
|---|---|
| `fritz` | FRITZ!Box Tools tracker hostname, MAC, IP and presence. Router Internet status, DSL link, connection uptime, WAN rates and external IP. A private IPv4 address in the configuration URL can supply the router IP. |
| `nut` | UPS operation, self-test, battery and runtime in minutes. Battery operation, discharging, low battery and replacement warnings support NUT flags and English display states. |
| `proxmoxve` | HA Core node status, CPU/RAM percentages, VM/LXC selection and running state. |
| `portainer` | [HA Core Portainer](https://www.home-assistant.io/integrations/portainer/) endpoints and containers. Host running/total counts, container status, health and RAM percentage when available. |
| `overkiz` | Choose **TaHoma** (`tahoma`) and select the Overkiz gateway. The optional `tahoma.shutters` metric counts distinct connected roller shutter devices, not individual entities. Shutters are not imported as devices. A tracker or manual status mapping can supply gateway reachability. |
| `unifi` | AP state, clients, tracker MAC, current AP and band. Use `role: wlan` on an actual WLAN device for SSID and total clients, `role: tracker` for tracker selection. |
| `reolink` | Motion and connectivity if present. A registered Wi-Fi signal sensor, even if disabled, allows automatic UniFi linking. Without it the camera is treated as wired. Configure PoE explicitly. |
| `asustor` | [kedube](https://github.com/kedube/ha-asustor-nas) volume free GB and volume status. Disk faults still trigger warnings; individual disk readings can be added manually. |
| `alexa_devices` | Device name, playback and volume percent. Unique FRITZ!Box and UniFi trackers can link automatically. Idle is not offline. |
| `technitiumdns` | [Atlas-Commons](https://github.com/Atlas-Commons/home-assistant-technitiumdns) Queries and Refused counters. |
| `hassio` | Core update `installed_version`, not the available version. |
| `omv` | [SlyBase](https://github.com/SlyBase/homeassistant-openmediavault) connected storage free percentage. Select `drive_id` when multiple devices match. Enabled filesystem sensors take priority over disk sensors. Resolve ties under Manual overrides. |
| `mobile_app` | Global displays the HA zone, connection type, cellular technology, battery percentage and charging indication when available. Enable the corresponding Companion App sensors on the phone. A cellular connection alone does not identify LTE or 5G. |

The editor shows automatically linked FRITZ!Box and UniFi devices as read-only entries indented under the source that identified them. Changing that source refreshes the links. Matching uses HA links, hardware identifiers or normalized MACs. Explicit sources take precedence. Set `auto_links: false` in YAML to disable discovery. Connected children are separate devices, never alternate identities.

InfraBoard selects a unique enabled entity of the relevant type automatically. For ambiguous matches, select the device and use **Manual overrides** to choose its tracker, media player or Core update. Existing explicit entity bindings also appear there. Use **Manual overrides → Add source** for other integrations. A switch may be fully manual.

### Docker via Portainer

Open **Devices → Import Docker containers** in Local, Global or Both. Choose an endpoint and select containers. Missing hosts are added automatically. Choose a floor for a new local host; new global hosts start under external servers. Configured hosts appear in their own usage tab. Already imported items are excluded.

Alternatively, select **Docker Host** (`docker`) or add a Portainer endpoint to a server. For a VM or LXC guest, choose **Application → Docker (Portainer)**. Place the host, then select **Import Docker containers** in its editor. Children inherit the host's placements and remain individually editable as **Docker Container** (`docker-container`). The `container` type remains available for Proxmox LXC.

Local and Global group two or more containers on the same host when their names share the same prefix before the first `-` or `_`. The group shows the prefix and combined status; children show the remaining name. Singletons and table rows keep full names. No stack configuration is needed. Older nested stack imports remain readable without rewriting YAML.

Each group shows running containers / displayed containers. A missing status yields `?/total`; a restarting container triggers a warning but does not count as running.

InfraBoard reads the HA device hierarchy and existing states only. Restarting or unhealthy running containers show a warning, paused and stopped containers show offline, and missing status is unknown. The legacy `global.containers` list is independent; avoid listing the same containers twice.

### Overrides and metrics

Explicit overrides take precedence. Static `ip`, `mac`, `hostname` and `external_ip` win over their corresponding `_entity` bindings. Dynamic addresses are independent of placement. A source may be an entity ID or `{entity, attribute, registry_id}`. The optional registry ID lets manual selections follow renames when full metadata is available.

```yaml
# Inside a device, replacing the placeholders with real entity IDs:
overrides:
  ip_entity: {entity: "<tracker>", attribute: ip}
  status:
    entity: "<status entity>"
    online: ["running"]
    offline: ["stopped"]
  network_status: "<network tracker>"
  presence: "<home tracker>"
metrics:
  automatic: true
  exclude: [ups.self_test]
  overrides:
    ups.battery_charge: {label: Charge}
    ups.runtime: {entity: "<minutes sensor>", unit: min}
  custom:
    - {entity: "<sensor>", attribute: "<attribute>", label: Temperature, unit: "°C"}
```

Mappings support `invert: true`. Without lists common states such as `on`/`off`, `connected`/`disconnected` and `home`/`not_home` are recognized. Green means online, red explicitly offline, gray unknown. Yellow means reachable with a warning and counts as online. It pulses unless animations are off or reduced motion is requested. Add `warning: ["maintenance"]` alongside `online` and `offline` in `overrides.status` for custom warnings. Recognized UPS battery states, ASUSTOR storage faults and active HA update installations can also trigger yellow. An available update alone does not.

Unavailable or missing readings never become zero. An explicit status list may map `unavailable`. `internet`, `download`, `upload` and `external_ip_entity` on the router override automatic WAN data; throughput needs a known unit such as `kB/s` or `Mbit/s`. Without a separate router status, an active Internet connection indicates an online router. A reported WAN outage warns on the router unless the router itself is offline.

The editor shows stable metric keys. Override labels, display units, attributes or the entire source. A replacement entity supplies its own values; changing a unit label alone does not convert it. A custom reading for the same entity and attribute replaces a duplicate.

Use `local: {placement: automatic, connection: wlan}` to follow `ap_mac`, optionally with a fallback `floor`. Set AP `overrides.mac` or `overrides.macs` for additional BSSIDs, `overrides.ap_entity` on the client for a custom binding, and `local.ap_map` for manual mapping to AP IDs. A fixed `floor` can still show the live AP. With `global: {placement: mobile}`, Home contains the device only while home. Away and unknown locations have separate groups. Local WLAN absence alone does not make a mobile device offline.

Enable **Show offline WLAN devices** to keep disconnected clients visible. The browser remembers the last observed AP, floor and IP for automatic clients per HA user, dashboard path and building. If the current AP is missing while disconnected or unknown, the diagram uses the remembered AP, then the last valid floor or configured fallback. Clients with no known floor remain in Table instead of creating an extra floor. Each browser needs to observe the connection first.

Since 0.9.4, locally eligible speakers, phones, Wi-Fi cameras and clients or laptops with WLAN evidence can follow the AP without an explicit placement. Removing a local placement sets `auto_place: false` to keep it unplaced. Desktops always use LAN and skip automatic UniFi linking. Explicit integration sources remain available.

In Global, away devices occupy free space outside Home, below the shorter column. Unknown locations are shown separately. Phones and Mobile App devices placed in Home also follow presence, as do laptops with a presence mapping. WLAN connectivity alone does not determine location.

Select the phone's **Mobile App** device to show its HA zone in Global and the editor. The tracker state is matched against HA zone names. Outside a recognized zone the label is Away; unavailable location data shows Unknown. Addresses and coordinates are not displayed.

## Development

Use Node.js 20.16+ and npm: `npm ci`, `npm run lint`, `npm test`, `npm run build`. The release bundle is `dist/infraboard-card.js`. See [architecture](docs/ARCHITECTURE.md) and [MIT license](LICENSE).
