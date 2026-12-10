import { css, html, LitElement, nothing, type TemplateResult } from 'lit';
import { parseCard } from './config/card.js';
import type { States } from './state/resolve.js';

type Fields = Record<string,string>;
const named = { id:'text', name:'text' };
const source = { entity:'entity', attribute:'text' };
const view = { ...named, icon:'text', layout:'layout' };
const device = { ...named, type:'text', floor:'text', parent:'text', icon:'text', ip:'text', domain:'text',
  ip_entity:'source', status:'mapping', detail_entity:'entity', metrics:'metric[]' };
const node = { name:'text', hostname:'text', ip:'text', domain:'text', subnet:'text', icon:'text',
  summary:'text[]', children:'node[]', containers:'containers', ip_entity:'source', status:'mapping', detail_entity:'entity' };
const fields: Record<string,Fields> = {
  card:{views:'view[]', appearance:'appearance'}, appearance:{default_view:'text',tabs:'boolean'},
  building:{...view,title:'text',floors:'floor[]',devices:'device[]',groups:'group[]',connections:'connection[]',
    clients:'client[]',unknown_ap:'unknown_ap',wan:'wan',show_address:'boolean',show_connections:'boolean',show_status:'boolean'},
  topology:{...view,devices:'host[]',mobiles:'mobile[]'}, device, node,
  host:{...node,...named,type:'hostType'}, mobile:{...node,...named,presence:'mapping',network:'source'},
  floor:{id:'text',label:'text',min_height:'number',lan_gap:'number',wlan_gap:'number'},
  group:{...named,floor:'text',parent:'text'}, connection:{source:'text',target:'text',type:'linkType'},
  client:{...device,ap:'source',ap_map:'dictionary',presence:'mapping'},
  source, mapping:{...source,online:'text[]',offline:'text[]'}, metric:{...source,label:'text',unit:'text'},
  containers:{...source,name_key:'text',domain_key:'text'}, wan:{source:'text',type:'wanType',label:'text'}
};
const choices: Record<string,string[]> = { layout:['building','topology'], hostType:['building','server'],
  linkType:['lan','wlan'], unknown_ap:['unassigned','omit'], wanType:['copper'] };
type Path = (string | number)[];
type FormValue = string | number | boolean | FormValue[] | { [key:string]:FormValue };
type FormObject = { [key:string]:FormValue };

function initial(kind: string): FormValue {
  if (kind.endsWith('[]')) return [];
  if (kind === 'view') return {id:'view',name:'New view',layout:'building',floors:['Floor']};
  if (kind === 'floor') return {id:'floor',label:'Floor'};
  if (kind === 'mapping' || kind === 'source' || kind === 'containers' || kind === 'metric') return {entity:''};
  if (kind === 'host') return {id:'host',name:'Host',type:'server'};
  if (kind === 'device') return {id:'device',name:'Device',type:'server',floor:''};
  if (kind === 'node') return {name:'Service'};
  if (kind === 'mobile') return {id:'mobile',name:'Mobile',presence:{entity:'',offline:[]}};
  if (kind === 'boolean') return true;
  if (kind === 'number') return 0;
  if (kind === 'dictionary' || fields[kind]) return {};
  return choices[kind]?.[0] ?? '';
}
export const stubConfig = () => ({type:'custom:infraboard-card',views:[{id:'home',name:'Home',layout:'building',floors:['Ground floor']}]});

