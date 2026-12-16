import type { LiveDevice, Resolved } from '../state/resolve.js';
import {dockerGroups} from '../state/docker.js';
import {textLines,textWidth} from './text.js';

export interface Box { x: number; y: number; w: number; h: number }
export interface Row extends Box { device: LiveDevice; style: 'ap' | 'card' | 'rack' | 'child'; metricLines:LiveDevice['readings'][]; headerHeight:number; stackedAddress:boolean; address?:string; textInset:number; rightInset:number }
interface Frame extends Box { id:string; label: string }
type Ink = 'lan' | 'logical' | 'wan';

// Pack complete readings first. Only split text if one reading exceeds a full line.
function wrapMetrics(readings:LiveDevice['readings'], available:number,size:number) {
  const lines:LiveDevice['readings'][]=[];
  const separator=readings.length>1 ? textWidth('·',size)+8 : 0;
  let used=0;
  for (const reading of readings) {
    const width=textWidth(reading.text,size);
    if (width>available) {
      const parts=textLines(reading.text,available,size);
      lines.push([{...reading,text:parts.join('\n')}]);
      used=available;
    } else if (lines.length && used+separator+width<=available) {
      lines[lines.length-1].push(reading);
      used+=separator+width;
    } else {
      lines.push([reading]);
      used=width;
    }
  }
  return {lines,used};
}

