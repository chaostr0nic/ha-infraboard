# InfraBoard
<p align="center">
  <img src="https://raw.githubusercontent.com/chaostr0nic/ha-infraboard/0.4.1/docs/images/infraboard.png" alt="InfraBoard logo" width="160">
</p>

A Home Assistant Lovelace custom card for physical home infrastructure and global IT topology. Repository name ha-infraboard; custom:infraboard-card; bundle infraboard-card.js. Licensed under the MIT License (see LICENSE).

## Install with HACS

HACS custom repositories require a public GitHub repository. Once the default
branch there contains `hacs.json` and `dist/infraboard-card.js`:

1. In HACS, open **⋮ → Custom repositories**, enter the GitHub repository URL,
   select **Dashboard**, and add it.
2. Find **InfraBoard** and download the version containing the bundle (select
   the default branch if the latest release predates HACS packaging).
3. Reload the dashboard and add a **Manual** card using `examples/home.yaml`.
   If you manage dashboard resources in YAML, register
   `/hacsfiles/ha-infraboard/infraboard-card.js` as a JavaScript module.

When changing card code, run `npm run build` and include the updated bundle
in the same commit. HACS downloads the built file directly.

## Build and load manually

With Node.js 20 and npm, run `npm ci`, `npm test` and `npm run build`. Copy
`dist/infraboard-card.js` to `www/infraboard-card.js` in your Home Assistant
configuration directory. Under dashboard resources, add `/local/infraboard-card.js`
with type **JavaScript module**. Add a manual card using `examples/home.yaml`.
It works as a static diagram without entity mappings.

## Device editor and live overview (0.8.1)

Select a device in the visual editor or click it in the preview. The header
shows its identity, address and known status. **General** opens by default.
Expand **Network settings**, **Wireless**, **Status**, **Metrics** or the
other relevant sections to edit individual settings. Entity suggestions
appear with status and metrics. For existing entries, edit the ID under
**Advanced settings**. Click a metric or WLAN band in the preview to open
its section directly.

New building overlays are opt-in. Click the roof in the visual preview or
open **View settings → Roof summary** to select counters. Under **Appearance**
enable the WLAN band. The roof shows native LAN, Wi-Fi and access point
icons beside their counters, plus colored dots for online/offline totals.

```yaml
# Inside a building view
roof: {online: true, offline: true, lan: true, wlan: true, aps: true}
show_band: true
```

Online/offline count known device and client states, including hidden offline
clients. Unmapped states count toward neither. LAN counts wired rows outside
logical device subtrees; WLAN counts configured static and roaming clients.
A roaming client replacing a static device counts once. APs counts only
access points explicitly online.

Band detection reads `band`, `frequency` or `radio` (including `ng` for
2.4 GHz and `na` for 5 GHz). Override `band` on a wireless device or client
using an HA entity ID or an `{entity, attribute}` source. Missing data stays
blank. Signal strength was removed in 0.8.1. **Simplify configuration**
can remove ignored legacy `show_signal` and `signal` fields.

### Connection throughput

Select **WAN** or a **LAN** connection and expand **Live traffic**. Configure
one or both directions with existing rate sensors, not cumulative counters:

```yaml
# Inside wan or an individual LAN connection
download: "<download rate entity>"
upload: {entity: "<rate entity>", attribute: "<upload attribute>", unit: Mbit/s}
```

An explicit unit takes priority over an inline unit or the sensor's
`unit_of_measurement`. Supported examples include `bit/s`, `kbps`, `Mbit/s`,
`Gbit/s`, `B/s`, `MB/s` and `KiB/s`. Bytes convert to bits and the card
selects a readable decimal unit. Missing or unsupported rates are omitted.
Downstream is Internet to router or LAN source to target; upstream is the
reverse. WAN readings appear beside the link and LAN rates on the target
row. White dashes speed up independently with throughput. Zero stops that
direction. Offline WAN takes precedence. Without rate mappings the original
WAN connectivity animation remains. Reduced motion keeps the readings.

### Global IT

In the building view open **Device tools**, choose a topology destination
and click **Link building summary**. This creates a live home panel with
the five counters, source subnet and WAN state. Select individual devices
or clients and use **Link selection** to reuse them as hosts or away mobiles.
The topology editor also offers **Source view** and **Source device** on
individual nodes, including nested services. Fields set locally override
inherited values. The building's public IP still requires its own mapping.

