import {bindings,fail,flag,list,object,optional,text,unique,type Mapping,type Source} from './shared.js';
import {columnLimits,counters,deviceWidths,normalizeMac,type Building,type Connection,type RateSource} from './building.js';

export const integrations={
  fritz:'FRITZ!Box Tools',nut:'Network UPS Tools',proxmoxve:'Proxmox VE',unifi:'UniFi Network',
  reolink:'Reolink',asustor:'ASUSTOR',alexa_devices:'Alexa Devices',technitiumdns:'Technitium DNS',
  hassio:'Home Assistant Core',omv:'OpenMediaVault',mobile_app:'Mobile App',portainer:'Portainer',
  overkiz:'Overkiz'
};
export type Domain=keyof typeof integrations;
export interface IntegrationSource {integration:Domain; device_id:string;drive_id?:string;role?:'wlan'|'tracker';entity?:Source}
export interface Metric extends Source {label?:string;unit?:string}
export interface Metrics {automatic:boolean;exclude:string[];overrides:Record<string,Partial<Metric>>;custom:Metric[]}
export interface DeviceConfig {
  media_player?:Source & {volume:boolean;title:boolean};
  id_mode?:'manual'|'generated';manual_name?:boolean;
  auto_place:boolean;
  scope:'local'|'global'|'both';
  id:string;type:string;name?:string;icon?:string;parent?:string;sources:IntegrationSource[];metrics:Metrics;auto_links:boolean;
  local?:{floor?:string;group?:string;placement:'fixed'|'automatic'|'parent';connection?:'lan'|'wlan';ap?:string;ap_map:Record<string,string>};
  global?:{placement:'home'|'mobile'|'server'|'location'|'parent';parent?:string;subnet?:string;summary:string[];
    containers?:Source & {name_key:string;domain_key?:string}};
  overrides:{
    ip?:string;mac?:string;macs:string[];hostname?:string;domain?:string;external_ip?:string;
    status?:Mapping;internet?:Mapping;presence?:Mapping;network_status?:Mapping;
    ip_entity?:Source;hostname_entity?:Source;mac_entity?:Source;ap_entity?:Source;external_ip_entity?:Source;network?:Source;
    download?:RateSource;upload?:RateSource;
  };
}
export const defaultColors={lan:'#3788d8',poe:'#facc15',wlan:'#8995a5',wan:'#d97706',online:'#42e58b',offline:'#ff6363',unknown:'#8995a5'};
export const fontScaleRange={min:80,max:150,step:5,initial:100};
export const fritzTimeoutRange={min:30,max:300,initial:60};
export interface CardConfig {
  fritzTimeout:number;
  fontScale:number;
  devices:DeviceConfig[];local:Building;
  global:{name:string;home:{enabled:boolean;name:string};connections:{source:string;target:string;name:string;status?:Mapping}[]};
  defaultView:'local'|'table'|'global';animations:boolean;offline:boolean;colors:Partial<typeof defaultColors>;
}
function fields(input:unknown,path:string,keys:string) {
  const obj=object(input,path);
  for(const key of Object.keys(obj)) if(!keys.split(' ').includes(key)) fail(`${path}.${key}`,'unsupported property');
  return obj;
}
function choice<T extends string>(input:unknown,path:string,values:readonly T[]):T {
  const v=text(input,path);
  return values.find(x=>x===v) ?? fail(path,`expected ${values.join(', ')}`);
}
function strings(v:unknown,path:string){return list(v??[],path).map(x=>text(x,path));}
function mac(v:unknown,path:string){return normalizeMac(v)??fail(path,'invalid MAC address');}
const sourceKeys='entity attribute registry_id';
function ref(v:unknown,path:string):Source {
  if(typeof v!=='string') fields(v,path,sourceKeys);
  return bindings().source(v,path);
}
function status(v:unknown,path:string){
  if(v!==undefined && typeof v!=='string') fields(v,path,sourceKeys+' online offline invert'+(path.endsWith('.overrides.status')?' warning':''));
  return bindings().mapping(v,path);
}
function rate(v:unknown,path:string):RateSource|undefined {
  if(v===undefined)return;
  if(typeof v==='string')return ref(v,path);
  const obj=fields(v,path,sourceKeys+' unit');
  return {...bindings().source(obj,path),unit:optional(obj.unit,path+'.unit')};
}
function metrics(input:unknown,path:string):Metrics {
  const m=fields(input??{},path,'automatic exclude overrides custom');
  const parse=(v:unknown,p:string,partial=false)=>{
    const obj=typeof v==='string'?{entity:v}:fields(v,p,sourceKeys+' label unit');
    const binding=partial && !obj.entity ? {attribute:optional(obj.attribute,p+'.attribute')} : bindings().source(obj,p);
    if(obj.registry_id && !obj.entity)fail(p,'registry_id requires entity');
    return Object.fromEntries(Object.entries({...binding,label:optional(obj.label,p+'.label'),unit:optional(obj.unit,p+'.unit')}).filter(([,x])=>x!==undefined));
  };
  return {automatic:flag(m.automatic,path+'.automatic',true),exclude:strings(m.exclude,path+'.exclude'),
    overrides:Object.fromEntries(Object.entries(object(m.overrides??{},path+'.overrides')).map(([k,v])=>[k,parse(v,path+'.'+k,true)])),
    custom:list(m.custom??[],path+'.custom').map((v,i)=>parse(v,`${path}.custom[${i}]`) as unknown as Metric)};
}
function device(raw:unknown,i:number):DeviceConfig {
  const p=`devices[${i}]`,d=fields(raw,p,'id id_mode name manual_name type icon parent sources media_player auto_links auto_place overrides metrics local global scope');
  const scope=choice(d.scope??(d.global?d.local?'both':'global':'local'),p+'.scope',['local','global','both'] as const);
  if(scope==='local'&&d.global!==undefined||scope==='global'&&d.local!==undefined)fail(p+'.scope','placement outside device scope');
  const o=fields(d.overrides??{},p+'.overrides','ip mac macs hostname domain status internet presence network_status ip_entity hostname_entity mac_entity ap_entity external_ip external_ip_entity network download upload');
  const opt=(key:string)=>optional(o[key],`${p}.overrides.${key}`);
  const source=(key:string)=>o[key]===undefined?undefined:ref(o[key],`${p}.overrides.${key}`);
  const m=(key:string)=>status(o[key],`${p}.overrides.${key}`);
  const sources=list(d.sources??[],p+'.sources').map((raw,j):IntegrationSource=>{
    const path=`${p}.sources[${j}]`,s=fields(raw,path,'integration device_id drive_id role entity');
    const integration=choice(s.integration,path+'.integration',Object.keys(integrations) as Domain[]);
    if(s.drive_id && integration!=='omv')fail(path,'drive_id requires omv');
    if(s.role && integration!=='unifi')fail(path,'role requires unifi');
    if(s.entity!==undefined&&(!['unifi','mobile_app','alexa_devices','hassio','fritz'].includes(integration)||s.role==='wlan'))
      fail(path,'entity only selects a tracker, media player or Core update');
    if(s.entity&&typeof s.entity==='object')fields(s.entity,path+'.entity','entity registry_id');
    return {integration,device_id:text(s.device_id,path+'.device_id'),drive_id:optional(s.drive_id,path+'.drive_id'),
      entity:s.entity===undefined?undefined:ref(s.entity,path+'.entity'),
      role:s.role===undefined?undefined:choice(s.role,path+'.role',['wlan','tracker'] as const)};
  });
  unique(sources.map(s=>`${s.integration}:${s.role??'primary'}`),p+'.sources');
  const result:DeviceConfig={scope,id:text(d.id,p+'.id'),auto_place:flag(d.auto_place,p+'.auto_place',true),auto_links:flag(d.auto_links,p+'.auto_links',true),name:optional(d.name,p+'.name'),icon:optional(d.icon,p+'.icon'),
    id_mode:d.id_mode===undefined?undefined:choice(d.id_mode,p+'.id_mode',['manual','generated'] as const),
    manual_name:flag(d.manual_name,p+'.manual_name',false),
    type:text(d.type,p+'.type'),parent:optional(d.parent,p+'.parent'),sources,metrics:metrics(d.metrics,p+'.metrics'),
    overrides:{ip:opt('ip'),mac:o.mac===undefined?undefined:mac(o.mac,p+'.mac'),macs:strings(o.macs,p+'.macs').map(v=>mac(v,p+'.macs')),
      hostname:opt('hostname'),domain:opt('domain'),status:m('status'),internet:m('internet'),presence:m('presence'),network_status:m('network_status'),
      ip_entity:source('ip_entity'),hostname_entity:source('hostname_entity'),mac_entity:source('mac_entity'),ap_entity:source('ap_entity'),external_ip:opt('external_ip'),
      external_ip_entity:source('external_ip_entity'),network:source('network'),download:rate(o.download,p+'.download'),upload:rate(o.upload,p+'.upload')}};
  if(d.media_player!==undefined){
    const path=p+'.media_player';
    const player=typeof d.media_player==='string'?{entity:d.media_player}:fields(d.media_player,path,'entity registry_id volume title');
    const ref=bindings().source(player,path);
    if(!/^media_player\.[a-z0-9_]+$/.test(ref.entity))fail(path,'expected media_player entity');
    result.media_player={...ref,volume:flag(player.volume,path+'.volume'),title:flag(player.title,path+'.title')};
  }
  if(d.local!==undefined){
    const l=fields(d.local,p+'.local','floor group placement connection ap ap_map');
    const ap_map=Object.fromEntries(Object.entries(object(l.ap_map??{},p+'.ap_map')).map(([k,v])=>[normalizeMac(k)??k,text(v,p+'.ap_map')]));
    result.local={floor:optional(l.floor,p+'.floor'),group:optional(l.group,p+'.group'),ap:optional(l.ap,p+'.ap'),ap_map,
      placement:choice(l.placement??(d.parent?'parent':'fixed'),p+'.placement',['fixed','automatic','parent'] as const),
      connection:l.connection===undefined?undefined:choice(l.connection,p+'.connection',['lan','wlan'] as const)};
  }
  if(d.global!==undefined){
    const g=fields(d.global,p+'.global','placement parent subnet summary containers');
    const c=g.containers===undefined?undefined:fields(g.containers,p+'.containers',sourceKeys+' name_key domain_key');
    result.global={placement:choice(g.placement??'home',p+'.global.placement',['home','mobile','server','location','parent'] as const),
      parent:optional(g.parent,p+'.global.parent'),subnet:optional(g.subnet,p+'.subnet'),summary:strings(g.summary,p+'.summary'),
      containers:c?{...bindings().source(c,p+'.containers'),name_key:optional(c.name_key,p+'.name_key')??'name',domain_key:optional(c.domain_key,p+'.domain_key')}:undefined};
    if(c && !result.global.containers?.attribute)fail(p+'.containers','expected a list attribute');
  }
  return result;
}

