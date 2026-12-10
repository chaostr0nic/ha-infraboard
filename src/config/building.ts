export interface Source { entity: string; attribute?: string }
export interface Metric extends Source { label?: string; unit?: string }
export interface Mapping extends Source { online: string[]; offline: string[] }
export interface Device {
  id: string; name: string; type: string; icon?: string; floor?: string; parent?: string;
  ip?: string; domain?: string; ip_entity?: Source; status?: Mapping; metrics?: Metric[];
}
export interface Group { id: string; name: string; floor?: string; parent?: string }
export interface Connection { source: string; target: string; type: 'lan' | 'wlan' }
export interface Client {
  id: string; name: string; type: string; icon?: string; ap: Source;
  ap_map: Record<string, string>; ip_entity?: Source; status?: Mapping; presence?: Mapping;
}
export interface Floor {
  id: string; label: string; min_height?: number; lan_gap?: number; wlan_gap?: number;
}
export interface Building {
  id: string; title: string; name: string; floors: Floor[];
  devices: Device[]; groups: Group[]; connections: Connection[]; clients: Client[];
  unknown_ap: 'unassigned' | 'omit'; wan?: { source: string; label: string };
  entities: Set<string>; show_address: boolean; show_status: boolean; show_connections: boolean;
}

function fail(path: string, message: string): never { throw new Error(`InfraBoard: ${path}: ${message}`); }
function object(value: unknown, path: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(path, 'expected a mapping');
  return value as Record<string, unknown>;
}
function list(value: unknown, path: string): unknown[] {
  if (!Array.isArray(value)) fail(path, 'expected a list');
  return value;
}
function text(value: unknown, path: string): string {
  if (typeof value !== 'string' || !value.trim()) fail(path, 'expected non-empty text');
  return value;
}
function optional(value: unknown, path: string) { return value === undefined ? undefined : text(value, path); }
function unique(ids: string[], path: string) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) fail(path, `duplicate ID "${id}"`);
    seen.add(id);
  }
  return seen;
}

