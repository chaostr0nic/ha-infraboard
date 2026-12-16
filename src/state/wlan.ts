import type {CardConfig,DeviceConfig} from '../config/card.js';
import type {Resolved} from './resolve.js';

export interface LastWlan {ap:string;floor:string;ip?:string}

function identity(device:DeviceConfig){
  const source=device.sources.find(s=>s.integration==='unifi'&&s.role!=='wlan');
  return source?`unifi:${source.device_id}`:`device:${device.id}`;
}

// Keep the last observed association out of dashboard YAML and separate across HA users.
export class WlanHistory {
  private key='';
  private saved=new Map<string,LastWlan>();
  read(config:CardConfig,user?:string){
    const key=user?`infraboard:2:${user}:${location.pathname}:${config.local.title}:wlan`:'';
    if(key!==this.key){
      this.key=key;
      this.saved.clear();
      try{
        if(key)for(const [id,item] of JSON.parse(localStorage.getItem(key)??'[]')){
          if(typeof id==='string'&&typeof item?.ap==='string'&&typeof item.floor==='string'&&
            (item.ip===undefined||typeof item.ip==='string'))this.saved.set(id,item);
        }
      }catch{/* Storage is optional. */}
    }
    const history=new Map<string,LastWlan>();
    for(const device of config.devices){
      const last=this.saved.get(identity(device));
      if(last)history.set(device.id,last);
    }
    return history;
  }
  remember(model:Resolved,preview:boolean){
    let changed=false;
    for(const d of model.inventory){
      if(!d.wireless||d.config.local?.placement!=='automatic'||!d.ap||!d.floor||!d.observedAp)continue;
      const id=identity(d.config),last=this.saved.get(id);
      const ip=d.ip??last?.ip;
      if(last?.ap===d.ap&&last.floor===d.floor&&last.ip===ip)continue;
      this.saved.set(id,{ap:d.ap,floor:d.floor,ip});
      changed=true;
    }
    if(changed&&this.key&&!preview){
      try{localStorage.setItem(this.key,JSON.stringify([...this.saved]));}catch{/* Session only. */}
    }
  }
}
