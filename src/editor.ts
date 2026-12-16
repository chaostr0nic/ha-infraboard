import {LitElement,html,nothing,type TemplateResult} from 'lit';
import {keyed} from 'lit/directives/keyed.js';
import {repeat} from 'lit/directives/repeat.js';
import {parseCard,defaultColors,fontScaleRange,fritzTimeoutRange,integrations,type Domain} from './config/card.js';
import {columnLimits,counters,deviceWidths} from './config/building.js';
import {Registry,RegistryAccess,type HA} from './registry.js';
import {ReachabilityTimer,resolve,type Resolved} from './state/resolve.js';
import {WlanHistory} from './state/wlan.js';
import {Controls} from './editor/controls.js';
import {at,items,record,str,write,simplify,nextId,removeDevice,type Data,type Path,type Value} from './editor/model.js';
import {devicePanel,dockerImports,importList,options,refs} from './editor/devices.js';
import {allowed,scope,scopes,type Scope,type Slot} from './editor/presets.js';
import {PlacementBoard} from './editor/placement.js';
import {allocateIds,renameDevices,suggestions} from './editor/identity.js';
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
  private board=new PlacementBoard(()=>this.requestUpdate());
  private initialized=false;
  private returnPage='';
  private model?:Resolved;
  private wlanHistory=new WlanHistory();
  private reachability=new ReachabilityTimer(()=>this.requestUpdate());
  private pendingIds=new Set<string>();
  private cleanup?:ReturnType<typeof suggestions>&{skip:Set<string>};
  connectedCallback(){
    super.connectedCallback();
    this.bridge=attachEditor(this,s=>this.open(s));
    this.publish();this.watch();
  }
  disconnectedCallback(){
    this.reachability.schedule();
    this.bridge?.disconnect();this.registry.disconnect();super.disconnectedCallback();
  }
  set hass(ha:HA){
    const old=this.ha;
    this.ha=ha;
    if(old.connection!==ha.connection)this.watch();
    if(!this.model||old.connection!==ha.connection||old.devices!==ha.devices||old.entities!==ha.entities||old.language!==ha.language||old.locale?.language!==ha.locale?.language||
      [...this.model.dependencies].some(k=>old.states[k]!==ha.states[k]))this.requestUpdate();
  }
  setConfig(config:Data){
    if(JSON.stringify(config)===JSON.stringify(this.saved)&&this.error)return;
    if(JSON.stringify(config)!==JSON.stringify(this.saved)){this.cleanup=undefined;this.pendingIds.clear();}
    this.saved=config;this.data=structuredClone(config);this.error='';
    if(!this.initialized){this.view=str(record(config.general).default_view)||'local';this.initialized=true;}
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
    if(!s.target){
      this.target='';this.publish();return;
    }
    const device=s.target.startsWith('device/');
    this.go(device?'Devices':s.target==='appearance'?'General':s.view==='global'?'Global':'Local',
      device?items(this.data.devices).findIndex(d=>record(d).id===s.target.slice(7)):-1,s.target);
    this.updateComplete.then(()=>{
      const el=[...this.renderRoot.querySelectorAll('details')].find(x=>s.metric?x.dataset.key===s.metric:x.dataset.target===s.target);
      const section=el??(s.target==='settings'?this.renderRoot.querySelector<HTMLDetailsElement>('[data-building]'):null);
      if(section){
        for(let n:Element|null=section;n;n=n.parentElement)if(n instanceof HTMLDetailsElement)n.open=true;
        section.scrollIntoView({block:'nearest'});
      }else if(device)this.renderRoot.querySelector('header')?.scrollIntoView({block:'nearest'});
    });
  }
  private go(page:string,i=-1,target=''){
    this.cleanup=undefined;
    if(page!==this.page)this.board.reset();
    if(i>=0&&this.selected<0)this.returnPage=this.page==='Local'||this.page==='Global'?this.page:'Devices';
    if(this.selected!==i)this.extra=[];
    if(this.selected>=0&&page==='Devices'&&i<0){
      const current=items(this.data.devices)[this.selected];
      if(current&&this.target===`device/${record(current).id}`)this.tab=scope(record(current));
    }
    this.page=page;this.selected=i;
    if(page==='Global'||page==='Local')this.view=page.toLowerCase();
    if(i>=0){
      const d=record(items(this.data.devices)[i]);
      this.tab=scope(d);
      if(this.tab!=='Both'&&!(this.view==='table'&&this.tab==='Local'))this.view=this.tab.toLowerCase();
      target=`device/${d.id}`;
    }
    this.target=target;this.publish();this.requestUpdate();
  }
  private set=(path:Path,value?:Value)=>{
    const next=structuredClone(this.data);
    // Persist inferred placement only when an edit needs a real local block.
    if(this.page==='Local'&&this.model){
      for(const [i,d] of items(next.devices).map(record).entries()){
        if(d.local||!this.model.inventory[i]?.config.local)continue;
        if((path[0]==='devices'&&path[1]===i&&path[2]==='local')||
          (path[1]==='connections'&&value===d.id))d.local={placement:'automatic',connection:'wlan'};
      }
    }
    const previous=at(next,path);
    if(path[0]==='devices'&&path.length===3&&path[2]==='id'){
      const d=record(items(next.devices)[Number(path[1])]),id=str(d.id);
      this.pendingIds.delete(id);
      let replacement=str(value).trim();
      if(replacement)d.id_mode='manual';
      else{
        const host=this.model?.byId.get(id)?.identityHostname;
        if(host){
          replacement=allocateIds(next,new Map([[id,host]])).get(id)??id;
          delete d.id_mode;
        }else{
          replacement=d.id_mode==='generated'?id:nextId(next,'device');
          d.id_mode='generated';
        }
      }
      renameDevices(next,new Map([[id,replacement]]));
      this.target=`device/${replacement}`;this.publish();
      this.commit(next);return;
    }
    write(next,path,value===undefined?undefined:structuredClone(value));
    if(path[0]==='devices'&&path[2]==='name'){
      const d=record(items(next.devices)[Number(path[1])]);
      if(value)d.manual_name=true;else delete d.manual_name;
    }
    if(path[0]==='devices'&&(path.length===1||path[2]==='sources')){
      items(next.devices).map(record).forEach((d,i)=>{
        if(d.id_mode==='generated'&&items(d.sources).length&&(path[1]===i||i>=items(this.data.devices).length)){
          this.pendingIds.add(str(d.id));
        }
      });
    }
    if(path[0]==='devices'&&path[2]==='type'&&value==='desktop'){
      const d=record(items(next.devices)[Number(path[1])]),p=record(d.local);
      if(d.local&&!d.parent){
        if(p.floor||p.group)d.local={floor:p.floor,group:p.group,connection:'lan'};
        else{d.scope=scope(d).toLowerCase();delete d.local;}
      }
      const local=record(next.local);
      if(local.connections)local.connections=items(local.connections).filter(x=>record(x).type!=='wlan'||record(x).to!==d.id);
    }
    if(path[0]==='general'&&path[1]==='default_view'){this.view=str(value);this.publish();}
    if(path.at(-1)==='id'&&previous&&value){
      const kind=path.at(-3);
      const replace=(obj:Data,keys:string[])=>{for(const key of keys)if(obj[key]===previous)obj[key]=value;};
      const l=record(next.local);
      for(const d of items(next.devices).map(record))replace(record(d.local),[kind==='groups'?'group':'floor']);
      for(const group of items(l.groups))replace(record(group),[kind==='groups'?'parent':'floor']);
    }
    this.commit(next);
  };
  // Only newly selected sources may replace a provisional ID. HA may deliver
  // the linked registry entry after the initial config-changed event.
  private assignIds(next:Data,model:Resolved){
    const requested=new Map<string,string>();
    for(const id of this.pendingIds){
      const live=model.byId.get(id);
      if(live?.config.id_mode!=='generated'){this.pendingIds.delete(id);continue;}
      if(!live.identityHostname)continue;
      requested.set(id,live.identityHostname);
      delete record(items(next.devices)[model.inventory.indexOf(live)]).id_mode;
      this.pendingIds.delete(id);
    }
    if(!requested.size)return false;
    const changes=allocateIds(next,requested);
    renameDevices(next,changes);
    for(const [id,replacement] of changes)if(this.target===`device/${id}`){
      this.target=`device/${replacement}`;this.publish();break;
    }
    return true;
  }
  protected updated(){
    if(!this.model||this.error||this.cleanup||!this.pendingIds.size)return;
    if([...this.pendingIds].some(id=>this.model?.byId.get(id)?.identityHostname)){
      const next=structuredClone(this.data);
      if(this.assignIds(next,this.model))this.commit(next);
    }
  }
  private commit(next:Data){
    this.cleanup=undefined;
    this.data=next;this.watch();this.requestUpdate();
    try{
      const parsed=parseCard(next);
      if(this.pendingIds.size&&this.assignIds(next,resolve(parsed,new Registry(this.ha,this.registry.snapshot()))))parseCard(next);
    }catch(e){this.error=String(e);return;}
    this.error='';this.saved=next;
    this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:next},bubbles:true,composed:true}));
  }
  private general(c:Controls){
    const {t,set}=c,g=record(this.data.general);
    const {min,max,step,initial}=fontScaleRange;
    const path=['appearance','font_scale'],size=at(this.data,path)??initial;
    const timeout=g.fritz_timeout??fritzTimeoutRange.initial;
    const rows=record(this.data.grid_options).rows;
    return html`${c.pick('Default view',str(g.default_view)||'local',[['local',t('Local')],['table',t('Table')],['global',t('Global')]],x=>set(['general','default_view'],x),false)}
      <label>${t('Card height in rows')}<input type="number" step="1" min="4" placeholder=${t('Automatic')}
        .value=${typeof rows==='number'?String(rows):''} @change=${(e:Event)=>{
          const el=e.target as HTMLInputElement;
          if(el.reportValidity())set(['grid_options','rows'],el.value?el.valueAsNumber:'auto');
        }}></label>
      <small>${t('Leave empty for automatic height')}</small>
      ${c.toggle(['general','animations'],'Animations')}
      <h3>${t('Appearance')}</h3>
      <div class="width-slider">
        <label><span>${t('Font size')} <span class="width-value">${size} %</span></span>
          <input type="range" min=${min} max=${max} step=${step} .value=${str(size)}
            aria-valuetext=${`${size} %`} @input=${(e:Event)=>set(path,(e.target as HTMLInputElement).valueAsNumber)}>
        </label>
        <button type="button" ?disabled=${size===initial} @click=${()=>set(path)}>${t('Reset')}</button>
      </div>
      ${c.toggle(['appearance','show_address'],'Show addresses')}${c.toggle(['appearance','show_connections'],'Show connections')}
      ${c.toggle(['appearance','show_offline_wlan'],'Show offline WLAN devices',false)}
      <details><summary>${t('Network settings')}</summary>
        <div class="width-slider"><label><span>${t('FRITZ!Box reachability timeout')} <span class="width-value">${timeout} s</span></span>
          <input type="range" min=${fritzTimeoutRange.min} max=${fritzTimeoutRange.max} step="1" .value=${str(timeout)}
            @input=${(e:Event)=>set(['general','fritz_timeout'],(e.target as HTMLInputElement).valueAsNumber)}>
        </label><button type="button" ?disabled=${timeout===fritzTimeoutRange.initial}
          @click=${()=>set(['general','fritz_timeout'])}>${t('Reset')}</button></div>
      </details>
      <details><summary>${t('Colors')}</summary><div class="grid">${Object.entries(defaultColors).map(([k,v])=>{
        const p=['appearance','colors',k];
        return html`<label>${k}<input type="color" .value=${str(at(this.data,p))||v} @change=${(e:Event)=>set(p,(e.target as HTMLInputElement).value)}></label>`;
      })}</div></details>
      ${this.cleanupPanel(c)}`;
  }
  private cleanupPanel(c:Controls){
    const {t,data}=c,plan=this.cleanup;
    if(!plan)return html`<button ?disabled=${!!this.error||!this.model} @click=${()=>{
      this.pendingIds.clear();
      this.cleanup={...suggestions(this.model!.inventory),skip:new Set()};
      this.requestUpdate();
    }}>CleanUp Config...</button>`;
    const requested=new Map([...plan.ids].filter(([id])=>!plan.skip.has('id:'+id)));
    const changes=allocateIds(data,requested);
    const option=(key:string,label:string)=>html`<label class="check">
      <input type="checkbox" .checked=${!plan.skip.has(key)} @change=${()=>{
        if(!plan.skip.delete(key))plan.skip.add(key);this.requestUpdate();
      }}>${label}</label>`;
    return html`<div class="panel"><h3>CleanUp Config...</h3>
      <small>${t('Review changes. Selected names will follow their integration.')}</small>
      ${plan.ids.size?html`<h4>${t('Device IDs')}</h4>${[...plan.ids].map(([id,host])=>{
        const proposed=changes.get(id)??(plan.skip.has('id:'+id)?
          allocateIds(data,new Map([...requested,[id,host]])).get(id):undefined);
        return proposed?option('id:'+id,`${id} → ${proposed}`):nothing;
      })}<small>${t('References are updated automatically.')}</small>`:nothing}
      ${plan.names.size?html`<h4>${t('Display names')}</h4>${[...plan.names].map(([id,name])=>{
        const old=this.model?.byId.get(id)?.config.name;
        return option('name:'+id,`${id}: ${old} → ${name} (${t('Automatic')})`);
      })}`:nothing}
      ${option('defaults',t('Remove redundant settings'))}
      ${option('empty',t('Remove empty entries'))}
      <button @click=${()=>{this.cleanup=undefined;this.requestUpdate();}}>${t('Cancel')}</button>
      <button @click=${()=>{
        const next=structuredClone(data);
        for(const d of items(next.devices).map(record)){
          const id=str(d.id);
          if(changes.has(id))delete d.id_mode;
          if(plan.names.has(id)&&!plan.skip.has('name:'+id))delete d.name;
        }
        renameDevices(next,changes);
        this.commit(simplify(next,!plan.skip.has('defaults'),!plan.skip.has('empty')));
      }}>${t('Apply changes')}</button></div>`;
  }
  private collapsed=new Set<string>();
  private devices(c:Controls){
    const {registry:r,t,set,data}=c,devices=items(data.devices).map(record),i=this.selected;
    if(i>=0&&devices[i])return html`${devicePanel(c,i,this.model?.inventory[i],this.extra,slots=>{this.extra=slots;this.requestUpdate();})}
      <button @click=${()=>{this.commit(removeDevice(data,i));this.go('Devices');}}>${t('Remove')}</button>`;
    const candidates=[...r.devices.values()].filter(d=>r.entries(d.id,'unifi').some(e=>{
      const a=this.ha.states[e.entity_id]?.attributes;
      return e.entity_id.startsWith('device_tracker.')&&!e.disabled_by&&!!(a?.essid||a?.ap_mac);
    }));
    const query=this.search.trim().toLowerCase();
    const entries=devices.map((d,j)=>{
      const live=this.model?.inventory[j],name=live?.name??str(d.name??d.id),id=str(d.id);
      const domains=items(d.sources).map(s=>integrations[str(record(s).integration) as Domain]);
      const g=record(d.global),parent=str(d.parent??(g.placement==='parent'?g.parent:undefined));
      const inTab=scope(d)===this.tab;
      return {id,j,name,live,parent,domains,inTab,match:inTab&&[name,id,live?.ip,...domains].join(' ').toLowerCase().includes(query)};
    }).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true,sensitivity:'base'}));
    type Entry=typeof entries[number];
    const byId=new Map(entries.map(e=>[e.id,e]));
    const children=new Map<string,Entry[]>(),roots:Entry[]=[];
    for(const entry of entries){
      let owner=byId.get(entry.parent);
      const seen=new Set([entry.id]);
      while(owner&&!seen.has(owner.id)){seen.add(owner.id);owner=byId.get(owner.parent);}
      if(owner||!byId.has(entry.parent)){roots.push(entry);continue;}
      const list=children.get(entry.parent)??[];
      list.push(entry);children.set(entry.parent,list);
    }
    const branch=(e:Entry):TemplateResult|undefined=>{
      const nested=children.get(e.id)?.map(branch).filter(Boolean)??[];
      if(!nested.length&&!e.match)return;
      const closed=!query&&this.collapsed.has(e.id);
      const status=e.live?.status??'unknown';
      return html`<div class="row">
        ${nested.length?html`<button class="fold" ?disabled=${!!query} aria-expanded=${!closed} title=${t(closed?'Expand':'Collapse')} @click=${()=>{
          if(!this.collapsed.delete(e.id))this.collapsed.add(e.id);this.requestUpdate();
        }}>${closed?'▸':'▾'}</button>`:nothing}
        ${e.inTab?html`<button class="entry" @click=${()=>this.go('Devices',e.j)}>
        <span class=${status==='warning'?'warn-dot':status} title=${t(status)}>●</span>
        <ha-icon .icon=${e.live?.icon??icons[str(devices[e.j].type)]??'mdi:devices'}></ha-icon> ${e.name}
        <small>${e.domains.join(' · ')||t('Manual')} ${e.live?.ip??''}</small></button>`:
          html`<small>${t('Parent')}: ${e.name} · ${t(scope(devices[e.j]))}</small>`}</div>
        ${!closed&&nested.length?html`<div class="branches">${nested}</div>`:nothing}`;
    };
    return html`<div class="tabs">${scopes.map(tab=>html`<button aria-pressed=${this.tab===tab} @click=${()=>{
      this.tab=tab;this.search='';this.requestUpdate();
    }}>${t(tab)} (${devices.filter(d=>scope(d)===tab).length})</button>`)}</div>
    <div class="toolbar"><button @click=${()=>{
      const d:Data={id:nextId(data,'device'),id_mode:'generated',type:'server',scope:this.tab.toLowerCase()};
      set(['devices'],[...devices,d]);this.go('Devices',devices.length);
    }}>+ ${t('Add')}</button></div>
    ${this.tab==='Global'?nothing:importList(c,candidates,undefined,this.tab==='Both')}
    ${keyed(this.tab,dockerImports(c,this.tab))}
    <input type="search" placeholder=${t('Search')} .value=${this.search} @input=${(e:Event)=>{this.search=(e.target as HTMLInputElement).value;this.requestUpdate();}}>
    ${roots.map(branch)}`;
  }
  private locations(c:Controls,local:boolean){
    const {data,t,set}=c,mode=local?'local':'global',v=record(data[mode]);
    const columns=str(record(v.layout).wlan_columns)||'auto';
    const layoutSlider=(key:keyof typeof deviceWidths|'max_wlan_columns',label:string)=>{
      const {min,max,initial}=key==='max_wlan_columns'?columnLimits:deviceWidths[key],path=['local','layout',key];
      const width=at(data,path)??initial;
      return html`<div class="width-slider">
        <label><span>${t(label)} <span class="width-value" aria-hidden="true">${width}</span></span>
          <input type="range" min=${min} max=${max} step=${key==='max_wlan_columns'?1:10} .value=${str(width)}
            @input=${(e:Event)=>set(path,(e.target as HTMLInputElement).valueAsNumber)}>
        </label>
        <button type="button" ?disabled=${width===initial} @click=${()=>set(path)}>${t('Reset')}</button>
      </div>`;
    };
    const devices=items(data.devices).map(record).filter(d=>allowed(d,mode)&&d[mode]);
    const name=(id:unknown)=>!local&&id==='home'?str(record(v.home).name)||'Home':
      this.model?.byId.get(str(id))?.name||str(devices.find(d=>d.id===id)?.name)||str(id)||'?';
    const ids=devices.map(d=>[str(d.id),name(d.id)] as [string,string]);
    const vpn=(role:string)=>ids.filter(([id])=>devices.some(d=>d.id===id&&record(d.global).placement===role));
    const board=this.board.render(c,mode,this.model,next=>this.commit(next),i=>this.go('Devices',i));
    const group=(key:string,label:string,create:Data)=>{
      const list=items(v[key]),opts=refs(data,[mode,'floors']);
      const links=key==='connections';
      const indexed=list.map((x,j)=>({x,j,title:`${name(record(x).from)} → ${name(record(x).to)}`}));
      if(links)indexed.sort((a,b)=>a.title.localeCompare(b.title,undefined,{numeric:true,sensitivity:'base'}));
      return html`<h3>${t(label)}</h3>${repeat(indexed,entry=>entry.j,({x,j,title})=>{
        const p=[mode,key,j],item:Data=typeof x==='string'?{id:x}:record(x);
        const target=`${local?key:'vpns'}/${j}`;
        const choose=(k:string,l:string,o:[string,string][])=>c.pick(l,str(item[k]),o,x=>set([...p,k],x||undefined));
        return html`<details data-target=${target} @toggle=${(e:Event)=>{
          if((e.target as HTMLDetailsElement).open){this.target=target;this.publish();}
        }}><summary>${links?title:str(item.name??item.id)}</summary>
          ${key==='connections'?html`
            ${choose('from','From',local?ids:record(v.home).enabled===false?vpn('location'):[['home','Home'],...vpn('location')])}${choose('to','To',local?
              ids.filter(([id])=>item.type!=='wlan'||!devices.some(d=>d.id===id&&d.type==='desktop')):vpn('server'))}
            ${local?html`${c.pick('Type',str(item.type)||'lan',options(devices.some(d=>d.type==='desktop'&&(d.id===item.to||d.id===item.from))?['lan']:['lan','wlan']),x=>{
              const next:Data={...item,type:x};if(x==='wlan')delete next.poe;set(p,next);
            },false)}${item.type==='wlan'?nothing:c.toggle([...p,'poe'],'PoE',false)}`
              :html`${c.input([...p,'name'],'Name')}${c.source([...p,'status'],'Status','mapping')}`}`
          :html`${typeof x==='string'?nothing:c.input([...p,'id'],'ID')}${c.input([...p,'name'],'Name')}
            ${key==='groups'?html`${choose('floor','Floor',opts)}${choose('parent','Parent',refs(data,[mode,key],str(item.id)))}`:
              html`${c.input([...p,'min_height'],'Minimum height','number')}${c.input([...p,'lan_gap'],'LAN gap','number')}${c.input([...p,'wlan_gap'],'WLAN gap','number')}`}`}
          <button @click=${()=>set(p)}>${t('Remove')}</button>
          ${links?nothing:[-1,1].map(delta=>html`<button ?disabled=${!list[j+delta]} @click=${()=>{
            const copy=[...list];copy.splice(j,1);copy.splice(j+delta,0,x);set([mode,key],copy);
          }}>${delta<0?'↑':'↓'}</button>`)}</details>`;
      })}<button @click=${()=>set([mode,key],[...list,create])}>+ ${t('Add')}</button>`;
    };
    return html`${local?html`<details data-building><summary>${t('Building')}</summary>
      ${c.input(['local','name'],'Name')}${c.input(['local','subnet'],'Subnet')}
      ${group('floors','Floors',{id:nextId(data,'floor')})}
      ${group('groups','Groups',{id:nextId(data,'rack'),floor:refs(data,['local','floors'])[0]?.[0]})}</details>
      <details><summary>${t('Layout')}</summary>
      <details><summary>${t('Roof summary')}</summary>${c.toggle(['local','layout','show_subnet'],'Show subnet')}
      ${counters.map(k=>c.toggle(['local','roof',k],k,false))}</details>
      ${c.pick('WLAN columns',columns,[['auto',t('Automatic')],...options(['1','2','3','4'])],
        x=>set(['local','layout','wlan_columns'],x==='auto'?undefined:Number(x)),false)}
      ${columns==='auto'?html`<small>${t('Fits the available card width, including fullscreen.')}</small>
        ${layoutSlider('max_wlan_columns','Maximum WLAN columns')}`:nothing}
      ${layoutSlider('lan_width','LAN width')}${layoutSlider('wlan_width','WLAN width per column')}
      </details>
      <details data-target="wan"><summary>WAN</summary>
      ${c.pick('Router',str(record(v.wan).router),ids.filter(([id])=>items(data.devices).some(x=>record(x).id===id&&record(x).type==='router')),
        x=>x?set(['local','wan','router'],x):set(['local','wan']))}
      ${v.wan?c.input(['local','wan','label'],'Label'):nothing}</details>`
      :html`<details data-target="home"><summary>${t('General')}</summary>${c.input(['global','name'],'Name')}${c.toggle(['global','home','enabled'],'Home')}${c.input(['global','home','name'],'Home')}</details>`}
      ${board}
      ${group('connections',local?'Connections':'VPN',local?{type:'lan'}:{type:'vpn'})}`;
  }
  protected render(){
    const t=translator(this.ha.language??this.ha.locale?.language);
    const reg=new Registry(this.ha,this.registry.snapshot());
    try{
      const config=parseCard(this.data);
      this.model=resolve(config,reg,this.wlanHistory.read(config,this.ha.user?.id));
      this.wlanHistory.remember(this.model,true);
    }catch(e){this.model=undefined;this.error=String(e);}
    if(this.isConnected)this.reachability.schedule(this.model?.nextExpiry);
    let data=this.data;
    if(this.page==='Local'&&this.model){
      const devices=items(data.devices).map(record);
      data={...data,devices:devices.map((d,i)=>this.model?.inventory[i].config.local&&!d.local?
        {...d,local:{placement:'automatic',connection:'wlan'}}:d)};
    }
    const c=new Controls(data,this.ha,t,this.set,reg);
    this.toggleAttribute('data-animate',this.model?.config.animations===true);
    return html`<header>${this.page?html`<button @click=${()=>this.go(this.selected>=0?this.returnPage:'')}>← ${t('Back')}</button>`:nothing}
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
