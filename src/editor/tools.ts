import {html,nothing} from 'lit';
import {parse,stringify} from 'yaml';
import {icons} from '../render/diagram.js';
import {buildings,idOf,items,labelOf,place,record,str,type Data,type Value} from './model.js';
import type {Controls,Option} from './controls.js';

type Apply=(change:(draft:Data)=>void)=>boolean;
const options=(list:Value[]):Option[]=>list.map(v=>[idOf(v),labelOf(v)]);
const normalize=(key:string)=>key.toLowerCase().replace(/[^a-z0-9]+/g,'_');

export function suggestions(node:Data,c:Controls,apply:(key:string,id:string)=>void,metrics:boolean) {
  const registry=c.ha.entities ?? {};
  const device=registry[str(node.tracker)]?.device_id;
  const key=normalize(idOf(node));
  if (!device && key.length<3) return {status:nothing,metrics:nothing};
  const existing=new Set(items(node.metrics).map(m=>typeof m==='string'?m:record(m).entity));
  const rows=Object.entries(c.ha.states).flatMap(([entity,state])=>{
    if (!state || existing.has(entity) || entity===node.tracker) return [];
    const [domain,name]=entity.split('.');
    if (!name || !['sensor','binary_sensor','device_tracker'].includes(domain)) return [];
    const related=device && registry[entity]?.device_id===device;
    if (!related && (key.length<3 || !`_${normalize(name)}_`.includes(`_${key}_`))) return [];
    const status=domain!=='sensor'||/(status|state|connection|online|active|running|available)/.test(name);
    if (!status && !metrics) return [];
    return [{entity,state:state.state,status,related}];
  }).sort((a,b)=>Number(!!b.related)-Number(!!a.related)||Number(b.status)-Number(a.status));
  function group(entries:typeof rows,kind:'status'|'metrics') {
    return entries.length ? html`<details><summary>${c.t('Entity suggestions')} (${entries.length})</summary>
      ${entries.map(r=>html`<button class="suggestion" @click=${()=>apply(kind,r.entity)}>
        ${r.entity} · ${r.state}<small>${c.t(kind==='status'?'Use for status':'Add metric')}</small></button>`)}</details>` : nothing;
  }
  return {status:group(rows.filter(r=>r.status),'status'),metrics:metrics?group(rows,'metrics'):nothing};
}

