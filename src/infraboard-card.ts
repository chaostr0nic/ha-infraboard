import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { parseCard, type CardConfig, type View } from './config/card.js';
import { resolve, type States } from './state/resolve.js';
import { layout } from './layout/building.js';
import { diagram, styles } from './render/diagram.js';
import { resolveTopology } from './state/topology.js';
import { topologyDiagram } from './render/topology.js';
import { stubConfig } from './editor.js';
import { styleMap } from 'lit/directives/style-map.js';

export class InfraBoardCard extends LitElement {
  static styles = styles;
  static getConfigElement() { return document.createElement('infraboard-editor'); }
  static getStubConfig() { return stubConfig(); }
  private config?: CardConfig;
  private active?: View;
  private states: States = {};
  private scene?: { width:number; height:number; content:TemplateResult };

  setConfig(input: unknown) {
    const config = parseCard(input);
    const selected = this.config?.defaultView === config.defaultView && config.tabs ? this.active?.config.id : undefined;
    this.active = config.views.find(v => v.config.id === selected) ?? config.views.find(v => v.config.id === config.defaultView);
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
      this.scene = {width:g.width,height:g.height,content:diagram(g,this.config?.internetLabel)};
    } else this.scene = topologyDiagram(resolveTopology(this.active.config,this.states),this.config?.internetLabel);
    this.requestUpdate();
  }
  getCardSize() {
    if (!this.scene) return 1;
    const width = this.clientWidth || this.scene.width;
    const nav = this.config?.tabs && this.config.views.length > 1 ? 44 : 0;
    return Math.ceil((this.scene.height * width / this.scene.width + nav) / 50);
  }
  private details(e: Event) {
    if (e instanceof KeyboardEvent && e.key !== 'Enter' && e.key !== ' ') return;
    const node = e.composedPath().find((el): el is Element => el instanceof Element && el.hasAttribute('data-detail'));
    if (!node) return;
    e.preventDefault();
    this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:node.getAttribute('data-detail')}, bubbles:true, composed:true}));
  }
  protected render() {
    if (!this.config || !this.scene) return nothing;
    return html`${this.config.tabs && this.config.views.length > 1 ? html`<nav aria-label="Infrastructure views">
      ${this.config.views.map(v => html`<button aria-pressed=${v === this.active} @click=${() => {this.active=v; this.refresh();}}>
        ${v.icon ? html`<ha-icon .icon=${v.icon}></ha-icon>` : nothing}${v.config.name}</button>`)}</nav>` : nothing}
      <div style=${styleMap(Object.fromEntries(Object.entries(this.config.colors).map(([k,v])=>[`--infraboard-${k}`,v])))}
        @click=${this.details} @keydown=${this.details}>${this.scene.content}</div>`;
  }
}
if (!customElements.get('infraboard-card')) customElements.define('infraboard-card', InfraBoardCard);
const dashboard = window as Window & {customCards?: {type:string;name:string;description:string}[]};
dashboard.customCards ??= [];
if (!dashboard.customCards.some(card => card.type === 'infraboard-card')) {
  dashboard.customCards.push({type:'infraboard-card',name:'InfraBoard',description:'Building and global infrastructure views'});
}
