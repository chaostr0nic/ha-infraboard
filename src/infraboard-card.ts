import {LitElement,html,nothing} from 'lit';
import {styleMap} from 'lit/directives/style-map.js';
import {parseCard,type CardConfig} from './config/card.js';
import {Registry,RegistryAccess,type HA} from './registry.js';
import {ReachabilityTimer,resolve,type Resolved} from './state/resolve.js';
import {WlanHistory} from './state/wlan.js';
import {layout} from './layout/building.js';
import {diagram,styles} from './render/diagram.js';
import {resolveTopology} from './state/topology.js';
import {topologyDiagram} from './render/topology.js';
import {NetworkTable,networkStyles} from './render/network.js';
import {DiagramZoom,zoomStyles} from './render/zoom.js';
import {stubConfig} from './editor.js';
import {translator} from './editor/language.js';
import {attachPreview,type Selection} from './editor/preview.js';

const settings={offline:'Show offline WLAN devices',address:'Show addresses',connections:'Show connections',roof:'Roof summary',animations:'Animations'};
type Options=Partial<Record<keyof typeof settings,boolean>>;
export class InfraBoardCard extends LitElement {
  static styles=[styles,networkStyles,zoomStyles];
  static getConfigElement(){return document.createElement('infraboard-editor');}
  static getStubConfig(){return stubConfig();}
  private config?:CardConfig;
  private ha:HA={states:{}};
  private registry=new RegistryAccess(()=>this.refresh());
  private model?:Resolved;
  private wlanHistory=new WlanHistory();
  private reachability=new ReachabilityTimer(()=>this.refresh());
  // hui-card assigns a boolean to `preview`, including after connectedCallback.
  declare preview?:boolean;
  private previewLink?:ReturnType<typeof attachPreview>;
  private selection?:Selection;
  private view='local';
  private menu=false;
  private options:Options={};
  private key='';
  private network=new NetworkTable(()=>this.requestUpdate());
  private localZoom=new DiagramZoom(()=>this.requestUpdate());
  private globalZoom=new DiagramZoom(()=>this.requestUpdate());
  private get zoom(){return this.view==='table'?undefined:this.view==='local'?this.localZoom:this.globalZoom;}
  private expanded=false;
  private escape=(e:KeyboardEvent)=>{
    if(e.key==='Escape'&&this.expanded)this.closeOverlay();
  };
  private closeOverlay(){
    const board=this.renderRoot.querySelector<HTMLElement>('.board');
    if(board?.hasAttribute('popover')){
      board.hidePopover();
      board.removeAttribute('popover');
    }
    window.removeEventListener('keydown',this.escape);
    this.expanded=false;
    this.requestUpdate();
  }
  private async fullscreen(){
    const board=this.renderRoot.querySelector<HTMLElement>('.board')!;
    if(this.expanded)return this.closeOverlay();
    if(this.shadowRoot?.fullscreenElement===board)return document.exitFullscreen();
    this.menu=false;
    if(document.fullscreenEnabled){
      try{await board.requestFullscreen();return;}catch{/* Embedded dashboards may block fullscreen. */}
    }
    if(!this.isConnected)return;
    if(typeof board.showPopover==='function'){
      board.popover='manual';
      board.showPopover();
    }
    this.expanded=true;
    window.addEventListener('keydown',this.escape);
    this.requestUpdate();
  }
  private ratio=1;
  private sceneWidth=0;
  private observedScene?:Element;
  private resize=new ResizeObserver(([entry])=>{
    if(entry.target!==this.observedScene)return;
    const width=Math.floor(entry.contentRect.width);
    if(!width||width===this.sceneWidth)return;
    this.sceneWidth=width;
    if(this.view!=='table')this.requestUpdate();
  });
  connectedCallback(){
    super.connectedCallback();
    this.previewLink=attachPreview(this,s=>{
      this.selection=s;
      if(s)this.view=s.view;
      this.requestUpdate();
    });
    this.addEventListener('click',this.edit,true);
    this.requestUpdate();
    this.refresh();
  }
  disconnectedCallback(){
    this.reachability.schedule();
    this.resize.disconnect();this.observedScene=undefined;
    if(this.expanded)this.closeOverlay();
    this.localZoom.attach();this.globalZoom.attach();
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
    const scene=this.renderRoot.querySelector('.scene');
    if(this.isConnected&&scene&&scene!==this.observedScene){
      this.resize.disconnect();
      this.observedScene=scene;
      this.resize.observe(scene);
    }
    const zoom=this.zoom;
    for(const z of [this.localZoom,this.globalZoom])if(z!==zoom)z.attach();
    if(this.isConnected)zoom?.attach(this.renderRoot.querySelector<HTMLElement>('.scene ha-card')??undefined);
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
      this.network.load(key);
      try{if(key)this.options=JSON.parse(localStorage.getItem(key)??'{}')??{};}catch{/* Storage is optional. */}
    }
    this.registry.update(this.ha,c.devices.flatMap(d=>d.sources.map(s=>s.device_id)));
    const o=this.options;
    this.model=resolve({...c,offline:o.offline??c.offline,animations:o.animations??c.animations,
      local:{...c.local,show_address:o.address??c.local.show_address,show_connections:o.connections??c.local.show_connections,
        roof:o.roof===false?[]:o.roof&&!c.local.roof.length?['online','offline','lan','wlan','aps']:c.local.roof}},
      new Registry(this.ha,this.registry.snapshot()),this.wlanHistory.read(c,this.ha.user?.id));
    this.wlanHistory.remember(this.model,!!this.previewLink);
    this.reachability.schedule(this.model.nextExpiry);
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
    const width=this.sceneWidth||this.clientWidth;
    const scene=local?layout(m,width):this.view==='table'?undefined:topologyDiagram(resolveTopology(m,t),'Internet',t,width);
    this.ratio=scene?scene.height/scene.width:Math.max(.4,m.devices.length*.09);
    const full=this.expanded||!!this.shadowRoot?.fullscreenElement;
    const fullLabel=t(full?'Exit fullscreen':'Fullscreen');
    return html`<div class=${this.expanded?'board expanded':'board'} style=${`--ib-font-scale:${m.config.fontScale}`} @fullscreenchange=${()=>this.requestUpdate()}>
    <nav @click=${(e:Event)=>e.stopPropagation()}>${['Local','Table','Global'].map(label=>{
      const v=label.toLowerCase();
      return html`<button type="button" aria-pressed=${this.view===v} @click=${()=>{
        this.view=v;this.menu=false;this.previewLink?.navigate(v);this.requestUpdate();
      }}>${t(label)}</button>`;
    })}
      <span class="secondary-nav"></span>
      ${this.view==='global'?this.globalZoom.render(t):nothing}
      ${scene||full?html`<button title=${fullLabel} aria-label=${fullLabel} @click=${this.fullscreen}>
        <ha-icon .icon=${full?'mdi:fullscreen-exit':'mdi:fullscreen'}></ha-icon></button>`:nothing}
      <button title=${t('Display options')} aria-expanded=${this.menu} @click=${()=>{this.menu=!this.menu;this.requestUpdate();}}><ha-icon icon="mdi:tune"></ha-icon></button>
      ${path?html`<button title=${t('Edit')} @click=${()=>this.dispatchEvent(new CustomEvent('ll-edit-card',{detail:{path},bubbles:true,composed:true}))}><ha-icon icon="mdi:cog"></ha-icon></button>`:nothing}
      ${this.menu?html`<div class="options">${(Object.keys(settings) as (keyof Options)[]).map(k=>html`<label><input type="checkbox" .checked=${current[k]}
        @change=${()=>{this.options[k]=!current[k];this.save();}}>${t(settings[k])}</label>`)}
        <button @click=${()=>{this.options={};this.save();}}>${t('Reset')}</button></div>`:nothing}</nav>
      <div class="scene" ?data-diagram=${!!scene} ?data-zoomed=${this.zoom?.zoomed} ?data-animate=${m.config.animations} ?data-preview=${!!this.selection} style=${styleMap(Object.fromEntries(Object.entries(m.config.colors).map(([k,v])=>[`--infraboard-${k}`,v])))}>
        ${!scene?this.network.render(m,t):'content' in scene?scene.content:diagram(scene,'Internet',m.config.animations,this.selection?m.config.local:undefined)}
        ${local?this.localZoom.render(t):nothing}
      </div></div>`;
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
