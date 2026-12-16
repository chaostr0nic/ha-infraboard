import {normalizeMac,type Traffic} from '../config/building.js';
import type {DeviceConfig,Domain,IntegrationSource,Metric} from '../config/card.js';
import {deviceName,type Registry,type Entity,type HADevice} from '../registry.js';
import {automatic,upsStatus,value} from '../state/values.js';

export interface DefaultMetric extends Metric {
  key:string;format?:'minutes'|'duration'|'volume'|'gb'|'percent'|'motion';literal?:string;
}
export interface Contribution extends Traffic {
  warning?:boolean;omvChoices?:string[];
  name?:string;status?:boolean;internet?:boolean;external?:string;localIp?:string;hostname?:string;
  mac?:string;fritz?:string;unifi?:string;mobile?:string;network?:string;
  cellular?:string;battery?:number;charging?:boolean;running?:boolean;
  suggested?:'wlan'|'poe';metrics:DefaultMetric[];warnings:string[];dependencies:Set<string>;
  links:{integration:'fritz'|'unifi';device:HADevice;sourceIndex:number}[];
}
const domainOf=(e:Entity)=>e.entity_id.split('.')[0];
const keyOf=(e:Entity)=>e.translation_key??'';
const stable=(e:Entity)=>e.id??e.unique_id??e.entity_id;
function hasWifi(entries:Entity[]){
  return entries.some(e=>['wifi_signal','wifi_signal_strength'].includes(keyOf(e)));
}
export function childType(d:HADevice){
  if(d.model==='VM'||d.identifiers?.some(([p,v])=>p==='proxmoxve'&&v.includes('_vm_')))return 'vm';
  if(d.model==='Container'||d.identifiers?.some(([p,v])=>p==='proxmoxve'&&v.includes('_container_')))return 'container';
}
export function dockerType(reg:Registry,d:HADevice){
  if(!reg.has(d,'portainer'))return;
  const keys=new Set(reg.entries(d.id,'portainer').map(keyOf));
  if(d.model==='Stack'||keys.has('stack_type'))return 'docker-stack';
  if(d.model==='Container'||keys.has('container_state'))return 'docker-container';
  if(d.model==='Endpoint'||keys.has('docker_version')||keys.has('containers_running'))return 'docker';
}
export function drives(reg:Registry,parent:string){
  return reg.children(parent,'omv').filter(d=>reg.entries(d.id,'omv').some(e=>['disk_free_percent','filesystem_free_percent'].includes(keyOf(e))));
}
export function compatible(reg:Registry,d:HADevice,domain:Domain){
  if(!reg.has(d,domain))return false;
  return domain!=='hassio'||!!d.identifiers?.some(([k,v])=>k==='hassio'&&v==='core')||
    reg.entries(d.id,'hassio').some(e=>e.unique_id?.startsWith('home_assistant_core_'));
}
export function linkedTrackers(reg:Registry,sources:IntegrationSource[],domain:'fritz'|'unifi'){
  const found=new Map<string,{device:HADevice;sourceIndex:number}>();
  for(const [sourceIndex,s] of sources.entries()){
    if(s.role==='wlan')continue;
    const root=reg.devices.get(s.device_id);
    for(const d of [...(root?[root]:[]),...reg.linked(s.device_id)]){
      if(!found.has(d.id)&&!d.disabled_by&&reg.entries(d.id,domain).some(e=>domainOf(e)==='device_tracker')){
        found.set(d.id,{device:d,sourceIndex});
      }
    }
  }
  return [...found.values()];
}
class AdapterContext {
  readonly entries:Entity[];
  constructor(readonly reg:Registry,readonly device:HADevice,readonly source:IntegrationSource,
    readonly config:DeviceConfig,readonly out:Contribution){
    this.entries=reg.entries(device.id,source.integration);
  }
  warn(message:string){this.out.warnings.push(`${this.source.integration}: ${message}`);}
  one(label:string,matches:Entity[],optional=false){
    const active=matches.filter(e=>!e.disabled_by);
    if(active.length===1)return active[0];
    if(active.length>1)this.warn(`${label}: ambiguous (${active.map(e=>e.entity_id).join(', ')})`);
    else if(matches.length)this.warn(`${label}: disabled`);
    else if(!optional)this.warn(`${label}: missing`);
  }
  key(key:string,domain='sensor',optional=false){
    return this.one(key,this.entries.filter(e=>domainOf(e)===domain && keyOf(e)===key),optional);
  }
  pick(domain:string,optional=false){
    const id=this.source.entity && this.reg.bind(this.source.entity).entity;
    return this.one(domain,this.entries.filter(e=>domainOf(e)===domain && (id===undefined||e.entity_id===id)),optional);
  }
  read(e?:Entity,attribute?:string){
    if(!e)return;
    return value({entity:e.entity_id,attribute},this.reg.ha.states);
  }
  metric(key:string,label:string,e?:Entity,format?:DefaultMetric['format'],attribute?:string){
    if(e)this.out.metrics.push({key,label,entity:e.entity_id,format,attribute});
  }
}
export type Adapter=(context:AdapterContext)=>void;
export const adapters:Record<Domain,Adapter>={
  overkiz(c){
    const children=c.reg.children(c.device.id,'overkiz');
    const shutters=children.filter(child=>{
      const covers=c.reg.entries(child.id,'overkiz').filter(e=>domainOf(e)==='cover');
      for(const cover of covers)c.out.dependencies.add(cover.entity_id);
      return /roller[ _-]?shutter/i.test(child.model??'')||covers.some(e=>
        (c.reg.ha.states[e.entity_id]?.attributes.device_class??e.device_class??e.original_device_class)==='shutter');
    });
    if(children.length){
      const language=c.reg.ha.language??c.reg.ha.locale?.language;
      c.out.metrics.push({key:'tahoma.shutters',entity:'',label:language?.startsWith('de')?'Rollläden':'Shutters',
        literal:String(shutters.length)});
    }
  },
  portainer(c){
    const type=dockerType(c.reg,c.device);
    if(!type){c.warn('select an endpoint, stack or container');return;}
    const running=automatic(c.read(c.key('status','binary_sensor',true)));
    if(type==='docker-container'){
      const state=c.read(c.key('container_state','sensor',true))?.toLowerCase();
      const health=c.read(c.key('container_health_state','sensor',true));
      const restarting=state==='restarting';
      c.out.status=restarting?true:state&&['created','exited','dead','paused','removing'].includes(state)?
        false:automatic(state)??running;
      c.out.running=restarting?false:c.out.status;
      if(restarting||health==='unhealthy')c.out.warning=true;
      c.metric('docker.memory','RAM',c.key('memory_usage_percentage','sensor',true),'percent');
      return;
    }
    // A Docker endpoint may run inside a VM with its own power state.
    if(!c.config.sources.some(s=>s.integration==='proxmoxve'))c.out.status=running;
    if(type==='docker-stack'){
      c.metric('docker.containers','Containers',c.key('stack_containers_count','sensor',true));
    }else{
      c.metric('docker.running','Running',c.key('containers_running','sensor',true));
      c.metric('docker.containers','Containers',c.key('containers_count','sensor',true));
    }
  },
  fritz(c){
    const tracker=c.pick('device_tracker',c.config.type==='router');
    if(tracker)c.out.fritz=tracker.entity_id;
    // FRITZ!Box Tools registers tracked clients with name=device.hostname.
    // A user-assigned registry alias is only a display name.
    const original=c.device.name?.trim();
    if(original&&(c.device.model==='FRITZ!Box Tracked device'||(tracker&&
      !c.reg.entries(c.device.id).some(e=>e.platform&&e.platform!=='fritz'))))c.out.hostname=original;
    if(c.config.type!=='router')return;
    c.out.internet=automatic(c.read(c.key('is_connected','binary_sensor')));
    c.metric('router.link','DSL',c.key('is_linked','binary_sensor',true));
    c.out.external=c.read(c.key('external_ip'));
    const down=c.key('kb_s_received'),up=c.key('kb_s_sent');
    if(down)c.out.download={entity:down.entity_id};
    if(up)c.out.upload={entity:up.entity_id};
    c.metric('router.uptime','Uptime',c.key('connection_uptime'),'duration');
    if(c.device.configuration_url){
      try{
        const host=new URL(c.device.configuration_url).hostname;
        if(/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)&&/^[\d.]+$/.test(host))c.out.localIp=host;
        else if(/^[a-z][\w.-]*$/i.test(host))c.out.hostname=host;
      }catch{c.warn('invalid configuration URL');}
    }
  },
  nut(c){
    const state=c.read(c.key('ups_status','sensor',true))??c.read(c.key('ups_status_display'));
    const status=upsStatus(state);
    if(status==='warning')c.out.warning=true;
    c.out.status=status==='unknown'?undefined:status!=='offline';
    c.metric('ups.self_test','Self-test',c.key('ups_test_result'));
    c.metric('ups.battery_charge','Battery',c.key('battery_charge'),'percent');
    c.metric('ups.runtime','Runtime',c.key('battery_runtime'),'minutes');
  },
  proxmoxve(c){
    c.out.status=automatic(c.read(c.key('status','binary_sensor')));
    if(!childType(c.device) && !['vm','container'].includes(c.config.type)){
      c.metric('node.cpu','CPU',c.key('node_cpu'),'percent');
      c.metric('node.memory','RAM',c.key('node_memory_percentage'),'percent');
    }
  },
  unifi(c){
    const wlan=c.entries.some(e=>keyOf(e)==='wlan_clients');
    if(c.source.role==='wlan'||(wlan && c.source.role!=='tracker')){
      const clients=c.key('wlan_clients');
      if(clients)c.out.metrics.push({entity:clients.entity_id,key:'wlan.name',label:'WLAN',literal:c.device.name||deviceName(c.device)});
      c.metric('wlan.clients','Clients',clients);return;
    }
    const tracker=c.pick('device_tracker',c.config.type==='access-point');
    if(tracker)c.out.unifi=tracker.entity_id;
    if(c.config.type==='access-point'){
      c.out.status=automatic(c.read(c.key('device_state')));
      c.metric('ap.clients','Clients',c.key('device_clients'));
      c.out.mac=normalizeMac(c.read(tracker,'mac'))??normalizeMac(c.device.connections?.find(([k])=>k==='mac')?.[1]);
    }
  },
  reolink(c){
    const binary=c.entries.filter(e=>domainOf(e)==='binary_sensor');
    const motion=binary.filter(e=>keyOf(e)==='motion'||e.unique_id?.endsWith('_motion'));
    const fallback=binary.filter(e=>(c.reg.ha.states[e.entity_id]?.attributes.device_class??e.device_class)==='motion');
    c.metric('camera.motion','Motion',c.one('motion',motion.length?motion:fallback),'motion');
    c.out.suggested=hasWifi(c.entries)?'wlan':'poe';
    const connectivity=c.one('connectivity',c.entries.filter(e=>domainOf(e)==='binary_sensor' &&
      c.reg.ha.states[e.entity_id]?.attributes.device_class==='connectivity'),true);
    c.out.status=automatic(c.read(connectivity));
  },
  asustor(c){
    const children=c.reg.children(c.device.id,'asustor');
    const items=[...c.entries,...children.flatMap(d=>c.reg.entries(d.id,'asustor'))];
    for(const [key,label] of [['volume_free','Free'],['volume_status','Volume'],['disk_status','HDD']]){
      const matches=items.filter(e=>keyOf(e)===key && domainOf(e)==='sensor');
      if(!matches.length&&key!=='disk_status')c.warn(`${key}: missing`);
      matches.forEach((e,i)=>{
        if(e.disabled_by){if(key!=='disk_status')c.warn(`${e.entity_id}: disabled`);return;}
        c.out.dependencies.add(e.entity_id);
        if(key!=='volume_free'&&/\b(degraded|failed|failing|failure|error|critical|faulty|unhealthy|abnormal|crashed)\b/i.test(c.read(e)??''))c.out.warning=true;
        const metric=`nas.${key}.${stable(e)}`;
        if(key!=='disk_status'||c.config.metrics.overrides[metric])c.metric(metric,matches.length>1?`${label} ${i+1}`:label,e,key==='volume_free'?'gb':undefined);
      });
    }
  },
  alexa_devices(c){
    const player=c.pick('media_player');
    c.metric('speaker.playback','Playback',player);
    c.metric('speaker.volume','Volume',player,'volume','volume_level');
  },
  technitiumdns(c){
    for(const key of ['queries','refused']){
      const entity=c.one(key,c.entries.filter(e=>domainOf(e)==='sensor' &&
        (keyOf(e)===key || e.unique_id?.startsWith(`technitiumdns_dns_stats_${key}_`))));
      c.metric('dns.'+key,key==='queries'?'Queries':'Refused',entity);
    }
  },
  hassio(c){
    const entity=c.pick('update');
    c.metric('ha.version','Core',entity,undefined,'installed_version');
  },
  omv(c){
    const options=drives(c.reg,c.device.id);
    const selection=c.source.drive_id?options.find(d=>d.id===c.source.drive_id):options.length===1?options[0]:undefined;
    if(!selection){c.warn(options.length?'select a drive':'no connected drive with free percentage');return;}
    const entries=c.reg.entries(selection.id,'omv').filter(e=>!e.disabled_by&&domainOf(e)==='sensor');
    const filesystems=entries.filter(e=>keyOf(e)==='filesystem_free_percent');
    const optionsFree=filesystems.length?filesystems:entries.filter(e=>keyOf(e)==='disk_free_percent');
    if(optionsFree.length>1){
      c.out.omvChoices=optionsFree.map(e=>e.entity_id);
      const selected=c.config.metrics.overrides['omv.free'];
      if(selected?.entity){
        const id=c.reg.bind({...selected,entity:selected.entity}).entity;
        c.metric('omv.free','Free',optionsFree.find(e=>e.entity_id===id),'percent');
        return;
      }
    }
    const e=c.one('free percentage',optionsFree);
    c.metric('omv.free','Free',e,'percent');
  },
  mobile_app(c){
    const tracker=c.pick('device_tracker');
    if(tracker)c.out.mobile=tracker.entity_id;
    const sensor=(...keys:string[])=>{
      const matches=c.entries.filter(e=>!e.disabled_by&&['sensor','binary_sensor'].includes(domainOf(e))&&
        keys.some(k=>keyOf(e)===k||e.unique_id===k||e.unique_id?.endsWith('_'+k)&&
          !(k==='network_type'&&e.unique_id.endsWith('_data_network_type'))));
      return c.one(keys[0],matches,true);
    };
    c.out.network=c.read(sensor('connection_type','network_type'));
    const radio=c.read(sensor('mobile_data_type','cellular_technology','sim_1_cellular_technology',
      'sim_2_cellular_technology','sim_1_data_network_type','sim_2_data_network_type'));
    if(radio&&/^(?:NR(?:_NSA|_SA| \(New Radio\) 5G)?|5G|LTE\+?|[234]G|EDGE|HSPA\+?|UMTS|GPRS)$/i.test(radio)){
      c.out.cellular=/^NR/i.test(radio)?'5G':radio.toUpperCase();
    }
    const level=sensor('battery_level')??c.one('battery',c.entries.filter(e=>!e.disabled_by&&domainOf(e)==='sensor'&&
      (e.device_class??e.original_device_class??c.read(e,'device_class'))==='battery'),true);
    const battery=Number(c.read(level));
    if(battery>=0&&battery<=100)c.out.battery=Math.round(battery);
    const state=c.read(sensor('battery_state','battery_status'))?.toLowerCase();
    c.out.charging=automatic(c.read(sensor('is_charging')))??(state==='charging'?true:
      state==='discharging'||state==='not_charging'?false:undefined);
  }
};

