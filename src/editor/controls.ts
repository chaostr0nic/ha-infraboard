import { html, nothing, type TemplateResult } from 'lit';
import { metricLabel } from '../config/shared.js';
import { mapped, metricValue, value, upsStatus } from '../state/values.js';
import type { HA, Registry } from '../registry.js';
import { at, items, record, str, type Data, type Path, type Value } from './model.js';

export type Option = [string,string];
export class Controls {
  constructor(readonly data:Data, readonly ha:HA, readonly t:(key:string)=>string,
    readonly set:(path:Path,value?:Value)=>void,readonly registry:Registry) {}
  input(path:Path,label:string, type='text', onChange?:(value:string)=>string|void) {
    const parent=path.at(-1)==='label' && path.includes('metrics') ? at(this.data,path.slice(0,-1)) : undefined;
    const current=typeof parent==='string' ? metricLabel(parent) : at(this.data,path);
    return html`<label>${this.t(label)}<input type=${type} ?required=${path.at(-1)==='id'} .value=${str(current)}
      @change=${(event:Event)=>{
        const el = event.target as HTMLInputElement;
        if (onChange) {
          const accepted=onChange(el.value.trim());
          if (accepted!==undefined) el.value=accepted;
        }
        else this.set(path,el.value === '' ? undefined : type === 'number' ? el.valueAsNumber : el.value.trim());
      }}></label>`;
  }
  pick(label:string, selected:string, options:Option[], change:(v:string)=>void, blank=true) {
    const all = [...options];
    if (selected && !all.some(([v])=>v===selected)) all.unshift([selected,selected]);
    return html`<label>${this.t(label)}<select @change=${(e:Event)=>change((e.target as HTMLSelectElement).value)}>
      ${blank ? html`<option value="" .selected=${!selected}>—</option>` : nothing}
      ${all.map(([v,name])=>html`<option value=${v} .selected=${selected===v}>${name}</option>`)}
    </select></label>`;
  }
  toggle(path:Path,label:string, fallback=true) {
    return html`<label class="check"><input type="checkbox" .checked=${Boolean(at(this.data,path) ?? fallback)}
      @change=${(e:Event)=>this.set(path,(e.target as HTMLInputElement).checked)}>${this.t(label)}</label>`;
  }
  entity(id:string,label:string, change:(v:string)=>void,domain?:string) {
    const picker = customElements.get('ha-selector') ? html`<ha-selector .hass=${this.ha}
      .selector=${{entity:domain ? {domain} : {}}} .value=${id || undefined} .label=${this.t(label)}
      @value-changed=${(e:CustomEvent)=>{e.stopPropagation(); if ((e.detail.value ?? '') !== id) change(e.detail.value ?? '');}}></ha-selector>`
      : html`<label>${this.t(label)}<input list="ib-entities" .value=${id}
        @change=${(e:Event)=>change((e.target as HTMLInputElement).value.trim())}></label>`;
    return html`${picker}${id && !this.ha.states[id] ? html`<small class="warning">${this.t('Entity missing')}: ${id}</small>` : nothing}`;
  }
  values(path:Path,label:string, suggestion?:string) {
    const list = items(at(this.data,path)).map(str);
    const append = (v:string) => {if (v && !list.includes(v)) this.set(path,[...list,v]);};
    return html`<fieldset><legend>${this.t(label)}</legend>
      ${list.map((v,i)=>html`<button title=${this.t('Remove')} @click=${()=>this.set(path,list.filter((_,n)=>n!==i))}>${v} ×</button>`)}
      <label>${this.t('Add value')}<input @change=${(e:Event)=>{const el=e.target as HTMLInputElement;append(el.value.trim());el.value='';}}></label>
      ${suggestion && !list.includes(suggestion) ? html`<button @click=${()=>append(suggestion)}>${this.t('Use current value')}: ${suggestion}</button>` : nothing}
    </fieldset>`;
  }
  source(path:Path,label:string,kind:'source'|'mapping'|'metric'|'containers'='source', extras?:TemplateResult,inline=false) {
    const raw = at(this.data,path), obj = typeof raw === 'string' ? {entity:raw} : record(raw);
    const id = this.registry.bind({entity:str(obj.entity),registry_id:str(obj.registry_id)}).entity||str(obj.entity), attribute = str(obj.attribute);
    const binding = {entity:id,attribute:attribute || undefined};
    const reading = kind==='metric' ? metricValue(binding,this.ha.states) : value(binding,this.ha.states);
    const update = (key:string,v?:string) => {
      const next = {...obj};
      if(key==='entity'){
        const stable=v&&this.registry.entities.get(v)?.id;
        if(stable)next.registry_id=stable;else delete next.registry_id;
      }
      if (key==='attribute' && typeof raw==='string' && suggestion) next.label=suggestion;
      if (v) next[key]=v; else delete next[key];
      this.set(path,next);
    };
    const attrs = Object.keys(this.ha.states[id]?.attributes ?? {});
    const automatic=obj.online===undefined && obj.offline===undefined;
    const deviceStatus=path.at(-2)==='overrides'&&path.at(-1)==='status';
    const ups=deviceStatus&&automatic&&at(this.data,['devices',path[1],'type'])==='ups'?upsStatus(reading):undefined;
    const warning=deviceStatus&&((!!reading&&items(obj.warning).includes(reading))||ups==='warning');
    const online = ups&&ups!=='unknown'?(ups!=='offline')!==(obj.invert===true):kind === 'mapping' ? mapped({...binding,automatic,invert:obj.invert===true,online:items(obj.online).map(str),offline:items(obj.offline).map(str)},this.ha.states) : undefined;
    const suggestion=kind==='metric' ? metricLabel(id) : undefined;
    const fields=html`
      ${this.entity(id,'Entity',v=>{
        if (!v && kind!=='metric') this.set(path,undefined);
        else update('entity',v);
      })}
      ${id ? this.pick('Attribute',attribute,attrs.map(a=>[a,a]),v=>update('attribute',v)) : nothing}
      ${id ? html`<small>${this.t('Current value')}: ${reading ?? '—'}</small>` : nothing}
      ${kind==='mapping' && !inline ? html`<p>${this.t('Status preview')}: ${warning?'🟡 '+this.t('warning'):online===undefined?this.t('Unknown'):online?'🟢 Online':'🔴 Offline'}</p>`:nothing}
      ${kind==='mapping' && id ? html`${this.toggle([...path,'invert'],'Invert status',false)}
        <details><summary>${this.t('Manual values')} · ${this.t(automatic?'Automatic':'Manual')}</summary>
        ${!automatic||obj.warning ? html`<button @click=${()=>{
          const next={...obj};delete next.online;delete next.offline;delete next.warning;this.set(path,next);
        }}>${this.t('Automatic')}</button>`:nothing}
        ${this.values([...path,'online'],'Online values',reading)}${deviceStatus?this.values([...path,'warning'],'Warning values',reading):nothing}${this.values([...path,'offline'],'Offline values',reading)}</details>`:nothing}
      ${suggestion && !obj.label ? html`<button @click=${()=>update('label',this.t(suggestion))}>${this.t('Label')}: ${this.t(suggestion)}</button>`:nothing}
      ${extras ?? nothing}
      ${raw !== undefined ? html`<button @click=${()=>this.set(path,undefined)}>${this.t('Remove')}</button>`:nothing}`;
    if (inline) return fields;
    return html`<details><summary>${this.t(label)} <small>${id}</small>
      ${warning?html`<span class="warn-dot">●</span>`:online === undefined ? nothing : html`<span class=${online?'online':'offline'}>●</span>`}</summary>${fields}</details>`;
  }
}
