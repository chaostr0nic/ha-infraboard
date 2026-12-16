import {css,html,nothing} from 'lit';
import {icons} from './diagram.js';
import type {Resolved} from '../state/resolve.js';
import {integrations} from '../config/card.js';

export const networkStyles=css`
  nav {align-items:center;position:relative;z-index:2}
  nav .secondary-nav {margin-inline-start:auto}
  nav ha-icon {--mdc-icon-size:19px}
  .options {position:absolute;top:100%;right:0;background:var(--card-background-color,#fff);padding:12px;border-radius:10px;box-shadow:0 3px 14px #0004}
  .options label {display:block;padding:6px}
  .network {container-type:inline-size;display:flex;flex-direction:column;min-height:0;max-height:80vh;
    --edge:var(--divider-color,#8884);--surface:var(--ha-card-background,var(--card-background-color,#fff))}
  .network button,.network input,.network select {font:inherit;color:inherit;cursor:pointer;background:none;border:0}
  .tools {display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px;position:relative}
  .tools input[type=search],.tools select,.tools summary {box-sizing:border-box;border:1px solid var(--edge);
    border-radius:8px;padding:8px;background:var(--surface);font-size:calc(13px * var(--ib-font-scale))}
  .tools input[type=search] {flex:1;min-width:100px;cursor:text}
  .tools summary {cursor:pointer;white-space:nowrap}
  .tools details[open] {flex-basis:100%}
  .columns {padding:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:7px;
    max-height:25vh;overflow:auto;font-size:calc(13px * var(--ib-font-scale))}
  .columns input {accent-color:var(--primary-color);vertical-align:middle}
  .columns button {color:var(--primary-color);padding:6px}
  .scroll {overflow:auto;min-height:0}
  .network table {width:100%;font-size:calc(13px * var(--ib-font-scale));border-spacing:0;table-layout:fixed}
  .network th,.network td {box-sizing:border-box;text-align:start;padding:10px 8px;border-bottom:1px solid var(--edge);
    white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
  .network th {position:sticky;top:0;z-index:1;background:var(--card-background-color,#fff);color:var(--secondary-text-color);font-weight:600}
  .network th button {width:100%;text-align:start;padding:0;overflow:hidden;text-overflow:ellipsis}
  .network th[aria-sort]:not([aria-sort=none]) {color:var(--primary-color)}
  .network th.device {width:25%}
  .network th.ip {width:calc(16px + 126px * var(--ib-font-scale))}
  .network th.mac {width:calc(16px + 146px * var(--ib-font-scale))}
  .network th.connection {width:calc(16px + 100px * var(--ib-font-scale))}
  .network td.ip,.network td.mac,.values dd.ip,.values dd.mac {font:calc(12.5px * var(--ib-font-scale)) ui-monospace,Consolas,monospace}
  .network tr.entry {cursor:pointer}
  .network tr.entry:is(:hover,[data-selected],[data-open]) {background:var(--secondary-background-color,#8882)}
  .network .identity {display:flex;align-items:center;gap:7px;width:100%;padding:0;--mdc-icon-size:17px}
  .identity span {overflow:hidden;text-overflow:ellipsis}
  .identity svg,.identity ha-icon {flex:none}
  .network .values {white-space:normal;padding:12px 20px}
  .values dl {margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr));gap:12px}
  .values dt {color:var(--secondary-text-color);font-size:calc(12px * var(--ib-font-scale))}
  .values dd {margin:3px 0;overflow-wrap:anywhere;width:auto}
  .values p {margin:8px 0 0;overflow-wrap:anywhere}
  @container(max-width:850px){.network tr>.hostname {display:none}}
  @container(max-width:700px){.network tr>.ap {display:none}}
  @container(max-width:570px){.network tr>.floor {display:none}}
  @container(max-width:480px){.network tr>.connection {display:none}.network th.device {width:auto}
    .tools{padding:8px;gap:5px}.tools input[type=search]{flex-basis:100%}.network th.ip{width:calc(16px + 118px * var(--ib-font-scale))}}
  @container(max-width:900px){.network tr>:is(.mac,.type,.parent,.integration){display:none}}
`;

const headers={device:'Device',ip:'IP address',hostname:'Hostname',connection:'Connection',ap:'Access point',
  floor:'Floor',mac:'MAC',type:'Type',parent:'Parent',integration:'Integration'};
type Column=keyof typeof headers;
const columns=Object.keys(headers) as Column[];
const defaults:Column[]=['device','ip','hostname','connection','ap','floor'];
const collator=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'});

