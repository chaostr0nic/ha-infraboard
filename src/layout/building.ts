import type { LiveDevice, Resolved } from '../state/resolve.js';

export interface Box { x: number; y: number; w: number; h: number }
export interface Row extends Box { device: LiveDevice; style: 'ap' | 'card' | 'rack' | 'child'; expanded:boolean; headerHeight:number; stackedAddress:boolean; inlineName:boolean; nameOffset:number; addressLabel?:string }
interface Frame extends Box { label: string }
type Ink = 'lan' | 'logical' | 'wan';
export const metricLineHeight = 15;
const textContext = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');

function labelWidth(text:string, bold:boolean) {
  if (!textContext) return text.length * (bold ? 7 : 6);
  textContext.font = bold ? 'bold 11px Arial' : '10.5px Arial';
  return Math.ceil(textContext.measureText(text).width);
}

export function layout(model: Resolved, isExpanded:(id:string)=>boolean = ()=>model.expand_metrics) {
  const rows = new Map<string, Row>();
  const floors: Frame[] = [], groups: Frame[] = [];
  const paths: { d: string; ink: Ink; flow?:'forward'|'reverse' }[] = [];
  const addPath = (d: string, ink: Ink = 'lan') => paths.push({ d, ink });
  const devices = model.devices;
  const byId = new Map(devices.map(d => [d.id, d]));
  const priority = (type?: string) => type === 'switch' ? 2 : type === 'access-point' ? 1 : 0;
  const connections = model.connections.map(c => {
    if (c.type === 'lan' && priority(byId.get(c.target)?.type) > priority(byId.get(c.source)?.type)) {
      return { ...c, source: c.target, target: c.source, reversed:true };
    }
    return { ...c, reversed:false };
  });
  type RoutedLink = typeof connections[number];
  const cable = (d:string, c:RoutedLink) => paths.push({d, ink:'lan',flow:c.poe ? (c.reversed?'reverse':'forward') : undefined});
  const children = (id: string) => devices.filter(d => d.parent === id);
  const sameRack = (a: LiveDevice, b: LiveDevice) => a.parent && a.parent === b.parent;
  const apBranch = (a: LiveDevice, b: LiveDevice) =>
    a.type === 'access-point' && a.floor === b.floor && !a.parent && !b.parent && b.type !== 'access-point';
  const localLinks = new Set<RoutedLink>();
  const branched = new Set<string>();
  const wireless = connections.filter(c => c.type === 'wlan');
  for (const c of connections) {
    const a = byId.get(c.source), b = byId.get(c.target);
    if (c.type === 'lan' && a && b && apBranch(a,b) && !branched.has(b.id) && !wireless.some(link => link.target === b.id)) {
      localLinks.add(c);
      branched.add(b.id);
    }
  }
  const shaftLinks = connections.filter(c => {
    const a = byId.get(c.source), b = byId.get(c.target);
    return c.type === 'lan' && !localLinks.has(c) && a && b && !sameRack(a,b);
  });
  const shift = Math.max(0, shaftLinks.length - 7) * 5;
  const left = 62 + shift;
  // Extend the content area when nested groups or many rack cables would
  // otherwise consume the space reserved for device labels.
  const parents = new Map([...model.groups,...devices].map(n => [n.id,n.parent]));
  const groupIds = new Set(model.groups.map(g => g.id));
  function extraWidth(node: {parent?: string}) {
    let parent = node.parent, inset = 0;
    while (parent) {
      inset += groupIds.has(parent) ? 16 : 12;
      parent = parents.get(parent);
    }
    const peers = connections.filter(c => c.type === 'lan' && node.parent &&
      byId.get(c.source)?.parent === node.parent && byId.get(c.target)?.parent === node.parent).length;
    return Math.max(0,inset-28) + Math.max(0,peers-3)*5;
  }
  const extra = [...model.groups, ...devices].reduce((max,node) => Math.max(max,extraWidth(node)),0) + (model.wide_layout ? 60 : 0);
  const width = 480 + shift + 2*extra;
  const localPrefix = model.shorten_ip && model.subnet?.match(/^(\d{1,3}\.\d{1,3}\.\d{1,3}\.)(\d{1,3})\/24$/);
  const prefix = localPrefix && localPrefix[0].split('/')[0].split('.').every(n=>Number(n)<256) ? localPrefix[1] : undefined;
  const groupKey = (d:LiveDevice) => d.parent ? `parent:${d.parent}` : `floor:${d.floor}`;
  const hostWidths = new Map<string,number>();
  for (const d of devices.filter(d=>!d.wireless)) {
    const key=groupKey(d);
    hostWidths.set(key,Math.max(hostWidths.get(key) ?? 0,labelWidth(d.id,true)));
  }
  function row(device: LiveDevice, x: number, y: number, w: number, headerHeight: number, style: Row['style']) {
    const expanded = device.readings.length > 1 && isExpanded(device.id);
    const address = model.show_address ? device.address ?? (device.wireless ? undefined : device.domain) : undefined;
    const suffix = prefix && address?.startsWith(prefix) ? address.slice(prefix.length) : undefined;
    const addressLabel = suffix && /^\d{1,3}$/.test(suffix) && Number(suffix)<256 ? `.${suffix}` : address;
    const textInset = style==='child' ? 20 : style==='rack' ? 26 : 30;
    const available = Math.max(12, w-textInset-(model.show_status && !device.wireless && (model.compact_layout || device.online!==undefined) ? 16 : 6));
    const hostnameWidth = labelWidth(device.wireless ? device.name : device.id,true);
    const addressWidth = addressLabel ? labelWidth(addressLabel,false) : 0;
    const stackedAddress = Boolean(address && hostnameWidth + 4 + addressWidth > available);
    // Reserve room for wrapping even when a single label exceeds the entire row.
    const headerLines = Math.max(1,Math.ceil(hostnameWidth/available))
      + (stackedAddress ? Math.ceil(addressWidth/available) : 0);
    headerHeight += (headerLines-1)*metricLineHeight;
    const distinctName = !device.wireless && device.name !== device.id;
    const nameOffset = (hostWidths.get(groupKey(device)) ?? hostnameWidth) + 6;
    const nameSpace = available-nameOffset-addressWidth-5;
    const inlineName = model.compact_layout && distinctName && nameSpace>=36;
    if (inlineName) headerHeight += (Math.max(1,Math.ceil(labelWidth(device.name,false)/nameSpace))-1)*metricLineHeight;
    const detailLines = Math.max(Number(distinctName && !inlineName), expanded ? device.readings.length : Math.min(device.readings.length,1));
    const h = headerHeight + (detailLines ? detailLines * metricLineHeight + 4 : 0);
    rows.set(device.id, { device, x, y, w, h, style, expanded, headerHeight, stackedAddress, inlineName, nameOffset, addressLabel });
    return y+h;
  }
  const collator = new Intl.Collator('en', { numeric: true });
  function sorted(items: LiveDevice[]) {
    return [...items].sort((a,b) => Number(!a.address)-Number(!b.address) ||
      collator.compare(a.address ?? '', b.address ?? '') || collator.compare(a.id,b.id));
  }
  function logical(parent: LiveDevice, x: number, y: number, right: number): number {
    let next = y;
    for (const child of sorted(children(parent.id))) {
      const bottom = row(child, x + 20, next, right - x - 20, 17, 'child');
      addPath(`M${x+10} ${y} V${next+9} H${x+20}`, 'logical');
      next = logical(child, x + 12, bottom, right);
    }
    return next;
  }
  function group(id: string, label: string, x: number, top: number, right: number): number {
    const frame = { x, y: top, w: right-x, h: 0, label };
    groups.push(frame);
    let y = top + 22;
    const members = sorted(children(id));
    const laneCount = connections.filter(c => members.some(d => d.id === c.source) && members.some(d => d.id === c.target)).length;
    const rowEnd = right - 13 - Math.max(10, (laneCount-1)*5);
    for (const d of members) {
      const bottom = row(d, x+13, y, rowEnd-x-13, 19, 'rack');
      y = logical(d, x+13, bottom+(children(d.id).length ? 2 : 0), rowEnd) + (model.compact_layout ? 2 : 3);
    }
    for (const nested of model.groups.filter(g => g.parent === id)) {
      y = group(nested.id, nested.name, x+8, y, right-8) + 4;
    }
    frame.h = y - top + 4;
    return top + frame.h;
  }

  let top = 65;
  const waves: { x: number; y: number }[] = [];
  for (const floor of model.floors) {
    let y = top+25, wirelessY = y;
    const members = devices.filter(d => d.floor === floor.id && !d.parent);
    const hasWireless = members.some(d => wireless.some(c => c.target === d.id));
    const wiredWidth = (hasWireless ? 168 : 291) + extra;
    const placeWireless = (d: LiveDevice) => {
      const bottom = row(d, left+221+extra, wirelessY, 181+extra, 20, 'card');
      wirelessY = logical(d, left+221+extra, bottom, left+402+2*extra) + (floor.wlan_gap ?? 8);
    };
    for (const ap of members.filter(d => d.type === 'access-point')) {
      y = Math.max(y, wirelessY);
      wirelessY = y;
      for (const d of members.filter(d => wireless.some(c => c.source === ap.id && c.target === d.id))) placeWireless(d);
      const bottom = row(ap, left, y, wiredWidth, 24, 'ap');
      waves.push({ x: left+wiredWidth+21, y: (y+bottom)/2 });
      y = logical(ap, left, bottom, left+wiredWidth);
      const wiredClients = [...localLinks].filter(c => c.source === ap.id);
      for (const c of wiredClients) {
        const d = byId.get(c.target)!;
        if (rows.has(d.id)) continue;
        y += 5;
        const clientBottom = row(d, left+26, y, wiredWidth-26, 24, 'card');
        cable(`M${left+11} ${bottom} V${y+10} H${left+26}`,c);
        y = logical(d, left+26, clientBottom, left+wiredWidth) + 2;
      }
      y += floor.lan_gap ?? (wiredClients.length ? 7 : 13);
    }
    for (const d of members.filter(d => !rows.has(d.id) && wireless.some(c => c.target === d.id))) placeWireless(d);
    for (const d of members.filter(d => !rows.has(d.id))) {
      const bottom = row(d, left, y, wiredWidth, 24, 'card');
      y = logical(d, left, bottom, left+wiredWidth) + 7;
    }
    const racks = model.groups.filter(g => g.floor === floor.id && !g.parent);
    let end = Math.max(y+3, wirelessY+8, top+(floor.min_height ?? 80));
    for (const rack of racks) {
      const rackTop = Math.max(y, wirelessY) + 10;
      y = group(rack.id, rack.name, left, rackTop, left+291+extra) + 5;
      wirelessY = y;
      end = Math.max(end, y+6);
    }
    floors.push({ x: 5, y: top, w: width-10, h: end-top, label: floor.label });
    top = end;
  }
  const center = (r: Row) => Math.floor(r.y + r.h/2);
  const usedPorts = new Map<string, number>();
  function port(r: Row) {
    const count = shaftLinks.filter(c => c.source === r.device.id || c.target === r.device.id).length;
    const index = usedPorts.get(r.device.id) ?? 0;
    usedPorts.set(r.device.id, index+1);
    return center(r) + (index-(count-1)/2)*Math.min(2, (r.h-4)/Math.max(count-1,1));
  }
  shaftLinks.sort((a,b) => center(rows.get(a.target)!) - center(rows.get(b.target)!));
  shaftLinks.forEach((c,i) => {
    const a = rows.get(c.source)!, b = rows.get(c.target)!;
    cable(`M${a.x} ${port(a)} H${17+i*5} V${port(b)} H${b.x}`,c);
  });
  // Nearest siblings use the inner lane on each side of the switch.
  for (const device of devices) {
    const a = rows.get(device.id);
    if (!a) continue;
    const siblings = connections.filter(c => c.type === 'lan' && c.source === device.id && sameRack(device, byId.get(c.target)!))
      .map(link => ({link,row:rows.get(link.target)!})).sort((p,q) => Math.abs(p.row.y-a.y)-Math.abs(q.row.y-a.y));
    for (const above of [true,false]) {
      const side = siblings.filter(b => (b.row.y < a.y) === above);
      side.forEach(({link,row:b},i) => {
        const edge = a.x+a.w, sign = above ? -1 : 1;
        const start = center(a) + sign*5*(1-i/Math.max(side.length-1,1));
        const finish = center(b) + (above ? 5 : 0);
        cable(`M${edge} ${start} H${edge+(i+1)*5} V${finish} H${b.x+b.w}`,link);
      });
    }
  }
  const router = model.wan && rows.get(model.wan.source);
  const wan = router && model.wan ? { x: width-30, y: center(router)-4, label: model.wan.label } : undefined;
  if (router && wan) addPath(`M${router.x+router.w} ${wan.y} H${wan.x-13}`, 'wan');
  return { width, height: top+8, labelX: left-4, title: model.title, floors, groups, rows: [...rows.values()],
    showAddress: model.show_address, showStatus: model.show_status, compact:model.compact_layout, subnet:model.show_subnet ? model.subnet : undefined,
    paths: model.show_connections ? paths : [], waves: model.show_connections ? waves : [], wan: model.show_connections ? wan : undefined };
}
export type Geometry = ReturnType<typeof layout>;
