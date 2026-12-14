import type { Topology, TopologyNode } from '../config/topology.js';
import { mapped, rawValue, resolve as resolveBuilding, trackerInfo, value, type States } from './resolve.js';

export interface GlobalNode {
  target?:string;
  name: string; icon: string; online?: boolean;
  labels: string[]; summary: string[]; children: GlobalNode[]; subnet?: string; externalIp?: string;
}
export function resolveTopology(config: Topology, states: States) {
  function resolve(n: TopologyNode, target:string, icon: string, home = false): GlobalNode {
    const children = n.children.map((child,i) => resolve(child,`${target}/children/${i}`,'mdi:cube-outline'));
    if (n.containers) {
      const items = rawValue(n.containers,states);
      if (Array.isArray(items)) {
        for (const item of items) {
          const name = typeof item === 'string' ? item : item?.[n.containers.name_key] ??
            (n.containers.name_key==='name' ? item?.Name ?? item?.Names?.[0] : undefined);
          if (typeof name !== 'string' || !name.trim()) continue;
          const domain = n.containers.domain_key && item?.[n.containers.domain_key];
          const state=item?.State ?? item?.state;
          children.push({ target, name:name.replace(/^\//,''),icon:'mdi:docker',
            online:state==='running' ? true : ['stopped','exited','dead','paused'].includes(state) ? false : undefined,
            labels:typeof domain === 'string' && domain ? [domain] : [], summary:[], children:[] });
        }
      }
    }
    const info=n.tracker ? trackerInfo(n.tracker,states) : undefined;
    const address = value(n.ip_entity,states) ?? n.ip ?? (home ? undefined : info?.ip);
    const name=n.autoName ? info?.name ?? n.name : n.name;
    const labels = [n.hostname ?? (info?.hostname!==name ? info?.hostname : undefined),home ? undefined : address,n.domain].filter((s): s is string => !!s);
    const counts=n.building && resolveBuilding(n.building,states).counts;
    const summary=counts ? [`Online ${counts.online}`,`Offline ${counts.offline}`,`LAN ${counts.lan}`,`WLAN ${counts.wlan}`,`APs ${counts.aps}`,...n.summary] : n.summary;
    return { target, name, icon:n.icon ?? icon, online:mapped(n.status,states),
      labels, summary, children, subnet:n.subnet, externalIp:home ? address : undefined };
  }
  return { title:config.name,
    vpns:config.vpns.map(v=>({...v,online:mapped(v.status,states),
      from:`devices/${config.hosts.findIndex(h=>h.id===v.source)}`,to:`devices/${config.hosts.findIndex(h=>h.id===v.target)}`})),
    homes:config.hosts.filter(n => n.type === 'building').map(n => resolve(n,`devices/${config.hosts.indexOf(n)}`,'mdi:home-outline',true)),
    servers:config.hosts.filter(n => n.type === 'server').map(n => resolve(n,`devices/${config.hosts.indexOf(n)}`,'mdi:server')),
    mobiles:config.mobiles.filter(n => mapped(n.presence,states) === false).map(n => {
      const mobile = resolve(n,`mobiles/${config.mobiles.indexOf(n)}`,'mdi:cellphone');
      const network = value(n.network,states);
      if (network) mobile.labels.push(network);
      return mobile;
    }) };
}
