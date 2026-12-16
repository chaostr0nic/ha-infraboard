# Design specification

The SVGs and preview are reference coordinates, not production components or live data. Preserve their visual hierarchy, compact device boxes, thin borders, rounded corners and Home Assistant theme text. Use native `ha-icon` MDI symbols. The standard colors are LAN `#3788d8`, WLAN `#8995a5`, PoE `#facc15`, WAN `#d97706`, online `#42e58b`, offline `#ff6363` and unknown `#8995a5`. Every device has a top-right status bubble, including wireless clients and nested services.

Since 0.9.4, a reachable device with a warning uses yellow `#facc15`. Pulse once per second only when animations are enabled and motion is allowed.

Local and Global are the primary tabs. Diagram/table controls are secondary inside Local. Place display options beside the conditional settings button. Keep the editor's top level limited to General, Devices, Local and Global.

Local: preserve the left orthogonal cable shaft with 5-unit spacing, aligned LAN and rack edges, 13-unit rack padding, IP ordering, separate right lanes, logical guest branches, horizontal radio waves and right-hand WLAN column. The WAN globe stays inside the building. Roof counters use native icons. Unknown AP ownership must not place devices on an arbitrary floor.

Global: Internet at top, compact Home and locations left, remote hosts and nested services right. Show external address and subnet when available. Home mobile rows and separate away/unknown groups never duplicate a device. Preserve the VPN lanes and compact container layout. Respect reduced motion.