export function parseConfig(input: unknown): Building {
  const config = object(input, 'config');
  const views = list(config.views, 'views');
  if (views.length !== 1) fail('views', 'expected exactly one building view per card');
  const v = object(views[0], 'views[0]');
  if (v.layout !== 'building') fail('layout', 'expected building');
  const entities = new Set<string>();
  function source(value: unknown, path: string): Source {
    const obj = typeof value === 'string' ? { entity: value } : object(value, path);
    const entity = text(obj.entity, `${path}.entity`);
    entities.add(entity);
    return { entity, attribute: optional(obj.attribute, `${path}.attribute`) };
  }
  function mapping(value: unknown, path: string): Mapping | undefined {
    if (value === undefined) return;
    const m = object(value, path);
    const states = (key: string) => m[key] === undefined ? [] : list(m[key], `${path}.${key}`).map(s => text(s, `${path}.${key}`));
    const online = states('online'), offline = states('offline');
    if (online.some(s => offline.includes(s))) fail(path, 'online and offline values overlap');
    return { ...source(m, path), online, offline };
  }
  function entries(key: string) {
    return list(v[key] ?? [], key).map((item, i) => object(item, `${key}[${i}]`));
  }
  function device(d: Record<string, unknown>): Device {
    return {
      id: text(d.id, 'device.id'), name: text(d.name, 'device.name'), type: text(d.type, 'device.type'),
      floor: optional(d.floor, 'floor'), parent: optional(d.parent, 'parent'), icon: optional(d.icon, 'icon'),
      ip: optional(d.ip, 'ip'), domain: optional(d.domain, 'domain'),
      ip_entity: d.ip_entity === undefined ? undefined : source(d.ip_entity, 'ip_entity'),
      status: mapping(d.status, 'status'),
      metrics: d.metrics === undefined ? undefined : list(d.metrics, 'metrics').map((item, index) => {
        const path = `metrics[${index}]`, metric = object(item, path);
        return { ...source(metric, path), label: optional(metric.label, `${path}.label`), unit: optional(metric.unit, `${path}.unit`) };
      })
    };
  }
  const floors = list(v.floors, 'floors').map((item): Floor => {
    if (typeof item === 'string') return { id: text(item, 'floor'), label: item };
    const floor = object(item, 'floor'), id = text(floor.id, 'floor.id');
    function size(key: string) {
      const value = floor[key];
      if (value === undefined) return;
      if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) fail(`floor.${key}`, 'expected a nonnegative number');
      return value;
    }
    return { id, label: optional(floor.label, 'floor.label') ?? id,
      min_height: size('min_height'), lan_gap: size('lan_gap'), wlan_gap: size('wlan_gap') };
  });
  if (!floors.length) fail('floors', 'expected at least one floor');
  const floorIds = unique(floors.map(f => f.id), 'floors');
  const groups = entries('groups').map(g => ({
    id: text(g.id, 'group.id'), name: text(g.name, 'group.name'), floor: optional(g.floor, 'group.floor'),
    parent: optional(g.parent, 'group.parent')
  }));
  const devices = entries('devices').map(device);
  const nodes = [...groups, ...devices];
  unique(nodes.map(n => n.id), 'groups/devices');
  const byId = new Map(nodes.map(n => [n.id, n]));
  for (const g of groups) {
    if (g.parent && !groups.some(parent => parent.id === g.parent)) fail(g.id, 'a group parent must be a group');
  }
  for (const node of nodes) {
    let current = node;
    const seen = new Set([node.id]);
    while (current.parent) {
      const parent = byId.get(current.parent) ?? fail(node.id, `unknown parent "${current.parent}"`);
      if (seen.has(parent.id)) fail(node.id, 'containment cycle');
      seen.add(parent.id);
      current = parent;
    }
    if (!current.floor || !floorIds.has(current.floor)) fail(node.id, 'unknown or missing floor');
    if (node.floor && node.floor !== current.floor) fail(node.id, 'floor conflicts with parent');
    node.floor = current.floor;
  }
  const deviceIds = new Set(devices.map(d => d.id));
  const connections = entries('connections').map((c): Connection => {
    const from = text(c.source, 'connection.source'), to = text(c.target, 'connection.target');
    if (from === to || !deviceIds.has(from) || !deviceIds.has(to)) fail('connection', `invalid endpoints ${from} → ${to}`);
    if (c.type !== 'lan' && c.type !== 'wlan') fail('connection.type', 'expected lan or wlan');
    return { source: from, target: to, type: c.type };
  });
  const clients = entries('clients').map(c => {
    const id = text(c.id, 'client.id');
    if (groups.some(g => g.id === id)) fail(id, 'client ID belongs to a group');
    const base = devices.find(d => d.id === id);
    const client = device({ ...base, ...c, name: c.name ?? base?.name ?? id, type: c.type ?? base?.type ?? 'client' });
    if (base?.parent || client.parent || base?.type === 'access-point' || client.type === 'access-point' ||
        nodes.some(n => n.parent === id)) fail(id, 'roaming clients must be independent endpoints');
    const ap_map = Object.fromEntries(Object.entries(object(c.ap_map, 'ap_map')).map(([key, val]) => {
      const ap = text(val, 'ap_map');
      if (!devices.some(d => d.id === ap && d.type === 'access-point')) fail(id, `unknown access point "${ap}"`);
      return [key, ap];
    }));
    return { ...client,
      ap: source(c.ap, 'client.ap'), ap_map, presence: mapping(c.presence, 'presence') };
  });
  unique(clients.map(c => c.id), 'clients');
  let wan: Building['wan'];
  if (v.wan !== undefined) {
    const w = object(v.wan, 'wan'), from = text(w.source, 'wan.source');
    if (!deviceIds.has(from) || w.type !== 'copper') fail('wan', 'expected a device source and copper type');
    wan = { source: from, label: optional(w.label, 'wan.label') ?? 'Copper / DSL' };
  }
  const unknown_ap = v.unknown_ap ?? 'unassigned';
  function visible(key: string) {
    if (v[key] === undefined) return true;
    if (typeof v[key] !== 'boolean') fail(key, 'expected a boolean');
    return v[key];
  }
  if (unknown_ap !== 'unassigned' && unknown_ap !== 'omit') fail('unknown_ap', 'expected unassigned or omit');
  return { id: text(v.id, 'view.id'), name: text(v.name, 'view.name'), title: optional(v.title, 'title') ?? 'HOME NETWORK',
    floors, devices, groups, connections, clients, unknown_ap, wan, entities,
    show_address: visible('show_address'), show_status: visible('show_status'), show_connections: visible('show_connections') };
}
