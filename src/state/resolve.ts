import { normalizeMac, type Building, type Client, type Device } from '../config/building.js';
import type { Mapping, Source } from '../config/shared.js';

export type States = Record<string, { state: string; attributes: Record<string, unknown> } | undefined>;
export interface LiveDevice extends Device { hostname?:string; address?: string; wireless:boolean; online?: boolean; readings: {entity:string; text:string}[] }

export function rawValue(source: Source | undefined, states: States) {
  if (!source) return;
  const entity = states[source.entity];
  if (!entity || ['unavailable', 'unknown'].includes(entity.state)) return;
  return source.attribute ? entity.attributes[source.attribute] : entity.state;
}
export function value(source: Source | undefined, states: States) {
  const raw = rawValue(source, states);
  if (!['string', 'number', 'boolean'].includes(typeof raw)) return;
  const result = String(raw).trim();
  return result && !['unavailable', 'unknown'].includes(result) ? result : undefined;
}
const metricFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits:2, useGrouping:false });
export function metricValue(source: Source, states: States) {
  const text = value(source, states);
  if (!text || !/^[+-]?(?:\d+[.,]\d+|[.,]\d+|\d+)(?:e[+-]?\d+)?$/i.test(text)) return text;
  const number = Number(text.replace(',', '.'));
  if (!Number.isFinite(number)) return text;
  const rounded = metricFormat.format(number);
  if (rounded === '-0') return '0';
  return text.includes(',') ? rounded.replace('.', ',') : rounded;
}
const positive=new Set(['on','online','running','connected','home','active','up','true']);
const negative=new Set(['off','offline','stopped','disconnected','not_home','inactive','down','false','suspended']);
export function mapped(mapping: Mapping | undefined, states: States) {
  const state = value(mapping, states);
  if (!mapping || state === undefined) return;
  if (mapping.automatic) {
    const key=state.toLowerCase();
    if (positive.has(key)) return !mapping.invert;
    if (negative.has(key)) return !!mapping.invert;
  } else {
    if (mapping.online.includes(state)) return !mapping.invert;
    if (mapping.offline.includes(state)) return !!mapping.invert;
  }
}
export function trackerInfo(entity:string,states:States) {
  const attr=(attribute:string)=>value({entity,attribute},states);
  const hostname=attr('host_name');
  return {hostname,name:attr('friendly_name') ?? hostname,ip:attr('ip'),mac:attr('mac'),
    ap:attr('ap_mac'),network:attr('essid'),radio:attr('radio_proto'),
    guest:attr('is_guest') ?? attr('is_guest_by_uap'),
    online:mapped({entity,automatic:true,online:[],offline:[]},states)};
}
export function accessPoints(config:Building, states:States) {
  const aps=new Map(config.devices.filter(d=>d.type==='access-point').map(d=>[d.id,d]));
  const owners=new Map<string,Set<string>>();
  for (const ap of aps.values()) {
    const live=rawValue(ap.mac_entity,states);
    for (const raw of [ap.mac,...(ap.macs ?? []),...(Array.isArray(live) ? live : [live])]) {
      const mac=normalizeMac(raw);
      if (!mac) continue;
      const ids=owners.get(mac) ?? new Set<string>();
      ids.add(ap.id);
      owners.set(mac,ids);
    }
  }
  function match(client:Client) {
    const key=value(client.ap,states);
    if (!key) return;
    if (Object.hasOwn(client.ap_map,key)) return aps.get(client.ap_map[key]);
    const mac=normalizeMac(key);
    if (!mac) return;
    const override=Object.keys(client.ap_map).find(k=>normalizeMac(k)===mac);
    if (override) return aps.get(client.ap_map[override]);
    const ids=owners.get(mac);
    if (ids?.size===1) return aps.get([...ids][0]);
  }
  return {match,duplicates:[...owners].filter(([,ids])=>ids.size>1)};
}

export function resolve(config: Building, states: States) {
  const aps=accessPoints(config,states);
  const wirelessIds = new Set([...config.connections.filter(c=>c.type==='wlan').map(c=>c.target),...config.clients.map(c=>c.id)]);
  const live = (d: Device): LiveDevice => {
    const info=d.tracker ? trackerInfo(d.tracker,states) : undefined;
    const wireless=wirelessIds.has(d.id);
    return {
      ...d, wireless, hostname:info?.hostname, name:d.autoName ? info?.name ?? d.name : d.name,
      address:value(d.ip_entity,states) ?? d.ip ?? info?.ip, online:mapped(d.status,states),
      readings:wireless ? [] : (d.metrics ?? []).flatMap(metric => {
        const reading = metricValue(metric, states);
        if (!reading) return [];
        const unit = metric.unit ?? (!metric.attribute ? states[metric.entity]?.attributes.unit_of_measurement : undefined);
        const measurement = typeof unit === 'string' && unit ? `${reading} ${unit}` : reading;
        return [{entity:metric.entity, text:metric.label ? `${metric.label}: ${measurement}` : measurement}];
      })
    };
  };
  const roaming = new Set(config.clients.map(c => c.id));
  const devices = config.devices.filter(d => !roaming.has(d.id)).map(live);
  const connections = config.connections.filter(c => !roaming.has(c.target) && !roaming.has(c.source));
  const floors = [...config.floors];
  let unassigned = 'unassigned';
  while (floors.some(f => f.id === unassigned)) unassigned += '-';
  for (const client of config.clients) {
    const present=mapped(client.presence,states);
    if (client.presence && present!==true && !(config.show_offline_clients && present===false)) continue;
    const ap = aps.match(client);
    const resolved = live(client);
    if (present===false) resolved.online=false;
    if (resolved.online===undefined && !client.status) resolved.online=present;
    if ((resolved.online===false && !config.show_offline_clients) || (!ap && config.unknown_ap === 'omit')) continue;
    if (!ap && !floors.some(f => f.id === unassigned)) floors.push({ id: unassigned, label: 'Unassigned' });
    devices.push({ ...resolved, floor: ap?.floor ?? unassigned });
    if (ap) connections.push({ source: ap.id, target: client.id, type: 'wlan' });
  }
  const hidden = new Set(devices.filter(d=>!config.show_offline_clients && d.wireless && d.online===false).map(d=>d.id));
  // Keep containment and cable endpoints consistent if a wireless host disappears.
  for (const id of hidden) for (const d of devices) if (d.parent===id) hidden.add(d.id);
  return { ...config, floors, wanOnline:mapped(config.wan?.status,states), devices:devices.filter(d=>!hidden.has(d.id)),
    connections:connections.filter(c=>!hidden.has(c.source) && !hidden.has(c.target)) };
}
export type Resolved = ReturnType<typeof resolve>;