```yaml
# Inside views, alongside a building view with id: home
- id: global
  layout: topology
  name: Global IT
  devices:
    - {id: house, type: building, from_view: home}
    - id: remote
      type: server
      name: VPS
      domain: "<server domain>"
      containers: {entity: "<inventory entity>", attribute: "<container list attribute>"}
      children:
        - {id: service, name: Service, domain: "<service domain>"}
  mobiles:
    - {id: mobile, from_view: home, from_device: "<client ID>"}
  vpns:
    - {name: VPN, source: house, target: remote, status: "<tunnel state entity>"}
```

Replace placeholders with actual mappings. A linked mobile uses presence
or its tracker and appears only on a known away state. VPN links connect a
building to a server and indicate mapped tunnel status; unknown is neutral.
Portainer-style lists already exposed by HA can supply `name`, `Name` or
`Names[0]` and `State`/`state`. Configure `name_key` and `domain_key` for
other attributes. No direct Portainer or VPN API access is required.

### Editing devices

- The editor keeps up to 50 valid changes for undo/redo during the session.
  Undo also discards an incomplete draft. Restoring a snapshot returns to
  the editor home page.
- **Device tools** supports multi-selection, bulk type/icon or floor changes,
  and copying between views. Devices without a matching destination floor
  fall back to the first floor. Copying does not duplicate cables. Duplicate
  IDs block the operation. Building-to-topology transfers create references.
- **Export selection** writes one device or a list to the YAML text area.
  Paste YAML and click **Import YAML** to add entries to the selected group.
  For a reusable template select one device, enter a name and save. Templates
  live in `device_templates` on the card. Load a template into YAML and
  adjust its ID, placement and bindings before importing.
- Device forms suggest existing HA entities by tracker registry association
  or matching entity IDs. Apply suggestions explicitly. **Network** lists
  missing, unknown or unavailable sources across all views.

## Quick setup (0.7.0)

In the visual editor open **Clients → Add device tracker**. Select a Home
Assistant tracker, then optionally set a display name, device type or icon.
For multiple devices use **Import WLAN devices**. It lists `device_tracker`
entities with `ap_mac`, `essid` or `radio_proto` in the current HA frontend
state. Search and filter connected devices, guests and existing entries.
Already configured trackers and conflicting IDs are disabled. Only selected
trackers are added. No vendor access or network scan is involved.

```yaml
# Inside a building view; replace the placeholders with your own entity IDs.
devices:
  - id: upstairs-ap
    floor: upstairs
    type: access-point
    tracker: "<AP device_tracker entity>"
clients:
  - tracker: "<client device_tracker entity>"
    type: phone
show_offline_clients: false
```

For a roaming client only `tracker` is required. The default ID is the part
after `device_tracker.`. Use an explicit `id` for long-lived references or
to bind a client to an existing static device. The default type is `client`.
Device templates include `nintendo-switch` and `television`.

- The tracker supplies `friendly_name` or `host_name`, `ip`, and status.
  The hostname is also available on hover. The editor previews the MAC,
  SSID, radio protocol and guest flag when reported.
- An AP tracker supplies `mac`; a client tracker supplies `ap_mac`. The
  matched AP determines the floor. Configure extra BSSIDs if required.
  Explicit name, address, status, AP and MAC sources take precedence.
  **Advanced settings** keeps those overrides available. For legacy clients
  using a tracker's `ap_mac`, **Use existing tracker** converts the matching
  AP and IP bindings and keeps the existing ID.
- A `tracker` also works on wired devices and global nodes. Global mobiles
  can use its state for presence. A building's external IP must still be
  configured separately in a global view.
- **Appearance → Show offline WLAN devices** retains explicitly offline
  wireless rows. Without a known AP, roaming clients follow `unknown_ap`.
  Unknown status has no dot. A wireless client with no status source can
  use explicit presence for its dot.
- **Simplify configuration** previews default and obsolete fields, empty
  device metrics and client AP maps, and unused topology floors. Review the
  list and apply it explicitly. Custom mappings are preserved.

