import {parseCard} from '../config/card.js';
export type Value=string|number|boolean|null|Data|Value[];
export interface Data {[key:string]:Value|undefined}
export type Path=(string|number)[];
export const record=(v?:Value):Data=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
export const items=(v?:Value):Value[]=>Array.isArray(v)?v:[];
export const str=(v:unknown)=>typeof v==='string'||typeof v==='number'?String(v):'';
export function at(root:Data,path:Path){
  let value:Value|undefined=root;
  for(const key of path)value=Array.isArray(value)?value[Number(key)]:record(value)[key];
  return value;
}
export function write(root:Data,path:Path,value?:Value){
  let parent:Data|Value[]=root;
  for(const [i,key] of path.slice(0,-1).entries()){
    let child:Value|undefined=Array.isArray(parent)?parent[Number(key)]:Object.hasOwn(parent,key)?parent[key]:undefined;
    if(!child||typeof child!=='object'){
      child=typeof child==='string'?(path[i-1]==='floors'?{id:child}:{entity:child}):typeof path[i+1]==='number'?[]:{};
      Object.defineProperty(parent,key,{value:child,enumerable:true,writable:true,configurable:true});
    }
    parent=child;
  }
  const key=path.at(-1)!;
  if(value!==undefined)Object.defineProperty(parent,key,{value,enumerable:true,writable:true,configurable:true});
  else if(Array.isArray(parent))parent.splice(Number(key),1);
  else delete parent[key];
}
export function simplify(input:Data,defaults=true,empty=true){
  const copy=structuredClone(input);
  const original=JSON.stringify(parseCard(copy));
  function visit(obj:Data){
    for(const [k,v] of Object.entries(obj)){
      if(Array.isArray(v))v.forEach(x=>visit(record(x)));
      else if(v&&typeof v==='object')visit(v);
      if(v&&typeof v==='object'&&Object.keys(v).length)continue;
      if(v&&typeof v==='object'){
        if(!empty)continue;
      }else if(!defaults||!['automatic','auto_links','auto_place','manual_name','animations','show_connections','show_address','show_subnet','show_offline_wlan','enabled','invert','poe',
        'default_view','font_scale','fritz_timeout','lan_width','wlan_width','wlan_columns','max_wlan_columns','placement'].includes(k))continue;
      delete obj[k];
      try{if(JSON.stringify(parseCard(copy))===original)continue;}catch{/* Required field. */}
      obj[k]=v;
    }
  }
  for(const k of ['general','appearance','local','global']){
    const section=record(copy[k]);
    visit(section);
    if(empty&&!Object.keys(section).length)delete copy[k];
  }
  items(copy.devices).forEach(d=>visit(record(d)));
  return copy;
}
export function nextId(data:Data,prefix:string){
  const used=new Set([...items(data.devices),...items(record(data.local).groups),...items(record(data.local).floors)].map(x=>record(x).id??x));
  let i=1;
  while(used.has(prefix+i))i++;
  return prefix+i;
}

// Keep logical children when removing a parent. Inherit its placement where possible.
export function removeDevice(input:Data,index:number){
  const data=structuredClone(input),devices=items(data.devices);
  const [removed]=devices.splice(index,1),device=record(removed),id=device.id;
  const local=record(data.local);
  if(record(local.wan).router===id)delete local.wan;
  for(const view of [local,record(data.global)]){
    if(view.connections)view.connections=items(view.connections).filter(x=>record(x).from!==id&&record(x).to!==id);
  }
  for(const child of devices.map(record)){
    const l=record(child.local),g=record(child.global);
    if(l.ap===id)delete l.ap;
    for(const [k,v] of Object.entries(record(l.ap_map)))if(v===id)delete record(l.ap_map)[k];
    if(g.placement==='parent'&&(g.parent??child.parent)===id){
      const owner=record(device.global),parent=owner.parent??device.parent;
      if(owner.placement==='parent'&&parent)g.parent=parent;
      else{
        delete g.parent;
        g.placement=owner.placement==='server'?'server':owner.placement==='location'?'location':'home';
      }
    }
    if(child.parent!==id)continue;
    if(device.parent)child.parent=device.parent;else delete child.parent;
    if(child.local&&!device.parent){
      const p=record(device.local);
      if(p.group)child.local={group:p.group};
      else if(p.floor)child.local={floor:p.floor};
      else delete child.local;
    }
  }
  return data;
}
