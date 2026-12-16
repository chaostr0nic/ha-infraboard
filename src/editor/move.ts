import {items,record,str,type Data} from './model.js';
import {allowed,scope} from './presets.js';

export type Mode='local'|'global';
export interface Destination {key:string;label:string}
export const unplaced='unplaced';
export function position(d:Data,mode:Mode){
  if(!d[mode])return unplaced;
  const p=record(d[mode]);
  if(mode==='global')return p.placement==='parent'?`parent:${p.parent??d.parent}`:str(p.placement)||'home';
  if(d.parent)return `parent:${d.parent}`;
  if(p.placement==='automatic')return 'automatic';
  return p.group?`group:${p.group}`:`floor:${p.floor}`;
}

export function accepts(devices:Data[],d:Data,mode:Mode,key:string){
  if(!allowed(d,mode))return false;
  if(key==='automatic')return !['desktop','access-point','router','switch','docker-stack','docker-container'].includes(str(d.type));
  if(!key.startsWith('parent:'))return true;
  const seen=new Set([str(d.id)]);
  while(key.startsWith('parent:')){
    const id=key.slice(7);
    if(seen.has(id))return false;
    seen.add(id);
    const owner=devices.find(x=>x.id===id);
    if(!owner?.[mode]||!allowed(owner,mode))return false;
    key=position(owner,mode);
  }
  return true;
}

// Keep independent placements when editing legacy configurations with a shared parent.
function detachLocal(d:Data){
  const g=record(d.global);
  if(g.placement==='parent'&&!g.parent&&d.parent)g.parent=d.parent;
  delete d.parent;
}

export function move(input:Data,mode:Mode,ids:string[],key:string){
  const data=structuredClone(input),devices=items(data.devices).map(record);
  const selected=devices.filter(d=>ids.includes(str(d.id)));
  if(!selected.length||selected.some(d=>!accepts(devices,d,mode,key)))return input;
  const section=record(data[mode]);
  if(key===unplaced){
    // Unplace the whole branch; keep every device and its other view.
    const removed=new Set(ids);
    for(const id of removed){
      for(const d of devices)if(position(d,mode)===`parent:${id}`)removed.add(str(d.id));
    }
    for(const d of devices){
      if(removed.has(str(d.id))){
        d.scope=scope(d).toLowerCase();
        if(mode==='local'){detachLocal(d);d.auto_place=false;}
        else if(!d.local)delete d.parent;
        delete d[mode];
      }
      if(mode==='local'){
        const l=record(d.local);
        if(removed.has(str(l.ap)))delete l.ap;
        const map=record(l.ap_map);
        for(const k of Object.keys(map))if(removed.has(str(map[k])))delete map[k];
      }
    }
    if(mode==='local'&&removed.has(str(record(section.wan).router)))delete section.wan;
    if(section.connections)section.connections=items(section.connections).filter(x=>!removed.has(str(record(x).from))&&!removed.has(str(record(x).to)));
    return data;
  }
  for(const d of selected){
    if(position(d,mode)===key)continue;
    // A selected parent carries its subtree, even if a child was checked too.
    let owner=position(d,mode);
    const visited=new Set<string>();
    while(owner.startsWith('parent:')&&!visited.has(owner)&&!ids.includes(owner.slice(7))){
      visited.add(owner);
      const parent=devices.find(x=>x.id===owner.slice(7));
      if(!parent)break;
      owner=position(parent,mode);
    }
    if(owner.startsWith('parent:')&&ids.includes(owner.slice(7)))continue;
    d.scope=scope(d).toLowerCase();
    const p=record(d[mode]);
    d[mode]=p;
    if(mode==='global'){
      delete p.parent;
      if(key.startsWith('parent:')){p.placement='parent';p.parent=key.slice(7);}
      else p.placement=key;
      if(!d.local)delete d.parent;
      if(section.connections)section.connections=items(section.connections).filter(x=>
        (record(x).from!==d.id||key==='location')&&(record(x).to!==d.id||key==='server'));
      continue;
    }
    detachLocal(d);
    delete d.auto_place;
    if(d.type==='desktop'){p.connection='lan';delete p.ap;delete p.ap_map;}
    delete p.group;delete p.floor;delete p.placement;
    if(key.startsWith('floor:'))p.floor=key.slice(6);
    else if(key.startsWith('group:'))p.group=key.slice(6);
    else{
      delete p.ap;
      if(section.connections)section.connections=items(section.connections).filter(x=>
        !(record(x).type==='wlan'&&record(x).to===d.id));
      if(key==='automatic'){
        p.placement='automatic';p.connection='wlan';
      }else{
        d.parent=key.slice(7);p.placement='parent';
        delete p.connection;delete p.ap_map;
      }
    }
  }
  return data;
}