export function layout(model: Resolved,availableWidth=0) {
  const scale=model.config.fontScale,metricLineHeight=Math.ceil(15*scale);
  const extra=Math.max(0,scale-1);
  const rows = new Map<string, Row>();
  const floors: Frame[] = [], groups: Frame[] = [];
  const paths: { d: string; ink: Ink; flow?:'forward'|'reverse'; reversed?:boolean; link?:Resolved['connections'][number] }[] = [];
  const addPath = (d: string, ink: Ink = 'lan') => paths.push({ d, ink });
  const devices = model.devices.filter(d=>d.floor);
  const byId = new Map(devices.map(d => [d.id, d]));
  const priority = (type?: string) => type === 'switch' ? 2 : type === 'access-point' ? 1 : 0;
  const connections = model.connections.filter(c=>byId.has(c.source)&&byId.has(c.target)).map(c => {
    if (c.type === 'lan' && priority(byId.get(c.target)?.type) > priority(byId.get(c.source)?.type)) {
      return { ...c, link:c, source: c.target, target: c.source, reversed:true };
    }
    return { ...c, link:c, reversed:false };
  });
  type RoutedLink = typeof connections[number];
  const cable = (d:string, c:RoutedLink) => paths.push({d, ink:'lan',link:c.link,reversed:c.reversed,flow:c.poe ? (c.reversed?'reverse':'forward') : undefined});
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
  const wiredWidth = model.lan_width;
  const wiredRight = left + wiredWidth;
  const wirelessLeft = wiredRight + 33;
  const columnGap=12, stride=model.wlan_width+columnGap;
  const singleWidth=wirelessLeft+model.wlan_width+16;
  const capacity=Math.max(1,1+Math.floor((availableWidth-singleWidth)/stride));
  // Only allocate extra automatic columns when a single AP (or unassigned floor group) needs them.
  const owners=new Map(wireless.map(c=>[c.target,c.source]));
  const batches=new Map<LiveDevice|string,LiveDevice[]>();
  let busiest=1;
  for(const d of devices){
    if(d.parent||!d.floor||d.type==='access-point')continue;
    const ap=byId.get(owners.get(d.id)??'');
    const owner=ap?.type==='access-point'&&!ap.parent&&ap.floor===d.floor?ap:undefined;
    if(!owner&&!d.wireless)continue;
    const key=owner??d.floor;
    const batch=batches.get(key)??[];
    batch.push(d);batches.set(key,batch);
    busiest=Math.max(busiest,batch.length);
  }
  const columns=model.wlan_columns==='auto'?Math.min(capacity,busiest,model.max_wlan_columns):model.wlan_columns;
  const width=singleWidth+(columns-1)*stride;
  function row(device: LiveDevice, x: number, y: number, w: number, headerHeight: number, style: Row['style'],count?:string) {
    const address = count??(model.show_address ? device.address ?? (device.wireless ? undefined : device.domain) : undefined);
    const textInset = style==='child' ? 23 : style==='rack' ? 30 : 35;
    const rightInset = 20;
    const available = Math.max(12, w-textInset-rightInset);
    const addressWidth = address ? textWidth(address,12*scale) : 0;
    const stackedAddress = Boolean(address && available-addressWidth-4 < 38*scale);
    const nameSpace = !address || stackedAddress ? available : available-addressWidth-4;
    const headerLines=textLines(device.name,nameSpace,13*scale,true).length
      +(stackedAddress&&address?textLines(address,available,12*scale).length:0);
    headerHeight+=Math.ceil(17*extra)+(headerLines-1)*Math.ceil(17*scale);
    const {lines:metricLines,used}=wrapMetrics(device.readings,available,12*scale);
    let lineCount=metricLines.reduce((count,line)=>count+line[0].text.split('\n').length,0);
    if(device.band&&(!lineCount||used+textWidth(device.band.text,11*scale)+14*scale+12>available))lineCount++;
    const h = headerHeight + (lineCount ? lineCount * metricLineHeight + 7 : 0);
    rows.set(device.id, { device, x, y, w, h, style, metricLines, headerHeight, stackedAddress, address, textInset, rightInset });
    return y+h;
  }
  const collator = new Intl.Collator('en', { numeric: true });
  function sorted(items: LiveDevice[], tieBreak:'id'|'name'='id') {
    return [...items].sort((a,b) => Number(!a.address)-Number(!b.address) ||
      collator.compare(a.address ?? '', b.address ?? '') || collator.compare(a[tieBreak],b[tieBreak]));
  }
  function logical(parent: LiveDevice, x: number, y: number, right: number,members?:LiveDevice[]): number {
    let next = y;
    const items=members??children(parent.id);
    const containers=items.filter(d=>d.type==='docker-container');
    const others=sorted(items.filter(d=>d.type!=='docker-container'));
    for (const item of members??[...others,...dockerGroups(containers)]) {
      const child='members' in item?{...parent,id:`stack/${parent.id}/${item.name}`,name:item.name,
        type:'docker-stack',icon:'mdi:layers-triple-outline',status:item.status,readings:[],
        address:undefined,domain:undefined,hostname:item.name}:item;
      const bottom = row(child, x + 20, next, right - x - 20, 20, 'child','members' in item?item.count:undefined);
      addPath(`M${x+10} ${y} V${(next+bottom)/2} H${x+20}`, 'logical');
      next = logical(child, x + 12, bottom, right,'members' in item?item.members:undefined);
    }
    return next;
  }
  function group(id: string, label: string, x: number, top: number, right: number): Frame {
    const frame = { id, x, y: top, w: right-x, h: 0, label };
    groups.push(frame);
    let y = top + 22+12*extra;
    const members = sorted(children(id));
    const laneCount = connections.filter(c => members.some(d => d.id === c.source) && members.some(d => d.id === c.target)).length;
    const rowEnd = right-13-Math.max(10,(laneCount-1)*5);
    for (const d of members) {
      const bottom = row(d, x+13, y, rowEnd-x-13, 25, 'rack');
      y = logical(d, x+13, bottom+(children(d.id).length ? 2 : 0), rowEnd) + 2;
    }
    for (const nested of model.groups.filter(g => g.parent === id)) {
      const child=group(nested.id, nested.name, x+8, y, right-8);
      y=child.y+child.h+4;
    }
    frame.h = y - top + 4;
    return frame;
  }

  const roofHeight=(model.roof.length ? 91 : 65)+40*extra;
  let top = roofHeight;
  const waves: { x: number; y: number; active:boolean }[] = [];
  let wanRack:Frame|undefined;
  const wanClearance=38+24*extra;
  for (const floor of model.floors) {
    let y = top+25+14*extra, wirelessY = y;
    const members = devices.filter(d => d.floor === floor.id && !d.parent);
    const placeWireless = (batch:LiveDevice[]) => {
      const clients=sorted(batch,'name');
      const start=wirelessY;
      let index=0;
      for(let col=0;col<columns&&index<clients.length;col++){
        const x=wirelessLeft+col*stride;
        const count=Math.ceil((clients.length-index)/(columns-col));
        let cursor=start;
        for(let i=0;i<count;i++){
          const d=clients[index++];
          const bottom=row(d,x,cursor,model.wlan_width,28,'card');
          cursor=logical(d,x,bottom,x+model.wlan_width)+(floor.wlan_gap??8);
        }
        wirelessY=Math.max(wirelessY,cursor);
      }
    };
    for (const ap of members.filter(d => d.type === 'access-point')) {
      y = Math.max(y, wirelessY);
      wirelessY = y;
      const clients=batches.get(ap)??[];
      placeWireless(clients);
      const bottom = row(ap, left, y, wiredWidth, 30, 'ap');
      waves.push({ x: left+wiredWidth+16, y: (y+bottom)/2, active:clients.some(d=>(d.networkOnline??d.online)===true) });
      y = logical(ap, left, bottom, wiredRight);
      const wiredClients = [...localLinks].filter(c => c.source === ap.id);
      for (const c of wiredClients) {
        const d = byId.get(c.target)!;
        if (rows.has(d.id)) continue;
        y += 5;
        const clientBottom = row(d, left+26, y, wiredWidth-26, 30, 'card');
        cable(`M${left+11} ${bottom} V${(y+clientBottom)/2} H${left+26}`,c);
        y = logical(d, left+26, clientBottom, wiredRight) + 2;
      }
      y += floor.lan_gap ?? (wiredClients.length ? 7 : 13);
    }
    placeWireless((batches.get(floor.id)??[]).filter(d=>!rows.has(d.id)));
    for (const d of members.filter(d => !rows.has(d.id))) {
      const bottom = row(d, left, y, wiredWidth, 30, 'card');
      y = logical(d, left, bottom, wiredRight) + 7;
    }
    const racks = model.groups.filter(g => g.floor === floor.id && !g.parent);
    let end = Math.max(y+3, wirelessY+8, top+(floor.min_height ?? 80));
    for (const rack of racks) {
      const rackTop = Math.max(y, wirelessY) + 10;
      const frame=group(rack.id, rack.name, left, rackTop, wiredRight);
      y=rackTop+frame.h+5;
      const router=model.show_connections&&model.wan&&rows.get(model.wan.source);
      if(router&&router.y>=rackTop&&router.y+router.h<=rackTop+frame.h){
        wanRack=frame;
        y+=wanClearance+22+10*extra;
      }
      end = Math.max(end, y+6);
    }
    if (model.show_connections && (model.wan?.download || model.wan?.upload) &&
      members.some(d=>d.id===model.wan?.source)) end+=52;
    floors.push({ id:floor.id, x: 5, y: top, w: width-10, h: end-top, label: floor.label });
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
  function routeWan(source:Row, label:string) {
    const rack=wanRack;
    const shaftCenter=shaftLinks.length?17+(shaftLinks.length-1)*2.5:left/2;
    const x=rack?shaftCenter:width-30, startY=center(source)-4;
    let y=rack?rack.y+rack.h+wanClearance:startY;
    const floor=floors.find(f=>source.y>=f.y && source.y<f.y+f.h);
    const detour=!rack && floor && (model.wan?.download || model.wan?.upload);
    if (detour && floor) y=floor.y+floor.h-22;
    const bend=rack ? rack.x+rack.w+14 : detour ? wiredRight+14 : source.x+source.w;
    const direction=rack?-1:1;
    const finish=x-direction*13;
    const middle=(bend+finish)/2;
    const start=`M${source.x+source.w} ${startY}` + (rack || detour ? ` H${bend} V${y}` : '');
    const gap=model.wanOnline===false ? ` H${middle-direction*10} M${middle+direction*10} ${y}` : '';
    const d=`${start}${gap} H${finish}`;
    addPath(d,'wan');
    return {x,y,label,middle,d,online:model.wanOnline,underRack:!!rack};
  }
  const wan = router && model.wan ? routeWan(router,model.wan.label) : undefined;
  return { width, height: top+8, labelX: left-4, title: model.title, floors, groups, rows: [...rows.values()],
    scale,extra,metricLineHeight,roofHeight,roof:model.roof,counts:model.counts,traffic:model.traffic,wanRates:model.wanRates,
    measured:!!(model.wan?.download || model.wan?.upload),
    showAddress: model.show_address, subnet:model.show_subnet ? model.subnet : undefined,
    paths: model.show_connections ? paths : [], waves: model.show_connections ? waves : [], wan: model.show_connections ? wan : undefined };
}
export type Geometry = ReturnType<typeof layout>;
