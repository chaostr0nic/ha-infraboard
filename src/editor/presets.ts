import type {Domain} from '../config/card.js';
import {childType,compatible} from '../adapters/index.js';
import type {HADevice,Registry} from '../registry.js';
import {items,record,str,type Data} from './model.js';

export const scopes=['Local','Global','Both'] as const;
export type Scope=typeof scopes[number];
export function scope(d:Data):Scope{
  return d.global?d.local?'Both':'Global':'Local';
}
export function visibility(d:Data,mode:Scope,floor?:string):Data{
  const next={...d};
  if(mode==='Global')delete next.local;
  else next.local??=d.parent?{placement:'parent'}:floor?{floor}:{placement:'automatic',connection:'wlan'};
  if(mode==='Local')delete next.global;
  else next.global??={placement:['phone','laptop'].includes(str(d.type))?'mobile':mode==='Both'?'home':'server'};
  return next;
}

export type Slot=Domain|'wlan';
export const applications:Partial<Record<Slot,string>>={
  technitiumdns:'Technitium DNS',hassio:'Home Assistant',omv:'OpenMediaVault',wlan:'UniFi Controller'
};
const clients:Slot[]=['fritz','unifi'];
const mobile:Slot[]=['unifi','mobile_app','fritz'];
const camera:Slot[]=['reolink',...clients];
const guest:Slot[]=['proxmoxve','fritz'];
const presets:Record<string,Slot[]>={
  router:['fritz'],switch:['fritz'],ups:['nut','fritz'],server:guest,nas:['asustor','fritz'],
  'access-point':['unifi','fritz'],camera,doorbell:camera,speaker:['alexa_devices',...clients],
  phone:mobile,laptop:mobile,desktop:clients,television:clients,'nintendo-switch':clients,
  client:clients,vm:guest,container:guest,service:guest
};
export const domainFor=(slot:Slot):Domain=>slot==='wlan'?'unifi':slot;
export const isGuest=(d:Data)=>['vm','container','service'].includes(str(d.type));
export function slotFor(s:Data):Slot{
  return s.role==='wlan'?'wlan':str(s.integration) as Slot;
}
export function slots(d:Data,extra:Slot[]=[]){
  const defaults=Object.hasOwn(presets,str(d.type))?presets[str(d.type)]:[];
  return [...new Set([...defaults,...items(d.sources).map(s=>slotFor(record(s))),...extra])];
}
export function sourceFor(slot:Slot,id:string):Data{
  return slot==='wlan'?{integration:'unifi',role:'wlan',device_id:id}:{integration:slot,device_id:id};
}
export function matches(r:Registry,device:HADevice,slot:Slot,type:string){
  const domain=domainFor(slot);
  if(device.disabled_by||!compatible(r,device,domain))return false;
  const entries=r.entries(device.id,domain);
  const has=(key:string)=>entries.some(e=>e.translation_key===key);
  const tracker=entries.some(e=>e.entity_id.startsWith('device_tracker.'));
  if(slot==='wlan')return has('wlan_clients');
  if(slot==='unifi')return type==='access-point'?has('device_state')||has('device_clients')||tracker:tracker;
  if(slot==='fritz')return type==='router'?has('is_connected')||has('external_ip')||!tracker:tracker;
  if(slot==='proxmoxve'){
    const child=childType(device);
    if(type==='vm'||type==='container')return child===type;
    return device.model!=='Storage'&&(type!=='server'||!child);
  }
  if(slot==='omv')return !has('disk_free_percent')&&!has('filesystem_free_percent');
  if(slot==='alexa_devices')return entries.some(e=>e.entity_id.startsWith('media_player.'));
  return true;
}
