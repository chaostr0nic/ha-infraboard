import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { parseCard, type CardConfig, type View } from './config/card.js';
import { resolve, type States } from './state/resolve.js';
import { layout } from './layout/building.js';
import { diagram, styles } from './render/diagram.js';
import { resolveTopology } from './state/topology.js';
import { topologyDiagram } from './render/topology.js';
import { stubConfig } from './editor.js';
import { styleMap } from 'lit/directives/style-map.js';
import { translator } from './editor/language.js';

export class InfraBoardCard extends LitElement {
  static styles = styles;
  static getConfigElement() { return document.createElement('infraboard-editor'); }
  static getStubConfig() { return stubConfig(); }
  private config?: CardConfig;
  private active?: View;
  private states: States = {};
  private scene?: { width:number; height:number; content:TemplateResult; toolbarHeight?:number };
  private expansions=new Map<string,{all:boolean; overrides:Set<string>}>();
  private language?:string;
  private availableWidth=0;
  private readonly resizeObserver=new ResizeObserver(([entry])=>{
    const width=Math.round(entry.contentRect.width);
    if (!width || width===this.availableWidth) return;
    this.availableWidth=width;
    if (this.active?.layout==='building') this.refresh();
  });

  connectedCallback() {
    super.connectedCallback();
    this.resizeObserver.observe(this);
  }
  disconnectedCallback() {
    this.resizeObserver.disconnect();
    super.disconnectedCallback();
  }

  setConfig(input: unknown) {
    const config = parseCard(input);
    for (const id of this.expansions.keys()) {
      const before=this.config?.views.find(v=>v.config.id===id);
      const after=config.views.find(v=>v.config.id===id);
      if (before?.layout!=='building' || after?.layout!=='building' || before.config.expand_metrics!==after.config.expand_metrics) {
        this.expansions.delete(id);
      }
    }
    const selected = this.config?.defaultView === config.defaultView && config.tabs ? this.active?.config.id : undefined;
    this.active = config.views.find(v => v.config.id === selected) ?? config.views.find(v => v.config.id === config.defaultView);
    this.config = config;
    this.refresh();
  }
  set hass(hass: { states: States; language?:string; locale?:{language:string} }) {
    const previous = this.states;
    const language=hass.locale?.language ?? hass.language;
    const languageChanged=this.language!==language;
    this.language=language;
    this.states = hass.states;
    if (this.active && (languageChanged || [...this.active.config.entities].some(id => previous[id] !== this.states[id]))) this.refresh();
  }
  private refresh() {
    if (!this.active) return;
    if (this.active.layout === 'building') {
      const view=this.active.config;
      const expansion=this.expansions.get(view.id) ?? {all:view.expand_metrics,overrides:new Set<string>()};
      this.expansions.set(view.id,expansion);
      const g = layout(resolve(view,this.states),id=>expansion.all!==expansion.overrides.has(id),this.availableWidth);
      const expandable=g.rows.filter(row=>row.device.readings.length>1);
      const allOpen=expandable.every(row=>row.expanded);
      const t=translator(this.config?.language ?? this.language);
      const toolbar=expandable.length ? html`<div class="metric-tools"><button aria-pressed=${String(allOpen)}
        @click=${()=>{expansion.all=!allOpen;expansion.overrides.clear();this.refresh();}}>
        ${t(allOpen?'Collapse all metrics':'Show all metrics')}</button></div>`:nothing;
      this.scene = {width:g.width,height:g.height,toolbarHeight:expandable.length?32:0,
        content:diagram(g,this.config?.internetLabel,this.config?.animations,toolbar)};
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
    return Math.ceil((this.scene.height * width / this.scene.width + nav + (this.scene.toolbarHeight??0)) / 50);
  }
  private details(e: Event) {
    if (e instanceof KeyboardEvent && e.key !== 'Enter' && e.key !== ' ') return;
    const node = e.composedPath().find((el): el is Element => el instanceof Element && (el.hasAttribute('data-detail') || el.hasAttribute('data-expand')));
    if (!node) return;
    e.preventDefault();
    const id=node.getAttribute('data-expand');
    if (id && this.active) {
      const overrides=this.expansions.get(this.active.config.id)?.overrides;
      if (overrides && !overrides.delete(id)) overrides.add(id);
      this.refresh();
      return;
    }
    this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:node.getAttribute('data-detail')}, bubbles:true, composed:true}));
  }
  protected render() {
    if (!this.config || !this.scene) return nothing;
    return html`${this.config.tabs && this.config.views.length > 1 ? html`<nav aria-label="Infrastructure views">
      ${this.config.views.map(v => html`<button aria-pressed=${v === this.active} @click=${() => {this.active=v; this.refresh();}}>
        ${v.icon ? html`<ha-icon .icon=${v.icon}></ha-icon>` : nothing}${v.config.name}</button>`)}</nav>` : nothing}
      <div class="scene" style=${styleMap(Object.fromEntries(Object.entries(this.config.colors).map(([k,v])=>[`--infraboard-${k}`,v])))}
        @click=${this.details} @keydown=${this.details}>${this.scene.content}</div>`;
  }
}
if (!customElements.get('infraboard-card')) customElements.define('infraboard-card', InfraBoardCard);
const dashboard = window as Window & {customCards?: {type:string;name:string;description:string}[]};
dashboard.customCards ??= [];
if (!dashboard.customCards.some(card => card.type === 'infraboard-card')) {
  dashboard.customCards.push({type:'infraboard-card',name:'InfraBoard',description:'Building and global infrastructure views'});
}