export class NetworkTable {
  private search='';
  private filter='';
  private sort:Column='ip';
  private order=1;
  private expanded=new Set<string>();
  private visible=new Set(defaults);
  private key='';
  constructor(private update:()=>void){}
  load(key:string){
    this.key=key?`${key}:columns`:'';
    this.visible=new Set(defaults);
    try{
      const saved=this.key&&JSON.parse(localStorage.getItem(this.key)??'null');
      if(Array.isArray(saved))this.visible=new Set(columns.filter(k=>k==='device'||saved.includes(k)));
    }catch{/* Browser storage is optional. */}
  }
  private save(){
    try{if(this.key)localStorage.setItem(this.key,JSON.stringify([...this.visible]));}catch{/* Session only. */}
    this.update();
  }
  render(model:Resolved,t:(key:string)=>string){
    const shown=columns.filter(k=>this.visible.has(k)&&(k!=='ip'||model.show_address));
    const query=this.search.trim().toLowerCase();
    const rows=model.devices.map(d=>{
      const name=(key?:string)=>key?model.byId.get(key)?.name??model.groups.find(g=>g.id===key)?.name??key:'';
      const fields:Record<Column,string>={
        device:d.name,ip:model.show_address?d.ip??'':'',hostname:d.hostname??'',mac:d.mac??'',type:t(d.type),
        connection:d.config.parent?t('Virtual'):d.wireless?'WLAN':'LAN',ap:name(d.ap),
        floor:model.floors.find(f=>f.id===d.floor)?.label??'',parent:name(d.parent),
        integration:[...new Set([...d.config.sources.map(s=>integrations[s.integration]),...d.out.links.map(l=>integrations[l.integration])])].join(', ')
      };
      return {d,fields};
    }).filter(({d,fields})=>(!this.filter||d.status===this.filter||fields.connection===this.filter)&&
      [...Object.values(fields),t(d.status)].join(' ').toLowerCase().includes(query));
    rows.sort((a,b)=>{
      const x=a.fields[this.sort],y=b.fields[this.sort];
      return Number(!x)-Number(!y)||this.order*collator.compare(x,y)||collator.compare(a.d.name,b.d.name);
    });
    const toggle=(id:string)=>{if(!this.expanded.delete(id))this.expanded.add(id);this.update();};
    return html`<ha-card><div class="network">
      <div class="tools">
        <input type="search" aria-label=${t('Search')} placeholder=${t('Search')} .value=${this.search}
          @input=${(e:Event)=>{this.search=(e.target as HTMLInputElement).value;this.update();}}>
        <select aria-label="Filter" @change=${(e:Event)=>{this.filter=(e.target as HTMLSelectElement).value;this.update();}}>
          ${['','online','warning','offline','unknown','LAN','WLAN',t('Virtual')].map(v=>html`<option value=${v} .selected=${this.filter===v}>${t(v||'All')}</option>`)}</select>
        <details @keydown=${(e:KeyboardEvent)=>{if(e.key==='Escape')(e.currentTarget as HTMLDetailsElement).open=false;}}>
          <summary>${t('Columns')}</summary><div class="columns">
          ${columns.map(k=>html`<label><input type="checkbox" .checked=${this.visible.has(k)}
            ?disabled=${k==='device'||(k==='ip'&&!model.show_address)} @change=${()=>{
              if(!this.visible.delete(k))this.visible.add(k);this.save();
            }}>${t(headers[k])}</label>`)}
          <button @click=${()=>{this.visible=new Set(defaults);this.save();}}>${t('Reset')}</button></div>
        </details>
      </div>
      <div class="scroll"><table><thead><tr>${shown.map(k=>html`<th scope="col" class=${k}
        aria-sort=${this.sort!==k?'none':this.order===1?'ascending':'descending'}><button @click=${()=>{
          this.order=this.sort===k?-this.order:1;this.sort=k;this.update();
        }}>${t(headers[k])}${this.sort===k?this.order===1?' ↑':' ↓':''}</button></th>`)}</tr></thead>
      <tbody>${rows.map(({d,fields})=>{
        const open=this.expanded.has(d.id);
        return html`<tr class="entry" data-edit=${`device/${d.id}`} ?data-open=${open} @click=${()=>toggle(d.id)}>
          <td class="device"><button class="identity" aria-expanded=${open} title=${d.name}>
            <svg width="12" height="12" role="img" aria-label=${t(d.status)}><circle cx="6" cy="6" r="5" class=${`status-dot ${d.status}`}><title>${t(d.status)}</title></circle></svg>
            <ha-icon .icon=${d.icon??icons[d.type]??'mdi:devices'}></ha-icon><span>${d.name}</span>${d.out.warnings.length?'⚠':''}</button></td>
          ${shown.slice(1).map(k=>html`<td class=${k} title=${fields[k]}>${fields[k]||'—'}</td>`)}</tr>
          ${open?html`<tr><td class="values" colspan=${shown.length}>
            <dl>${columns.map(k=>fields[k]?html`<div><dt>${t(headers[k])}</dt><dd class=${k}>${fields[k]}</dd></div>`:nothing)}</dl>
            ${d.readings.map(r=>html`<p data-edit=${`device/${d.id}`} data-metric=${r.key}>${r.text}</p>`)}
            ${d.out.warnings.map(w=>html`<p>⚠ ${t(w)}</p>`)}</td></tr>`:nothing}`;
      })}</tbody></table></div>
    </div></ha-card>`;
  }
}