### Automatic status

Use `status: "<entity ID>"` or `status: {entity: "<entity ID>", invert: true}`
for an inverted sensor. With no `online` or `offline` list the card matches
these values case-insensitively:

| Online | Offline |
| --- | --- |
| `on`, `online`, `running`, `connected`, `home`, `active`, `up`, `true` | `off`, `offline`, `stopped`, `disconnected`, `not_home`, `inactive`, `down`, `false`, `suspended` |

Providing either list switches to exact manual matching, including when a
list is empty. Inversion applies only to recognized values. Missing,
unavailable, unknown and unmatched states remain indeterminate.
The same rules apply to presence and WAN mappings. Enable
**WAN → Use router status** (`wan.inherit_status: true`) to use the source
device's status instead of a separate Internet connectivity sensor.
This is opt-in because a reachable router need not have Internet access.

## Building configuration

Use `type: custom:infraboard-card` with a building entry in `views`. Set its `id`, `name`,
`layout: building` and ordered `floors` (top to bottom). `title` overrides the roof
label. A floor may be an ID string or `{id, label, min_height, lan_gap, wlan_gap}`.
The optional dimensions are SVG units: minimum floor height, clearance after
the AP and its wired children, and space between wireless rows. The example uses
these settings to preserve the approved floor proportions as clients move.

- `devices`: each has a unique `id` (usually its hostname), device `type`, and a `floor` or
  `parent`. An optional `icon` overrides the default MDI icon. `ip_entity`
  supplies a live IP, then `ip` is the fallback; `domain` is shown if neither
  address exists. `name` is an optional display label; without it the card
  uses the ID alone. Building rows show the name, expose the ID on hover and right-align the full
  address. Changing the label does not change the ID.
- `groups`: named, uniquely identified containers on a floor or inside another
  group. A device can also be the parent of logical children. Contained items
  inherit their parent's floor. Rack siblings sort by numeric IP, then ID;
  items without an IP come last.
- `connections`: `{source, target, type}` with device IDs and `lan` or `wlan`.
  For WLAN, use the AP as source and the client as target. A `parent` alone
  never implies a network cable. To mark a powered link, choose **LAN (PoE)**
  in the connection editor or set `type: lan` and `poe: true`. Its blue cable
  has short yellow segments moving from the configured source to the target.
  **General → Animations** (`appearance.animations`, default `true`) controls
  motion for the whole card. Disabled animations and the system reduced-motion
  preference both leave the segments visible but stationary.
  Optional `wan: {source, type: copper, label}`
  draws the Internet link. For a rack source the line turns down outside
  the rack and reaches the globe at the last device row. Under **WAN → Status**
  select a connection entity and map its online and offline values separately
  from the router status. `wan.status` uses the same mapping as device status.
  Online links show short white dashes moving in both directions when motion
  is enabled. They indicate connectivity, not traffic. Offline links
  have a red break and cross. Unmapped or unknown links remain static orange.
  There is no WAN status dot.

  ```yaml
  connections:
    - {source: switch, target: ap-dg, type: lan, poe: true}
  ```

- `status`: an HA entity or state mapping. Match `online` or `offline` to show a
  green or red dot. Unmapped, missing, unknown or unavailable values show no dot.

### Mapping existing Home Assistant state

An entity source is an entity ID string (read its state) or an object with
`entity` and optional `attribute`. Use entity IDs, attribute names and state
values verified in your installation. The tokens below are placeholders:

```yaml
# Inside a device:
ip_entity: {entity: "<IP source entity>", attribute: "<IP attribute>"}
status:
  entity: "<status entity>"
  online: ["<observed online state>"]
  offline: ["<observed offline state>"]
```

For roaming devices, add `clients` to the building view. Match `id` to a
static device to replace its static placement and links with one roaming row;
alternatively, give a new client an ID, name and type. Each HA update can
change its address or move it to the floor of its associated AP.

### Automatic AP matching (0.6.0)

In **Devices**, select an access point. Enter its fixed `mac`, select a
`mac_entity` (state or attribute), or add radio-specific BSSIDs under `macs`.
These sources are combined. A live attribute can also return a list of MACs.
Use the addresses actually reported by your clients; a radio BSSID can differ
from the printed address of the access point.

