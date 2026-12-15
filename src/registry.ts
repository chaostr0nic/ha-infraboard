import {normalizeMac} from './config/building.js';
import type {Source} from './config/shared.js';
import type {States} from './state/values.js';

export interface HADevice {
  id:string;name?:string|null;name_by_user?:string|null;manufacturer?:string;model?:string;
  configuration_url?:string;via_device_id?:string|null;parent_device_id?:string|null;
  connections?:[string,string][];identifiers?:[string,string][];disabled_by?:string|null;
}
export interface Entity {
  entity_id:string;id?:string;device_id?:string|null;platform?:string;translation_key?:string;
  unique_id?:string;disabled_by?:string|null;device_class?:string;original_device_class?:string;
}
interface Connection {
  sendMessagePromise<T>(request:Record<string,string>):Promise<T>;
  subscribeEvents?(cb:()=>void,event:string):Promise<()=>void>;
}
export interface HA {
  states:States;devices?:Record<string,HADevice>;entities?:Record<string,Partial<Entity>>;
  connection?:Connection;user?:{id:string;is_admin?:boolean};language?:string;locale?:{language:string};
}
export interface Snapshot {
  devices?:HADevice[];entities?:Entity[];links?:Map<string,string[]>;warnings?:string[];
}
const hubs=new WeakMap<Connection,Hub>();
// One cache per authenticated frontend connection, shared by editor and previews.
class Hub {
  subscribers=new Map<()=>void,string[]>();
  data:Snapshot={};
  private stops:(()=>void)[]=[];
  private generation=0;
  private requested=new Set<string>();
  constructor(private connection:Connection){}
  start(){
    for(const event of ['device_registry_updated','entity_registry_updated']){
      this.connection.subscribeEvents?.(()=>this.reload(),event).then(stop=>{
        if(this.subscribers.size)this.stops.push(stop);else stop();
      }).catch(()=>{/* hass.devices / hass.entities still receive frontend changes. */});
    }
    this.reload();
  }
  private notify(){for(const cb of this.subscribers.keys())cb();}
  private async reload(){
    const generation=++this.generation;
    const read=<T>(type:string)=>this.connection.sendMessagePromise<T>({type});
    const [devices,entities]=await Promise.allSettled([read<HADevice[]>('config/device_registry/list'),read<Entity[]>('config/entity_registry/list')]);
    if(generation!==this.generation)return;
    this.data={devices:devices.status==='fulfilled'?devices.value:undefined,entities:entities.status==='fulfilled'?entities.value:undefined,
      links:new Map(),warnings:devices.status==='rejected'||entities.status==='rejected'?['Registry access limited; using frontend metadata.']:[]};
    this.requested.clear();
    this.links();
    this.notify();
  }
  links(){
    const data=this.data;
    if(!data.links)return;
    for(const id of new Set([...this.subscribers.values()].flat())){
      if(this.requested.has(id))continue;
      this.requested.add(id);
      this.connection.sendMessagePromise<{linked_devices:string[]}>({type:'config/device_registry/list_linked_devices',device_id:id})
        .then(result=>{
          if(data!==this.data)return;
          data.links!.set(id,result.linked_devices);this.notify();
        }).catch(()=>{/* Older HA: fall back to registry hardware identifiers. */});
    }
  }
  remove(cb:()=>void){
    this.subscribers.delete(cb);
    if(!this.subscribers.size){
      this.generation++;
      for(const stop of this.stops)stop();
      hubs.delete(this.connection);
    }
  }
}
export class RegistryAccess {
  private hub?:Hub;
  private connection?:Connection;
  constructor(private changed:()=>void){}
  update(ha:HA,ids:string[]){
    if(ha.connection!==this.connection){
      this.disconnect();
      const conn=this.connection=ha.connection;
      if(conn?.sendMessagePromise){
        this.hub=hubs.get(conn);
        if(!this.hub){
          this.hub=new Hub(conn);hubs.set(conn,this.hub);
          this.hub.subscribers.set(this.changed,ids);
          this.hub.start();
        }
      }
    }
    this.hub?.subscribers.set(this.changed,ids);this.hub?.links();
  }
  snapshot(){return this.hub?.data;}
  disconnect(){this.hub?.remove(this.changed);this.hub=undefined;this.connection=undefined;}
}
export const deviceName=(d:HADevice)=>d.name_by_user || d.name || d.model || d.id;
export class Registry {
  devices=new Map<string,HADevice>();
  entities=new Map<string,Entity>();
  private stable=new Map<string,Entity>();
  private byDevice=new Map<string,Entity[]>();
  private hardware=new Map<string,Set<string>>();
  private keys=new Map<string,string[]>();
  constructor(readonly ha:HA,readonly data:Snapshot={}){
    for(const d of data.devices??Object.values(ha.devices??{}))this.devices.set(d.id,d);
    const entries=data.entities??Object.entries(ha.entities??{}).map(([entity_id,e])=>({...e,entity_id}));
    for(const e of entries){
      this.entities.set(e.entity_id,e);
      if(e.id)this.stable.set(e.id,e);
      if(!e.device_id)continue;
      const list=this.byDevice.get(e.device_id)??[];
      list.push(e);this.byDevice.set(e.device_id,list);
    }
    for(const d of this.devices.values()){
      if(d.parent_device_id || d.disabled_by)continue;
      const keys=(d.identifiers??[]).map(pair=>'id:'+JSON.stringify(pair));
      for(const [type,val] of d.connections??[]){
        if(type!=='mac')keys.push('connection:'+JSON.stringify([type,val]));
        else if(normalizeMac(val))keys.push('mac:'+normalizeMac(val));
      }
      for(const tracker of this.entries(d.id)){
        if(!tracker.entity_id.startsWith('device_tracker.')||tracker.disabled_by)continue;
        const state=ha.states[tracker.entity_id];
        const mac=normalizeMac(state?.attributes.mac);
        if(mac&&state&&!['unknown','unavailable'].includes(state.state))keys.push('mac:'+mac);
      }
      for(const key of keys){
        const ids=this.hardware.get(key)??new Set();
        ids.add(d.id);this.hardware.set(key,ids);
      }
      this.keys.set(d.id,keys);
    }
  }
  has(d:HADevice,domain:string){
    return !!d.identifiers?.some(([key])=>key===domain)||this.entries(d.id).some(e=>e.platform===domain);
  }
  entries(device:string,domain?:string){
    const entries=this.byDevice.get(device)??[];
    return domain?entries.filter(e=>e.platform===domain || (!e.platform && this.devices.get(device)?.identifiers?.some(([p])=>p===domain))):entries;
  }
  children(parent:string,domain:string){
    return [...this.devices.values()].filter(d=>!d.disabled_by && (d.via_device_id===parent||d.parent_device_id===parent) && this.has(d,domain));
  }
  linked(id:string){
    if(!this.keys.has(id))return [];
    const ids=new Set(this.data.links?.get(id)??[]);
    for(const key of this.keys.get(id)??[])for(const match of this.hardware.get(key)??[])ids.add(match);
    ids.delete(id);
    return [...ids].map(key=>this.devices.get(key)).filter((d):d is HADevice=>!!d&&!d.disabled_by);
  }
  bind<T extends Source>(ref:T):T{
    const entry=ref.registry_id?this.stable.get(ref.registry_id):this.entities.get(ref.entity);
    if(!entry && ref.registry_id && this.data.entities)return {...ref,entity:''};
    if(entry?.disabled_by)return {...ref,entity:''};
    return entry?{...ref,entity:entry.entity_id}:ref;
  }
}
