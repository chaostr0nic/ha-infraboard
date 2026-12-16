import {LitElement,html,nothing} from 'lit';
import {keyed} from 'lit/directives/keyed.js';
import {parseCard,defaultColors,integrations,type Domain} from './config/card.js';
import {counters} from './config/building.js';
import {Registry,RegistryAccess,type HA} from './registry.js';
import {resolve,type Resolved} from './state/resolve.js';
import {Controls} from './editor/controls.js';
import {at,items,record,str,write,simplify,nextId,removeDevice,type Data,type Path,type Value} from './editor/model.js';
import {devicePanel,importList,options,placement,refs} from './editor/devices.js';
import {scope,scopes,visibility,type Scope,type Slot} from './editor/presets.js';
import {translator} from './editor/language.js';
import {editorStyles} from './editor/styles.js';
import {attachEditor,type Selection} from './editor/preview.js';
import {icons} from './render/diagram.js';

export function stubConfig():Data{
  return {type:'custom:infraboard-card',schema:2,devices:[],local:{floors:[{id:'floor1',name:'Home'}]}};
}
const pages={General:'mdi:cog',Devices:'mdi:devices',Local:'mdi:home',Global:'mdi:web'};
class InfraBoardEditor extends LitElement {
  static styles=editorStyles;
  private data=stubConfig();
  private saved=this.data;
  private ha:HA={states:{}};
  private registry=new RegistryAccess(()=>this.requestUpdate());
  private bridge?:ReturnType<typeof attachEditor>;
  private page='';
  private selected=-1;
  private target='';
  private view='local';
  private tab:Scope='Local';
  private extra:Slot[]=[];
  private search='';
  private error='';
  private batch=new Set<string>();
  private model?:Resolved;
  connectedCallback(){
    super.connectedCallback();
    this.bridge=attachEditor(this,s=>this.open(s));
    this.publish();this.watch();
  }
  disconnectedCallback(){
    this.bridge?.disconnect();this.registry.disconnect();super.disconnectedCallback();
  }
  set hass(ha:HA){
    const old=this.ha;
    this.ha=ha;
    if(old.connection!==ha.connection)this.watch();
    if(!this.model||old.connection!==ha.connection||old.devices!==ha.devices||old.entities!==ha.entities||old.language!==ha.language||
      [...this.model.dependencies].some(k=>old.states[k]!==ha.states[k]))this.requestUpdate();
  }
  setConfig(config:Data){
    if(JSON.stringify(config)===JSON.stringify(this.saved)&&this.error)return;
    this.saved=config;this.data=structuredClone(config);this.error='';
    if(!this.page)this.view=str(record(config.general).default_view)||'local';
    this.watch();this.publish();this.requestUpdate();
  }
  private watch(){
    if(this.isConnected)this.registry.update(this.ha,items(this.data.devices).flatMap(d=>items(record(d).sources).map(s=>str(record(s).device_id))).filter(Boolean));
  }
  private publish(){
    this.bridge?.publish({view:this.view,target:this.target});
  }
  private open(s:Selection){
    this.view=s.view;
    const device=s.target.startsWith('device/');
    this.go(device?'Devices':s.target==='appearance'?'General':s.view==='global'?'Global':'Local',
      device?items(this.data.devices).findIndex(d=>record(d).id===s.target.slice(7)):-1,s.target);
    this.updateComplete.then(()=>{
      const el=[...this.renderRoot.querySelectorAll('details')].find(x=>s.metric?x.dataset.key===s.metric:x.dataset.target===s.target);
      if(el){
        for(let n:Element|null=el;n;n=n.parentElement)if(n instanceof HTMLDetailsElement)n.open=true;
        el.scrollIntoView({block:'nearest'});
      }else if(device)this.renderRoot.querySelector('header')?.scrollIntoView({block:'nearest'});
    });
  }
  private go(page:string,i=-1,target=''){
    if(this.selected!==i)this.extra=[];
    if(this.selected>=0&&page==='Devices'&&i<0){
      const current=items(this.data.devices)[this.selected];
      if(current&&this.target===`device/${record(current).id}`)this.tab=scope(record(current));
    }
    this.page=page;this.selected=i;
    if(page==='Global'||page==='Local')this.view=page.toLowerCase();
    if(i>=0){
      const d=record(items(this.data.devices)[i]);
      this.tab=scope(d);this.batch.clear();
      if(!d[this.view])this.view=d.global?'global':'local';
      target=`device/${d.id}`;
    }
    this.target=target;this.publish();this.requestUpdate();
  }
  private set=(path:Path,value?:Value)=>{
    const next=structuredClone(this.data);
    const previous=at(next,path);
    write(next,path,value===undefined?undefined:structuredClone(value));
    if(path.at(-1)==='id'&&previous&&value){
      const kind=path.at(-3);
      const replace=(obj:Data,keys:string[])=>{for(const key of keys)if(obj[key]===previous)obj[key]=value;};
      const l=record(next.local);
      for(const d of items(next.devices).map(record)){
        const p=record(d.local);
        if(kind==='devices'){
          replace(d,['parent']);replace(record(d.global),['parent']);replace(p,['ap']);
          replace(record(p.ap_map),Object.keys(record(p.ap_map)));
        }else replace(p,[kind==='groups'?'group':'floor']);
      }
      if(kind==='devices'){
        for(const v of [l,record(next.global)])for(const link of items(v.connections))replace(record(link),['from','to']);
        replace(record(l.wan),['router']);this.target=`device/${value}`;this.publish();
      }else for(const group of items(l.groups))replace(record(group),[kind==='groups'?'parent':'floor']);
    }
    this.commit(next);
  };
  private commit(next:Data){
    this.data=next;this.watch();this.requestUpdate();
    try{parseCard(next);}catch(e){this.error=String(e);return;}
    this.error='';this.saved=next;
    this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:next},bubbles:true,composed:true}));
  }
  private general(c:Controls){
    const {t,set}=c,g=record(this.data.general);
    return html`${c.pick('Default view',str(g.default_view)||'local',[['local','Local'],['global','Global']],x=>set(['general','default_view'],x),false)}
      ${c.pick('Language',str(g.language),[['de','Deutsch'],['en','English']],x=>set(['general','language'],x||undefined))}
      ${c.toggle(['general','animations'],'Animations')}
      ${c.toggle(['appearance','show_address'],'Show addresses')}${c.toggle(['appearance','show_connections'],'Show connections')}
      ${c.toggle(['appearance','show_offline_wlan'],'Show offline WLAN devices',false)}
      <details><summary>${t('Colors')}</summary><div class="grid">${Object.entries(defaultColors).map(([k,v])=>{
        const p=['appearance','colors',k];
        return html`<label>${k}<input type="color" .value=${str(at(this.data,p))||v} @change=${(e:Event)=>set(p,(e.target as HTMLInputElement).value)}></label>`;
      })}</div></details>
      <button ?disabled=${!!this.error} @click=${()=>this.commit(simplify(this.data))}>${t('Simplify configuration')}</button>`;
  }
  private devices(c:Controls){
    const {registry:r,t,set,data}=c,devices=items(data.devices).map(record),i=this.selected;
    if(i>=0&&devices[i])return html`${devicePanel(c,i,this.model?.inventory[i],this.extra,slots=>{this.extra=slots;this.requestUpdate();})}
      <button @click=${()=>{this.commit(removeDevice(data,i));this.go('Devices');}}>${t('Remove')}</button>`;
    const candidates=[...r.devices.values()].filter(d=>r.entries(d.id,'unifi').some(e=>{
      const a=this.ha.states[e.entity_id]?.attributes;
      return e.entity_id.startsWith('device_tracker.')&&!e.disabled_by&&!!(a?.essid||a?.ap_mac);
    }));
    return html`<div class="tabs">${scopes.map(tab=>html`<button aria-pressed=${this.tab===tab} @click=${()=>{
      this.tab=tab;this.batch.clear();this.search='';this.requestUpdate();
    }}>${t(tab)} (${devices.filter(d=>scope(d)===tab).length})</button>`)}</div>
    <div class="toolbar"><button @click=${()=>{
      const floor=refs(data,['local','floors'])[0]?.[0];
      const d=visibility({id:nextId(data,'device'),type:'server'},this.tab,floor);
      set(['devices'],[...devices,d]);this.go('Devices',devices.length);
    }}>+ ${t('Add')}</button></div>
    ${this.tab==='Global'?nothing:importList(c,candidates,undefined,this.tab==='Both')}
    <input type="search" placeholder=${t('Search')} .value=${this.search} @input=${(e:Event)=>{this.search=(e.target as HTMLInputElement).value;this.requestUpdate();}}>
    ${this.batch.size?html`<div class="panel">${this.batch.size} · ${c.pick('Floor','',refs(data,['local','floors']),floor=>{
      if(!floor)return;
      set(['devices'],devices.map(d=>this.batch.has(str(d.id))&&!d.parent?{...d,local:{...record(d.local),placement:'fixed',group:undefined,floor}}:d));
      this.batch.clear();
    })}<button @click=${()=>{this.batch.clear();this.requestUpdate();}}>${t('Clear selection')}</button></div>`:nothing}
    ${devices.map((d,j)=>{
      if(scope(d)!==this.tab)return nothing;
      const live=this.model?.inventory[j],name=live?.name??str(d.name??d.id),id=str(d.id);
      const domains=items(d.sources).map(s=>integrations[str(record(s).integration) as Domain]);
      if(![name,id,live?.ip,...domains].join(' ').toLowerCase().includes(this.search.toLowerCase()))return nothing;
      return html`<div class="row" style=${d.parent?'margin-left:18px':''}>
        ${this.tab==='Global'?nothing:html`<input type="checkbox" .checked=${this.batch.has(id)} @change=${()=>{if(!this.batch.delete(id))this.batch.add(id);this.requestUpdate();}}>`}
        <button class="entry" @click=${()=>this.go('Devices',j)}>
        <span class=${live?.status??'unknown'} style=${live?.online===undefined?'color:#8995a5':''}>●</span>
        <ha-icon .icon=${live?.icon??icons[str(d.type)]??'mdi:devices'}></ha-icon> ${name}
        <small>${domains.join(' · ')||t('Manual')} ${live?.ip??''}</small></button></div>`;
    })}`;
  }
  private locations(c:Controls,local:boolean){
    const {data,t,set}=c,mode=local?'local':'global',v=record(data[mode]),ids=refs(data,['devices']);
    const group=(key:string,label:string,create:Data)=>{
      const list=items(v[key]),opts=refs(data,[mode,'floors']);
      return html`<h3>${t(label)}</h3>${list.map((x,j)=>{
        const p=[mode,key,j],item:Data=typeof x==='string'?{id:x}:record(x);
        const target=`${local?key:'vpns'}/${j}`;
        const choose=(k:string,l:string,o:[string,string][])=>c.pick(l,str(item[k]),o,x=>set([...p,k],x||undefined));
        return html`<details data-target=${target} @toggle=${(e:Event)=>{
          if((e.target as HTMLDetailsElement).open){this.target=target;this.publish();}
        }}><summary>${str(item.name??item.id)||`${item.from??'?'} → ${item.to??'?'}`}</summary>
          ${key==='connections'?html`
            ${choose('from','From',local?ids:[['home','Home'],...ids])}${choose('to','To',ids)}
            ${local?html`${choose('type','Type',options(['lan','wlan']))}${c.toggle([...p,'poe'],'PoE',false)}
              ${c.input([...p,'source_port'],'Source port')}${c.input([...p,'target_port'],'Target port')}
              ${['download','upload'].map(k=>c.source([...p,k],k,'source',c.input([...p,k,'unit'],'Unit')))}`
              :html`${c.input([...p,'name'],'Name')}${c.source([...p,'status'],'Status','mapping')}`}`
          :html`${typeof x==='string'?nothing:c.input([...p,'id'],'ID')}${c.input([...p,'name'],'Name')}
            ${key==='groups'?html`${choose('floor','Floor',opts)}${choose('parent','Parent',refs(data,[mode,key],str(item.id)))}`:
              html`${c.input([...p,'min_height'],'Minimum height','number')}${c.input([...p,'lan_gap'],'LAN gap','number')}${c.input([...p,'wlan_gap'],'WLAN gap','number')}`}`}
          <button @click=${()=>set(p)}>${t('Remove')}</button>
          ${[-1,1].map(delta=>html`<button ?disabled=${!list[j+delta]} @click=${()=>{
            const copy=[...list];copy.splice(j,1);copy.splice(j+delta,0,x);set([mode,key],copy);
          }}>${delta<0?'↑':'↓'}</button>`)}</details>`;
      })}<button @click=${()=>set([mode,key],[...list,create])}>+ ${t('Add')}</button>`;
    };
    return html`${local?html`${c.input(['local','name'],'Name')}${c.input(['local','subnet'],'Subnet')}
      <details><summary>${t('Roof summary')}</summary>${c.toggle(['local','layout','show_subnet'],'Show subnet')}
      ${counters.map(k=>c.toggle(['local','roof',k],k,false))}</details>
      <div class="grid">${c.input(['local','layout','lan_width'],'LAN width','number')}${c.input(['local','layout','wlan_width'],'WLAN width','number')}</div>
      ${group('floors','Floors',{id:nextId(data,'floor')})}
      ${group('groups','Groups',{id:nextId(data,'rack'),floor:refs(data,['local','floors'])[0]?.[0]})}
      <details data-target="wan"><summary>WAN</summary>
      ${c.pick('Router',str(record(v.wan).router),ids.filter(([id])=>items(data.devices).some(x=>record(x).id===id&&record(x).type==='router')),
        x=>x?set(['local','wan','router'],x):set(['local','wan']))}
      ${v.wan?c.input(['local','wan','label'],'Label'):nothing}</details>`
      :html`${c.input(['global','name'],'Name')}${c.toggle(['global','home','enabled'],'Home')}${c.input(['global','home','name'],'Home')}`}
      ${group('connections',local?'Connections':'VPN',local?{type:'lan'}:{type:'vpn'})}
      <h3>${t('Placement')}</h3>${items(data.devices).map((x,i)=>html`<details><summary>${this.model?.inventory[i]?.name??record(x).id}</summary>${placement(c,i,mode)}</details>`)}`;
  }
  protected render(){
    const t=translator(str(record(this.data.general).language)||this.ha.language);
    const reg=new Registry(this.ha,this.registry.snapshot());
    const c=new Controls(this.data,this.ha,t,this.set,reg);
    try{this.model=resolve(parseCard(this.data),reg);}catch(e){this.model=undefined;this.error=String(e);}
    return html`<header>${this.page?html`<button @click=${()=>this.go(this.selected>=0?'Devices':'')}>← ${t('Back')}</button>`:nothing}
      <strong>${t(this.page||'InfraBoard')}</strong></header>
      ${this.error?html`<p role="alert">${this.error}</p><button @click=${()=>{this.error='';this.setConfig(this.saved);this.go('');}}>${t('Discard invalid changes')}</button>`:nothing}
      ${reg.data.warnings?.map(w=>html`<small>${w}</small>`)}
      ${keyed(this.page+this.selected,this.page==='General'?this.general(c):this.page==='Devices'?this.devices(c):
        this.page?this.locations(c,this.page==='Local'):html`<div class="grid">${Object.entries(pages).map(([label,icon])=>html`
          <button class="tile" @click=${()=>this.go(label)}><ha-icon .icon=${icon}></ha-icon>${t(label)}
          <small>${label==='Devices'?items(this.data.devices).length:''} ›</small></button>`)}</div>`)}
      ${customElements.get('ha-selector')?nothing:html`<datalist id="ib-entities">${Object.keys(this.ha.states).map(id=>html`<option value=${id}></option>`)}</datalist>`}`;
  }
}
if(!customElements.get('infraboard-editor'))customElements.define('infraboard-editor',InfraBoardEditor);