```yaml
# Optional fields on a device of type access-point (replace placeholders):
mac: "<AP MAC address>"
mac_entity: {entity: "<AP entity>", attribute: "<MAC attribute>"}
macs: ["<additional BSSID>", "<another BSSID>"]
```

In **Clients → AP association**, select the HA entity and attribute reporting
the connected AP's MAC, not the client's own MAC. The editor previews the
matched AP and floor. Case, colons, hyphens and compact 12-digit hexadecimal
notation are normalized. The **Network** panel flags addresses shared by
multiple APs. Ambiguous addresses follow `unknown_ap` unless overridden.

```yaml
# Inside the building view:
clients:
  - id: "<stable client ID>"
    name: "<display name>"
    type: laptop
    ap: {entity: "<association entity>", attribute: "<connected AP attribute>"}
    ip_entity: {entity: "<IP source entity>", attribute: "<IP attribute>"}
```

Optional client `ap_map` entries take priority over automatic matching.
Existing mappings by AP name or another observed value still work:

```yaml
# Inside a client:
ap_map:
  "<observed AP value>": "<configured access-point device ID>"
```

In manual mode both `online` and `offline` lists are optional; an omitted list
matches nothing. For example, `online: ["connected"]` alone enables a green
dot for that state. Unmapped values still show no dot.

Clients accept the same `status` mapping as devices. Optional `presence` uses
the same mapping shape; only its `online` values place the client in the home
view. Without `presence`, an unresolved AP places the client on an **Unassigned**
floor by default; `unknown_ap: omit` hides it instead. Nothing is discovered,
polled or queried by the card.

### Visibility and live metrics (0.2.0)

Set `show_address`, `show_status`, or `show_connections` to `false` on the
building view to hide addresses (including domains), status dots, or connection
graphics respectively. All default to `true`. Hiding connections keeps devices
on their assigned floors and in their wired or wireless groups.

Building rows and rack entries display the name and full address. All available
metrics appear below the name in configuration order, separated by `·` within
each line. Additional readings wrap automatically to the next line. Legacy
`expand_metrics` settings are ignored. `show_subnet` displays the
configured subnet below the roof title; it defaults to true. Legacy `shorten_ip`
settings are ignored.

Wireless clients show their icon, name, address and known status. By default an explicitly
offline client disappears along with its links; a static WLAN connection with
no status mapping does not imply an offline device. Wired rows stay in the
left column even when the wireless column is empty. When an AP has visible
wireless clients, its radio waves pulse toward them in the LAN color at the
PoE animation cadence. Disabled animations or reduced motion keep the symbol
static.

Click a metric to open its entity's more-info dialog. Legacy `detail_entity`
settings are ignored; device clicks no longer open a separate entity dialog.
Keyboard users can activate these controls with Enter or Space.

Building views always use the wide, compact layout. Old `wide_layout` and
`compact_layout` settings are ignored. Under **Appearance → Device widths**,
set `lan_width` (180–500, default 300) and `wlan_width` (140–400, default 200)
per building view in steps of 10 SVG units. LAN devices, indented wired
clients and outer rack frames share a right edge. Rack cables and padding
fit inside the configured LAN width. The house
reserves both columns even when no wireless clients are visible. Home Assistant
scales the whole drawing to the available space.

In a Home Assistant **Sections** view,
place InfraBoard directly in a grid section, outside any stack or grid card.
Edit the card and open Home Assistant's **Layout** tab to adjust columns and
rows (default 12 × 12). Home Assistant hides this tab outside grid sections.
The diagram scales proportionally inside the remaining space below the tabs
and controls. For larger labels, increase both dimensions and widen the section
if needed. Masonry views use the available column width and automatic height.

```yaml
# Inside a device, using your own Home Assistant entity ID:
metrics:
  - entity: "<metric entity>"
    label: CPU
    unit: "%"
```

Each metric may also be a plain entity ID string. Short-form metrics infer
labels for `cpu_usage`, `memory_usage`, `battery_charge`, `temperature`,
`free_space`, `clients` and `uptime`. Use the expanded form to customize
the label or show just a value. The editor offers suggested labels.
Numeric metrics are rounded to at most two decimal places without trailing zeros.
`label` and `unit` are optional. Set `attribute` to read an attribute instead
of the entity state. A state reading uses its HA `unit_of_measurement` unless
overridden; attribute readings use their explicitly configured unit.
Missing, unknown and unavailable readings take no space.

