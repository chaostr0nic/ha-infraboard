import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import { defaultColors, parseCard } from './config/card.js';
import { counters, deviceWidths, parseConfig } from './config/building.js';
import { accessPoints, mapped, trackerInfo, value, wirelessBand } from './state/resolve.js';
import { bindings, metricLabel, trackerId } from './config/shared.js';
import { simplify } from './editor/simplify.js';
import { TrackerImport, trackerPreview } from './editor/trackers.js';
import { DeviceTools, suggestions } from './editor/tools.js';
import { icons } from './render/diagram.js';
import { Controls, type EditorHA, type Option } from './editor/controls.js';
import { at, buildings, descendants, idOf, items, labelOf, linkConflict, location, place,
  record, removeNode, rename, str, write, type Data, type Path, type Value } from './editor/model.js';
import { translator } from './editor/language.js';
import { networkPanel } from './editor/network.js';
import { editorStyles } from './editor/styles.js';
import { metricTemplates } from './editor/templates.js';
import { attachEditor, type Selection } from './editor/preview.js';

export const stubConfig = () => ({type:'custom:infraboard-card',views:[{id:'home',name:'Home',layout:'building',floors:['Ground floor']}]});
const sections:Record<string,[string,string]> = {
  vpns:['VPN','mdi:vpn'],tools:['Device tools','mdi:tools'],
  trackers:['Import WLAN devices','mdi:wifi-plus'], simplify:['Simplify configuration','mdi:broom'],
  views:['Views','mdi:view-dashboard'], settings:['View settings','mdi:tune'], floors:['Floors','mdi:layers'],
  groups:['Groups','mdi:server'], devices:['Devices','mdi:devices'], connections:['Connections','mdi:lan-connect'],
  clients:['Clients','mdi:wifi'], wan:['WAN','mdi:web'], mobiles:['Mobiles','mdi:cellphone'],
  network:['Network','mdi:ip-network'], appearance:['Appearance','mdi:palette'], general:['General','mdi:cog']
};
const options = (values:Value[]):Option[] => values.map(v=>[idOf(v),labelOf(v)===idOf(v) ? idOf(v) : `${labelOf(v)} (${idOf(v)})`]);

