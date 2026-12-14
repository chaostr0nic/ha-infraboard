import { bindings, displayName, fail, flag, list, metricLabel, object, optional, text, trackerId, unique, type Source, type Mapping } from './shared.js';
export interface Metric extends Source { label?: string; unit?: string }
export interface Device {
  band?:Source; signal?:Source;
  tracker?:string; autoName?:boolean;
  id: string; name: string; type: string; icon?: string; floor?: string; parent?: string;
  ip?: string; domain?: string; ip_entity?: Source; status?: Mapping; metrics?: Metric[];
  mac?:string; macs?:string[]; mac_entity?:Source;
}
export interface Group { id: string; name: string; floor?: string; parent?: string }
export interface RateSource extends Source {unit?:string}
export interface Traffic {download?:RateSource; upload?:RateSource}
export interface Connection extends Traffic {
  source: string; target: string; type: 'lan' | 'wlan'; poe?: boolean; source_port?: string; target_port?: string;
}
export interface Client extends Device {
  ap: Source; ap_map: Record<string, string>; presence?: Mapping;
}
export interface Floor {
  id: string; label: string; min_height?: number; lan_gap?: number; wlan_gap?: number;
}
export const deviceWidths = {
  lan_width:{min:180,max:500,initial:300},
  wlan_width:{min:140,max:400,initial:200}
};
export const counters=['online','offline','lan','wlan','aps'] as const;
export type Counter=typeof counters[number];
export interface Building {
  roof:Counter[]; show_band:boolean; show_signal:boolean;
  lan_width:number; wlan_width:number;
  show_offline_clients:boolean;
  subnet?:string; show_subnet:boolean;
  id: string; title: string; name: string; floors: Floor[];
  devices: Device[]; groups: Group[]; connections: Connection[]; clients: Client[];
  unknown_ap: 'unassigned' | 'omit'; wan?: Traffic & { source: string; label: string; status?: Mapping };
  entities: Set<string>; show_address: boolean; show_status: boolean; show_connections: boolean;
}

export function normalizeMac(input:unknown):string|undefined {
  if (typeof input!=='string') return;
  const mac=input.trim().toLowerCase();
  if (/^(?:[0-9a-f]{12}|(?:[0-9a-f]{2}:){5}[0-9a-f]{2}|(?:[0-9a-f]{2}-){5}[0-9a-f]{2})$/.test(mac)) {
    return mac.match(/[0-9a-f]{2}/g)?.join(':');
  }
}

