import { bindings, displayName, fail, list, object, optional, text, unique, type Source, type Mapping } from './shared.js';

export interface ContainerList extends Source { name_key: string; domain_key?: string }
export interface TopologyNode {
  tracker?:string; autoName?:boolean;
  name: string; icon?: string; hostname?: string; ip?: string; domain?: string;
  subnet?: string; summary: string[]; ip_entity?: Source; status?: Mapping;
  children: TopologyNode[]; containers?: ContainerList;
}
export interface Host extends TopologyNode { id: string; type: 'building' | 'server' }
export interface Mobile extends TopologyNode { id: string; presence: Mapping; network?: Source }
export interface Topology { id: string; name: string; entities: Set<string>; hosts: Host[]; mobiles: Mobile[] }

export function parseTopology(view: Record<string,unknown>): Topology {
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
    const tracker=bindTracker(n.tracker);
    return { tracker, autoName:!!tracker && !n.name, name: displayName(n,path), icon: field('icon'), hostname: field('hostname'),
      ip: field('ip'), domain: field('domain'), subnet: field('subnet'),
      ip_entity: n.ip_entity === undefined ? undefined : source(n.ip_entity,'ip_entity'),
      status: mapping(n.status ?? tracker,'status'), containers,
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
    return { ...node(n,`mobiles[${i}]`), id: text(n.id,'mobile.id'),
      presence: mapping(n.presence ?? n.tracker,'presence') ?? fail('mobile.presence','expected a tracker or presence mapping'),
      network: n.network === undefined ? undefined : source(n.network,'network') };
  });
  unique(ids,'topology devices');
  return { id:text(view.id,'view.id'), name:displayName(view,'view'), hosts, mobiles, entities };
}
