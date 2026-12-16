import {css,html,nothing} from 'lit';
import {icons} from './diagram.js';
import type {Resolved} from '../state/resolve.js';
import {integrations} from '../config/card.js';

export const networkStyles=css`
  nav {align-items:center;position:relative;z-index:2}
  nav .secondary-nav {margin-inline-start:auto;font-size:12px}
  nav ha-icon {--mdc-icon-size:19px}
  .options {position:absolute;top:100%;right:0;background:var(--card-background-color,#fff);padding:12px;border-radius:10px;box-shadow:0 3px 14px #0004}
  .options label {display:block;padding:6px}
  .network {overflow:auto;container-type:inline-size}
  .network input,.network select,.network button {font:inherit;color:inherit;background:var(--card-background-color,#fff);border:0;padding:7px;cursor:pointer}
  .network input {cursor:text;width:48%}
  table {width:100%;font-size:13px;border-collapse:collapse}
  td,th {text-align:start;padding:6px;border-bottom:1px solid var(--divider-color,#8884);overflow-wrap:anywhere}
  td ha-icon {--mdc-icon-size:17px}
  .details {display:none}
  @container(max-width:900px){.extra {display:none}.details {display:table-row}}
`;
export class NetworkTable {
  private search='';
  private filter='';
  private sort=0;
  private order=1;
  private expanded=new Set<string>();
  constructor(private update:()=>void){}
  render(model:Resolved,t:(key:string)=>string){
    const headers=['Device','Status','IP address','Hostname','MAC','Type','Network','Access point','Floor','Parent','Integration'];
    const rows=model.devices.map(d=>{
      const name=(key?:string)=>key?model.byId.get(key)?.name??model.groups.find(g=>g.id===key)?.name??key:'';
      const fields=[d.name,d.status,model.show_address?d.ip:'',d.hostname,d.mac,d.type,d.config.parent?'':d.wireless?'WLAN':'LAN',
        name(d.ap),model.floors.find(f=>f.id===d.floor)?.label,name(d.parent),
        [...new Set([...d.config.sources.map(s=>integrations[s.integration]),...d.out.fritz?[integrations.fritz]:[],...d.out.unifi?[integrations.unifi]:[]])].join(', ')];
      return {d,fields};
    }).filter(({fields})=>(!this.filter||fields[1]===this.filter||fields[6]===this.filter)&&fields.join(' ').toLowerCase().includes(this.search.toLowerCase()));
    rows.sort((a,b)=>this.order*(a.fields[this.sort]??'').localeCompare(b.fields[this.sort]??'',undefined,{numeric:true}));
    return html`<ha-card><div class="network">
      <input type="search" placeholder=${t('Search')} .value=${this.search} @input=${(e:Event)=>{this.search=(e.target as HTMLInputElement).value;this.update();}}>
      <select aria-label="Filter" @change=${(e:Event)=>{this.filter=(e.target as HTMLSelectElement).value;this.update();}}>
        ${['','online','warning','offline','unknown','LAN','WLAN'].map(v=>html`<option value=${v} .selected=${this.filter===v}>${t(v||'All')}</option>`)}</select>
      <table><thead><tr>${headers.map((h,i)=>html`<th class=${i>=3?'extra':''}><button @click=${()=>{
        this.order=this.sort===i?-this.order:1;this.sort=i;this.update();
      }}>${t(h)}${this.sort===i?this.order===1?' ↑':' ↓':''}</button></th>`)}</tr></thead>
      <tbody>${rows.map(({d,fields})=>html`<tr data-edit=${`device/${d.id}`}>
        <td><button aria-expanded=${this.expanded.has(d.id)} @click=${()=>{
          if(!this.expanded.delete(d.id))this.expanded.add(d.id);this.update();
        }}><ha-icon .icon=${d.icon??icons[d.type]??'mdi:devices'}></ha-icon> ${d.name} ${d.out.warnings.length?'⚠':''}</button></td>
        <td><svg width="12" height="12"><circle cx="6" cy="6" r="5" class=${`status-dot ${d.status}`}><title>${d.status}</title></circle></svg></td>
        ${fields.slice(2).map((v,i)=>html`<td class=${i?'extra':''}>${v||'—'}</td>`)}</tr>
        ${this.expanded.has(d.id)?html`<tr><td colspan="11">${fields.slice(3).map((v,i)=>v?html`${t(headers[i+3])}: ${v} · `:nothing)}
          ${d.readings.map(r=>html`<div data-edit=${`device/${d.id}`} data-metric=${r.key}>${r.text}</div>`)}${d.out.warnings.map(w=>html`<div>⚠ ${w}</div>`)}</td></tr>`:nothing}`)}</tbody></table>
      </div></ha-card>`;
  }
}
