# Architecture — 0.9.0

`InfraBoardCard` and the visual editor share `parseCard` and the schema 2 device list. The editor keeps the YAML-shaped draft separate from normalized defaults. It emits `config-changed` only for valid drafts. The dialog-scoped preview bridge identifies devices by logical ID, independently of array order.

`RegistryAccess` shares a cache per authenticated HA connection. It requests the device and entity lists and linked device IDs, refreshes on registry events and unsubscribes with the last consumer. A generation counter rejects stale responses. Frontend registry dictionaries provide a fallback. No vendor client, network probe, polling timer or backend is involved.

`Registry` indexes entries by entity ID, stable registry ID and HA device. Linked peers use HA links, namespaced identifiers and hardware connections. `via_device_id` and `parent_device_id` are structural relationships for selection, not aliases. Do not compare display names for identity.

Adapters in `src/adapters` contribute readings, status, tracker references, warnings and dependencies. Prefer platform, domain, translation key and device class; use integration-specific unique ID patterns only when necessary. Do not serialize discovered entities or raw unique IDs into the dashboard. The source picker can store a registry entry ID for an explicit binding.

`resolve` computes one inventory per relevant update or FRITZ!Box reachability deadline. It applies manual precedence, resolves metrics and rates, maps APs and floors, and filters Local visibility. The table includes clients without a resolved floor; the building omits them. Global projects the full inventory into mutually exclusive branches. Renderer geometry never queries HA. The browser stores display choices and the last known AP, floor and IP for automatic WLAN clients.

The bundled UI uses Lit, HA-native icons and selectors with simple input fallbacks. Tests cover pure model logic, registry requests, routing and adapter fixtures. Native dashboard editing is conditional on the host's card path and storage mode.
