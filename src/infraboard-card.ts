import { LitElement, nothing } from 'lit';
import { parseConfig, type Building } from './config/building.js';
import { resolve, type States } from './state/resolve.js';
import { layout, type Geometry } from './layout/building.js';
import { diagram, styles } from './render/diagram.js';

export class InfraBoardCard extends LitElement {
  static styles = styles;
  private config?: Building;
  private states: States = {};
  private geometry?: Geometry;

  setConfig(input: unknown) {
    this.config = parseConfig(input);
    this.refresh();
  }
  set hass(hass: { states: States }) {
    const previous = this.states;
    this.states = hass.states;
    if (this.config && [...this.config.entities].some(id => previous[id] !== this.states[id])) this.refresh();
  }
  private refresh() {
    if (!this.config) return;
    this.geometry = layout(resolve(this.config, this.states));
    this.requestUpdate();
  }
  getCardSize() {
    if (!this.geometry) return 1;
    const width = this.clientWidth || this.geometry.width;
    return Math.ceil(this.geometry.height * width / this.geometry.width / 50);
  }
  protected render() { return this.geometry ? diagram(this.geometry) : nothing; }
}
if (!customElements.get('infraboard-card')) customElements.define('infraboard-card', InfraBoardCard);
