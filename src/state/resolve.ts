import type { Building, Device } from '../config/building.js';
import type { Mapping, Source } from '../config/shared.js';

export type States = Record<string, { state: string; attributes: Record<string, unknown> } | undefined>;
export interface LiveDevice extends Device { address?: string; online?: boolean; readings: {entity:string; text:string}[] }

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
export function mapped(mapping: Mapping | undefined, states: States) {
  const state = value(mapping, states);
  if (!mapping || state === undefined) return;
  if (mapping.online.includes(state)) return true;
  if (mapping.offline.includes(state)) return false;
}
export function resolve(config: Building, states: States) {
  const live = (d: Device): LiveDevice => ({
    ...d, address: value(d.ip_entity, states) ?? d.ip, online: mapped(d.status, states),
    readings: (d.metrics ?? []).flatMap(metric => {
      const reading = value(metric, states);
      if (!reading) return [];
      const unit = metric.unit ?? (!metric.attribute ? states[metric.entity]?.attributes.unit_of_measurement : undefined);
      const measurement = typeof unit === 'string' && unit ? `${reading} ${unit}` : reading;
      return [{entity:metric.entity, text:metric.label ? `${metric.label}: ${measurement}` : measurement}];
    })
  });
  const roaming = new Set(config.clients.map(c => c.id));
  const devices = config.devices.filter(d => !roaming.has(d.id)).map(live);
  const connections = config.connections.filter(c => !roaming.has(c.target) && !roaming.has(c.source));
  const floors = [...config.floors];
  let unassigned = 'unassigned';
  while (floors.some(f => f.id === unassigned)) unassigned += '-';
  for (const client of config.clients) {
    if (client.presence && mapped(client.presence, states) !== true) continue;
    const key = value(client.ap, states);
    const ap = key && Object.hasOwn(client.ap_map, key) ? devices.find(d => d.id === client.ap_map[key]) : undefined;
    if (!ap && config.unknown_ap === 'omit') continue;
    if (!ap && !floors.some(f => f.id === unassigned)) floors.push({ id: unassigned, label: 'Unassigned' });
    devices.push({ ...live(client), floor: ap?.floor ?? unassigned });
    if (ap) connections.push({ source: ap.id, target: client.id, type: 'wlan' });
  }
  return { ...config, floors, devices, connections };
}
export type Resolved = ReturnType<typeof resolve>;
