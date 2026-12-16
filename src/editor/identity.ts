import type {LiveDevice} from '../state/resolve.js';
import {items,record,str,type Data} from './model.js';

// Allocate the entire batch before rewriting references, including ID swaps.
export function allocateIds(data:Data,requested:Map<string,string>){
  const local=record(data.local);
  const used=new Set(['home',...items(local.groups).map(x=>str(record(x).id)),
    ...items(local.floors).map(x=>str(record(x).id??x))].map(x=>x.toLowerCase()));
  const ids=items(data.devices).map(x=>str(record(x).id));
  for(const id of ids)if(!requested.has(id)||requested.get(id)===id)used.add(id.toLowerCase());
  const changes=new Map<string,string>();
  for(const id of ids){
    const base=requested.get(id);
    if(!base||base===id)continue;
    let next=base;
    for(let n=2;used.has(next.toLowerCase());n++)next=`${base}-${n}`;
    used.add(next.toLowerCase());
    if(next!==id)changes.set(id,next);
  }
  return changes;
}

export function renameDevices(data:Data,changes:Map<string,string>){
  const replace=(obj:Data,key:string)=>{
    const next=changes.get(str(obj[key]));
    if(next)obj[key]=next;
  };
  for(const d of items(data.devices).map(record)){
    const local=record(d.local),map=record(local.ap_map);
    replace(d,'id');replace(d,'parent');replace(record(d.global),'parent');
    replace(local,'ap');
    for(const key of Object.keys(map))replace(map,key);
  }
  const local=record(data.local);
  replace(record(local.wan),'router');
  for(const view of [local,record(data.global)])for(const link of items(view.connections).map(record)){
    if(view===local||link.from!=='home')replace(link,'from');
    replace(link,'to');
  }
}

export function suggestions(inventory:LiveDevice[]){
  const ids=new Map<string,string>(),names=new Map<string,string>();
  for(const d of inventory){
    if(d.identityHostname&&d.config.id_mode!=='manual'&&d.identityHostname!==d.id)ids.set(d.id,d.identityHostname);
    if(d.config.name&&!d.config.manual_name&&d.automaticName)names.set(d.id,d.automaticName);
  }
  return {ids,names};
}
