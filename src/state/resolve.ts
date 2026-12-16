import {discover} from '../adapters/index.js';
import {normalizeMac,type Traffic,type RateSource,type Connection} from '../config/building.js';
import type {CardConfig,DeviceConfig} from '../config/card.js';
import type {Mapping,Source} from '../config/shared.js';
import {Registry} from '../registry.js';
import {readings} from './metrics.js';
import {automatic,mapped,statusOf,upsStatus,value,type Status} from './values.js';
import {bandText,rate} from './telemetry.js';
import type {LastWlan} from './wlan.js';

function resolveDevice(d:DeviceConfig,reg:Registry,link:Connection|undefined,zones:Map<string,string>,
  now:number,timeout:number,previous?:LastWlan){
  const out=discover(d,reg),o=d.overrides,states=reg.ha.states;
  const read=(s?:Source)=>s?value(reg.bind(s),states):undefined;
  const status=(s:Mapping)=>mapped(reg.bind(s),states);
  const attr=(entity?:string,attribute?:string)=>entity?value({entity,attribute},states):undefined;
  const network=(key:string)=>attr(out.fritz,key)??attr(out.unifi,key);
  const ip=o.ip??(o.ip_entity?read(o.ip_entity):network('ip')??out.localIp);
  const candidates=d.scope==='global'?d.sources.filter(s=>!['fritz','unifi'].includes(s.integration))
    .flatMap(s=>reg.entries(s.device_id,s.integration).flatMap(e=>[attr(e.entity_id,'hostname'),attr(e.entity_id,'host_name')])):
    [attr(out.fritz,'host_name'),attr(out.fritz,'hostname'),out.hostname];
  const identityHostname=candidates.find(name=>
    name&&/^[\p{L}\p{N}_][\p{L}\p{N}_.-]*$/u.test(name)&&!ipv4(name)&&!/^(unknown|unavailable)$/i.test(name));
  const hostname=o.hostname??(o.hostname_entity?read(o.hostname_entity):identityHostname??attr(out.fritz,'host_name')??attr(out.unifi,'host_name'));
  const automaticName=out.name??hostname;
  const mac=o.mac??(o.mac_entity?normalizeMac(read(o.mac_entity)):normalizeMac(network('mac'))??out.mac);
  const wlanEvidence=attr(out.unifi,'ap_mac')||attr(out.unifi,'essid')||o.ap_entity||out.suggested==='wlan';
  const autoPlace=d.type==='speaker'||d.type==='phone'||out.suggested==='wlan'||
    (['client','laptop'].includes(d.type)&&!!(wlanEvidence||previous||d.sources.some(s=>s.integration==='alexa_devices')));
  if(!d.local&&d.scope!=='global'&&d.auto_place&&!d.parent&&autoPlace){
    d={...d,local:{connection:'wlan',placement:'automatic',ap_map:{}}};
  }
  const wireless=d.scope!=='global'&&d.type!=='desktop'&&(d.local?.connection?d.local.connection==='wlan':
    !!(link||d.local?.ap||d.local?.placement==='automatic'||(out.suggested!=='poe'&&wlanEvidence)));
  const fritz=automatic(attr(out.fritz)),unifi=automatic(attr(out.unifi));
  const last=attr(out.fritz,'last_time_reachable');
  const expiry=fritz===true&&last&&!o.network_status?Date.parse(last)+timeout*1000:NaN;
  const fritzOffline=!o.network_status&&(expiry<=now||fritz===false);
  const networkOnline=o.network_status?status(o.network_status):fritzOffline?false:
    wireless?unifi??fritz:fritz??unifi;
  const location=attr(out.mobile);
  const home=o.presence?status(o.presence):location?location==='home':undefined;
  // Only expose a registered HA zone, never arbitrary location text or GPS attributes.
  const zone=home===false&&location&&location!=='not_home'&&location!=='home'?zones.get(location.toLowerCase()):undefined;
  const mobile=d.global?.placement==='mobile'||['phone','laptop'].includes(d.type)||!!out.mobile;
  const operational=d.sources.some(s=>s.integration==='proxmoxve'||s.integration==='nut');
  let internet=o.internet?status(o.internet):out.internet;
  const manual=read(o.status);
  const ups=d.type==='ups'&&o.status?.automatic?upsStatus(manual):undefined;
  const manualWarning=!!manual&&!!o.status?.warning?.includes(manual);
  let online=o.status?status(o.status):operational?out.status:out.status??(mobile&&networkOnline===false?undefined:networkOnline);
  if(ups&&ups!=='unknown')online=(ups!=='offline')!==!!o.status?.invert;
  if(manualWarning)online=true;
  if(!o.status&&!mobile&&fritzOffline)online=false;
  if(d.type==='router'){
    if(!o.status&&internet!==undefined&&!fritzOffline)online=internet||networkOnline!==false;
    if(online===false)internet=false;
  }
  const warning=manualWarning||ups==='warning'||out.warning||(d.type==='router'&&online&&internet===false);
  if(warning&&online===undefined&&!o.status)online=true;
  const displayStatus:Status=warning&&online?'warning':statusOf(online);
  const current=d.scope==='global'?undefined:o.ap_entity?read(o.ap_entity):attr(out.unifi,'ap_mac');
  const apKey=normalizeMac(current)??current;
  const ap=wireless?d.local?.ap??link?.source??(apKey&&d.local && Object.hasOwn(d.local.ap_map,apKey)?d.local.ap_map[apKey]:undefined):undefined;
  const radio=bandText(attr(out.unifi,'radio'));
  const german=(reg.ha.language??reg.ha.locale?.language)?.startsWith('de');
  const band=wireless&&d.type!=='access-point'&&d.metrics.automatic&&!d.metrics.exclude.includes('wifi.band')&&!d.metrics.overrides['wifi.band']
    ?{text:(german?radio?.replace('.',','):radio)??'',
      offline:networkOnline===false||displayStatus==='offline'}:undefined;
  // Keep explicit legacy metric overrides, but don't duplicate the automatic footer.
  if(wireless&&out.unifi&&radio&&d.metrics.overrides['wifi.band']){
    out.metrics.push({key:'wifi.band',entity:out.unifi,attribute:'radio',label:'Band',literal:radio});
  }
  if(d.type==='television'&&d.media_player){
    const {entity,volume,title}=reg.bind(d.media_player);
    const state=attr(entity);
    if(state&&!['off','standby','turning_off'].includes(state)){
      const source=attr(entity,'source')?'source':'app_name';
      if(attr(entity,source))out.metrics.push({key:'tv.source',entity,attribute:source,label:german?'Quelle':'Source'});
      if(volume&&attr(entity,'volume_level'))out.metrics.push({key:'tv.volume',entity,attribute:'volume_level',
        label:german?'Lautstärke':'Volume',format:'volume'});
      if(title&&attr(entity,'media_title'))out.metrics.push({key:'tv.title',entity,attribute:'media_title',label:german?'Titel':'Title'});
    }
  }
  const metrics=readings(d.metrics,out,reg);
  const origin=(field:string,staticValue?:string,manual?:Source)=>{
    if(staticValue)return 'Manual';
    if(manual)return reg.bind(manual).entity;
    if(attr(out.fritz,field))return out.fritz;
    if(attr(out.unifi,field))return out.unifi;
    return 'Registry';
  };
  const origins={ip:origin('ip',o.ip,o.ip_entity),hostname:origin('host_name',o.hostname,o.hostname_entity),mac:origin('mac',o.mac,o.mac_entity)};
  for(const [key,s] of Object.entries(o)){
    if(s&&typeof s==='object'&&'entity' in s&&!read(s))out.warnings.push(`${key}: ${s.entity} unavailable`);
  }
  return {config:d,id:d.id,type:d.type,icon:d.icon,name:d.name??automaticName??d.id,automaticName,identityHostname,hostname,mac,ip,address:ip,domain:o.domain,
    online,running:o.status?online:out.running,status:displayStatus,home,zone,networkOnline,network:o.network?read(o.network):out.network,wireless,
    ap,apKey,band,observedAp:false,origins,parent:d.local?.group??d.parent,floor:d.local?.floor,readings:metrics,out,
    expiresAt:expiry>now?expiry:undefined,
    internet,external:o.external_ip??(o.external_ip_entity?read(o.external_ip_entity):out.external),
    download:o.download??out.download,upload:o.upload??out.upload};
}
export type LiveDevice=ReturnType<typeof resolveDevice>;
export function zoneLabel(d:LiveDevice,t:(key:string)=>string){
  return `${t('Zone')}: ${d.home===undefined?t('Unknown'):d.home?t('home'):d.zone??t('Away')}`;
}
function ipv4(address:string){
  const parts=address.split('.');
  if(parts.length===4&&parts.every(p=>/^\d{1,3}$/.test(p)&&Number(p)<256))return parts.reduce((v,p)=>v*256+Number(p),0);
}
export function resolve(config:CardConfig,reg:Registry,history:ReadonlyMap<string,LastWlan>=new Map()){
  const l=config.local,states=reg.ha.states;
  const dependencies=new Set<string>();
  if(config.devices.some(d=>d.scope!=='global'&&d.sources.length&&d.auto_links))for(const e of reg.entities.values()){
    if(e.entity_id.startsWith('device_tracker.')&&['unifi','fritz'].includes(e.platform??''))dependencies.add(e.entity_id);
  }
  function collect(x:unknown){
    if(!x||typeof x!=='object')return;
    if('entity' in x&&typeof x.entity==='string')dependencies.add(reg.bind(x as Source).entity);
    Object.values(x).forEach(collect);
  }
  collect(config);
  const zones=new Map<string,string>();
  if(config.devices.some(d=>d.sources.some(s=>s.integration==='mobile_app'))){
    for(const id of Object.keys(states)){
      if(!id.startsWith('zone.')||id==='zone.home')continue;
      dependencies.add(id);
      const name=states[id]?.attributes.friendly_name;
      const label=typeof name==='string'&&name.trim()?name.trim():id.slice(5);
      for(const key of [id,id.slice(5),label])zones.set(key.toLowerCase(),label);
    }
  }
  const now=Date.now();
  const inventory=config.devices.map(d=>resolveDevice(d,reg,l.connections.find(c=>c.type==='wlan'&&c.target===d.id),
    zones,now,config.fritzTimeout,history.get(d.id)));
  let nextExpiry=Infinity;
  const byId=new Map(inventory.map(d=>[d.id,d]));
  // Flatten legacy Portainer imports in the view, retaining their original YAML and IDs.
  const legacy=new Set(inventory.filter(d=>d.type==='docker-stack'&&d.config.local&&d.config.parent).map(d=>d.id));
  const local=inventory.filter(d=>d.config.local&&!legacy.has(d.id)).map(d=>{
    let parent=d.parent;
    while(parent&&legacy.has(parent))parent=byId.get(parent)!.config.parent;
    return parent===d.parent?d:{...d,parent};
  });
  const aps=local.filter(d=>d.type==='access-point');
  const connections=l.connections.filter(c=>c.type!=='wlan'||byId.get(c.target)?.type!=='desktop');
  const [base,bits]=l.subnet?.split('/')??[];
  const subnet=base&&ipv4(base);
  for(const d of inventory){
    if(d.expiresAt)nextExpiry=Math.min(nextExpiry,d.expiresAt);
    d.out.dependencies.forEach(id=>dependencies.add(id));
    if(!d.config.local||legacy.has(d.id))continue;
    if(d.ip&&local.some(x=>x!==d&&x.ip===d.ip))d.out.warnings.push('Duplicate IP');
    const ip=d.ip&&ipv4(d.ip);
    if(typeof subnet==='number'&&typeof ip==='number'&&Number(bits)>0&&Number(bits)<=32&&
      (ip>>>(32-Number(bits)))!==(subnet>>>(32-Number(bits))))d.out.warnings.push('Outside subnet');
    const group=l.groups.find(g=>g.id===d.parent);
    if(group)d.floor=group.floor;
    if(!d.wireless)continue;
    if(!d.ap&&d.apKey){
      const matches=aps.filter(a=>[a.mac,...a.config.overrides.macs].includes(d.apKey));
      if(matches.length===1)d.ap=matches[0].id;
      else if(matches.length>1)d.out.warnings.push('Ambiguous AP');
    }
  }
  for(const d of local){
    if(!d.wireless)continue;
    const previous=history.get(d.id);
    if(d.config.local?.placement==='automatic'){
      d.observedAp=!!d.ap&&!!d.apKey;
      if(!d.ap&&previous&&(d.networkOnline!==true||!d.apKey)){
        d.ap=aps.find(a=>a.id===previous.ap)?.id;
        if(!d.ap&&l.floors.some(f=>f.id===previous.floor))d.floor=previous.floor;
      }
      if(d.ap)d.floor=byId.get(d.ap)?.floor??d.floor;
      if(!d.address&&d.networkOnline!==true&&!d.config.overrides.ip_entity)d.address=previous?.ip;
    }
    if(d.ap&&!connections.some(c=>c.type==='wlan'&&c.target===d.id))connections.push({source:d.ap,target:d.id,type:'wlan'});
    if(!d.ap)d.out.warnings.push('Unresolved AP');
  }
  const hidden=new Set(local.filter(d=>d.wireless&&!config.offline&&(d.networkOnline??d.online)===false).map(d=>d.id));
  for(const d of local){
    let node=d;
    while(node.config.parent){
      node=byId.get(node.config.parent)!;
      if(hidden.has(node.id))hidden.add(d.id);
    }
    d.floor=node.floor;
  }
  const devices=local.filter(d=>!hidden.has(d.id));
  const counts={online:local.filter(d=>d.online===true).length,offline:local.filter(d=>d.online===false).length,
    aps:aps.length,wlan:local.filter(d=>d.wireless).length,lan:local.filter(d=>!d.wireless&&!d.config.parent).length};
  function measure(source?:RateSource){
    const s=source&&reg.bind(source);
    return rate(s,value(s,states),s&&states[s.entity]?.attributes.unit_of_measurement);
  }
  const rates=(t:Traffic)=>({download:measure(t.download),upload:measure(t.upload)});
  const router=l.wan?byId.get(l.wan.source):undefined;
  const wan=l.wan&&{...l.wan,download:router?.download,upload:router?.upload};
  const visible=new Set(devices.map(d=>d.id));
  return {...l,config,reg,dependencies,inventory,byId,devices,nextExpiry,counts,router,wan,wanOnline:router?.internet,wanRates:wan&&rates(wan),
    connections:connections.filter(c=>visible.has(c.source)&&visible.has(c.target)),traffic:new Map(connections.map(c=>[c,rates(c)]))};
}
export type Resolved=ReturnType<typeof resolve>;

// A single deadline per card replaces polling and is rescheduled on fresh HA data.
export class ReachabilityTimer {
  private timer?:number;
  constructor(private refresh:()=>void){}
  schedule(deadline=Infinity){
    window.clearTimeout(this.timer);
    if(Number.isFinite(deadline))this.timer=window.setTimeout(this.refresh,Math.min(2147483647,Math.max(0,deadline-Date.now())));
  }
}
