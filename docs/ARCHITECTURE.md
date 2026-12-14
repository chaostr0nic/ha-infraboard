# Architecture
`InfraBoardCard` is a Lit custom element with Home Assistant's `setConfig`, `hass`,
`getCardSize`, `getStubConfig` and `getConfigElement` entry points. `parseCard`
validates view IDs and the default selection, then dispatches to the building
or topology parser. Each card tracks its own active view. It retains the latest
HA state snapshot, refreshing the active diagram on relevant entity changes.

The building resolver combines explicit IP, status, presence and AP mappings
with static devices. Its deterministic layout keeps containment separate from
LAN/WLAN routing. IDs, floor and parent references, cycles and connection
endpoints are validated before layout.

The global resolver combines nested static services with optional container
lists from HA attributes. Mobile devices appear on the Internet branch only
when their presence source explicitly matches an away value. Both renderers
use theme variables, native `ha-icon` and opt-in `hass-more-info` events.

The visual editor works on a draft, validates it with the same card parser,
and emits `config-changed` for valid edits. Entity suggestions come from the
frontend state dictionary. There is no backend, polling or vendor API access.

Building views are parsed first so that topology references can resolve in
either YAML order. Referenced entities participate in active-view updates.
Building inventory counts precede visibility filtering. Transfer rates are
normalized to bits per second before layout and motion rendering. Editor
history is local to the edit session; templates are part of the card config.
Device YAML is parsed in the browser with aliases disabled and validated
as part of the destination card before publishing a configuration change.
