import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { parseCard, type CardConfig, type View } from './config/card.js';
import { resolve, type States } from './state/resolve.js';
import { layout } from './layout/building.js';
import { diagram, styles } from './render/diagram.js';
import { resolveTopology } from './state/topology.js';
import { topologyDiagram } from './render/topology.js';
import { stubConfig } from './editor.js';
import { attachPreview, type Selection } from './editor/preview.js';
import { styleMap } from 'lit/directives/style-map.js';

export class InfraBoardCard extends LitElement {
  static styles = styles;
  static getConfigElement() { return document.createElement('infraboard-editor'); }
  static getStubConfig() { return stubConfig(); }
  private config?: CardConfig;
  private active?: View;
  private states: States = {};
  private scene?: { width:number; height:number; content:TemplateResult };
  private previewLink?:ReturnType<typeof attachPreview>;
  private selection?:Selection;

  connectedCallback() {
    super.connectedCallback();
    this.previewLink=attachPreview(this,selection=>{
      if (selection?.view===this.selection?.view && selection?.target===this.selection?.target) return;
      this.selection=selection;
      this.active=this.config?.views.find(v=>v.config.id===selection?.view) ?? this.active;
      this.refresh();
    });
    if (this.previewLink) this.addEventListener('click',this.previewClick,true);
  }
  disconnectedCallback() {
    this.previewLink?.disconnect();
    this.removeEventListener('click',this.previewClick,true);
    if (this.selection) {
      this.selection=undefined;
      this.refresh();
    }
    super.disconnectedCallback();
  }
  private previewClick=(event:MouseEvent)=>{
    if (!this.selection || !this.active) return;
    const path=event.composedPath();
    const hit=path.find(el=>el instanceof Element && el.hasAttribute('data-edit'));
    if (!(hit instanceof Element) || !this.renderRoot.contains(hit)) return;
    event.stopPropagation();
    this.previewLink?.open({view:this.active.config.id,target:hit.getAttribute('data-edit')!,
      metric:path.some(el=>el instanceof Element && el.classList.contains('metric-line'))});
  };
  protected updated() {
    if (!this.selection) return;
    const selected=this.selection?.view===this.active?.config.id ? this.selection?.target : undefined;
    this.renderRoot.querySelectorAll('[data-edit]').forEach(el=>
      el.toggleAttribute('data-selected',el.getAttribute('data-edit')===selected));
  }

  setConfig(input: unknown) {
    const config = parseCard(input);
    const selected = this.config?.defaultView === config.defaultView && config.tabs ? this.active?.config.id : undefined;
    this.active = config.views.find(v => v.config.id === (this.selection?.view ?? selected)) ?? config.views.find(v => v.config.id === config.defaultView);
    this.config = config;
    this.refresh();
  }
  set hass(hass: { states: States }) {
    const previous = this.states;
    this.states = hass.states;
    if (this.active && [...this.active.config.entities].some(id => previous[id] !== this.states[id])) this.refresh();
  }
  private refresh() {
    if (!this.active) return;
    if (this.active.layout === 'building') {
      const g = layout(resolve(this.active.config,this.states));
      this.scene = {width:g.width,height:g.height,
        content:diagram(g,this.config?.internetLabel,this.config?.animations,this.selection ? this.active.config : undefined)};
    } else this.scene = topologyDiagram(resolveTopology(this.active.config,this.states),this.config?.internetLabel);
    this.requestUpdate();
  }
  getGridOptions() {
    return { columns:12, rows:12, min_columns:6, min_rows:4 };
  }
  getCardSize() {
    if (!this.scene) return 1;
    const width = this.clientWidth || this.scene.width;
    const nav = this.config?.tabs && this.config.views.length > 1 ? 44 : 0;
    return Math.ceil((this.scene.height * width / this.scene.width + nav) / 50);
  }
  protected render() {
    if (!this.config || !this.scene) return nothing;
    return html`${this.config.tabs && this.config.views.length > 1 ? html`<nav aria-label="Infrastructure views">
      ${this.config.views.map(v => html`<button aria-pressed=${v === this.active} @click=${() => {
        if (this.selection) this.previewLink?.open({view:v.config.id,target:'home'});
        else {this.active=v; this.refresh();}
      }}>
        ${v.icon ? html`<ha-icon .icon=${v.icon}></ha-icon>` : nothing}${v.config.name}</button>`)}</nav>` : nothing}
      <div class="scene" ?data-preview=${!!this.selection} style=${styleMap(Object.fromEntries(Object.entries(this.config.colors).map(([k,v])=>[`--infraboard-${k}`,v])))}>${this.scene.content}</div>`;
  }
}
if (!customElements.get('infraboard-card')) customElements.define('infraboard-card', InfraBoardCard);
const dashboard = window as Window & {customCards?: {type:string;name:string;description:string}[]};
dashboard.customCards ??= [];
if (!dashboard.customCards.some(card => card.type === 'infraboard-card')) {
  dashboard.customCards.push({type:'infraboard-card',name:'InfraBoard',description:'Building and global infrastructure views'});
}
