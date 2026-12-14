import { html, nothing } from 'lit';
import { trackerId } from '../config/shared.js';
import { trackerInfo, type States } from '../state/resolve.js';
import { buildings, idOf, items, record, type Data } from './model.js';

export function trackerPreview(entity:string,states:States,t:(key:string)=>string) {
  const info=trackerInfo(entity,states);
  const protocol=info.radio==='ax' ? 'Wi-Fi 6 (ax)' : info.radio;
  const rows:[string,string|undefined][]=[['Hostname',info.hostname],['Name',info.name],['IP',info.ip],['MAC',info.mac],
    ['AP MAC',info.ap],['Wireless',info.network],['Radio',protocol],['Guest',info.guest]];
  return html`<section class="panel"><strong>${t('Detected automatically')}</strong>
    <p>${entity} · ${info.online===undefined ? t('Unknown') : html`<span class=${info.online?'online':'offline'}>● ${info.online?'Online':'Offline'}</span>`}</p>
    <table>${rows.map(([key,v])=>v ? html`<tr><td>${t(key)}</td><td>${v}</td></tr>` : nothing)}</table>
  </section>`;
}

export class TrackerImport {
  private chosen=new Set<string>();
  private query='';
  private online=true;
  private guests=false;
  private hideExisting=true;

  render(view:Data,states:States,t:(key:string)=>string,refresh:()=>void,apply:(clients:Data[])=>void) {
    const nodes=[...buildings(view),...items(view.clients).map(record)];
    const ids=new Set(nodes.map(idOf));
    const configured=new Set(nodes.flatMap(n=>[n.tracker,...[n.ap,n.ip_entity,n.mac_entity].map(s=>typeof s==='string'?s:record(s).entity)]));
    const candidates=Object.entries(states).flatMap(([entity,state])=>{
      if (!entity.startsWith('device_tracker.') || !state ||
        !['ap_mac','essid','radio_proto'].some(k=>Object.hasOwn(state.attributes,k))) return [];
      const info=trackerInfo(entity,states);
      const used=configured.has(entity) || ids.has(trackerId(entity));
      if ((used && this.hideExisting)||(this.online && info.online!==true)||(!this.guests && info.guest==='true')) return [];
      const label=[info.name,info.ip,entity].filter(Boolean).join(' · ');
      return [{entity,label,used}];
    }).sort((a,b)=>a.label.localeCompare(b.label));
    const rows=candidates.filter(r=>r.label.toLowerCase().includes(this.query.toLowerCase()));
    const available=rows.filter(r=>!r.used);
    const selected=candidates.filter(r=>!r.used && this.chosen.has(r.entity));
    const toggle=(key:'online'|'guests'|'hideExisting',label:string)=>html`<label class="check">
      <input type="checkbox" .checked=${this[key]} @change=${()=>{this[key]=!this[key];refresh();}}>${t(label)}</label>`;
    return html`<label>${t('Search')}<input type="search" .value=${this.query}
      @input=${(e:Event)=>{this.query=(e.target as HTMLInputElement).value;refresh();}}></label>
      ${toggle('hideExisting','Hide configured devices')}${toggle('guests','Show guests')}${toggle('online','Connected only')}
      <div class="actions"><button @click=${()=>{for(const r of available) this.chosen.add(r.entity);refresh();}}>${t('Select all')}</button>
      <button @click=${()=>{this.chosen.clear();refresh();}}>${t('Clear selection')}</button>
      <button ?disabled=${!selected.length} @click=${()=>apply(selected.map(({entity})=>({tracker:entity})))}>
        ${t('Import selection')} (${selected.length})</button></div>
      ${rows.length ? rows.map(r=>html`<label class="check">
        <input type="checkbox" ?disabled=${r.used} .checked=${!r.used && this.chosen.has(r.entity)}
          @change=${()=>{if(this.chosen.has(r.entity)) this.chosen.delete(r.entity);else this.chosen.add(r.entity);refresh();}}>
        ${r.label} ${r.used ? t('Existing ID') : nothing}</label>`) : t('No entries')}`;
  }
}