export class DeviceTools {
  private section='devices';
  private selected=new Set<number>();
  private yaml='';
  private template='';
  private target='';
  private type='';
  private floor='';
  private icon='';
  private error='';
  render(c:Controls,index:number,refresh:()=>void,apply:Apply) {
    const views=items(c.data.views).map(record), view=views[index], building=view.layout==='building';
    const section=this.section,list=items(view[section]).map(record),t=c.t;
    const selected=list.filter((_,i)=>this.selected.has(i));
    const templates=items(c.data.device_templates).map(record);
    const target=views.find(v=>v.id===this.target);
    const destinations=views.filter(v=>v!==view);
    const change=(fn:(d:Data)=>void)=>{
      this.error='';
      if (apply(fn)) {this.selected.clear();this.floor='';this.type='';this.icon='';}
    };
    const insert=(dest:Data,key:string,entries:Data[])=>{
      const taken=new Set([...buildings(dest),...items(dest.clients),...items(dest.mobiles)].map(idOf));
      for (const entry of entries) {
        const id=idOf(entry);
        if (!id || taken.has(id)) throw new Error(`${t('Existing ID')}: ${id}`);
        taken.add(id);
      }
      dest[key]=[...items(dest[key]),...entries];
    };
    const copy=()=>change(d=>{
      const dest=items(d.views).map(record).find(v=>v.id===this.target)!;
      if (building && dest.layout==='topology') {
        const key=section==='clients'?'mobiles':'devices';
        insert(dest,key,selected.map(n=>({id:idOf(n),from_view:view.id,from_device:idOf(n),
          ...(key==='devices'?{type:'server'}:{})})));
      } else if (!building && dest.layout==='building') {
        const mobile=section==='mobiles';
        const copies=selected.map(node=>{
          const home=views.find(v=>v.id===node.from_view);
          const origin=home && [...items(home.clients),...items(home.devices)].find(n=>idOf(n)===node.from_device);
          const copy:Data={...record(origin),id:idOf(node),type:record(origin).type ?? (mobile?'phone':'server')};
          for (const field of ['name','icon','tracker','status','domain','ip','ip_entity','presence']) {
            if (node[field]!==undefined) copy[field]=node[field];
          }
          delete copy.parent;
          if (!mobile) copy.floor=idOf(items(dest.floors)[0]);
          return copy;
        });
        insert(dest,mobile?'clients':'devices',copies);
      } else {
        const copies=structuredClone(selected);
        if (building && section==='devices') for (const n of copies) {
          if (n.parent && copies.some(parent=>idOf(parent)===n.parent)) {delete n.floor;continue;}
          delete n.parent;
          if (!items(dest.floors).some(f=>idOf(f)===n.floor)) n.floor=idOf(items(dest.floors)[0]);
        }
        insert(dest,section,copies);
      }
    });
    const load=(data:Value)=>{this.yaml=stringify(data);this.error='';refresh();};
    const importYaml=()=>{
      try {
        const input=parse(this.yaml,{maxAliasCount:0});
        const entries=Array.isArray(input)?input:[input];
        if (!entries.length || entries.some(v=>!v || typeof v!=='object' || Array.isArray(v))) throw new Error(t('Expected device YAML'));
        change(d=>insert(record(items(d.views)[index]),section,entries));
      } catch(e) {this.error=String(e);refresh();}
    };
    return html`${c.pick('Group',section,[['devices',t('Devices')],building?['clients',t('Clients')]:['mobiles',t('Mobiles')]],v=>{
      this.section=v;this.selected.clear();this.type='';this.floor='';this.yaml='';refresh();
    },false)}
    <div class="actions"><button @click=${()=>{this.selected=new Set(list.keys());refresh();}}>${t('Select all')}</button>
      <button @click=${()=>{this.selected.clear();refresh();}}>${t('Clear selection')}</button></div>
    <div class="scroll batch">${list.map((n,i)=>html`<label class="check"><input type="checkbox" .checked=${this.selected.has(i)}
      @change=${()=>{if(this.selected.has(i))this.selected.delete(i);else this.selected.add(i);refresh();}}>${labelOf(n)} · ${idOf(n)}</label>`)}</div>
    <fieldset><legend>${t('Batch edit')} (${selected.length})</legend>
      ${building ? c.pick('Type',this.type,Object.keys(icons).filter(k=>section==='devices'||k!=='access-point').map(k=>[k,t(k)]),v=>{this.type=v;refresh();}):nothing}
      ${building && section==='devices'?c.pick('Floor',this.floor,options(items(view.floors)),v=>{this.floor=v;refresh();}):nothing}
      <label>${t('Icon')}<input .value=${this.icon} @input=${(e:Event)=>{this.icon=(e.target as HTMLInputElement).value.trim();refresh();}}></label>
      <button ?disabled=${!selected.length || !(this.floor||this.type||this.icon)} @click=${()=>change(d=>{
        const dest=record(items(d.views)[index]);
        items(dest[section]).map(record).forEach((n,i)=>{
          if (!this.selected.has(i)) return;
          if (this.type) n.type=this.type;
          if (this.icon) n.icon=this.icon;
          if (this.floor) place(dest,n,'floor',this.floor);
        });
      })}>${t('Apply changes')}</button>
    </fieldset>
    ${destinations.length?html`<fieldset><legend>${t('Copy to view')}</legend>
      ${c.pick('View',this.target,options(destinations),v=>{this.target=v;refresh();})}
      <button ?disabled=${!selected.length || !target || (!building && target.layout==='building' && selected.some(v=>v.type==='building'))}
        @click=${copy}>${t(building && target?.layout==='topology'?'Link selection':'Copy selection')}</button>
      ${building && target?.layout==='topology'?html`<button @click=${()=>change(d=>{
        const dest=items(d.views).map(record).find(v=>v.id===this.target)!;
        insert(dest,'devices',[{id:view.id,type:'building',from_view:view.id}]);
      })}>${t('Link building summary')}</button>`:nothing}</fieldset>`:nothing}
    <fieldset><legend>YAML</legend>
      <button ?disabled=${!selected.length} @click=${()=>load(selected.length===1?selected[0]:selected)}>${t('Export selection')}</button>
      <textarea rows="9" aria-label="YAML" .value=${this.yaml} @input=${(e:Event)=>{this.yaml=(e.target as HTMLTextAreaElement).value;}}></textarea>
      <button @click=${importYaml}>${t('Import YAML')}</button>
      ${this.error?html`<p role="alert">${this.error}</p>`:nothing}
    </fieldset>
    <fieldset><legend>${t('Device templates')}</legend>
      <label>${t('Name')}<input .value=${this.template} @input=${(e:Event)=>{this.template=(e.target as HTMLInputElement).value;refresh();}}></label>
      <button ?disabled=${selected.length!==1 || !this.template.trim()} @click=${()=>change(d=>{
        d.device_templates=[...templates,{name:this.template.trim(),layout:view.layout,section,device:structuredClone(selected[0])}];
      })}>${t('Save template')}</button>
      ${templates.map((v,i)=>v.layout===view.layout && v.section===section?html`<p>${v.name}</p>
        <button @click=${()=>load(record(v.device))}>${t('Load into YAML')}</button>
        <button @click=${()=>change(d=>{d.device_templates=templates.filter((_,j)=>i!==j);})}>${t('Remove')}</button>`:nothing)}
    </fieldset>`;
  }
}
