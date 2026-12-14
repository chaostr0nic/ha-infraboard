import { bindings, displayName, fail, list, object, optional, text, unique, type Source, type Mapping } from './shared.js';
import type { Building, Device } from './building.js';

export interface ContainerList extends Source { name_key: string; domain_key?: string }
export interface TopologyNode {
  building?:Building; origin?:Device;
  tracker?:string; autoName?:boolean;
  name: string; icon?: string; hostname?: string; ip?: string; domain?: string;
  subnet?: string; summary: string[]; ip_entity?: Source; status?: Mapping;
  children: TopologyNode[]; containers?: ContainerList;
}
export interface Host extends TopologyNode { id: string; type: 'building' | 'server' }
export interface Mobile extends TopologyNode { id: string; presence: Mapping; network?: Source }
export interface VPN {source:string;target:string;name:string;status?:Mapping}
export interface Topology { id: string; name: string; entities: Set<string>; hosts: Host[]; mobiles: Mobile[]; vpns:VPN[] }

export function parseTopology(view: Record<string,unknown>,buildings=new Map<string,Building>()): Topology {
  const { entities, source, mapping, tracker:bindTracker } = bindings();
  const ids:string[] = [];
  function node(input: unknown, path: string): TopologyNode {
    const n = object(input,path);
    if (n.id !== undefined) ids.push(text(n.id,`${path}.id`));
    const field = (key: string) => optional(n[key],`${path}.${key}`);
    let containers: ContainerList | undefined;
    if (n.containers !== undefined) {
      const c = object(n.containers, `${path}.containers`);
      containers = { ...source(c, 'containers'), name_key: optional(c.name_key,'name_key') ?? 'name',
        domain_key: optional(c.domain_key,'domain_key') };
      if (!containers.attribute) fail('containers.attribute','expected an HA attribute containing a list');
    }
    const viewId=field('from_view'),deviceId=field('from_device');
    const building=viewId ? buildings.get(viewId) ?? fail(path,`unknown building ${viewId}`) : undefined;
    if (building) for (const entity of building.entities) entities.add(entity);
    if (deviceId && n.type==='building') fail(path,'a building summary references a view, not a device');
    const origin=deviceId ? [...(building?.clients ?? []),...(building?.devices ?? [])].find(d=>d.id===deviceId)
      ?? fail(path,`unknown building device ${deviceId}`) : undefined;
    if (building && !origin && n.type!=='building') fail(path,'select a source device');
    const tracker=bindTracker(n.tracker ?? origin?.tracker);
    return { building:origin ? undefined : building,origin,tracker,autoName:!!tracker && !n.name && (!origin || origin.autoName),
      name:n.name ? displayName(n,path) : origin?.name ?? building?.name ?? displayName(n,path),
      icon:field('icon') ?? origin?.icon, hostname:field('hostname'),
      ip:field('ip') ?? origin?.ip, domain:field('domain') ?? origin?.domain,subnet:field('subnet') ?? (!origin ? building?.subnet : undefined),
      ip_entity:n.ip_entity===undefined ? n.ip ? undefined : origin?.ip_entity : source(n.ip_entity,'ip_entity'),
      status:mapping(n.status,'status') ?? origin?.status ?? mapping(tracker,'status') ?? (origin ? undefined : building?.wan?.status), containers,
      summary: list(n.summary ?? [],'summary').map(s => text(s,'summary')),
      children: list(n.children ?? [],'children').map((child,i) => node(child,`${path}.children[${i}]`)) };
  }
  const hosts = list(view.devices ?? [],'devices').map((input,i): Host => {
    const n = object(input,`devices[${i}]`);
    if (n.type !== 'building' && n.type !== 'server') fail('type','expected building or server');
    return { ...node(n,`devices[${i}]`), id: text(n.id,'device.id'), type: n.type };
  });
  const mobiles = list(view.mobiles ?? [],'mobiles').map((input,i): Mobile => {
    const n = object(input,`mobiles[${i}]`);
    const resolved=node(n,`mobiles[${i}]`);
    const client=buildings.get(String(n.from_view))?.clients.find(d=>d.id===n.from_device);
    const tracker=resolved.tracker ?? (client?.ap.entity.startsWith('device_tracker.') ? client.ap.entity : undefined);
    return { ...resolved, id: text(n.id,'mobile.id'),
      presence: mapping(n.presence,'presence') ?? client?.presence ??
        mapping(tracker,'presence') ?? fail('mobile.presence','expected a tracker or presence mapping'),
      network: n.network === undefined ? undefined : source(n.network,'network') };
  });
  unique(ids,'topology devices');
  const vpns=list(view.vpns ?? [],'vpns').map((input,i)=>{
    const v=object(input,`vpns[${i}]`), from=text(v.source,'vpn.source'), to=text(v.target,'vpn.target');
    if (!hosts.some(h=>h.id===from && h.type==='building') || !hosts.some(h=>h.id===to && h.type==='server'))
      fail('vpn','select a building and a server');
    return {source:from,target:to,name:optional(v.name,'vpn.name') ?? 'VPN',status:mapping(v.status,'vpn.status')};
  });
  return { id:text(view.id,'view.id'), name:displayName(view,'view'), hosts, mobiles, entities, vpns };
}
