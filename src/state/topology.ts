import type { Topology, TopologyNode } from '../config/topology.js';
import { mapped, rawValue, value, type States } from './resolve.js';

export interface GlobalNode {
  name: string; icon: string; online?: boolean; detail?: string;
  labels: string[]; summary: string[]; children: GlobalNode[]; subnet?: string; externalIp?: string;
}
export function resolveTopology(config: Topology, states: States) {
  function resolve(n: TopologyNode, icon: string, home = false): GlobalNode {
    const children = n.children.map(child => resolve(child,'mdi:cube-outline'));
    if (n.containers) {
      const items = rawValue(n.containers,states);
      if (Array.isArray(items)) {
        for (const item of items) {
          const name = typeof item === 'string' ? item : item?.[n.containers.name_key];
          if (typeof name !== 'string' || !name.trim()) continue;
          const domain = n.containers.domain_key && item?.[n.containers.domain_key];
          children.push({ name, icon:'mdi:cube-outline', labels:typeof domain === 'string' && domain ? [domain] : [], summary:[], children:[] });
        }
      }
    }
    const address = value(n.ip_entity,states) ?? n.ip;
    const labels = [n.hostname,home ? undefined : address,n.domain].filter((s): s is string => !!s);
    return { name:n.name, icon:n.icon ?? icon, online:mapped(n.status,states), detail:n.detail_entity,
      labels, summary:n.summary, children, subnet:n.subnet, externalIp:home ? address : undefined };
  }
  return { title:config.name,
    homes:config.hosts.filter(n => n.type === 'building').map(n => resolve(n,'mdi:home-outline',true)),
    servers:config.hosts.filter(n => n.type === 'server').map(n => resolve(n,'mdi:server')),
    mobiles:config.mobiles.filter(n => mapped(n.presence,states) === false).map(n => {
      const mobile = resolve(n,'mdi:cellphone');
      const network = value(n.network,states);
      if (network) mobile.labels.push(network);
      return mobile;
    }) };
}