const preferredName:Record<string,Domain>={
  tahoma:'overkiz',
  docker:'portainer','docker-stack':'portainer','docker-container':'portainer',
  router:'fritz',switch:'fritz',desktop:'fritz',laptop:'fritz','access-point':'unifi',
  speaker:'alexa_devices',camera:'reolink',doorbell:'reolink',ups:'nut',nas:'asustor',
  server:'proxmoxve',vm:'proxmoxve',container:'proxmoxve',service:'proxmoxve',phone:'mobile_app'
};
export function discover(config:DeviceConfig,reg:Registry):Contribution {
  const out:Contribution={metrics:[],warnings:[],links:[],dependencies:new Set()};
  const sources=[...config.sources];
  if(config.scope!=='global'&&config.auto_links&&sources.length){
    for(const integration of ['fritz','unifi'] as const){
      if(integration==='unifi'&&(config.type==='desktop'||sources.some(s=>s.integration==='reolink'&&
        !hasWifi(reg.entries(s.device_id,'reolink')))))continue;
      if(sources.some(s=>s.integration===integration && s.role!=='wlan'))continue;
      const candidates=linkedTrackers(reg,sources,integration);
      if(candidates.length>1)out.warnings.push(`${integration}: select a linked tracker (${candidates.map(x=>deviceName(x.device)).join(', ')})`);
      else if(candidates.length===1){
        const {device,sourceIndex}=candidates[0];
        const active=reg.entries(device.id,integration).filter(e=>!e.disabled_by&&domainOf(e)==='device_tracker');
        if(active.length!==1){
          out.warnings.push(`${integration}: device_tracker: ${active.length?'ambiguous':'disabled'} (${deviceName(device)})`);
          continue;
        }
        // A second tracker may have been discovered through the first one.
        const origin=out.links[sourceIndex-config.sources.length]?.sourceIndex??sourceIndex;
        out.links.push({integration,device,sourceIndex:origin});
        sources.push({integration,device_id:device.id,role:'tracker'});
      }
    }
  }
  // Imported WLAN clients may have an application source before a type is chosen.
  const priority=[preferredName[config.type],'alexa_devices','reolink','nut','asustor','proxmoxve',
    'mobile_app','technitiumdns','omv','hassio','portainer','overkiz','fritz','unifi'];
  let nameRank=Infinity;
  for(const s of sources){
    const d=reg.devices.get(s.device_id);
    if(!d || d.disabled_by || !compatible(reg,d,s.integration)){
      out.warnings.push(`${s.integration}: ${d?.disabled_by?'disabled':'missing or incompatible device'} (${s.device_id})`);continue;
    }
    const rank=priority.indexOf(s.integration),name=d.name_by_user?.trim()||d.name?.trim();
    if(name&&rank<nameRank&&s.role!=='wlan'&&!(s.integration==='unifi'&&!s.role&&
      reg.entries(d.id,'unifi').some(e=>keyOf(e)==='wlan_clients'))){
      out.name=name;nameRank=rank;
    }
    const ctx=new AdapterContext(reg,d,s,config,out);
    for(const entry of ctx.entries){
      out.dependencies.add(entry.entity_id);
      if(domainOf(entry)!=='update'||entry.disabled_by||s.role==='wlan')continue;
      const state=reg.ha.states[entry.entity_id];
      const progress=state?.attributes.in_progress;
      if(state&&!['unknown','unavailable'].includes(state.state)&&(progress===true||
        typeof progress==='number'&&progress>=0&&progress<100))out.warning=true;
    }
    adapters[s.integration](ctx);
    if(s.role!=='wlan')out.mac??=normalizeMac(d.connections?.find(([k])=>k==='mac')?.[1]);
  }
  for(const metric of out.metrics)if(metric.entity)out.dependencies.add(metric.entity);
  return out;
}
