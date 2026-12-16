import {zoneLabel,type LiveDevice,type Resolved} from './resolve.js';
import {automatic,mapped,rawValue,type Status} from './values.js';
import {icons} from '../render/diagram.js';
import {dockerGroups} from './docker.js';

export interface GlobalNode {
  container?:boolean;running?:boolean;count?:string;
  target?:string;name:string;icon:string;labels:string[];summary:string[];children:GlobalNode[];
  externalIp?:string;subnet?:string;online?:boolean;status?:Status;metricKeys?:string[];
}
function mobileLabels(d:LiveDevice,t:(key:string)=>string){
  const {battery,charging,cellular}=d.out;
  let connection=d.network;
  if(connection&&/^(wi-?fi|wlan)$/i.test(connection))connection=t('Wi-Fi');
  else if(connection&&/^(mobile|cellular|mobile data)$/i.test(connection)){
    connection=[t('Cellular'),cellular].filter(Boolean).join(' · ');
  }
  const power=[battery===undefined?undefined:`${t('Battery')}: ${battery} %`,charging?t('Charging'):undefined];
  return [zoneLabel(d,t),connection,power.filter(Boolean).join(' · ')];
}
export function resolveTopology(model:Resolved,t=(key:string)=>key){
  const {config,reg,inventory,router,show_address}=model;
  const {home,connections}=config.global;
  const homes:GlobalNode[]=[],servers:GlobalNode[]=[],mobiles:GlobalNode[]=[],unknown:GlobalNode[]=[];
  const root:GlobalNode={name:home.name,target:'home',icon:'mdi:home',online:router?.internet,labels:[],
    externalIp:show_address?router?.external:undefined,subnet:model.show_subnet?model.subnet:undefined,
    summary:[`${model.counts.lan} LAN`,`${model.counts.wlan} WLAN`,`${model.counts.aps} APs`],children:[]};
  if(home.enabled)homes.push(root);
  const nodes=new Map<LiveDevice,GlobalNode>();
  for(const d of inventory){
    const g=d.config.global;
    if(!g)continue;
    const mobile=g.placement==='mobile'||(g.placement==='home'&&
      (d.type==='phone'||d.config.sources.some(s=>s.integration==='mobile_app')||
        d.type==='laptop'&&!!d.config.overrides.presence));
    const labels=mobile?mobileLabels(d,t):[d.hostname!==d.name?d.hostname:undefined,d.domain,
      show_address?d.ip:undefined,...d.readings.map(r=>r.text)];
    const node:GlobalNode={target:`device/${d.id}`,name:d.name,icon:d.icon??icons[d.type]??'mdi:devices',
      container:d.type==='docker-container',running:d.running,
      labels:labels.filter((s):s is string=>!!s),online:d.online,status:d.status,summary:g.summary,children:[],
      externalIp:show_address?d.external:undefined,subnet:model.show_subnet?g.subnet:undefined};
    if(!mobile)node.metricKeys=d.readings.map(r=>r.key);
    nodes.set(d,node);
    if(mobile)(d.home===undefined?unknown:d.home?root.children:mobiles).push(node);
    else if(g.placement==='home')root.children.push(node);
    if(g.containers){
      const c=reg.bind(g.containers),items=rawValue(c,reg.ha.states);
      if(Array.isArray(items))for(const item of items){
        const name=typeof item==='string'?item:item?.[c.name_key]??(c.name_key==='name'?item?.Name??item?.Names?.[0]:undefined);
        const domain=c.domain_key&&item?.[c.domain_key],state=item?.State??item?.state;
        if(typeof name==='string'&&name.trim())node.children.push({container:true,target:node.target,name:name.replace(/^\//,''),icon:'mdi:docker',
          labels:typeof domain==='string'?[domain]:[],online:typeof state==='string'?
            ['exited','dead','paused'].includes(state)?false:automatic(state):undefined,summary:[],children:[]});
      }
    }
  }
  for(const [d,node] of nodes){
    const g=d.config.global!;
    switch(g.placement){
      case 'server':servers.push(node);break;
      case 'location':homes.push(node);break;
      case 'parent':{
        let parent=model.byId.get((g.parent??d.config.parent)!)!;
        // Older imports persisted Portainer stack devices. Project their children onto the host.
        while(parent.type==='docker-stack'&&parent.config.global?.placement==='parent'){
          parent=model.byId.get((parent.config.global.parent??parent.config.parent)!)!;
        }
        if(d.type!=='docker-stack')nodes.get(parent)!.children.push(node);
      }
    }
  }
  for(const node of nodes.values()){
    const containers=node.children.filter(n=>n.container);
    if(!containers.length)continue;
    node.children=node.children.filter(n=>!n.container);
    for(const group of dockerGroups(containers)){
      node.children.push('members' in group?{target:node.target,name:group.name,count:group.count,status:group.status,
        icon:'mdi:layers-triple-outline',labels:[],summary:[],children:group.members}:group);
    }
  }
  const vpns=connections.map(v=>({name:v.name,source:v.source==='home'?home.name:model.byId.get(v.source)!.name,
    target:model.byId.get(v.target)!.name,from:v.source==='home'?'home':`device/${v.source}`,to:`device/${v.target}`,
    online:mapped(v.status&&reg.bind(v.status),reg.ha.states)}));
  return {homes,servers,mobiles,unknown,vpns,title:config.global.name,showConnections:model.show_connections,scale:config.fontScale};
}