export class InfraBoardEditor extends LitElement {
  static styles = editorStyles;
  private draft:Data=stubConfig();
  private ha:EditorHA={states:{}};
  private section='home';
  private viewIndex=0;
  private selected?:Path;
  private search='';
  private template='server';
  private addressMode?:string;
  private error='';
  private pendingDelete=false;
  private drag?:Path;
  private importing=false;
  private trackerImport=new TrackerImport();
  private tools=new DeviceTools();
  private registryId='';
  private importEntity='';
  private importData:Data={};
  private lastValid='';
  private undo:string[]=[];
  private redo:string[]=[];
  private previewLink?:ReturnType<typeof attachEditor>;
  connectedCallback() {
    super.connectedCallback();
    this.previewLink=attachEditor(this,selection=>this.openPreviewTarget(selection));
    this.requestUpdate();
  }
  disconnectedCallback() {
    this.previewLink?.disconnect();
    super.disconnectedCallback();
  }
  protected updated() {
    if (!this.previewLink || this.error) return;
    const editingView=this.selected?.length===2 && this.selected[0]==='views';
    const view=editingView ? idOf(at(this.draft,this.selected!)) : idOf(this.view);
    const target=editingView ? 'settings' : this.selected?.slice(2).join('/') ?? this.section;
    this.previewLink.publish({view,target});
  }
  private async openPreviewTarget({view,target,metric}:Selection) {
    if (this.error) return;
    const index=items(this.draft.views).findIndex(v=>idOf(v)===view);
    if (index<0) return;
    const [section,...rest]=target.split('/');
    const path:Path=['views',index,section,...rest.map((key,i)=>i%2 ? key : Number(key))];
    if (rest.length && at(this.draft,path)===undefined) return;
    this.viewIndex=index;
    this.nav(section,rest.length ? path : undefined);
    await this.updateComplete;
    const details=this.renderRoot.querySelector<HTMLDetailsElement>('details.wireless,details.metrics');
    if (metric && details) details.open=true;
    const anchor=metric && details ? details.querySelector('summary') : this.renderRoot.querySelector('header');
    anchor?.scrollIntoView({block:'nearest'});
  }
  set hass(ha:EditorHA) { this.ha=ha; this.requestUpdate(); }
  setConfig(config:Data) {
    const snapshot=JSON.stringify(config);
    if (snapshot===this.lastValid) return;
    this.undo=[];this.redo=[];
    this.draft=structuredClone(config);
    this.lastValid=snapshot;
    const initial=items(config.views).findIndex(v=>idOf(v)===record(config.appearance).default_view);
    this.viewIndex=initial<0 ? 0 : initial;
    this.error='';
    this.nav('home');
    try {parseCard(config);} catch(e) {this.error=String(e);}
  }
  private get viewPath():Path { return ['views',this.viewIndex]; }
  private get view() { return record(at(this.draft,this.viewPath)); }
  private get t() { return translator(str(record(this.draft.appearance).language) || this.ha.locale?.language || this.ha.language); }
  private get controls() { return new Controls(this.draft,this.ha,this.t,(p,v)=>this.set(p,v)); }
  private nav(section:string,path?:Path) {
    if (section==='tools') this.tools=new DeviceTools();
    this.section=section; this.selected=path; this.pendingDelete=false; this.importing=false;
    this.addressMode=undefined;
    this.search=''; this.requestUpdate();
  }
  private restore(back:boolean) {
    const dirty=!!this.error || JSON.stringify(this.draft)!==this.lastValid;
    const snapshot=back && dirty ? this.lastValid : (back?this.undo:this.redo).pop();
    if (!snapshot) return;
    if (!dirty) (back?this.redo:this.undo).push(this.lastValid);
    this.lastValid=snapshot;
    this.draft=JSON.parse(snapshot);
    this.error='';
    this.viewIndex=Math.min(this.viewIndex,items(this.draft.views).length-1);
    this.nav('home');
    this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:structuredClone(this.draft)},bubbles:true,composed:true}));
  }
  private edit(fn:(draft:Data)=>void,atomic=false) {
    const next=structuredClone(this.draft);
    try {
      fn(next);
      if (!atomic) this.draft=next;
      parseCard(next);
      for (const v of items(next.views)) {
        const conflict=linkConflict(record(v));
        if (conflict) throw new Error(`${this.t('Port or link conflict')}: ${conflict}`);
      }
      this.error='';
      this.draft=next;
      if (JSON.stringify(next)===this.lastValid) {this.requestUpdate();return;}
      this.undo.push(this.lastValid);
      if (this.undo.length>50) this.undo.shift();
      this.redo=[];
      this.lastValid=JSON.stringify(next);
      this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:structuredClone(next)},bubbles:true,composed:true}));
    } catch (e) { this.error=e instanceof Error ? e.message : String(e); }
    this.requestUpdate();
  }
  private set(path:Path,value?:Value) {this.edit(d=>write(d,path,value));}
  private listPath():Path {return this.section==='views' ? ['views'] : [...this.viewPath,this.section];}
  private add(path:Path, item:Data) {
    const index=items(at(this.draft,path)).length;
    this.nav(this.section,[...path,index]);
    this.set(this.selected!,item);
  }
  private newItem(kind:string, parent?:string):Data {
    const floor=idOf(items(this.view.floors)[0]);
    switch(kind) {
      case 'views': return {id:'',layout:'building',floors:['Ground floor']};
      case 'connections': return {source:parent ?? '',target:'',type:'lan'};
      case 'vpns':return {name:'VPN',source:'',target:''};
      case 'groups': return {id:'',floor};
      case 'devices': return this.view.layout==='topology' ? {id:'',type:'server'} :
        {id:'',type:parent ? 'service':this.template,...(parent ? {parent} : {floor})};
      case 'mobiles': return {id:''};
      case 'clients': return {};
      default: return {id:''};
    }
  }
  private button(label:string,fn:()=>void,icon?:string) {
    return html`<button type="button" @click=${fn}>${icon ? html`<ha-icon .icon=${icon}></ha-icon>`:nothing}${this.t(label)}</button>`;
  }
  private selectView() {
    return this.controls.pick('View',String(this.viewIndex),items(this.draft.views).map((v,i)=>[String(i),labelOf(v) || '—']),
      s=>{this.viewIndex=Number(s);this.nav('home');},false);
  }
  private home() {
    const keys=this.view.layout==='topology' ? ['settings','devices','mobiles','vpns'] :
      ['settings','floors','groups','devices','connections','clients','wan'];
    return html`${this.selectView()}<div class="grid">${[...keys,'tools','network','appearance','views','general','simplify'].map(key=>{
      const [name,icon]=sections[key];
      return html`<button class="tile" @click=${()=>this.nav(key)}><ha-icon .icon=${icon}></ha-icon>
        ${this.t(name)} <small>${Array.isArray(this.view[key]) ? items(this.view[key]).length : ''}</small></button>`;
    })}</div>`;
  }
  private reorder(path:Path, index:number) {
    const listPath=path.slice(0,-1), from=Number(path.at(-1)), list=[...items(at(this.draft,listPath))];
    if (index<0 || index>=list.length || index===from) return;
    const selectedView=items(this.draft.views)[this.viewIndex];
    list.splice(index,0,list.splice(from,1)[0]);
    if (listPath.length===1 && listPath[0]==='views') this.viewIndex=list.indexOf(selectedView);
    this.set(listPath,list);
  }
  private drop(target:Path,locationKey?:'floor'|'parent') {
    const from=this.drag; this.drag=undefined;
    if (!from) return;
    if (locationKey) {
      const dest=idOf(at(this.draft,target));
      if(from.at(-2)==='groups' && locationKey==='parent' && target.at(-2)!=='groups') return;
      this.edit(d=>place(record(at(d,this.viewPath)),record(at(d,from)),locationKey,dest));
    } else if (JSON.stringify(from.slice(0,-1))===JSON.stringify(target.slice(0,-1))) {
      this.reorder(from,Number(target.at(-1)));
    }
  }
  private itemRow(path:Path,label:string,icon:string,open:()=>void, relocation=false, status?:boolean) {
    return html`<div class="row" draggable="true" @dragstart=${(e:DragEvent)=>{
      this.drag=path;e.dataTransfer?.setData('text/plain',label);
    }} @dragend=${()=>{this.drag=undefined;}} @dragover=${(e:DragEvent)=>e.preventDefault()}
      @drop=${(e:DragEvent)=>{e.preventDefault();e.stopPropagation();this.drop(path,relocation?'parent':undefined);}}>
      <button class="entry" @click=${open}><ha-icon .icon=${icon}></ha-icon> ${label || this.t('New device')}
        ${status===undefined?nothing:html`<span class=${status?'online':'offline'}>●</span>`}</button>
      ${relocation ? nothing : html`<button title=${this.t('Move up')} @click=${()=>this.reorder(path,Number(path.at(-1))-1)}>↑</button>
        <button title=${this.t('Move down')} @click=${()=>this.reorder(path,Number(path.at(-1))+1)}>↓</button>`}</div>`;
  }
  private deviceTree() {
    const view=this.view, nodes=buildings(view), floors=items(view.floors);
    const visible=new Set<Data>();
    for (const node of nodes) {
      if (!`${this.deviceLabel(node)} ${idOf(node)} ${node.tracker ?? ''}`.toLowerCase().includes(this.search.toLowerCase())) continue;
      let n:Data|undefined=node;
      while (n && !visible.has(n)) { visible.add(n); n=n.parent ? nodes.find(p=>p.id===n!.parent) : undefined; }
    }
    const visited=new Set<Data>();
    const tree=(n:Data):TemplateResult=>{
      visited.add(n);
      const group=items(view.groups).includes(n), section=group?'groups':'devices';
      const path=[...this.viewPath,section,items(view[section]).indexOf(n)];
      const status=this.status(n);
      return html`${this.itemRow(path,this.deviceLabel(n),str(n.icon)||icons[str(n.type)]||'mdi:server',()=>this.nav(section,path),true,status)}
        <div style="padding-inline-start:12px">${nodes.filter(c=>c.parent && c.parent===n.id && visible.has(c) && !visited.has(c)).map(tree)}</div>`;
    };
    return html`${floors.map((f,i)=>html`<section class="panel" @dragover=${(e:DragEvent)=>e.preventDefault()}
      @drop=${(e:DragEvent)=>{e.preventDefault();this.drop([...this.viewPath,'floors',i],'floor');}}>
      <strong>${labelOf(f)}</strong>${nodes.filter(n=>!n.parent && n.floor===idOf(f) && visible.has(n)).map(tree)}</section>`)}
      ${nodes.filter(n=>!visited.has(n) && visible.has(n)).map(n=>visited.has(n)?nothing:tree(n))}`;
  }
  private deviceLabel(n:Data) {
    return n.tracker && !n.name ? trackerInfo(str(n.tracker),this.ha.states).name ?? idOf(n) : labelOf(n);
  }
  private status(n:Data) {
    try {return mapped(bindings().mapping(n.status ?? n.tracker,'status'),this.ha.states);}
    catch {return undefined;}
  }
  private listing() {
    const path=this.listPath(), list=items(at(this.draft,path));
    const physical=this.section==='devices' && this.view.layout==='building';
    const name=(v:Value)=>{
      const c=record(v);
      if (c.tracker) return this.deviceLabel(c);
      return this.section==='connections' ? `${c.source || '…'} → ${c.target || '…'} · ${c.poe?'LAN (PoE)':c.type}` : labelOf(v);
    };
    const row=(v:Value,i:number)=>this.itemRow([...path,i],name(v),icons[str(record(v).type)] ?? sections[this.section][1],
      ()=>this.nav(this.section,[...path,i]),false,this.section==='clients'?this.status(record(v)):undefined);
    const matches=(v:Value)=>name(v).toLowerCase().includes(this.search.toLowerCase());
    const sources=new Set(list.map(c=>str(record(c).source)));
    return html`${this.section==='clients' ? this.controls.entity('','Add device tracker',entity=>{
      if (entity) this.add(path,{tracker:entity});
    },'device_tracker'):nothing}<div class="toolbar">
      ${physical?this.controls.pick('Device template',this.template,Object.keys(icons).concat('custom').map(k=>[k,this.t(k)]),v=>{this.template=v;this.requestUpdate();},false):nothing}
      ${this.button(this.section==='clients'?'Add manually':'Add',()=>this.add(path,this.newItem(this.section)),'mdi:plus')}
      ${this.section==='clients'?this.button('Import WLAN devices',()=>{this.trackerImport=new TrackerImport();this.nav('trackers');},'mdi:wifi-plus'):nothing}
      ${physical?this.button('Use HA device',()=>{this.importing=true;this.registryId='';this.importEntity='';
        this.importData=this.newItem('devices');this.requestUpdate();}):nothing}
      </div><label>${this.t('Search')}<input type="search" .value=${this.search} @input=${(e:Event)=>{this.search=(e.target as HTMLInputElement).value;this.requestUpdate();}}></label>
      ${physical?this.deviceTree():this.section==='connections'?[...sources].map(s=>html`<section><h3>${s}</h3>
        ${list.map((v,i)=>str(record(v).source)===s && matches(v)?row(v,i):nothing)}</section>`):
      list.map((v,i)=>matches(v)?row(v,i):nothing)}
      ${!list.length?html`<small>${this.t('No entries')}</small>`:nothing}`;
  }
  private registry() {
    const registry=Object.values(this.ha.devices ?? {});
    const device=registry.find(d=>d.id===this.registryId);
    const linked=Object.entries(this.ha.entities ?? {}).filter(([,e])=>e.device_id===device?.id && device);
    const name=device?.name_by_user || device?.name || str(this.ha.states[this.importEntity]?.attributes.friendly_name);
    const form=new Controls(this.importData,this.ha,this.t,(p,v)=>{write(this.importData,p,v);this.requestUpdate();});
    const chooseEntity=(id:string)=>{this.importEntity=id;this.requestUpdate();};
    const setBinding=(field:string)=>{
      if(field==='metrics') this.importData.metrics=[...items(this.importData.metrics),{entity:this.importEntity}];
      else this.importData[field]={entity:this.importEntity};
      this.requestUpdate();
    };
    return html`<h3>${this.t('Review device')}</h3>
      ${registry.length ? this.controls.pick('Select a device',this.registryId,registry.map(d=>[d.id,d.name_by_user||d.name||d.id]),
        v=>{this.registryId=v;this.importEntity='';this.importData=this.newItem('devices');this.requestUpdate();}) : this.t('Device registry unavailable')}
      ${device?html`<p>${[device.manufacturer,device.model,this.ha.areas?.[device.area_id??'']?.name].filter(Boolean).join(' · ')}</p>`:nothing}
      ${linked.length ? form.pick('Linked entities',this.importEntity,linked.map(([id])=>[id,id]),chooseEntity)
        : form.entity(this.importEntity,'Use entity',chooseEntity)}
      ${this.importEntity?html`<div class="actions">${[['status','Status'],['ip_entity','Live IP'],['metrics','Metrics']]
        .map(([k,l])=>this.button(l,()=>setBinding(k)))}</div>`:nothing}
      ${form.input(['id'],'Hostname / ID *')}${form.input(['name'],'Display name (optional)')}
      ${name?html`<button @click=${()=>{this.importData.name=name;this.requestUpdate();}}>${name}</button>`:nothing}
      ${form.pick('Floor',str(this.importData.floor),options(items(this.view.floors)),v=>{this.importData.floor=v;this.requestUpdate();})}
      ${this.importData.status?form.source(['status'],'Status','mapping'):nothing}
      ${this.importData.ip_entity?form.source(['ip_entity'],'Live IP'):nothing}
      ${items(this.importData.metrics).map((_,i)=>form.source(['metrics',i],'Metrics','metric',html`
        ${form.input(['metrics',i,'label'],'Label')}${form.input(['metrics',i,'unit'],'Unit')}`))}
      <div class="actions"><button ?disabled=${(!device&&!this.importEntity)||!this.importData.id} @click=${()=>{
        this.add(this.listPath(),structuredClone(this.importData));
      }}>${this.t('Apply device')}</button>${this.button('Cancel',()=>this.nav('devices'))}</div>`;
  }
  private general() {
    const p=['appearance'], app=record(this.draft.appearance), c=this.controls;
    return html`${c.pick('Default view',str(app.default_view),options(items(this.draft.views)),v=>this.set([...p,'default_view'],v||undefined))}
      ${c.toggle([...p,'tabs'],'Tabs')}
      ${c.toggle([...p,'animations'],'Animations')}
      ${c.pick('Language',str(app.language),[['','Auto'],['en','English'],['de','Deutsch']],v=>this.set([...p,'language'],v||undefined),false)}`;
  }
  private appearance() {
    const c=this.controls, path=this.viewPath, colors=record(record(this.draft.appearance).colors);
    return html`${this.view.layout==='building'?html`
      <fieldset><legend>${this.t('Device widths')}</legend>
        ${(Object.keys(deviceWidths) as (keyof typeof deviceWidths)[]).map(key=>{
          const {initial,min,max}=deviceWidths[key];
          const value=Number(this.view[key] ?? initial);
          return html`<label>${this.t(key==='lan_width'?'LAN devices':'WLAN devices')}: ${value}
            <input type="range" min=${min} max=${max} step="10" .value=${String(value)}
              @input=${(e:Event)=>this.set([...path,key],(e.target as HTMLInputElement).valueAsNumber)}>
          </label>`;
        })}
        ${this.button('Reset widths',()=>this.edit(d=>{
          const view=record(at(d,path));
          delete view.lan_width;
          delete view.wlan_width;
        }))}
      </fieldset>
      ${c.toggle([...path,'show_offline_clients'],'Show offline WLAN devices',false)}
      ${c.toggle([...path,'show_band'],'WLAN band',false)}
      ${c.toggle([...path,'show_address'],'Show addresses')}
      ${c.toggle([...path,'show_subnet'],'Show subnet in roof')}
      ${c.toggle([...path,'show_status'],'Show status')}${c.toggle([...path,'show_connections'],'Show connections')}`:nothing}
      ${c.input(['appearance','internet_label'],'Internet label')}
      <div class="grid">${Object.entries(defaultColors).map(([key,fallback])=>html`<label>${key.toUpperCase()}
        <input type="color" .value=${str(colors[key])||fallback} @change=${(e:Event)=>this.set(['appearance','colors',key],(e.target as HTMLInputElement).value)}></label>`)}</div>
      ${this.button('Reset colors',()=>this.set(['appearance','colors'],undefined))}`;
  }
  private identity(path:Path,label='Display name (optional)') {
    const c=this.controls;
    return html`${c.input([...path,'id'],'Hostname / ID *','text',v=>{
      this.edit(d=>rename(d,path,v));
      return idOf(at(this.draft,path));
    })}
      ${c.input([...path,'name'],label)}`;
  }
  private settings(path:Path) {
    const view=record(at(this.draft,path)), c=this.controls;
    return html`${this.identity(path)}
      ${c.pick('Type',str(view.layout),[['building',this.t('Building')],['topology',this.t('Topology')]],v=>this.set([...path,'layout'],v),false)}
      ${c.icon([...path,'icon'])}
      ${view.layout==='building'?html`${c.input([...path,'title'],'Roof label')}${c.input([...path,'subnet'],'Subnet')}
        <fieldset><legend>${this.t('Roof summary')}</legend>${counters.map((key,i)=>c.toggle([...path,'roof',key],['Online','Offline','LAN','WLAN','Active APs'][i],false))}</fieldset>`:nothing}`;
  }
  private placement(path:Path,group:boolean) {
    const node=record(at(this.draft,path)), view=this.view, exclusions=descendants(view,idOf(node));
    const parents=(group?items(view.groups):buildings(view)).filter(v=>!exclusions.has(idOf(v)));
    const choices:Option[]=[...options(items(view.floors)).map(([id,label]):Option=>[`floor:${id}`,`${this.t('Floor')} · ${label}`]),
      ...options(parents).map(([id,label]):Option=>[`parent:${id}`,`${this.t('Parent')} · ${label}`])];
    return this.controls.pick('Location',node.parent?`parent:${node.parent}`:`floor:${node.floor??''}`,choices,v=>{
      const key=v.startsWith('parent:')?'parent':'floor';
      this.edit(d=>place(record(at(d,this.viewPath)),record(at(d,path)),key,v.slice(key.length+1)));
    },false);
  }
  private traffic(path:Path) {
    const c=this.controls;
    return html`<fieldset><legend>${this.t('Live traffic')}</legend>
      ${['download','upload'].map((key,i)=>c.source([...path,key],i?'Upload':'Download','source',
        html`${c.input([...path,key,'unit'],'Rate unit override')}`))}</fieldset>`;
  }
  private connection(path:Path) {
    const c=this.controls, node=record(at(this.draft,path)), devices=options(items(this.view.devices));
    return html`${c.pick('From',str(node.source),devices.filter(([v])=>v!==node.target),v=>this.set([...path,'source'],v))}
      ${c.input([...path,'source_port'],'Source port')}
      ${c.pick('To',str(node.target),devices.filter(([v])=>v!==node.source),v=>this.set([...path,'target'],v))}
      ${c.input([...path,'target_port'],'Target port')}
      ${c.pick('Type',node.poe?'poe':str(node.type),[['lan','LAN'],['poe','LAN (PoE)'],['wlan','WLAN']],v=>this.edit(d=>{
        const link=record(at(d,path));
        link.type=v==='poe'?'lan':v;
        if (v==='poe') link.poe=true; else delete link.poe;
      }),false)}${node.type==='lan'?this.traffic(path):nothing}`;
  }
  private metrics(path:Path,choices:ReturnType<typeof suggestions>['metrics']) {
    const c=this.controls,list=items(at(this.draft,path));
    const type=str(record(at(this.draft,path.slice(0,-1))).type);
    return html`<details class="device-section metrics"><summary>${this.t('Metrics')}<small>${list.length}</small></summary>${list.map((v,i)=>{
      const p=[...path,i];
      const label=typeof v==='string' ? metricLabel(v) : str(record(v).label);
      return html`<div draggable="true" @dragstart=${(e:DragEvent)=>{this.drag=p;e.dataTransfer?.setData('text/plain',String(i));}}
        @dragover=${(e:DragEvent)=>e.preventDefault()} @drop=${(e:DragEvent)=>{e.preventDefault();this.drop(p);}}
        @dragend=${()=>{this.drag=undefined;}}>
        ${c.source(p,label||'Entity','metric',html`${c.input([...p,'label'],'Label')}${c.input([...p,'unit'],'Unit')}
          ${this.button('Move up',()=>this.reorder(p,i-1))}${this.button('Move down',()=>this.reorder(p,i+1))}`)}</div>`;
    })}<div class="actions">${this.button('Add',()=>this.set(path,[...list,{entity:''}]))}
      ${(metricTemplates[type]??[]).map(m=>this.button(m.label,()=>this.set(path,[...list,{...m,label:this.t(m.label),entity:''}])))}
      </div>${choices}</details>`;
  }
  private trackerField(path:Path) {
    const n=record(at(this.draft,path));
    const tracker=str(n.tracker);
    const selectTracker=(entity:string)=>{
      this.addressMode=undefined;
      this.edit(d=>{
        const node=record(at(d,path));
        if (tracker && !node.id) node.id=idOf(n);
        if (entity) {
          if (!node.id && (this.view.layout==='topology' || path.at(-2)!=='clients')) node.id=trackerId(entity);
          node.tracker=entity;
        } else delete node.tracker;
      });
    };
    const ap=record(n.ap);
    const legacy=str(ap.entity);
    const canConvert=!tracker && path.at(-2)==='clients' && legacy.startsWith('device_tracker.') &&
      ap.attribute==='ap_mac' && Object.keys(ap).length===2;
    return html`${this.controls.entity(tracker,'Device tracker',selectTracker,'device_tracker')}
      ${canConvert ? this.button('Use existing tracker',()=>this.edit(d=>{
        const node=record(at(d,path)), ip=record(node.ip_entity);
        node.tracker=legacy;
        delete node.ap;
        if (ip.entity===legacy && ip.attribute==='ip' && Object.keys(ip).length===2) delete node.ip_entity;
        if (node.ap_map && !Object.keys(record(node.ap_map)).length) delete node.ap_map;
      })):nothing}`;
  }
  private panel(title:string,hint:unknown,content:TemplateResult,kind='') {
    return html`<details class=${`device-section ${kind}`} ?open=${kind==='general'}>
      <summary>${this.t(title)}<small>${hint}</small></summary>${content}</details>`;
  }
  private deviceHeading(n:Data,name:string,address:string|undefined,online:boolean|undefined,icon:string) {
    const tracker=n.tracker ? trackerInfo(str(n.tracker),this.ha.states) : undefined;
    const caption=[str(n.hostname) || tracker?.hostname || idOf(n),address].filter(Boolean).join(' · ');
    return html`<div class="device-heading">
      <ha-icon .icon=${str(n.icon)||icon}></ha-icon>
      <div><strong>${name || this.t('New device')}</strong><small>${caption}</small></div>
      ${online===undefined?nothing:html`<span class=${online?'online':'offline'}>● ${online?'Online':'Offline'}</span>`}
    </div>`;
  }
  private deviceId(path:Path) {
    const id=idOf(at(this.draft,path));
    return html`<label>${this.t('Hostname / ID *')}<input .value=${id} @change=${(e:Event)=>{
      const el=e.target as HTMLInputElement;
      this.edit(d=>rename(d,path,el.value.trim()));
      el.value=idOf(at(this.draft,path));
    }}></label>`;
  }
  private advanced(path:Path,n:Data) {
    if (!idOf(n) && !n.tracker) return nothing;
    return this.panel('Advanced settings',idOf(n),html`
      ${idOf(n)?this.deviceId(path):nothing}
      ${n.tracker?trackerPreview(str(n.tracker),this.ha.states,this.t):nothing}`);
  }
  private device(path:Path,client=false) {
    const raw=record(at(this.draft,path)),c=this.controls;
    const n:Data={...raw,id:idOf(raw),type:raw.type ?? 'client'};
    const id=idOf(n), states=this.ha.states;
    const types=Object.keys(icons).concat('custom');
    const isCustom=!types.includes(str(n.type)) || n.type==='custom';
    const links=items(this.view.connections).map(record).filter(link=>link.source===n.id || link.target===n.id);
    const wlan=links.find(l=>l.type==='wlan' && l.target===id);
    const wireless=client || !!wlan;
    const children=items(this.view.devices).map(record).filter(d=>id && d.parent===id);
    const canHost=children.length>0 || ['server','nas','desktop','vm','service','container','custom'].includes(str(n.type)) || isCustom;
    const peer=(key:Value|undefined)=>items(this.view.devices).map(record).find(d=>idOf(d)===key);
    const peerName=(link:Data)=>{
      const key=link.source===id?link.target:link.source;
      const device=peer(key);
      return device?this.deviceLabel(device):str(key);
    };
    const choices=suggestions(n,c,(key,entity)=>this.set([...path,key],key==='metrics'?[...items(n.metrics),entity]:entity),!wireless);
    let address=str(n.ip)||(n.tracker?trackerInfo(str(n.tracker),states).ip:undefined);
    let status=this.status(n), name=this.deviceLabel(n);
    let association=wlan?peerName(wlan):'',band='',floor='',duplicate='';
    try {
      const view=parseConfig({views:[this.view]});
      const roaming=client ? view.clients.find(d=>d.id===id) : undefined;
      const device=roaming ?? view.devices.find(d=>d.id===id);
      if (device) {
        const info=device.tracker?trackerInfo(device.tracker,states):undefined;
        address=value(device.ip_entity,states) ?? device.ip ?? info?.ip;
        name=device.autoName ? info?.name ?? device.name : device.name;
        status=mapped(device.status,states);
        if (wireless) band=wirelessBand(device,states,roaming?.ap)?.text ?? '';
        if (roaming) {
          const present=mapped(roaming.presence,states);
          if (roaming.presence && (present!==true || !device.status)) status=present;
          const ap=accessPoints(view,states).match(roaming);
          association=ap?.name ?? this.t('Not mapped');
          floor=view.floors.find(f=>f.id===ap?.floor)?.label ?? '';
        }
        if (device.type==='access-point') duplicate=accessPoints(view,states).duplicates
          .filter(([,ids])=>ids.has(id)).map(([mac])=>mac).join(', ');
      }
    } catch { /* The editor already displays validation errors for incomplete drafts. */ }
    const linked=()=>{
      this.nav('connections');
      this.add(this.listPath(),this.newItem('connections',id));
    };
    const network=html`${this.address(path)}
      ${!client && n.type==='access-point'?html`<section class="panel">
        ${c.input([...path,'mac'],'AP MAC address')}
        ${c.source([...path,'mac_entity'],'AP MAC from entity')}
        ${c.values([...path,'macs'],'Additional MAC addresses / BSSIDs')}
        ${duplicate?html`<p class="warning">${this.t('Duplicate AP MAC')}: ${duplicate}</p>`:nothing}
      </section>`:nothing}
      ${!wireless || n.domain ? c.input([...path,'domain'],'Domain'):nothing}
      ${n.type==='router' && id && !client ? this.button('Set as Internet gateway',()=>this.set([...this.viewPath,'wan'],
        {...record(this.view.wan),type:'copper',source:id})):nothing}`;
    const general=html`${this.trackerField(path)}
      ${!id?this.deviceId(path):nothing}
      ${c.input([...path,'name'],'Display name (optional)')}
      ${c.pick('Type',isCustom?'custom':str(n.type),types.filter(v=>!client || v!=='access-point').map(v=>[v,this.t(v)]),v=>this.set([...path,'type'],v),false)}
      ${isCustom?c.input([...path,'type'],'Custom type'):nothing}
      ${!client?this.placement(path,false):nothing}${c.icon([...path,'icon'])}`;
    return html`${this.deviceHeading(n,name,address,status,icons[str(n.type)]||'mdi:devices')}
      ${this.panel('General',this.t(str(n.type)),general,'general')}
      ${this.panel('Network settings',address || str(n.domain) || '—',network)}
      ${wireless?this.panel('Wireless',[association,band].filter(Boolean).join(' · '),html`
        ${floor?html`<p>${this.t('Floor')}: ${floor}</p>`:nothing}
        ${c.source([...path,'band'],'WLAN band')}${client?this.roaming(path):nothing}`,'wireless'):nothing}
      ${this.panel('Status',status===undefined?this.t('Unknown'):status?'Online':'Offline',html`
        ${!n.status && n.tracker ? html`<small>${this.t('Automatic')} · ${n.tracker}</small>`:nothing}
        ${c.source([...path,'status'],'Status','mapping',undefined,true)}${choices.status}`)}
      ${!wireless || items(n.metrics).length?this.metrics([...path,'metrics'],choices.metrics):nothing}
      ${client ? nothing:this.panel('Connections',links.length===1?peerName(links[0]):links.length,html`
        ${links.map(l=>this.button(peerName(l),()=>this.nav('connections',[...this.viewPath,'connections',items(this.view.connections).indexOf(l)]),'mdi:lan-connect'))}
        ${n.id ? c.pick('Connected to','',options(items(this.view.devices).filter(v=>idOf(v)!==n.id &&
          !links.some(l=>l.source===idOf(v)||l.target===idOf(v)))),v=>{
          if(v) this.set([...this.viewPath,'connections'],[...items(this.view.connections),{source:v,target:idOf(n),type:'lan'}]);
        }):nothing}
        <button ?disabled=${!id} @click=${linked}>${this.t('Add connection')}</button>`)}
      ${!client && canHost?this.panel('Children',children.length,html`
        ${children.map(child=>this.button(this.deviceLabel(child),()=>this.nav('devices',[...this.viewPath,'devices',items(this.view.devices).indexOf(child)]),str(child.icon)||icons[str(child.type)]||'mdi:devices'))}
        <button ?disabled=${!id} @click=${()=>this.add(this.listPath(),this.newItem('devices',id))}>${this.t('Add child')}</button>`):nothing}
      ${this.advanced(path,n)}`;
  }
  private address(path:Path) {
    const node=record(at(this.draft,path)),c=this.controls;
    const mode=this.addressMode ?? (node.ip_entity?'entity':node.ip?'static':'none');
    return html`${c.pick('IP address',mode,[['none',this.t(node.tracker?'Automatic':'Unset')],['static',this.t('Static IP')],['entity',this.t('Live IP')]],v=>{
      this.addressMode=v;
      this.edit(d=>{
        const n=record(at(d,path));
        if(v!=='entity') delete n.ip_entity;
        if(v==='none') delete n.ip;
      });
    },false)}
      ${mode==='entity'?c.source([...path,'ip_entity'],'Live IP'):nothing}
      ${mode!=='none'?c.input([...path,'ip'],mode==='entity'?'Optional fallback when live IP is unavailable':'Static IP'):nothing}`;
  }
  private roaming(path:Path) {
    const c=this.controls, n=record(at(this.draft,path)), map=record(n.ap_map);
    const aps=options(items(this.view.devices).filter(v=>record(v).type==='access-point'));
    return html`${c.source([...path,'ap'],'AP association')}
      ${c.source([...path,'presence'],'Presence','mapping')}
      <details ?open=${Object.keys(map).length>0}><summary>${this.t('Manual AP overrides')}</summary>
      ${Object.entries(map).map(([key,v])=>html`${c.pick(key,str(v),aps,ap=>this.set([...path,'ap_map',key],ap))}
        ${this.button('Remove',()=>this.set([...path,'ap_map',key],undefined))}`)}
        <label>${this.t('Observed AP')}<input @change=${(e:Event)=>{
          const el=e.target as HTMLInputElement,key=el.value.trim();
          if(key && !Object.hasOwn(map,key)) this.set([...path,'ap_map',key],aps[0]?.[0]??'');
          el.value='';
        }}></label></details>
      ${c.pick('Unknown AP',str(this.view.unknown_ap)||'unassigned',[['unassigned',this.t('Unassigned')],['omit',this.t('Omit')]],
        v=>this.set([...this.viewPath,'unknown_ap'],v),false)}`;
  }
  private topology(path:Path,kind:string) {
    const n=record(at(this.draft,path)),c=this.controls, kids=items(n.children);
    const homes=items(this.draft.views).filter(v=>record(v).layout==='building');
    const home=record(homes.find(v=>idOf(v)===n.from_view));
    const sourceDevices=[...items(home.clients),...items(home.devices)];
    const linked=record(n.from_device ? sourceDevices.find(v=>idOf(v)===n.from_device) : n.type==='building'?home:undefined);
    const effective={...linked,...n};
    const mobile=kind==='mobiles',house=n.type==='building';
    const icon=house?'mdi:home-outline':mobile?'mdi:cellphone':kind==='children'?'mdi:cube-outline':'mdi:server';
    const status=this.status(effective);
    let address=str(effective.ip);
    if (!address && !house && effective.tracker) address=trackerInfo(str(effective.tracker),this.ha.states).ip ?? '';
    const source=n.ip_entity ?? (n.ip?undefined:linked.ip_entity);
    if (source) {
      try {address=value(bindings().source(source,'ip_entity'),this.ha.states) ?? address;}
      catch { /* Incomplete mapping; keep the fallback. */ }
    }
    const general=html`${kind==='devices'?c.pick('Type',str(n.type),[['building',this.t('Building')],['server',this.t('server')]],
      v=>this.edit(d=>{const node=record(at(d,path));node.type=v;if(v==='building') delete node.from_device;}),false):nothing}
      ${homes.length?c.pick('Source view',str(n.from_view),options(homes),v=>this.edit(d=>{
      const item=record(at(d,path));
      delete item.from_device;
      if (v) {
        item.from_view=v;
        if (item.type==='building' && !item.id) item.id=v;
      } else delete item.from_view;
    })):nothing}
      ${n.from_view && n.type!=='building' ? c.pick('Source device',str(n.from_device),options(sourceDevices),v=>this.edit(d=>{
        const item=record(at(d,path));
        if (v) {item.from_device=v;if (!item.id) item.id=v;} else delete item.from_device;
      })):nothing}
      ${this.trackerField(path)}${!idOf(n)?this.deviceId(path):nothing}
      ${c.input([...path,'name'],'Display name (optional)')}${c.icon([...path,'icon'])}`;
    return html`${this.deviceHeading(effective,this.deviceLabel(effective),address,status,icon)}
      ${this.panel('General',str(n.from_view),general,'general')}
      ${this.panel('Network settings',address||str(effective.domain),html`
        ${c.input([...path,'hostname'],'Hostname')}${this.address(path)}${c.input([...path,'domain'],'Domain')}
        ${house || n.subnet ? c.input([...path,'subnet'],'Subnet'):nothing}
        ${mobile ? c.source([...path,'network'],'Network label'):nothing}`)}
      ${this.panel('Status',status===undefined?this.t('Unknown'):status?'Online':'Offline',html`
        ${c.source([...path,'status'],'Status','mapping',undefined,true)}
        ${mobile?c.source([...path,'presence'],'Presence','mapping'):nothing}
        ${suggestions(n,c,(key,entity)=>this.set([...path,key],entity),false).status}`)}
      ${!mobile || n.summary ? this.panel('Summary',items(n.summary).length,html`${c.values([...path,'summary'],'Summary')}`):nothing}
      ${!mobile || kids.length || n.containers?this.panel('Child services',kids.length,html`
        ${c.source([...path,'containers'],'Containers','containers',html`${c.input([...path,'containers','name_key'],'Name field')}
          ${c.input([...path,'containers','domain_key'],'Domain field')}`)}
        ${kids.map((k,i)=>this.itemRow([...path,'children',i],labelOf(k),'mdi:cube-outline',()=>this.nav(this.section,[...path,'children',i])))}
        ${this.button('Add child',()=>this.add([...path,'children'],{id:''}))}`):nothing}
      ${this.advanced(path,n)}`;
  }
  private wan() {
    const p=[...this.viewPath,'wan'], n=record(this.view.wan), c=this.controls;
    return html`${c.pick('From',str(n.source),options(items(this.view.devices)),v=>this.set(p,v?{...n,type:'copper',source:v}:undefined))}
      ${n.source?html`${c.input([...p,'label'],'Label')}
        ${c.toggle([...p,'inherit_status'],'Use router status',false)}
        ${n.inherit_status ? nothing : c.source([...p,'status'],'Status','mapping')}${this.traffic(p)}`:nothing}`;
  }
  private duplicate(path:Path) {
    const original=at(this.draft,path);
    const copy=typeof original==='string'?{id:original}:structuredClone(record(original));
    const peers=items(at(this.draft,path.slice(0,-1)));
    const occupied=new Set([...peers,...buildings(this.view),...items(this.view.clients)].map(idOf));
    let id=`${idOf(copy)||'device'}-copy`;
    while(occupied.has(id)) id+='-copy';
    copy.id=id;
    this.add(path.slice(0,-1),copy);
  }
  private deleteItem(path:Path,cascade:boolean) {
    const kind=String(path.at(-2)), node=at(this.draft,path);
    if(kind==='floors' && buildings(this.view).some(d=>location(this.view,d)===idOf(node))) {
      this.error=this.t('Move devices off this floor first');this.pendingDelete=false;this.requestUpdate();return;
    }
    const parent=kind==='children'?path.slice(0,-2):undefined;
    this.nav(this.section,parent);
    this.edit(d=>{
      const view=record(at(d,this.viewPath));
      if(view.layout==='building' && ['devices','groups'].includes(kind) && idOf(node)) removeNode(view,record(at(d,path)),cascade);
      else {
        if (kind==='devices' && view.layout==='topology' && view.vpns) {
          view.vpns=items(view.vpns).filter(v=>record(v).source!==idOf(node) && record(v).target!==idOf(node));
        }
        if(kind==='views' && record(d.appearance).default_view===idOf(node)) delete record(d.appearance).default_view;
        write(d,path,undefined);
      }
    },true);
    this.viewIndex=Math.max(0,Math.min(this.viewIndex,items(this.draft.views).length-1));
  }
  private detail(path:Path) {
    const kind=String(path.at(-2)), n=at(this.draft,path), c=this.controls;
    let fields;
    switch(kind) {
      case 'views': fields=this.settings(path); break;
      case 'floors': {
        const floor=typeof n==='string'?{id:n}:record(n);
        const field=(key:string,label:string,type='text')=>html`<label>${this.t(label)}<input type=${type} .value=${str(floor[key])}
          @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).value, obj:Data={...floor};
            if(v) obj[key]=type==='number'?Number(v):v;else delete obj[key];this.set(path,obj);}}></label>`;
        fields=html`<label>ID *<input .value=${idOf(n)} @change=${(e:Event)=>this.edit(d=>rename(d,path,(e.target as HTMLInputElement).value.trim()))}></label>
          ${field('label','Floor label')}${field('min_height','Minimum height','number')}
          ${field('lan_gap','Wired spacing','number')}${field('wlan_gap','Wireless spacing','number')}
          ${this.button('Reset spacing',()=>{const copy={...floor};delete copy.lan_gap;delete copy.wlan_gap;delete copy.min_height;this.set(path,copy);})}`;break;
      }
      case 'groups': fields=html`${this.identity(path)}${this.placement(path,true)}`;break;
      case 'connections': fields=this.connection(path);break;
      case 'vpns': {
        const hosts=(type:string)=>options(items(this.view.devices).filter(v=>record(v).type===type));
        fields=html`${c.input([...path,'name'],'Label')}
          ${c.pick('Building',str(record(n).source),hosts('building'),v=>this.set([...path,'source'],v))}
          ${c.pick('server',str(record(n).target),hosts('server'),v=>this.set([...path,'target'],v))}
          ${c.source([...path,'status'],'Status','mapping')}`;
        break;
      }
      case 'clients': fields=this.device(path,true);break;
      default: fields=this.view.layout==='topology'?this.topology(path,kind):this.device(path);
    }
    const hasChildren=idOf(n) && buildings(this.view).some(child=>child.parent===idOf(n));
    return html`${fields}<div class="actions">${kind==='connections'?nothing:this.button('Duplicate',()=>this.duplicate(path))}
      <button ?disabled=${kind==='views' && items(this.draft.views).length<2} @click=${()=>{this.pendingDelete=true;this.requestUpdate();}}>${this.t('Remove')}</button></div>
      ${this.pendingDelete?html`<section class="panel"><strong>${this.t('Delete item?')}</strong><p>${this.t('Linked cables and mappings will be removed')}</p>
        ${this.button(hasChildren?'Delete and keep children':'Confirm',()=>this.deleteItem(path,false))}
        ${hasChildren?this.button('Delete subtree',()=>this.deleteItem(path,true)):nothing}
        ${this.button('Cancel',()=>{this.pendingDelete=false;this.requestUpdate();})}</section>`:nothing}`;
  }
  private back() {
    if (this.section==='trackers') return this.nav('clients');
    if (this.selected?.at(-2)==='children') this.nav(this.section,this.selected.slice(0,-2));
    else this.nav(this.selected || this.importing?this.section:'home');
  }
  protected render() {
    let body;
    if(this.selected) body=keyed(JSON.stringify(this.selected),this.detail(this.selected));
    else if(this.importing) body=this.registry();
    else switch(this.section) {
      case 'tools':body=this.tools.render(this.controls,this.viewIndex,()=>this.requestUpdate(),change=>{
        this.edit(change,true);return !this.error;
      });break;
      case 'trackers':body=this.trackerImport.render(this.view,this.ha.states,this.t,()=>this.requestUpdate(),clients=>{
        this.set([...this.viewPath,'clients'],[...items(this.view.clients),...clients]);
        this.nav('clients');
      });break;
      case 'simplify':{
        const {draft,changes}=simplify(this.draft);
        body=changes.length ? html`<p>${this.t('Remove these fields from all views?')}</p>
          <ul>${changes.map(change=>html`<li><code>${change}</code></li>`)}</ul>
          <div class="actions">${this.button('Apply changes',()=>{this.edit(d=>Object.assign(d,draft));this.nav('home');})}
          ${this.button('Cancel',()=>this.nav('home'))}</div>` : this.t('Nothing to simplify');
        break;
      }
      case 'home':body=this.home();break;
      case 'general':body=this.general();break;
      case 'appearance':body=this.appearance();break;
      case 'network':body=networkPanel(this.view,this.ha.states,this.t,this.draft);break;
      case 'settings':body=this.settings(this.viewPath);break;
      case 'wan':body=this.wan();break;
      default:body=this.listing();
    }
    return html`<header>${this.section!=='home'?this.button('Back',()=>this.back(),'mdi:arrow-left'):nothing}
      <strong>${this.section==='home'?'InfraBoard':this.t(sections[this.section][0])}</strong>
      <small>${this.selected?labelOf(at(this.draft,this.selected)):labelOf(this.view)}</small>
      <button title=${this.t('Undo')} ?disabled=${!this.undo.length && !this.error} @click=${()=>this.restore(true)}><ha-icon .icon=${'mdi:undo'}></ha-icon></button>
      <button title=${this.t('Redo')} ?disabled=${!this.redo.length || !!this.error} @click=${()=>this.restore(false)}><ha-icon .icon=${'mdi:redo'}></ha-icon></button></header>
      ${body}${this.error?html`<p role="alert">${this.error}<br>${this.t('Last valid configuration remains in the preview')}</p>`:nothing}
      ${!customElements.get('ha-selector')?html`<datalist id="ib-entities">${Object.entries(this.ha.states).map(([id,e])=>html`<option value=${id}>${e?.attributes.friendly_name}</option>`)}</datalist>`:nothing}`;
  }
}
if (!customElements.get('infraboard-editor')) customElements.define('infraboard-editor',InfraBoardEditor);
