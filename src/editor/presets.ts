import type {Domain} from '../config/card.js';
import {childType,compatible,dockerType} from '../adapters/index.js';
import type {HADevice,Registry} from '../registry.js';
import {items,record,str,type Data} from './model.js';

export const scopes=['Local','Global','Both'] as const;
export type Scope=typeof scopes[number];
export function scope(d:Data):Scope{
  return scopes.find(x=>x.toLowerCase()===d.scope)??(d.global?d.local?'Both':'Global':'Local');
}
export function allowed(d:Data,mode:'local'|'global'){
  return scope(d)==='Both'||scope(d).toLowerCase()===mode;
}

export type Slot=Domain|'wlan';
export const applications:Partial<Record<Slot,string>>={
  technitiumdns:'Technitium DNS',hassio:'Home Assistant',omv:'OpenMediaVault',wlan:'UniFi Controller',portainer:'Docker (Portainer)'
};
const clients:Slot[]=['fritz','unifi'];
const mobile:Slot[]=['unifi','mobile_app','fritz'];
const camera:Slot[]=['reolink',...clients];
const guest:Slot[]=['proxmoxve','fritz'];
const presets:Record<string,Slot[]>={
  tahoma:['overkiz','fritz'],
  router:['fritz'],switch:['fritz'],ups:['nut','fritz'],server:[...guest,'portainer'],nas:['asustor','fritz'],
  docker:['portainer','fritz'],'docker-stack':['portainer'],'docker-container':['portainer'],
  'access-point':['unifi','fritz'],camera,doorbell:camera,speaker:['alexa_devices',...clients],
  phone:mobile,laptop:mobile,desktop:['fritz'],television:clients,'nintendo-switch':clients,
  client:clients,vm:guest,container:guest,service:guest
};
export const domainFor=(slot:Slot):Domain=>slot==='wlan'?'unifi':slot;
export const isGuest=(d:Data)=>['vm','container','service'].includes(str(d.type));
export function slotFor(s:Data):Slot{
  return s.role==='wlan'?'wlan':str(s.integration) as Slot;
}
export function slots(d:Data,extra:Slot[]=[]){
  const defaults=Object.hasOwn(presets,str(d.type))?presets[str(d.type)]:[];
  const suggested=scope(d)==='Global'?defaults.filter(s=>s!=='fritz'&&s!=='unifi'):defaults;
  return [...new Set([...suggested,...items(d.sources).map(s=>slotFor(record(s))),...extra])];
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
  if(slot==='portainer')return dockerType(r,device)===(type.startsWith('docker-')?type:'docker');
  if(slot==='overkiz'&&type==='tahoma')return !device.via_device_id&&!device.parent_device_id&&
    !device.identifiers?.some(([domain,id])=>domain==='overkiz'&&id.includes('://'));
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