export class InfraBoardEditor extends LitElement {
  static styles = css`
    :host {display:block;color:var(--primary-text-color);font:inherit}
    fieldset,details {min-width:0;margin:6px 0;padding:6px;border:1px solid var(--divider-color,#8886);border-radius:4px}
    summary,button,select {cursor:pointer} label {display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    input,select,button {font:inherit;color:inherit;background:var(--card-background-color,white);max-width:100%}
    input {flex:1;min-width:5em} input[type=checkbox]{flex:none}
    .row {display:flex;gap:6px;align-items:baseline;margin:6px 0}.field{flex:1;min-width:0}
    [role=alert]{color:var(--error-color,#b00020)}
  `;
  private draft: FormObject = stubConfig();
  private message = '';
  private states: States = {};
  set hass(ha: {states: States}) { this.states = ha.states; this.requestUpdate(); }
  setConfig(config: FormObject) {
    this.draft = structuredClone(config);
    this.message = '';
    this.requestUpdate();
  }
  private change(path: Path, value?: FormValue) {
    const draft = structuredClone(this.draft);
    let parent: FormValue = draft;
    for (const key of path.slice(0,-1)) parent = (parent as FormObject)[key];
    const last = path[path.length-1];
    if (value !== undefined) (parent as FormObject)[last] = value;
    else if (Array.isArray(parent)) parent.splice(Number(last),1);
    else delete (parent as FormObject)[last];
    this.draft = draft;
    try {
      parseCard(draft);
      this.message = '';
      this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:structuredClone(draft)},bubbles:true,composed:true}));
    } catch (e) { this.message = e instanceof Error ? e.message : String(e); }
    this.requestUpdate();
  }
  private field(kind: string, value: FormValue, path: Path, label: string): TemplateResult {
    const set = (v: FormValue) => this.change(path,v);
    if (Array.isArray(value)) {
      const itemKind = kind.replace(/\[\]$/,'');
      return html`<details><summary>${label} (${value.length})</summary>
        ${value.map((item,i) => this.row(itemKind,item,[...path,i],String(i+1)))}
        <button @click=${() => set([...value,initial(itemKind)])}>Add item</button></details>`;
    }
    if (value !== null && typeof value === 'object') {
      const schema = fields[kind === 'view' ? String(value.layout) : kind] ?? {};
      const available = Object.keys(schema).filter(k => !(k in value));
      const entries = Object.entries(value).filter(([k]) => kind !== 'card' || k !== 'type');
      const body = html`${entries.map(([key,item]) => this.row(schema[key] ?? 'text',item,[...path,key],key))}
        ${available.length ? html`<select aria-label="Add field" @change=${(e:Event) => {
          const el = e.target as HTMLSelectElement, key = el.value;
          if (key) this.change([...path,key],initial(schema[key]));
          el.value = '';
        }}><option value="">Add field…</option>${available.map(k => html`<option>${k}</option>`)}</select>` : nothing}
        ${kind === 'dictionary' ? html`<input placeholder="Observed AP identifier" aria-label="Observed AP identifier"
          @change=${(e:Event) => {const el = e.target as HTMLInputElement, key = el.value.trim();
            if (key && !(key in value)) this.change([...path,key],''); el.value = '';}}>` : nothing}`;
      if (kind === 'card') return body;
      return html`<details><summary>${label}${value.name ? ` · ${value.name}` : ''}</summary>${body}</details>`;
    }
    if (choices[kind]) return html`<label>${label}<select .value=${value} @change=${(e:Event) => set((e.target as HTMLSelectElement).value)}>
      ${choices[kind].map(k => html`<option .selected=${value === k}>${k}</option>`)}</select></label>`;
    if (kind === 'boolean') return html`<label>${label}<input type="checkbox" .checked=${value} @change=${(e:Event) => set((e.target as HTMLInputElement).checked)}></label>`;
    // Both floor and source accept shorthand strings in existing YAML.
    const entity = kind === 'entity' || kind === 'source';
    return html`<label>${label}<input type=${kind === 'number' ? 'number' : 'text'} list=${entity ? 'entities' : nothing}
      .value=${String(value)} @change=${(e:Event) => {
        const el = e.target as HTMLInputElement; set(kind === 'number' ? el.valueAsNumber : el.value);
      }}></label>`;
  }
  private row(kind:string, value:FormValue, path:Path, label:string) {
    const index = path[path.length-1];
    const promote = () => {
      const parent = path.slice(0,-1);
      let items: FormValue = this.draft;
      for (const key of parent) items = (items as FormObject)[key];
      if (!Array.isArray(items) || typeof index !== 'number' || index < 1) return;
      const ordered = [...items];
      [ordered[index-1],ordered[index]] = [ordered[index],ordered[index-1]];
      this.change(parent,ordered);
    };
    return html`<div class="row"><div class="field">${this.field(kind,value,path,label)}</div>
      ${typeof index === 'number' && index > 0 ? html`<button aria-label=${`Move ${label} up`} @click=${promote}>↑</button>` : nothing}
      <button aria-label=${`Remove ${label}`} @click=${() => this.change(path)}>×</button></div>`;
  }
  protected render() {
    return html`${this.field('card',this.draft,[],'Card')}
      ${this.message ? html`<p role="alert">${this.message}</p>` : nothing}
      <datalist id="entities">${Object.keys(this.states).sort().map(id => html`<option value=${id}>${this.states[id]?.attributes.friendly_name ?? ''}</option>`)}</datalist>`;
  }
}
if (!customElements.get('infraboard-editor')) customElements.define('infraboard-editor',InfraBoardEditor);
