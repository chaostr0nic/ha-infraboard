import {html,nothing} from 'lit';
import {drives,childType} from '../adapters/index.js';
import {integrations} from '../config/card.js';
import {applications,domainFor,isGuest,matches,scope,scopes,slotFor,slots,sourceFor,visibility,type Scope,type Slot} from './presets.js';
import {deviceName,type HADevice} from '../registry.js';
import type {LiveDevice} from '../state/resolve.js';
import {at,items,nextId,record,str,type Path,type Data} from './model.js';
import type {Controls,Option} from './controls.js';
import {icons} from '../render/diagram.js';

export const options=(values:string[],t=(v:string)=>v):Option[]=>values.map(v=>[v,t(v)]);
export function refs(data:Data,path:Path,except?:string):Option[]{
  return items(at(data,path)).map(x=>typeof x==='string'?{id:x}:record(x)).filter(x=>x.id&&x.id!==except)
    .map(x=>[str(x.id),str(x.name)||str(x.id)]);
}
export function importList(c:Controls,candidates:HADevice[],parent?:Data,both=false){
  const {data,t,registry:r}=c;
  const devices=items(data.devices);
  const used=new Set(devices.flatMap(d=>items(record(d).sources).map(s=>record(s).device_id)));
  const available=candidates.filter(d=>!used.has(d.id)&&!d.disabled_by);
  if(!available.length)return nothing;
  return html`<details><summary>${t(parent?'Children':'Import WLAN devices')} · ${available.length}</summary>
    <form @submit=${(e:SubmitEvent)=>{
      e.preventDefault();
      const selected=new FormData(e.target as HTMLFormElement).getAll('selected');
      const list=[...devices];
      for(const d of available.filter(d=>selected.includes(d.id))){
        const type=parent?childType(d)!:'client';
        const child:Data={id:nextId({...data,devices:list},type),type,sources:[{integration:parent?'proxmoxve':'unifi',device_id:d.id}]};
        if(parent){
          child.parent=parent.id;
          if(parent.local)child.local={placement:'parent'};
          if(parent.global)child.global={placement:'parent'};
        }else{
          child.local={connection:'wlan',placement:'automatic'};
          if(both)child.global={placement:'home'};
        }
        list.push(child);
      }
      (e.target as HTMLFormElement).reset();c.set(['devices'],list);
    }}>
      <button type="button" @click=${(e:Event)=>{
        const inputs=(e.currentTarget as HTMLButtonElement).form!.querySelectorAll('input');
        const checked=[...inputs].some(x=>!x.checked);
        inputs.forEach(x=>x.checked=checked);
      }}>${t('Select all')} / ${t('Clear selection')}</button>
      <div class="scroll batch">${available.map(d=>html`<label class="check"><input name="selected" type="checkbox" value=${d.id}>
        ${deviceName(d)} · ${parent?childType(d):r.entries(d.id,'unifi').find(e=>e.entity_id.startsWith('device_tracker.'))?.entity_id}</label>`)}</div>
      <button type="submit">${t('Import selection')}</button>
    </form></details>`;
}
export function placement(c:Controls,i:number,mode:'local'|'global',inline=false){
  const {data,t,set}=c,p=['devices',i,mode],d=record(items(data.devices)[i]),v=record(d[mode]);
  const local=mode==='local';
  const pick=(key:string,label:string,opts:Option[])=>c.pick(label,str(v[key]),opts,x=>{
    if(x&&(key==='floor'||key==='group')){
      const next={...v,[key]:x};delete next[key==='group'?'floor':'group'];set(p,next);
    }else set([...p,key],x||undefined);
  });
  const parents=refs(data,['devices'],str(d.id)).filter(([id])=>items(data.devices).some(x=>record(x).id===id&&record(x)[mode]));
  const pos=str(v.placement)||(local?d.parent?'parent':'fixed':'home');
  if(inline&&!d[mode])return nothing;
  return html`${inline?html`<h3>${t(local?'Local':'Global')}</h3>`:html`<label class="check"><input type="checkbox" .checked=${!!d[mode]} @change=${()=>{
    const floor=refs(data,['local','floors'])[0]?.[0];
    set(p,d[mode]?undefined:local?d.parent?{placement:'parent'}:floor?{floor}:{placement:'automatic',connection:'wlan'}:{placement:'home'});
  }}>${t(local?'Local':'Global')}</label>`}
  ${d[mode]?html`${c.pick('Placement',pos,options(local?['fixed','automatic','parent']:['home','mobile','location','server','parent'],t),x=>{
    const next:Data={...v,placement:x};
    if(x==='parent'){delete next.floor;delete next.group;delete next.ap;delete next.ap_map;delete next.connection;}
    else delete next.parent;
    if(x==='automatic'){delete next.group;next.connection='wlan';}
    if(local&&x!=='parent'){
      const changed:Data={...d,local:next};
      const global=record(d.global);
      if(global.placement==='parent'&&!global.parent&&d.parent)changed.global={...global,parent:d.parent};
      delete changed.parent;
      if(x==='fixed'&&!next.group&&!next.floor)next.floor=refs(data,['local','floors'])[0]?.[0];
      set(['devices',i],changed);
    }else set(p,next);
  },false)}
  ${local?html`${pos==='parent'?c.pick('Parent',str(d.parent),parents,x=>set(['devices',i,'parent'],x||undefined)):html`
    ${pick('floor','Floor',refs(data,['local','floors']))}
    ${pos==='fixed'?pick('group','Group',refs(data,['local','groups'])):nothing}
    ${pick('connection','Connection type',[['lan','LAN'],['wlan','WLAN']])}
    ${pick('ap','Access point',refs(data,['devices'],str(d.id)).filter(([id])=>items(data.devices).some(x=>record(x).type==='access-point'&&record(x).id===id)))}
    <details><summary>${t('Manual AP mappings')}</summary>
      ${Object.keys(record(v.ap_map)).map(k=>c.pick(k,str(record(v.ap_map)[k]),refs(data,['devices']),x=>set([...p,'ap_map',k],x||undefined)))}
      <label>AP MAC / ID<input @change=${(e:Event)=>{
        const el=e.target as HTMLInputElement;
        const ap=items(data.devices).map(record).find(x=>x.type==='access-point');
        if(ap&&el.value.trim())set([...p,'ap_map',el.value.trim()],ap.id);
        el.value='';
      }}></label></details>`}`:html`
    ${pos==='parent'?c.pick('Parent',str(v.parent??d.parent),parents,x=>set([...p,'parent'],x||undefined)):nothing}
    ${c.input([...p,'subnet'],'Subnet')}${c.values([...p,'summary'],'Summary')}
    ${c.source([...p,'containers'],'Containers','containers',html`${c.input([...p,'containers','name_key'],'Name key')}${c.input([...p,'containers','domain_key'],'Domain key')}`)}`}`:nothing}`;
}
function sourceFields(c:Controls,i:number,d:Data,live:LiveDevice|undefined,extra:Slot[],prepare:(slots:Slot[])=>void){
  const {t,set,registry:r}=c,p=['devices',i,'sources'];
  // Match the adapter's implicit WLAN role for existing schema 2 configurations.
  const sources=items(d.sources).map(record).map(s=>s.integration==='unifi'&&!s.role&&
    r.entries(str(s.device_id),'unifi').some(e=>e.translation_key==='wlan_clients')?{...s,role:'wlan'}:s);
  const device={...d,sources};
  const guest=isGuest(d);
  const label=(slot:Slot)=>slot==='wlan'?'UniFi Network · WLAN':integrations[slot];
  const app=(slot:Slot)=>Object.hasOwn(applications,slot);
  const current=slots(device,extra).find(app);
  const linked=new Map<Slot,string>();
  for(const domain of ['fritz','unifi'] as const){
    const tracker=live?.out[domain],id=tracker&&r.entities.get(tracker)?.device_id;
    if(id&&live?.out.links.some(x=>x.id===id))linked.set(domain,id);
  }
  const fields=slots(device,[...extra,...linked.keys()]);
  const other=([...Object.keys(integrations),'wlan'] as Slot[]).filter(s=>!fields.includes(s)&&!(guest&&app(s)));
  const picker=(list:HADevice[]):Option[]=>list.map(x=>[x.id,`${deviceName(x)} (${x.id.slice(-6)})`]);
  return html`<h3>${t('Data sources')}</h3>
    ${guest?c.pick('Application',current??'',[['',t('None')],...Object.entries(applications)],x=>{
      const rest=extra.filter(s=>s!==current);
      prepare(x?[...rest,x as Slot]:rest);
      if(current&&sources.some(s=>slotFor(s)===current))set(p,sources.filter(s=>slotFor(s)!==current));
    },false):nothing}
    ${fields.map(slot=>{
      const j=sources.findIndex(s=>slotFor(s)===slot),s=sources[j]??{},path=[...p,j],domain=domainFor(slot);
      const auto=linked.get(slot),id=str(s.device_id)||auto||'';
      const devices=[...r.devices.values()].filter(x=>matches(r,x,slot,str(d.type))||x.id===id);
      const entities=r.entries(id,domain).filter(e=>!e.disabled_by&&/^(device_tracker|media_player|update)\./.test(e.entity_id));
      const title=slot==='proxmoxve'&&guest?`${label(slot)} · ${t(str(d.type))}`:label(slot);
      return html`<div>
        ${c.pick(title,id,picker(devices),x=>{
          if(!x){if(j>=0)set(path);return;}
          const next=sourceFor(slot,x);
          if(s.role)next.role=s.role;
          if(j<0)set(p,[...sources,next]);else set(path,next);
        },!auto)}
        ${auto?html`<small>✓ ${t('Automatic tracker')}</small>`:nothing}
        ${j>=0&&domain==='omv'?c.pick('Drive',str(s.drive_id),picker(drives(r,id)),x=>set([...path,'drive_id'],x||undefined)):nothing}
        ${j>=0&&slot!=='wlan'&&['alexa_devices','unifi','fritz','mobile_app','hassio'].includes(domain)&&(entities.length>1||s.entity)?
          c.pick('Entity',str(record(s.entity).entity??s.entity),options(entities.map(e=>e.entity_id)),x=>set([...path,'entity'],x?{entity:x,registry_id:r.entities.get(x)?.id}:undefined)):nothing}
        ${id&&domain==='proxmoxve'?importList(c,r.children(id,domain).filter(x=>childType(x)),d):nothing}
        ${j<0&&extra.includes(slot)&&!app(slot)?html`<button @click=${()=>prepare(extra.filter(x=>x!==slot))}>${t('Remove')}</button>`:nothing}
      </div>`;
    })}
    ${other.length?html`<details><summary>+ ${t('Add source')}</summary>
      ${other.map(s=>html`<button @click=${()=>prepare([...extra,s])}>${label(s)}</button>`)}</details>`:nothing}`;
}
export function devicePanel(c:Controls,i:number,live:LiveDevice|undefined,extra:Slot[],prepare:(slots:Slot[])=>void){
  const {data,t,set}=c,p=['devices',i],d=record(at(data,p));
  const o=[...p,'overrides'],m=[...p,'metrics'],metrics=record(d.metrics);
  const exclude=items(metrics.exclude);
  const types=Object.keys(icons);
  const metricFields=(path:Path)=>html`${c.input([...path,'label'],'Label')}${c.input([...path,'unit'],'Unit')}`;
  const manualKeys=new Set([...live?.out.metrics.map(x=>x.key)??[],...Object.keys(record(metrics.overrides)),...exclude.map(str)]);
  return html`<div class="device-heading"><ha-icon .icon=${live?.icon??icons[str(d.type)]??'mdi:devices'}></ha-icon>
    <div>${live?.name??d.id}<small>${[live?.hostname,live?.ip,live?.mac,live?.status].filter(Boolean).join(' · ')}</small></div></div>
    <div class="grid">${c.input([...p,'id'],'ID')}${c.input([...p,'name'],'Name')}
    ${c.pick('Type',str(d.type),options(types,t),x=>{prepare([]);set([...p,'type'],x);},false)}</div>
    ${sourceFields(c,i,d,live,extra,prepare)}
    ${live?html`<h3>${t('Detected automatically')}</h3>
      ${[live.out.fritz,live.out.unifi,live.out.suggested,live.ap].filter(Boolean).join(' · ')}
      ${live.readings.map(x=>html`<div>${x.text} <small>· ${t(x.key.startsWith('custom.')||record(metrics.overrides)[x.key]?'Manual':'Automatic')}</small></div>`)}
      ${(['ip','hostname','mac'] as const).map(k=>live[k]?html`<div>${live[k]} <small>· ${t(live.origins[k]!)}</small></div>`:nothing)}
      ${live.out.warnings.map(x=>html`<div class="warning">${x}</div>`)}`:nothing}
    <details><summary>${t('Placement')} · ${t(d.local||d.global?scope(d):'No placement')}</summary>
      ${c.pick('Visibility',d.local||d.global?scope(d):'',options([...scopes],t),x=>set(p,visibility(d,x as Scope,refs(data,['local','floors'])[0]?.[0])),false)}
      ${placement(c,i,'local',true)}${placement(c,i,'global',true)}</details>
    <details><summary>${t('Manual overrides')}</summary>
    <details><summary>${t('Metrics')} · ${live?.readings.length??0}</summary>
      ${c.toggle([...m,'automatic'],'Automatic metrics')}
      ${[...manualKeys].map(k=>{
        const path=[...m,'overrides',k],automatic=live?.out.metrics.find(x=>x.key===k);
        return html`<details data-key=${k}><summary>${automatic?.label??k} · ${exclude.includes(k)?'—':live?.readings.find(x=>x.key===k)?.text??k}</summary>
        <small>${k} · ${automatic?.entity}</small>
        <label class="check"><input type="checkbox" .checked=${!exclude.includes(k)}
          @change=${()=>set([...m,'exclude'],exclude.includes(k)?exclude.filter(x=>x!==k):[...exclude,k])}>${t('Show')}</label>
        ${c.source(path,'Entity','metric',metricFields(path),true)}</details>`;
      })}
      ${items(metrics.custom).map((_,j)=>{
        const path=[...m,'custom',j],key=`custom.${j}`;
        return html`<details data-key=${key}><summary>${t('Manual')} · ${live?.readings.find(x=>x.key===key)?.text??j+1}</summary>
          ${c.source(path,'Manual','metric',metricFields(path),true)}</details>`;
      })}
      <button @click=${()=>set([...m,'custom'],[...items(metrics.custom),{}])}>+ ${t('Add metric')}</button></details>
    <details><summary>${t('Network settings')}</summary>
      ${['ip','hostname','mac','domain','external_ip'].map(k=>c.input([...o,k],k))}
      ${c.values([...o,'macs'],'Additional MAC addresses')}
      ${['ip_entity','hostname_entity','mac_entity','ap_entity','external_ip_entity','network','download','upload'].map(k=>c.source([...o,k],k,'source',
        ['download','upload'].includes(k)?c.input([...o,k,'unit'],'Unit'):undefined))}
    </details>
    <details><summary>Status</summary>
      ${['status','internet','presence','network_status'].map((k,j)=>c.source([...o,k],['Status','Internet','Presence','Network presence'][j],'mapping'))}
    </details></details>`;
}