export function parseCard(input:unknown):CardConfig {
  const raw=object(input,'config');
  if(raw.views!==undefined || raw.schema!==2) fail('schema','InfraBoard 0.9 requires schema: 2 and a central devices list. Convert 0.8 views manually; see README.');
  const c=fields(raw,'config','type schema devices general appearance local global grid_options layout_options visibility card_mod view_layout');
  const general=fields(c.general??{},'general','default_view language animations fritz_timeout');
  const fritzTimeout=general.fritz_timeout??fritzTimeoutRange.initial;
  if(typeof fritzTimeout!=='number'||!Number.isInteger(fritzTimeout)||fritzTimeout<fritzTimeoutRange.min||fritzTimeout>fritzTimeoutRange.max)
    fail('general.fritz_timeout','expected 30–300 seconds');
  const a=fields(c.appearance??{},'appearance','colors font_scale show_address show_connections show_offline_wlan');
  const {min,max,step,initial}=fontScaleRange;
  const percent=a.font_scale??initial;
  if(typeof percent!=='number'||percent<min||percent>max||percent%step!==0)
    fail('appearance.font_scale',`expected ${min}-${max} in steps of ${step}`);
  const colors=fields(a.colors??{},'colors',Object.keys(defaultColors).join(' '));
  for(const [key,v] of Object.entries(colors))if(!/^#[a-f0-9]{6}$/i.test(text(v,key)))fail(key,'expected #RRGGBB');
  const l=fields(c.local??{},'local','name subnet floors groups layout roof connections wan');
  const layout=fields(l.layout??{},'layout','lan_width wlan_width wlan_columns max_wlan_columns show_subnet');
  function columns(key:string,n:unknown){
    return typeof n==='number'&&Number.isInteger(n)&&n>=columnLimits.min&&n<=columnLimits.max?
      n:fail('local.layout.'+key,`expected ${columnLimits.min}-${columnLimits.max}`);
  }
  const mode=layout.wlan_columns??'auto';
  function width(k:keyof typeof deviceWidths){
    const {initial,min,max}=deviceWidths[k],v=layout[k]??initial;
    return typeof v==='number' && v>=min && v<=max && v%10===0?v:fail(k,`expected ${min}-${max} in steps of 10`);
  }
  const roof=fields(l.roof??{},'roof',counters.join(' '));
  const floors=list(l.floors??[],'floors').map((x,i)=>{
    const p=`floors[${i}]`,f=typeof x==='string'?{id:x}:fields(x,p,'id name min_height lan_gap wlan_gap');
    function size(k:string){const n=f[k];return n===undefined || typeof n==='number' && Number.isFinite(n) && n>=0?n:fail(p+'.'+k,'expected nonnegative size');}
    const id=text(f.id,p+'.id');
    return {id,label:optional(f.name,p+'.name')??id,min_height:size('min_height'),lan_gap:size('lan_gap'),wlan_gap:size('wlan_gap')};
  });
  const floorIds=unique(floors.map(f=>f.id),'floors');
  const groups=list(l.groups??[],'groups').map((x,i)=>{
    const p=`groups[${i}]`,g=fields(x,p,'id name floor parent'),id=text(g.id,p+'.id');
    return {id,name:optional(g.name,p+'.name')??id,parent:optional(g.parent,p+'.parent'),floor:optional(g.floor,p+'.floor')??''};
  });
  const devices=list(c.devices,'devices').map(device);
  unique([...groups,...devices].map(d=>d.id),'devices/groups');
  const index=new Map(devices.map(d=>[d.id,d]));
  const groupMap=new Map(groups.map(g=>[g.id,g]));
  for(const group of groups){
    let node=group;
    const seen=new Set([node.id]);
    while(node.parent){
      node=groupMap.get(node.parent)??fail(group.id,'unknown group parent');
      if(seen.has(node.id))fail(group.id,'group cycle');
      seen.add(node.id);
    }
    if(!floorIds.has(node.floor)||group.floor && node.floor!==group.floor)fail(group.id,'invalid group floor');
    group.floor=node.floor;
  }
  const global=fields(c.global??{},'global','home connections name');
  const home=fields(global.home??{},'global.home','enabled name');
  const enabled=flag(home.enabled,'home.enabled',true);
  for(const d of devices){
    for(const mode of ['local','global'] as const){
      let n=d;
      const seen=new Set([d.id]);
      while(true){
        const parent=mode==='local'?n.parent:n.global?.placement==='parent'?n.global.parent??n.parent:undefined;
        if(!parent)break;
        n=index.get(parent)??fail(d.id,'unknown parent '+parent);
        if(seen.has(n.id))fail(d.id,'parent cycle');
        if(d[mode] && !n[mode])fail(d.id,`parent not in ${mode}`);
        seen.add(n.id);
      }
    }
    const p=d.local,g=d.global;
    if(g?.placement==='parent' && !g.parent && !d.parent)fail(d.id,'missing global parent');
    if(g?.parent && g.placement!=='parent')fail(d.id,'global.parent requires parent placement');
    if(!enabled && ['home','mobile'].includes(g?.placement??''))fail(d.id,'global Home must be enabled');
    if(!p)continue;
    if(p.floor && !floorIds.has(p.floor))fail(d.id,'unknown floor');
    if(p.group && (!groupMap.has(p.group)||p.floor))fail(d.id,'select an existing group or floor');
    if(p.placement==='parent' && (!d.parent || p.group || p.floor))fail(d.id,'parent placement requires a parent and inherits its floor');
    if(p.placement==='fixed' && !p.floor && !p.group)fail(d.id,'select a floor or group');
    if(p.placement==='automatic' && (d.type==='access-point'||p.connection==='lan'||p.group))fail(d.id,'automatic placement requires WLAN');
    if(p.connection==='lan'&&(p.ap||Object.keys(p.ap_map).length))fail(d.id,'AP bindings require WLAN');
    if(d.parent && p.placement!=='parent')fail(d.id,'use parent placement for nested devices');
    for(const ap of [p.ap,...Object.values(p.ap_map)]) if(ap && (index.get(ap)?.type!=='access-point'||!index.get(ap)?.local||ap===d.id))fail(d.id,'invalid access point');
  }
  const ports=new Set<string>(),links=new Set<string>();
  const connections=list(l.connections??[],'connections').map((v,i):Connection=>{
    const p=`local.connections[${i}]`,link=fields(v,p,'from to type poe source_port target_port download upload');
    const source=text(link.from,p+'.from'),target=text(link.to,p+'.to');
    const type=choice(link.type??'lan',p,['lan','wlan'] as const);
    if(source===target || !index.get(source)?.local || !index.get(target)?.local)fail(p,'invalid local endpoints');
    const key=JSON.stringify([source,target].sort());
    if(links.has(key))fail(p,'duplicate connection');
    links.add(key);
    const dest=index.get(target)!.local!;
    if(type==='wlan' && (index.get(source)?.type!=='access-point'||index.get(target)?.type==='access-point'||dest.connection==='lan'||dest.ap&&dest.ap!==source))fail(p,'incompatible WLAN endpoints');
    const poe=flag(link.poe,p+'.poe');
    if(poe && type!=='lan')fail(p,'PoE requires a LAN connection');
    function port(id:string,v:unknown){
      if(v===undefined)return;
      const label=typeof v==='number'?String(v):text(v,p+'.port'),key=JSON.stringify([id,label]);
      if(ports.has(key))fail(p,'port conflict: '+id+' '+label);
      ports.add(key);return label;
    }
    return {source,target,type,poe,source_port:port(source,link.source_port),target_port:port(target,link.target_port),
      download:rate(link.download,p+'.download'),upload:rate(link.upload,p+'.upload')};
  });
  unique(connections.filter(x=>x.type==='wlan').map(x=>x.target),'WLAN targets');
  let wan:Building['wan'];
  if(l.wan!==undefined){
    const w=fields(l.wan,'local.wan','router type label'),source=text(w.router,'wan.router');
    if(index.get(source)?.type!=='router'||!index.get(source)?.local)fail('wan.router','select a local router');
    choice(w.type??'copper','wan.type',['copper']);
    wan={source,label:optional(w.label,'wan.label')??'Copper / DSL'};
  }
  const vpn=list(global.connections??[],'global.connections').map((x,i)=>{
    const p=`global.connections[${i}]`,v=fields(x,p,'from to type name status');
    choice(v.type??'vpn',p,['vpn']);
    const source=text(v.from,p+'.from'),target=text(v.to,p+'.to');
    if((source==='home'?!enabled:index.get(source)?.global?.placement!=='location')||index.get(target)?.global?.placement!=='server')
      fail(p,'expected home or location → global server');
    return {source,target,name:optional(v.name,p+'.name')??'VPN',status:status(v.status,p+'.status')};
  });
  return {devices,colors,defaultView:choice(general.default_view??'local','default_view',['local','table','global'] as const),
    animations:flag(general.animations,'animations',true),fontScale:percent/100,fritzTimeout,
    offline:flag(a.show_offline_wlan,'show_offline_wlan'),global:{name:optional(global.name,'global.name')??'Global',home:{enabled,name:optional(home.name,'home.name')??'Home'},connections:vpn},
    local:{title:optional(l.name,'local.name')??'HOME NETWORK',subnet:optional(l.subnet,'subnet'),floors,groups,connections,wan,
      roof:counters.filter(key=>flag(roof[key],'roof.'+key)),lan_width:width('lan_width'),wlan_width:width('wlan_width'),
      wlan_columns:mode==='auto'?'auto':columns('wlan_columns',mode),
      max_wlan_columns:columns('max_wlan_columns',layout.max_wlan_columns??columnLimits.initial),
      show_subnet:flag(layout.show_subnet,'show_subnet',true),show_address:flag(a.show_address,'show_address',true),
      show_connections:flag(a.show_connections,'show_connections',true)}};
}
