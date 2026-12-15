import {html,nothing} from 'lit';
import {compatible,drives,childType} from '../adapters/index.js';
import {integrations,type Domain} from '../config/card.js';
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
export function importList(c:Controls,candidates:HADevice[],parent?:Data){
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
        }else child.local={connection:'wlan',placement:'automatic'};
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
export function placement(c:Controls,i:number,mode:'local'|'global'){
  const {data,t,set}=c,p=['devices',i,mode],d=record(items(data.devices)[i]),v=record(d[mode]);
  const local=mode==='local';
  const pick=(key:string,label:string,opts:Option[])=>c.pick(label,str(v[key]),opts,x=>set([...p,key],x||undefined));
  const pos=str(v.placement)||(local?d.parent?'parent':'fixed':'home');
  return html`<label class="check"><input type="checkbox" .checked=${!!d[mode]} @change=${()=>{
    const floor=refs(data,['local','floors'])[0]?.[0];
    set(p,d[mode]?undefined:local?d.parent?{placement:'parent'}:floor?{floor}:{placement:'automatic',connection:'wlan'}:{placement:'home'});
  }}>${t(local?'Local':'Global')}</label>
  ${d[mode]?html`${c.pick('Placement',pos,options(local?['fixed','automatic','parent']:['home','mobile','location','server','parent'],t),x=>{
    const next:Data={...v,placement:x};
    if(x==='parent'){delete next.floor;delete next.group;}
    else delete next.parent;
    if(x==='automatic'){delete next.group;next.connection='wlan';}
    set(p,next);
  },false)}
  ${local?html`${pos!=='parent'?html`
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
      }}></label></details>`:nothing}`:html`
    ${pos==='parent'?pick('parent','Parent',refs(data,['devices'],str(d.id))):nothing}
    ${c.input([...p,'subnet'],'Subnet')}${c.values([...p,'summary'],'Summary')}
    ${c.source([...p,'containers'],'Containers','containers',html`${c.input([...p,'containers','name_key'],'Name key')}${c.input([...p,'containers','domain_key'],'Domain key')}`)}`}`:nothing}`;
}
export function devicePanel(c:Controls,i:number,live?:LiveDevice,metric=false){
  const {data,t,set,registry:r}=c,p=['devices',i],d=record(at(data,p)),sources=items(d.sources).map(record);
  const o=[...p,'overrides'],m=[...p,'metrics'],metrics=record(d.metrics);
  const exclude=items(metrics.exclude);
  const types=Object.keys(icons);
  const metricFields=(path:Path)=>html`${c.input([...path,'label'],'Label')}${c.input([...path,'unit'],'Unit')}`;
  const manualKeys=new Set([...live?.out.metrics.map(x=>x.key)??[],...Object.keys(record(metrics.overrides)),...exclude.map(str)]);
  return html`<div class="device-heading"><ha-icon .icon=${live?.icon??icons[str(d.type)]??'mdi:devices'}></ha-icon>
    <div>${live?.name??d.id}<small>${[live?.hostname,live?.ip,live?.mac,live?.status].filter(Boolean).join(' · ')}</small></div></div>
    <div class="grid">${c.input([...p,'id'],'ID')}${c.input([...p,'name'],'Name')}
    ${c.pick('Type',str(d.type),options(types,t),x=>set([...p,'type'],x),false)}${c.icon([...p,'icon'])}</div>
    ${c.pick('Parent',str(d.parent),refs(data,['devices'],str(d.id)),x=>set([...p,'parent'],x||undefined))}
    <h3>${t('Data sources')}</h3>${c.toggle([...p,'auto_links'],'Linked devices')}
    ${sources.map((s,j)=>{
      const domain=str(s.integration) as Domain,path=[...p,'sources',j],id=str(s.device_id);
      const devices=[...r.devices.values()].filter(x=>compatible(r,x,domain)&&!x.disabled_by);
      const entries=r.entries(id,domain);
      const picker=(list:HADevice[]):Option[]=>list.map(x=>[x.id,`${deviceName(x)} · ${x.model??''} (${x.id.slice(-6)})`]);
      return html`<div class="panel">
        ${c.pick('Integration',domain,Object.entries(integrations),x=>set(path,{integration:x}),false)}
        ${c.pick('Device',id,picker(devices),x=>set(path,{integration:domain,device_id:x}))}
        ${domain==='unifi'?c.pick('Role',str(s.role),options(['tracker','wlan']),x=>set([...path,'role'],x||undefined)):nothing}
        ${domain==='omv'?c.pick('Drive',str(s.drive_id),picker(drives(r,id)),x=>set([...path,'drive_id'],x||undefined)):nothing}
        ${s.role!=='wlan'&&['alexa_devices','unifi','fritz','mobile_app','hassio'].includes(domain)?c.pick('Entity',str(record(s.entity).entity??s.entity),
          options(entries.map(e=>e.entity_id).filter(e=>/^(device_tracker|media_player|update)\./.test(e))),x=>set([...path,'entity'],x?{entity:x,registry_id:r.entities.get(x)?.id}:undefined)):nothing}
        ${domain==='proxmoxve'?importList(c,r.children(id,domain).filter(x=>childType(x)),d):nothing}
        <button @click=${()=>set(path)}>${t('Remove')}</button></div>`;
    })}
    <button @click=${()=>set([...p,'sources'],[...sources,{integration:'fritz'}])}>+ ${t('Add source')}</button>
    ${live?html`<p>${t('Detected automatically')}: ${[live.out.fritz,live.out.unifi,live.out.suggested,live.ap,...live.readings.map(x=>x.text)].filter(Boolean).join(' · ')||'—'}</p>
      ${(['ip','hostname','mac'] as const).map(k=>live[k]?html`<div>${live[k]} <small>· ${t(live.origins[k]!)}</small></div>`:nothing)}
      ${live.out.links.map(x=>html`<small>${t('Linked devices')}: ${deviceName(x)}</small>`)}
      ${live.out.warnings.map(x=>html`<div class="warning">${x}</div>`)}`:nothing}
    <details><summary>${t('Placement')}</summary>${placement(c,i,'local')}${placement(c,i,'global')}</details>
    <details ?open=${metric}><summary>${t('Metrics')} · ${live?.readings.length??0}</summary>
      ${c.toggle([...m,'automatic'],'Automatic metrics')}
      ${[...manualKeys].map(k=>{
        const path=[...m,'overrides',k],automatic=live?.out.metrics.find(x=>x.key===k);
        return html`<details><summary>${automatic?.label??k} · ${exclude.includes(k)?'—':live?.readings.find(x=>x.key===k)?.text??k}</summary>
        <small>${k} · ${automatic?.entity}</small>
        <label class="check"><input type="checkbox" .checked=${!exclude.includes(k)}
          @change=${()=>set([...m,'exclude'],exclude.includes(k)?exclude.filter(x=>x!==k):[...exclude,k])}>${t('Show')}</label>
        ${c.source(path,'Entity','metric',metricFields(path),true)}</details>`;
      })}
      ${items(metrics.custom).map((_,j)=>{
        const path=[...m,'custom',j];return c.source(path,'Manual','metric',metricFields(path));
      })}
      <button @click=${()=>set([...m,'custom'],[...items(metrics.custom),{}])}>+ ${t('Add metric')}</button></details>
    <details><summary>${t('Manual overrides')}</summary>
      ${['ip','hostname','mac','domain','external_ip'].map(k=>c.input([...o,k],k))}
      ${c.values([...o,'macs'],'Additional MAC addresses')}
      ${['status','internet','presence','network_status'].map((k,j)=>c.source([...o,k],['Status','Internet','Presence','Network presence'][j],'mapping'))}
      ${['ip_entity','hostname_entity','mac_entity','ap_entity','external_ip_entity','network','download','upload'].map(k=>c.source([...o,k],k,'source',
        ['download','upload'].includes(k)?c.input([...o,k,'unit'],'Unit'):undefined))}
    </details>`;
}