## Global views, tabs and editor (expanded 0.2.0)

If you installed the earlier 0.2.0 build, use **Redownload** in HACS and
refresh the dashboard to load the expanded bundle under the same version.

Paste `examples/global.yaml` into a Manual card for a standalone topology.
Alternatively, append its view under the same `views` list as your building.
Give every view a unique `id` and `name`. Multiple views show switch buttons
in list order, optionally with a view `icon`. Each card has independent selection.
At card level, `appearance: {default_view: global, tabs: false}` displays just
that view. Omit `appearance` to start at the first view and show tabs.

In a `layout: topology` view, `devices` of type `building` appear on the left,
and `server` hosts appear on the right. Use `summary` for short home labels,
`subnet` for its network, `hostname` for the server and `children` for nested
services. `ip_entity`, `ip` and `status` use the building mapping formats.
Omit a service's `domain` to leave it blank.

To map Portainer, configure individual services as `children` with optional
HA status mappings, or read a list already exposed by an HA entity attribute:

```yaml
# Inside a server or a Docker child node
containers:
  entity: "<entity exposing the container list>"
  attribute: "<list attribute>"
  name_key: "<container name field>"
  domain_key: "<optional domain field>"
```

Lists of strings work directly. For records, `name_key` defaults to `name`;
omit `domain_key` if there is no domain. An unavailable source produces no
dynamic rows. Static children remain. Use one mapping per service to avoid
listing it twice.

For Mobile App presence, add this list to the **topology view**. Only an
explicitly matched `offline` (away) value places a mobile on the Internet
branch. Home, unknown, missing and unavailable states never imply away.

```yaml
mobiles:
  - id: phone
    name: Phone
    presence:
      entity: "<presence entity>"
      offline: ["<observed away value>"]
    network: "<optional network label entity>"
```

## Visual editor (0.3.0)

In Home Assistant's visual card editor, click a device in the preview to
open its configuration. Click a reading to expand **Metrics**. The roof,
floor labels, group frames, LAN/PoE cables and WAN globe or line also open
their settings. In global views, generated containers open their source
node. Light blue indicates hover; turquoise marks the current selection.
View changes and selections stay in sync within the edit dialog. On the
dashboard, readings still open Home Assistant's more-info dialog.

In **Edit dashboard → Add card → InfraBoard**, select a view and open **Devices**.
Choose a device template and enter its hostname/ID, or select an existing Home
Assistant device, review its entities and explicitly apply your mappings. The
importer only uses registries already available in the frontend. Entity fields
use the native HA selector when loaded and a searchable input otherwise.

The device list follows the floor, rack and host hierarchy. To relocate a device,
change **Location** or drag its row onto a floor, group or host. The location
of children is inherited. Edit **Hostname / ID** to update references within
that view, including cable endpoints, AP mappings and the WAN source. Existing
name-only service children in topology YAML remain supported.

Use **Connections** for physical links. `source_port` and `target_port` are
optional port numbers or names; they do not affect cable placement. The editor
checks for duplicate links and port assignments. **Network** lists addresses,
port assignments, missing entities and IPv4 subnet warnings. Under **Status**,
select a state or attribute and optionally add its current value to a manual
online or offline list.

**Appearance** configures visibility, link/status colors and the Internet label.
Floor sizing and spacing live under **Floors**. In YAML, `appearance.colors`
accepts `lan`, `poe`, `wlan`, `wan`, `online`, `offline` as `#RRGGBB`; use
`appearance.internet_label` for the Internet caption. All overrides are optional.
**General** selects the default view, tabs and editor language (`appearance.language`:
`de` or `en`, otherwise HA's language with English fallback).

Changes update HA's preview once valid. Unrecognized configuration fields are
preserved when editing known fields. Deleting a device with children offers
relocation or subtree deletion; dependent links are cleaned up in the same edit.

See `docs/design/preview.html` for the two design references and `docs/TASKS.md`
for verification status.
The public examples use documentation addresses and example domains.
