import {html,nothing} from 'lit';
import {repeat} from 'lit/directives/repeat.js';
import {drives,childType,dockerType} from '../adapters/index.js';
import {integrations} from '../config/card.js';
import {applications,domainFor,isGuest,matches,scope,slotFor,slots,sourceFor,type Scope,type Slot} from './presets.js';
import {deviceName,type HADevice} from '../registry.js';
import {zoneLabel,type LiveDevice} from '../state/resolve.js';
import {at,items,nextId,record,str,type Path,type Data} from './model.js';
import type {Controls,Option} from './controls.js';
import {icons} from '../render/diagram.js';

export const options=(values:string[],t=(v:string)=>v):Option[]=>values.map(v=>[v,t(v)]);
export function refs(data:Data,path:Path,except?:string):Option[]{
  return items(at(data,path)).map(x=>typeof x==='string'?{id:x}:record(x)).filter(x=>x.id&&x.id!==except)
    .map(x=>[str(x.id),str(x.name)||str(x.id)]);
}
type DockerImport={title?:string;create?:boolean};
function dockerChildren(c:Controls,id:string){
  const r=c.registry;
  const containers=r.children(id,'portainer').flatMap(x=>
    dockerType(r,x)==='docker-stack'?r.children(x.id,'portainer'):[x]);
  return [...new Set(containers)].filter(x=>dockerType(r,x)==='docker-container');
}
export function dockerImports(c:Controls,tab:Scope){
  const {data,registry:r,t}=c;
  const owners=new Map<string,Data>();
  for(const d of items(data.devices).map(record)){
    for(const s of items(d.sources).map(record))if(s.integration==='portainer')owners.set(str(s.device_id),d);
  }
  const groups=[];
  for(const device of r.devices.values()){
    if(device.disabled_by)continue;
    const type=dockerType(r,device),existing=owners.get(device.id);
    if(type!=='docker')continue;
    if(existing&&scope(existing)!==tab)continue;
    const parent=existing??{id:nextId(data,'docker'),id_mode:'generated',type:'docker',scope:tab.toLowerCase(),
      sources:[sourceFor('portainer',device.id)]};
    const title=`${t(type)} · ${deviceName(device)}`;
    const group=importList(c,dockerChildren(c,device.id),parent,false,{title,create:!existing});
    if(group!==nothing)groups.push({id:device.id,group});
  }
  return groups.length?html`<details><summary>${t('Import Docker containers')}</summary>
    ${repeat(groups,x=>x.id,x=>x.group)}</details>`:nothing;
}
export function importList(c:Controls,candidates:HADevice[],parent?:Data,both=false,portainer?:DockerImport){
  const {data,t,registry:r}=c;
  const devices=items(data.devices);
  const used=new Set(devices.flatMap(d=>items(record(d).sources).map(s=>record(s).device_id)));
  const available=candidates.filter(d=>!used.has(d.id)&&!d.disabled_by);
  if(portainer)available.sort((a,b)=>deviceName(a).localeCompare(deviceName(b)));
  if(!available.length)return nothing;
  const create=portainer?.create&&parent;
  const floors=refs(data,['local','floors']);
  const needsFloor=create&&scope(create)!=='Global';
  if(portainer&&!create&&!parent?.local&&!parent?.global)return html`<small>${portainer.title??''} ${t('Place the Docker host before importing containers.')}</small>`;
  const typeOf=(d:HADevice)=>portainer?dockerType(r,d)!:parent?childType(d)!:'client';
  return html`<details><summary>${portainer?.title??t(portainer?'Import Docker containers':parent?'Children':'Import WLAN devices')} · ${available.length}</summary>
    <form @submit=${(e:SubmitEvent)=>{
      e.preventDefault();
      const form=new FormData(e.target as HTMLFormElement),selected=new Set(form.getAll('selected'));
      if(!selected.size)return;
      const list=[...devices];
      let root=parent;
      if(create){
        root={...create};
        if(needsFloor){
          const floor=form.get('floor');
          if(typeof floor!=='string'||!floor)return;
          root.local={floor};
        }
        if(scope(create)!=='Local')root.global={placement:'server'};
        list.push(root);
      }
      for(const d of available.filter(d=>selected.has(d.id))){
        const type=typeOf(d),owner=root;
        const child:Data={id:nextId({...data,devices:list},type),id_mode:'generated',type,sources:[{integration:portainer?'portainer':parent?'proxmoxve':'unifi',device_id:d.id}]};
        if(owner){
          child.scope=scope(owner).toLowerCase();
          if(owner.local){child.parent=owner.id;child.local={placement:'parent'};}
          if(owner.global)child.global={placement:'parent',parent:owner.id};
        }else{
          child.scope=both?'both':'local';
          child.local={connection:'wlan',placement:'automatic'};
        }
        list.push(child);
      }
      (e.target as HTMLFormElement).reset();c.set(['devices'],list);
    }}>
      ${create?html`<small>${t('The Docker host will also be added.')}</small>`:nothing}
      ${needsFloor?floors.length?html`<label>${t('Floor')}<select name="floor" required>
        ${floors.map(([id,label])=>html`<option value=${id}>${label}</option>`)}</select></label>`:
        html`<p>${t('Create a floor in Local first.')}</p>`:nothing}
      <button type="button" @click=${(e:Event)=>{
        const inputs=(e.currentTarget as HTMLButtonElement).form!.querySelectorAll('input');
        const checked=[...inputs].some(x=>!x.checked);
        inputs.forEach(x=>x.checked=checked);
      }}>${t('Select all')} / ${t('Clear selection')}</button>
      <div class="scroll batch">${repeat(available,d=>d.id,d=>html`<label class="check"><input name="selected" type="checkbox" value=${d.id}>
        ${deviceName(d)} · ${parent?t(typeOf(d)):r.entries(d.id,'unifi').find(e=>e.entity_id.startsWith('device_tracker.'))?.entity_id}</label>`)}</div>
      <button type="submit" ?disabled=${needsFloor&&!floors.length}>${t('Import selection')}</button>
    </form></details>`;
}
export function placementOptions(c:Controls,i:number,mode:'local'|'global'){
  const {data,t,set}=c,p=['devices',i,mode],d=record(items(data.devices)[i]),v=record(d[mode]);
  const local=mode==='local';
  const pick=(key:string,label:string,opts:Option[])=>c.pick(label,str(v[key]),opts,x=>{
    if(x&&(key==='floor'||key==='group')){
      const next={...v,[key]:x};delete next[key==='group'?'floor':'group'];set(p,next);
    }else set([...p,key],x||undefined);
  });
  if(!d[mode]||local&&d.parent)return nothing;
  if(local&&d.type==='desktop')return html`<small>${t('Connection type')}: LAN</small>`;
  const aps=refs(data,['devices'],str(d.id)).filter(([id])=>items(data.devices).some(x=>record(x).type==='access-point'&&record(x).local&&record(x).id===id));
  return local?html`
    ${v.placement==='automatic'?pick('floor','Fallback floor',refs(data,['local','floors'])):pick('connection','Connection type',[['lan','LAN'],['wlan','WLAN']])}
    ${v.connection==='lan'||d.type==='access-point'?nothing:html`${pick('ap','Access point',aps)}
    <details><summary>${t('Manual AP mappings')}</summary>
      ${Object.keys(record(v.ap_map)).map(k=>c.pick(k,str(record(v.ap_map)[k]),aps,x=>set([...p,'ap_map',k],x||undefined)))}
      <label>AP MAC / ID<input @change=${(e:Event)=>{
        const el=e.target as HTMLInputElement;
        if(aps.length&&el.value.trim())set([...p,'ap_map',el.value.trim()],aps[0][0]);
        el.value='';
      }}></label></details>`}`:html`
    ${c.input([...p,'subnet'],'Subnet')}${c.values([...p,'summary'],'Summary')}
    ${c.source([...p,'containers'],'Containers','containers',html`${c.input([...p,'containers','name_key'],'Name key')}${c.input([...p,'containers','domain_key'],'Domain key')}`)}`;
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
  const links=live?.out.links??[];
  const fields=slots(device,[...extra,...links.map(x=>x.integration)]).filter(slot=>
    slot!=='unifi'||live?.out.suggested!=='poe'||extra.includes(slot)||sources.some(s=>slotFor(s)===slot));
  const other=([...Object.keys(integrations),'wlan'] as Slot[]).filter(s=>!fields.includes(s)&&!(guest&&app(s)));
  const picker=(list:HADevice[]):Option[]=>list.map(x=>[x.id,`${deviceName(x)} (${x.id.slice(-6)})`]);
  const entityTypes:Partial<Record<Slot,string>>={fritz:'device_tracker',unifi:'device_tracker',mobile_app:'device_tracker',alexa_devices:'media_player',hassio:'update'};
  const overrides=sources.map((s,j)=>{
    const slot=slotFor(s),type=entityTypes[slot];
    if(!type)return nothing;
    const entities=r.entries(str(s.device_id),domainFor(slot)).filter(e=>!e.disabled_by&&e.entity_id.startsWith(type+'.'));
    if(entities.length<2&&!s.entity)return nothing;
    return c.pick(`${label(slot)} · ${t('Entity')}`,str(record(s.entity).entity??s.entity),options(entities.map(e=>e.entity_id)),
      x=>set([...p,j,'entity'],x?{entity:x,registry_id:r.entities.get(x)?.id}:undefined));
  });
  const manualOnly=(slot:Slot)=>scope(d)==='Global'&&(slot==='fritz'||slot==='unifi');
  const selectors=fields.filter(slot=>!links.some(x=>x.integration===slot));
  const selector=(slot:Slot)=>{
      const j=sources.findIndex(s=>slotFor(s)===slot),s=sources[j]??{},path=[...p,j];
      const id=str(s.device_id);
      const devices=[...r.devices.values()].filter(x=>matches(r,x,slot,str(d.type))||x.id===id);
      const title=slot==='proxmoxve'&&guest?`${label(slot)} · ${t(str(d.type))}`:label(slot);
      return html`<div>
        ${c.pick(title,id,picker(devices),x=>{
          if(!x){if(j>=0)set(path);return;}
          const next=sourceFor(slot,x);
          if(s.role)next.role=s.role;
          if(j<0)set(p,[...sources,next]);else set(path,next);
        })}
        ${links.filter(x=>x.sourceIndex===j).map(x=>html`<div class="linked-source">
          <small>${label(x.integration)}</small>${deviceName(x.device)}</div>`)}
        ${j>=0&&slot==='omv'?c.pick('Drive',str(s.drive_id),picker(drives(r,id)),x=>set([...path,'drive_id'],x||undefined)):nothing}
        ${id&&slot==='proxmoxve'?importList(c,r.children(id,slot).filter(x=>childType(x)),d):nothing}
        ${id&&slot==='portainer'&&d.type!=='docker-stack'?importList(c,dockerChildren(c,id),d,false,{}):nothing}
        ${j<0&&extra.includes(slot)&&!app(slot)?html`<button @click=${()=>prepare(extra.filter(x=>x!==slot))}>${t('Remove')}</button>`:nothing}
      </div>`;
    };
  const main=html`<h3>${t('Data sources')}</h3>
    ${guest?c.pick('Application',current??'',[['',t('None')],...Object.entries(applications)],x=>{
      const rest=extra.filter(s=>s!==current);
      prepare(x?[...rest,x as Slot]:rest);
      if(current&&sources.some(s=>slotFor(s)===current))set(p,sources.filter(s=>slotFor(s)!==current));
    },false):nothing}
    ${selectors.filter(s=>!manualOnly(s)).map(selector)}`;
  const manual=html`${selectors.filter(manualOnly).map(selector)}${overrides}
    ${other.length?html`<details><summary>+ ${t('Add source')}</summary>
      ${other.map(s=>html`<button @click=${()=>prepare([...extra,s])}>${label(s)}</button>`)}</details>`:nothing}`;
  return {main,manual};
}
export function devicePanel(c:Controls,i:number,live:LiveDevice|undefined,extra:Slot[],prepare:(slots:Slot[])=>void){
  const {data,t,set}=c,p=['devices',i],d=record(at(data,p));
  const o=[...p,'overrides'],m=[...p,'metrics'],metrics=record(d.metrics);
  const exclude=items(metrics.exclude);
  const collator=new Intl.Collator(c.ha.language??c.ha.locale?.language??'en',{sensitivity:'base'});
  const types=Object.keys(icons).filter(x=>x!=='docker-stack').sort((a,b)=>collator.compare(t(a),t(b)));
  const fields=sourceFields(c,i,d,live,extra,prepare);
  const player=typeof d.media_player==='string'?{entity:d.media_player}:record(d.media_player);
  const playerPath=[...p,'media_player'];
  const playerId=c.registry.bind({entity:str(player.entity),registry_id:str(player.registry_id)}).entity||str(player.entity);
  const omv=record(record(metrics.overrides)['omv.free']);
  const metricFields=(path:Path)=>html`${c.input([...path,'label'],'Label')}${c.input([...path,'unit'],'Unit')}`;
  const manualKeys=new Set([...live?.out.metrics.map(x=>x.key)??[],...Object.keys(record(metrics.overrides)),...exclude.map(str)]);
  const bandToggle=live?.wireless&&d.type!=='access-point'&&!record(metrics.overrides)['wifi.band'];
  if(bandToggle)manualKeys.delete('wifi.band');
  return html`<div class="device-heading"><ha-icon .icon=${live?.icon??icons[str(d.type)]??'mdi:devices'}></ha-icon>
    <div>${live?.name??d.id}<small>${[live?.hostname,live?.ip,live?.mac,live?.status].filter(Boolean).join(' · ')}</small></div></div>
    <div class="grid"><label>ID<input disabled .value=${str(d.id)}></label>
    <label>${t('Name')}<input disabled .value=${live?.name??str(d.name??d.id)}></label>
    ${c.pick('Type',str(d.type),options(types,t),x=>{prepare([]);set([...p,'type'],x);},false)}</div>
    ${fields.main}
    ${d.type==='television'?html`
      ${c.entity(playerId,'Media player',id=>{
        if(!id){set(playerPath);return;}
        const next:Data={...player,entity:id};
        const stable=c.registry.entities.get(id)?.id;
        if(stable)next.registry_id=stable;else delete next.registry_id;
        set(playerPath,next);
      },'media_player')}
      ${playerId?html`${c.toggle([...playerPath,'volume'],'Show volume',false)}
        ${c.toggle([...playerPath,'title'],'Show media title',false)}`:nothing}`:nothing}
    ${live?html`<h3>${t('Detected automatically')}</h3>
      ${live.out.mobile||live.config.global?.placement==='mobile'?html`<div>${zoneLabel(live,t)}</div>`:nothing}
      ${[live.out.fritz,live.out.unifi,live.out.suggested,live.ap].filter(Boolean).join(' · ')}
      ${live.readings.map(x=>html`<div>${x.text} <small>· ${t(x.key.startsWith('custom.')||record(metrics.overrides)[x.key]?'Manual':'Automatic')}</small></div>`)}
      ${(['ip','hostname','mac'] as const).map(k=>live[k]?html`<div>${live[k]} <small>· ${t(live.origins[k]!)}</small></div>`:nothing)}
      ${live.out.warnings.map(x=>html`<div class="warning">${t(x)}</div>`)}`:nothing}
    <details><summary>${t('Manual overrides')}</summary>
    <details><summary>${t('Device identity')}</summary>
      <label>ID<input .value=${str(d.id)} @input=${(e:Event)=>(e.target as HTMLInputElement).setCustomValidity('')}
        @change=${(e:Event)=>{
          const el=e.target as HTMLInputElement,id=el.value.trim();
          if(id!==d.id&&id&&(id==='home'||[...items(data.devices),...items(record(data.local).groups)].some(x=>record(x).id===id))){
            el.setCustomValidity(t('ID already in use'));el.reportValidity();el.value=str(d.id);return;
          }
          set([...p,'id'],id||undefined);
        }}></label>
      <small>${t('Automatic')}: ${live?.identityHostname??t('Generated ID')}</small>
      <label>${t('Name')}<input .value=${str(d.name)} placeholder=${live?.automaticName??str(d.id)}
        @change=${(e:Event)=>set([...p,'name'],(e.target as HTMLInputElement).value.trim()||undefined)}></label>
      <small>${t('Automatic')}: ${live?.automaticName??d.id}</small>
      <div><button @click=${()=>set([...p,'id'],undefined)}>${t('Restore automatic ID')}</button>
      <button @click=${()=>set([...p,'name'],undefined)}>${t('Restore automatic name')}</button></div>
    </details>
    ${fields.manual}
    ${live?.out.omvChoices?c.pick('OMV · File system',str(omv.entity),options(live.out.omvChoices),x=>{
      const next={...omv};
      if(x){next.entity=x;next.registry_id=c.registry.entities.get(x)?.id;}
      else{delete next.entity;delete next.registry_id;}
      set([...m,'overrides','omv.free'],Object.keys(next).length?next:undefined);
    }):nothing}
    <details><summary>${t('Metrics')} · ${live?.readings.length??0}</summary>
      ${c.toggle([...m,'automatic'],'Automatic metrics')}
      ${bandToggle?html`<label class="check">
        <input type="checkbox" .checked=${!exclude.includes('wifi.band')}
          @change=${()=>set([...m,'exclude'],exclude.includes('wifi.band')?exclude.filter(k=>k!=='wifi.band'):[...exclude,'wifi.band'])}>${t('WLAN band')}</label>`:nothing}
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
