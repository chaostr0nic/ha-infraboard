import {LitElement,html,nothing} from 'lit';
import {styleMap} from 'lit/directives/style-map.js';
import {parseCard,type CardConfig} from './config/card.js';
import {Registry,RegistryAccess,type HA} from './registry.js';
import {resolve,type Resolved} from './state/resolve.js';
import {layout} from './layout/building.js';
import {diagram,styles} from './render/diagram.js';
import {resolveTopology} from './state/topology.js';
import {topologyDiagram} from './render/topology.js';
import {NetworkTable,networkStyles} from './render/network.js';
import {stubConfig} from './editor.js';
import {translator} from './editor/language.js';
import {attachPreview,type Selection} from './editor/preview.js';

const settings={offline:'Show offline WLAN devices',address:'Show addresses',connections:'Show connections',roof:'Roof summary',animations:'Animations'};
type Options=Partial<Record<keyof typeof settings,boolean>>;
export class InfraBoardCard extends LitElement {
  static styles=[styles,networkStyles];
  static getConfigElement(){return document.createElement('infraboard-editor');}
  static getStubConfig(){return stubConfig();}
  private config?:CardConfig;
  private ha:HA={states:{}};
  private registry=new RegistryAccess(()=>this.refresh());
  private model?:Resolved;
  // hui-card assigns a boolean to `preview`, including after connectedCallback.
  declare preview?:boolean;
  private previewLink?:ReturnType<typeof attachPreview>;
  private selection?:Selection;
  private view='local';
  private table=false;
  private menu=false;
  private options:Options={};
  private key='';
  private network=new NetworkTable(()=>this.requestUpdate());
  private ratio=1;
  connectedCallback(){
    super.connectedCallback();
    this.previewLink=attachPreview(this,s=>{
      this.selection=s;
      if(s){this.table=s.table??this.table;this.view=s.view;}
      this.requestUpdate();
    });
    this.addEventListener('click',this.edit,true);
    this.refresh();
  }
  disconnectedCallback(){
    this.removeEventListener('click',this.edit,true);
    this.previewLink?.disconnect();this.previewLink=undefined;this.registry.disconnect();super.disconnectedCallback();
  }
  private edit=(event:MouseEvent)=>{
    if(!this.selection)return;
    const path=event.composedPath();
    const el=path.find(e=>e instanceof Element&&e.hasAttribute('data-edit'));
    if(!(el instanceof Element))return;
    event.stopPropagation();
    const metric=path.find(e=>e instanceof Element&&e.hasAttribute('data-metric'));
    this.previewLink?.open({view:this.view,target:el.getAttribute('data-edit')!,metric:metric instanceof Element?metric.getAttribute('data-metric')!:undefined});
  };
  protected updated(){
    this.renderRoot.querySelectorAll('[data-edit]').forEach(el=>el.toggleAttribute('data-selected',el.getAttribute('data-edit')===this.selection?.target));
  }
  setConfig(input:unknown){
    const config=parseCard(input);
    if(this.config?.defaultView!==config.defaultView)this.view=this.selection?.view??config.defaultView;
    this.config=config;this.refresh();
  }
  set hass(ha:HA){
    const prev=this.ha;
    this.ha=ha;
    if(!this.model||prev.connection!==ha.connection||prev.user!==ha.user||prev.language!==ha.language||prev.locale?.language!==ha.locale?.language||
      prev.entities!==ha.entities||prev.devices!==ha.devices||[...this.model.dependencies].some(id=>prev.states[id]!==ha.states[id]))this.refresh();
  }
  private refresh(){
    const c=this.config;
    if(!c||!this.isConnected)return;
    const key=this.previewLink?'':`infraboard:2:${this.ha.user?.id}:${location.pathname}:${c.local.title}`;
    if(key!==this.key){
      this.key=key;this.options={};
      try{if(key)this.options=JSON.parse(localStorage.getItem(key)??'{}')??{};}catch{/* Storage is optional. */}
    }
    this.registry.update(this.ha,c.devices.flatMap(d=>d.sources.map(s=>s.device_id)));
    const o=this.options;
    this.model=resolve({...c,offline:o.offline??c.offline,animations:o.animations??c.animations,
      local:{...c.local,show_address:o.address??c.local.show_address,show_connections:o.connections??c.local.show_connections,
        roof:o.roof===false?[]:o.roof&&!c.local.roof.length?['online','offline','lan','wlan','aps']:c.local.roof}},
      new Registry(this.ha,this.registry.snapshot()));
    this.requestUpdate();
  }
  private editPath(){
    if(this.previewLink||!this.ha.user?.is_admin)return;
    let card:Node|undefined,path:unknown[]|undefined;
    for(let n:Node|null=this;n;n=n instanceof ShadowRoot?n.host:n.parentNode){
      if(!(n instanceof HTMLElement))continue;
      const host=n as HTMLElement&{cards?:Node[];path?:unknown[];lovelace?:{mode?:string;config?:{strategy?:unknown}}};
      if(n.localName==='hui-card'){
        if(card)return;
        card=n;
      }
      if(card&&Array.isArray(host.cards)&&host.cards.includes(card)&&Array.isArray(host.path))path=[...host.path,'cards',host.cards.indexOf(card)];
      if(n.localName==='hui-view'&&host.lovelace?.mode==='storage'&&!host.lovelace.config?.strategy)return path;
    }
  }
  getGridOptions(){return {columns:12,rows:'auto',min_columns:6,min_rows:4};}
  getCardSize(){return Math.ceil((this.ratio*(this.clientWidth||480)+52)/50);}
  protected render(){
    const m=this.model;
    if(!m)return nothing;
    const t=translator(this.ha.language??this.ha.locale?.language);
    const local=this.view==='local',path=this.editPath();
    const current={offline:m.config.offline,address:m.show_address,connections:m.show_connections,roof:!!m.roof.length,animations:m.config.animations};
    const scene=local?this.table?undefined:layout(m):topologyDiagram(resolveTopology(m),'Internet',t);
    this.ratio=scene?scene.height/scene.width:Math.max(.4,m.devices.length*.09);
    return html`<nav @click=${(e:Event)=>e.stopPropagation()}>${['local','global'].map(v=>html`<button type="button" aria-pressed=${this.view===v} @click=${()=>{
      this.view=v;this.menu=false;this.previewLink?.navigate(v,this.table);this.requestUpdate();
    }}>${t(v==='local'?'Local':'Global')}</button>`)}
      <span class="secondary-nav">${local?[false,true].map(v=>html`<button title=${t(v?'Table':'Diagram')} aria-pressed=${this.table===v}
        @click=${()=>{this.table=v;this.menu=false;this.previewLink?.navigate(this.view,v);this.requestUpdate();}}><ha-icon .icon=${v?'mdi:table':'mdi:home-outline'}></ha-icon></button>`):nothing}</span>
      <button title=${t('Display options')} aria-expanded=${this.menu} @click=${()=>{this.menu=!this.menu;this.requestUpdate();}}><ha-icon icon="mdi:tune"></ha-icon></button>
      ${path?html`<button title=${t('Edit')} @click=${()=>this.dispatchEvent(new CustomEvent('ll-edit-card',{detail:{path},bubbles:true,composed:true}))}><ha-icon icon="mdi:cog"></ha-icon></button>`:nothing}
      ${this.menu?html`<div class="options">${(Object.keys(settings) as (keyof Options)[]).map(k=>html`<label><input type="checkbox" .checked=${current[k]}
        @change=${()=>{this.options[k]=!current[k];this.save();}}>${t(settings[k])}</label>`)}
        <button @click=${()=>{this.options={};this.save();}}>${t('Reset')}</button></div>`:nothing}</nav>
      <div class="scene" ?data-animate=${m.config.animations} ?data-preview=${!!this.selection} style=${styleMap(Object.fromEntries(Object.entries(m.config.colors).map(([k,v])=>[`--infraboard-${k}`,v])))}>
        ${!scene?this.network.render(m,t):'content' in scene?scene.content:diagram(scene,'Internet',m.config.animations,this.selection?m.config.local:undefined)}
      </div>`;
  }
  private save(){
    try{if(this.key)localStorage.setItem(this.key,JSON.stringify(this.options));}catch{/* Session only. */}
    this.refresh();
  }
}
if(!customElements.get('infraboard-card'))customElements.define('infraboard-card',InfraBoardCard);
const dashboard=window as Window&{customCards?:{type:string;name:string;description:string}[]};
dashboard.customCards??=[];
if(!dashboard.customCards.some(c=>c.type==='infraboard-card'))dashboard.customCards.push({type:'infraboard-card',name:'InfraBoard',description:'Local and global infrastructure'});