export function parseConfig(input: unknown): Building {
  const config = object(input, 'config');
  const views = list(config.views, 'views');
  if (views.length !== 1) fail('views', 'expected exactly one building view per card');
  const v = object(views[0], 'views[0]');
  if (v.layout !== 'building') fail('layout', 'expected building');
  const { entities, source, mapping, tracker:bindTracker } = bindings();
  function traffic(node:Record<string,unknown>):Traffic {
    function rate(key:string) {
      const input=node[key];
      if (input===undefined) return;
      return {...source(input,key),unit:typeof input==='string'?undefined:optional(object(input,key).unit,key+'.unit')};
    }
    return {download:rate('download'),upload:rate('upload')};
  }
  function entries(key: string) {
    return list(v[key] ?? [], key).map((item, i) => object(item, `${key}[${i}]`));
  }
  function device(d: Record<string, unknown>): Device {
    const tracker=bindTracker(d.tracker);
    const id=text(d.id ?? (tracker && trackerId(tracker)),'device.id');
    const ap=d.type==='access-point';
    const mac=(input:unknown)=>normalizeMac(input) ?? fail('device.mac','expected a 48-bit MAC address');
    return {
      mac:ap && d.mac!==undefined ? mac(d.mac) : undefined,
      macs:ap && d.macs!==undefined ? list(d.macs,'device.macs').map(mac) : undefined,
      mac_entity:ap && d.mac_entity!==undefined ? source(d.mac_entity,'device.mac_entity') :
        ap && tracker && !d.mac ? {entity:tracker,attribute:'mac'} : undefined,
      id, tracker, autoName:!!tracker && !d.name, name:displayName({...d,id},'device'), type:text(d.type ?? (tracker && 'client'),'device.type'),
      band:d.band===undefined ? undefined : source(d.band,'band'),
      signal:d.signal===undefined ? undefined : source(d.signal,'signal'),
      floor: optional(d.floor, 'floor'), parent: optional(d.parent, 'parent'), icon: optional(d.icon, 'icon'),
      ip: optional(d.ip, 'ip'), domain: optional(d.domain, 'domain'),
      ip_entity: d.ip_entity === undefined ? undefined : source(d.ip_entity, 'ip_entity'),
      status: mapping(d.status ?? tracker, 'status'),
      metrics: d.metrics === undefined ? undefined : list(d.metrics, 'metrics').map((item, index) => {
        const path = `metrics[${index}]`;
        if (typeof item==='string') return {...source(item,path),label:metricLabel(item)};
        const metric = object(item, path);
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
    id: text(g.id, 'group.id'), name: displayName(g,'group'), floor: optional(g.floor, 'group.floor'),
    parent: optional(g.parent, 'group.parent')
  }));
  const rawDevices=entries('devices');
  const devices = rawDevices.map(device);
  const originals=new Map(devices.map((d,i)=>[d.id,rawDevices[i]]));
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
    function port(value: unknown) {
      return typeof value === 'number' && Number.isInteger(value) ? String(value) : optional(value,'connection.port');
    }
    if (c.poe !== undefined && typeof c.poe !== 'boolean') fail('connection.poe','expected a boolean');
    if (c.poe && c.type !== 'lan') fail('connection.poe','requires a LAN connection');
    return { source: from, target: to, type: c.type, poe:c.poe, source_port:port(c.source_port), target_port:port(c.target_port),...traffic(c) };
  });
  const clients = entries('clients').map(c => {
    const tracker=optional(c.tracker,'client.tracker');
    const id = text(c.id ?? (tracker && trackerId(tracker)), 'client.id');
    if (groups.some(g => g.id === id)) fail(id, 'client ID belongs to a group');
    const base = originals.get(id);
    if (base && c.id===undefined) fail(id,'set client.id explicitly to replace a static device');
    const client = device({ ...base, ...c, id, type: c.type ?? base?.type ?? 'client' });
    if (base?.parent || client.parent || base?.type === 'access-point' || client.type === 'access-point' ||
        nodes.some(n => n.parent === id)) fail(id, 'roaming clients must be independent endpoints');
    const ap_map = Object.fromEntries(Object.entries(object(c.ap_map ?? {}, 'ap_map')).map(([key, val]) => {
      const ap = text(val, 'ap_map');
      if (!devices.some(d => d.id === ap && d.type === 'access-point')) fail(id, `unknown access point "${ap}"`);
      return [key, ap];
    }));
    return { ...client, ap: source(c.ap ?? (client.tracker && {entity:client.tracker,attribute:'ap_mac'}), 'client.ap'),
      ap_map, presence: mapping(c.presence, 'presence') };
  });
  unique(clients.map(c => c.id), 'clients');
  let wan: Building['wan'];
  if (v.wan !== undefined) {
    const w = object(v.wan, 'wan'), from = text(w.source, 'wan.source');
    if (!deviceIds.has(from) || w.type !== 'copper') fail('wan', 'expected a device source and copper type');
    const inherit=flag(w.inherit_status,'wan.inherit_status');
    wan = { source: from, label: optional(w.label, 'wan.label') ?? 'Copper / DSL',...traffic(w),
      status:inherit ? devices.find(d=>d.id===from)?.status : mapping(w.status,'wan.status') };
  }
  const unknown_ap = v.unknown_ap ?? 'unassigned';
  function width(key:keyof typeof deviceWidths) {
    const {min,max,initial}=deviceWidths[key];
    const n=v[key]===undefined ? initial : v[key];
    if (typeof n!=='number' || n<min || n>max || n%10!==0) fail(key,`expected ${min}–${max} in steps of 10`);
    return n;
  }
  function visible(key: string, fallback=true) {
    if (v[key] === undefined) return fallback;
    if (typeof v[key] !== 'boolean') fail(key, 'expected a boolean');
    return v[key];
  }
  if (unknown_ap !== 'unassigned' && unknown_ap !== 'omit') fail('unknown_ap', 'expected unassigned or omit');
  const roof=v.roof===undefined ? {} : object(v.roof,'roof');
  return { id: text(v.id, 'view.id'), name: displayName(v,'view'), title: optional(v.title, 'title') ?? 'HOME NETWORK',
    roof:counters.filter(key=>flag(roof[key],`roof.${key}`)), show_band:visible('show_band',false),show_signal:visible('show_signal',false),
    floors, devices, groups, connections, clients, unknown_ap, wan, entities, show_offline_clients:visible('show_offline_clients',false),
    lan_width:width('lan_width'), wlan_width:width('wlan_width'),
    subnet:optional(v.subnet,'subnet'), show_subnet:visible('show_subnet'),
    show_address: visible('show_address'), show_status: visible('show_status'), show_connections: visible('show_connections') };
}
