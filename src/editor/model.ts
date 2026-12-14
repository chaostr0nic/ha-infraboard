// Edit the original YAML-shaped data, never the normalized renderer model.
import { metricLabel, trackerId } from '../config/shared.js';
export type Value = string | number | boolean | null | Data | Value[];
export interface Data { [key: string]: Value | undefined }
export type Path = (string | number)[];
export const record = (v: Value | undefined): Data =>
  v && typeof v === 'object' && !Array.isArray(v) ? v : {};
export const items = (v: Value | undefined): Value[] => Array.isArray(v) ? v : [];
export const str = (v: unknown) => typeof v === 'string' || typeof v === 'number' ? String(v) : '';
export const idOf = (v: Value | undefined) => typeof v === 'string' ? v : str(record(v).id ?? trackerId(str(record(v).tracker)));
export const labelOf = (v: Value | undefined) => str(record(v).name ?? record(v).label) || idOf(v);
export function at(root: Data, path: Path): Value | undefined {
  let value: Value | undefined = root;
  for (const key of path) value = Array.isArray(value) ? value[Number(key)] : record(value)[key];
  return value;
}
export function write(root: Data, path: Path, value?: Value) {
  let parent: Data | Value[] = root;
  for (const [i,key] of path.slice(0,-1).entries()) {
    let child:Value|undefined = Array.isArray(parent) ? parent[Number(key)] : parent[key];
    if (!child || typeof child !== 'object') {
      if (typeof child==='string' && path[i-1]==='metrics') {
        const label=metricLabel(child);
        child=label ? {entity:child,label} : {entity:child};
      } else if (typeof child==='string' && ['status','presence','upload','download'].includes(String(key))) child={entity:child};
      else child = typeof path[i+1] === 'number' ? [] : {};
      if (Array.isArray(parent)) parent[Number(key)] = child;
      else parent[key] = child;
    }
    parent = child;
  }
  const key = path[path.length-1];
  if (Array.isArray(parent)) {
    if (value === undefined) parent.splice(Number(key),1);
    else parent[Number(key)] = value;
  } else if (value === undefined) delete parent[key];
  else Object.defineProperty(parent,key,{value, configurable:true, enumerable:true, writable:true});
}
export function buildings(view: Data) {
  return [...items(view.groups), ...items(view.devices)].map(record);
}
export function location(view: Data, node: Data) {
  const parents = new Map(buildings(view).map(n=>[n.id,n]));
  const seen = new Set<Data>();
  while (node.parent && !seen.has(node)) {
    seen.add(node);
    const parent = parents.get(node.parent);
    if (!parent) return '';
    node = parent;
  }
  return str(node.floor);
}
export function descendants(view: Data, id: string) {
  const found = new Set([id]);
  const nodes = buildings(view);
  for (const parent of found) {
    for (const n of nodes) if (parent && n.parent === parent) found.add(idOf(n));
  }
  return found;
}
export function place(view: Data, node: Data, key: 'floor'|'parent', target: string) {
  const branch = descendants(view,idOf(node));
  if (key === 'parent' && branch.has(target)) throw new Error('Parent cycle');
  for (const n of buildings(view)) if (branch.has(idOf(n))) delete n.floor;
  delete node.parent;
  node[key] = target;
}
export function rename(root: Data, path: Path, next: string) {
  const node = at(root,path), previous = idOf(node);
  if (next === previous) return;
  if (!next.trim()) throw new Error('ID required');
  const view = record(at(root,path.slice(0,2)));
  const collection = path[path.length-2];
  const peers = items(at(root,path.slice(0,-1)));
  const building = view.layout === 'building' && ['groups','devices','clients'].includes(String(collection));
  const occupied = building ? [...buildings(view), ...items(view.clients)] : peers;
  const canBindStatic = collection === 'clients' && !previous;
  if (occupied.some(v=>v !== node && idOf(v) === next && !(canBindStatic && items(view.devices).includes(v)))) {
    throw new Error(`Duplicate ID: ${next}`);
  }
  const replace = (n: Data,key: string) => { if (previous && (key==='id' ? idOf(n) : n[key]) === previous) n[key] = next; };
  if (collection === 'views') replace(record(root.appearance),'default_view');
  if (previous && (collection==='views' || building)) {
    function updateReferences(n:Data) {
      if (collection==='views') replace(n,'from_view');
      else if (n.from_view===view.id) replace(n,'from_device');
      items(n.children).map(record).forEach(updateReferences);
    }
    for (const other of items(root.views).map(record)) if (other.layout==='topology') {
      [...items(other.devices),...items(other.mobiles)].map(record).forEach(updateReferences);
    }
  }
  if (collection==='devices' && view.layout==='topology') for (const vpn of items(view.vpns).map(record)) {
    replace(vpn,'source');replace(vpn,'target');
  }
  if (collection === 'floors') for (const n of buildings(view)) replace(n,'floor');
  if (building && previous) {
    for (const n of buildings(view)) replace(n,'parent');
    for (const c of items(view.connections).map(record)) {
      replace(c,'source');
      replace(c,'target');
    }
    replace(record(view.wan),'source');
    for (const c of items(view.clients).map(record)) {
      replace(c,'id');
      const map = record(c.ap_map);
      for (const key of Object.keys(map)) replace(map,key);
    }
    // A roaming entry can share its identity with a static device.
    if (collection === 'clients') for (const d of items(view.devices).map(record)) replace(d,'id');
  }
  if (typeof node === 'string') write(root,path,next);
  else record(node).id = next;
}
export function removeNode(view: Data, node: Data, cascade: boolean) {
  const id = idOf(node);
  if (!id) return;
  const removed = cascade ? descendants(view,id) : new Set([id]);
  if (!cascade) for (const child of buildings(view).filter(n=>n.parent === id)) {
    place(view,child,node.parent ? 'parent':'floor',str(node.parent ?? node.floor));
  }
  for (const key of ['devices','groups','clients']) {
    if (Array.isArray(view[key])) view[key] = items(view[key]).filter(n=>!removed.has(idOf(n)));
  }
  if (Array.isArray(view.connections)) view.connections = view.connections.filter(c=>
    !removed.has(str(record(c).source)) && !removed.has(str(record(c).target)));
  if (removed.has(str(record(view.wan).source))) delete view.wan;
  for (const c of items(view.clients).map(record)) {
    const map = record(c.ap_map);
    for (const [key,ap] of Object.entries(map)) if (removed.has(str(ap))) delete map[key];
  }
}
export function linkConflict(view: Data) {
  const links = new Set<string>(), ports = new Set<string>();
  for (const c of items(view.connections).map(record)) {
    if (!c.source || !c.target) continue;
    const ends = [str(c.source),str(c.target)].sort();
    const edge = JSON.stringify([c.type,...ends]);
    if (links.has(edge)) return `${ends.join(' ↔ ')} (×2)`;
    links.add(edge);
    for (const key of ['source','target']) {
      const port = str(c[`${key}_port`]);
      if (!port) continue;
      const endpoint = JSON.stringify([c[key],port]);
      if (ports.has(endpoint)) return `${c[key]} · ${port} (×2)`;
      ports.add(endpoint);
    }
  }
  return '';
}
export function outsideSubnet(address: string, subnet: string) {
  const ipv4 = (s: string) => /^\d{1,3}(\.\d{1,3}){3}$/.test(s) && s.split('.').every(p=>Number(p)<256)
    ? s.split('.').reduce((n,p)=>n*256+Number(p),0) : undefined;
  const [base,prefix] = subnet.split('/');
  const ip = ipv4(address), network = ipv4(base);
  if (ip === undefined || network === undefined || !/^\d+$/.test(prefix) || Number(prefix)>32) return false;
  const block = 2 ** (32-Number(prefix));
  return Math.floor(ip/block) !== Math.floor(network/block);
}
