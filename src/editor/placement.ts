import {html,nothing,type TemplateResult} from 'lit';
import {repeat} from 'lit/directives/repeat.js';
import type {Resolved} from '../state/resolve.js';
import {icons} from '../render/diagram.js';
import type {Controls} from './controls.js';
import {placementOptions,refs} from './devices.js';
import {items,nextId,record,str,type Data} from './model.js';
import {accepts,move,position,unplaced,type Destination,type Mode} from './move.js';
import {allowed} from './presets.js';

// Pointer capture keeps touch and mouse dragging on the same path across shadow roots.
function startDrag(e:PointerEvent,keys:Set<string>,drop:(key:string)=>void){
  if(!e.isPrimary||e.button!==0)return;
  const handle=e.currentTarget as HTMLElement,root=handle.getRootNode() as ShadowRoot;
  const board=handle.closest('.board')!;
  const row=handle.closest('.placed')!;
  handle.setPointerCapture(e.pointerId);
  let target:HTMLElement|undefined;
  const highlight=(next?:HTMLElement)=>{
    target?.classList.remove('drop');
    target=next;
    target?.classList.add('drop');
  };
  let frame=0,x=e.clientX,y=e.clientY;
  const locate=()=>{
    if(!handle.isConnected)return;
    const hit=root.elementFromPoint(x,y);
    const zone=hit?.closest<HTMLElement>('[data-zone]');
    highlight(zone&&board.contains(zone)&&keys.has(zone.dataset.zone!)?zone:undefined);
    const bounds=board.getBoundingClientRect();
    const before=board.scrollTop;
    if(y<bounds.top+36)board.scrollTop-=9;
    if(y>bounds.bottom-36)board.scrollTop+=9;
    if(before!==board.scrollTop)frame=requestAnimationFrame(locate);
  };
  const update=(event:PointerEvent)=>{
    if(!row.classList.contains('moving')&&Math.hypot(event.clientX-e.clientX,event.clientY-e.clientY)<5)return;
    row.classList.add('moving');
    x=event.clientX;y=event.clientY;
    cancelAnimationFrame(frame);locate();
  };
  const stop=(event:PointerEvent)=>{
    cancelAnimationFrame(frame);
    const key=target?.dataset.zone;
    highlight();row.classList.remove('moving');
    handle.onpointermove=handle.onpointerup=handle.onlostpointercapture=handle.onpointercancel=null;
    if(event.type==='pointerup'&&key)drop(key);
  };
  handle.onpointermove=update;
  handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=stop;
}

export class PlacementBoard {
  private selected=new Set<string>();
  private adding='';
  private search='';
  constructor(private update:()=>void){}
  reset(){
    this.selected.clear();this.adding='';this.search='';
  }
  render(c:Controls,mode:Mode,model:Resolved|undefined,commit:(data:Data)=>void,open:(i:number)=>void){
    const {t,data}=c,local=mode==='local',devices=items(data.devices).map(record);
    const eligible=devices.filter(d=>allowed(d,mode));
    const name=(d:Data)=>model?.byId.get(str(d.id))?.name||str(d.name)||str(d.id);
    const zoneList:Destination[]=[{key:unplaced,label:t('Not placed')}];
    const groups=items(record(data.local).groups).map(record);
    if(local){
      for(const [id,label] of refs(data,['local','floors']))zoneList.push({key:`floor:${id}`,label});
      for(const g of groups)zoneList.push({key:`group:${g.id}`,label:str(g.name||g.id)});
      zoneList.push({key:'automatic',label:t('Automatic via access point')});
    }else{
      const home=record(record(data.global).home);
      if(home.enabled!==false)zoneList.push({key:'home',label:str(home.name)||t('home')},{key:'mobile',label:t('Mobile devices')});
      zoneList.push({key:'location',label:t('Locations')},{key:'server',label:t('External servers')});
    }
    const owners=eligible.filter(d=>d[mode]&&(
      ['server','vm','container','nas','docker','docker-stack'].includes(str(d.type))||
      !local&&position(d,mode)==='location'||
      eligible.some(child=>position(child,mode)===`parent:${d.id}`)));
    const destinations=zoneList.concat(owners.map(d=>({key:`parent:${d.id}`,label:name(d)})));
    const choices=(rows:Data[])=>destinations.filter(z=>rows.every(d=>accepts(devices,d,mode,z.key)));
    const finish=(next:Data)=>{this.reset();commit(next);};
    const apply=(rows:Data[],key:string)=>finish(move(data,mode,rows.map(d=>str(d.id)),key));
    const picker=(rows:Data[],current='')=>c.pick('Move to',current,choices(rows).map(z=>[z.key,z.label]),key=>{
      if(key)apply(rows,key);
    },!current);
    const checked=eligible.filter(d=>this.selected.has(str(d.id)));
    const available=eligible.filter(d=>!d[mode]);
    const add=(key:string)=>{
      const next=structuredClone(data),list=items(next.devices),id=nextId(next,'device');
      list.push({id,id_mode:'generated',type:key==='mobile'?'phone':key==='automatic'?'client':key.startsWith('parent:')?'service':'server',scope:mode});
      next.devices=list;
      finish(move(next,mode,[id],key));
      open(list.length-1);
    };
    const addMenu=(key:string)=>{
      const candidates=available.filter(d=>accepts(devices,d,mode,key)&&name(d).toLowerCase().includes(this.search.toLowerCase()));
      return html`<div class="panel">
        <input type="search" placeholder=${t('Search')} .value=${this.search} @input=${(e:Event)=>{this.search=(e.target as HTMLInputElement).value;this.update();}}>
        <form @submit=${(e:SubmitEvent)=>{
          e.preventDefault();
          const ids=new FormData(e.target as HTMLFormElement).getAll('id');
          if(ids.length)apply(candidates.filter(d=>ids.includes(str(d.id))),key);
        }}>
          ${repeat(candidates,d=>d.id,d=>html`<label class="check"><input type="checkbox" name="id" value=${d.id}>${name(d)}</label>`)}
          ${candidates.length?html`<button type="submit">${t('Import selection')}</button>`:nothing}
        </form>
        <button @click=${()=>add(key)}>+ ${t('Create device')}</button>
      </div>`;
    };
    const row=(d:Data):TemplateResult=>{
      const id=str(d.id),i=devices.indexOf(d),selected=this.selected.has(id),rows=selected?checked:[d];
      return html`<div class="placed">
        <div class="row">
          <button type="button" class="grip" title=${t('Move to')} @pointerdown=${(e:PointerEvent)=>
            startDrag(e,new Set(choices(rows).map(x=>x.key)),key=>apply(rows,key))}>⠿</button>
          <input type="checkbox" aria-label=${name(d)} .checked=${selected} @change=${()=>{
            if(!this.selected.delete(id))this.selected.add(id);this.update();
          }}>
          <button class="entry" @click=${()=>open(i)}><ha-icon .icon=${icons[str(d.type)]??'mdi:devices'}></ha-icon> ${name(d)}</button>
          ${d[mode]?html`<button title=${t('Unplace')} @click=${()=>apply([d],unplaced)}>×</button>`:nothing}
        </div>
        ${local&&position(d,mode)==='automatic'&&model?.byId.get(id)?.out.warnings.includes('Unresolved AP')?
          html`<small class="warning">${t('Unresolved AP')}</small>`:nothing}
        <details><summary>${t('Placement')}</summary>${picker([d],position(d,mode))}
          ${placementOptions(c,i,mode)}</details>
        ${owners.includes(d)?zone({key:`parent:${id}`,label:t('Children')}):nothing}
      </div>`;
    };
    const zone=(z:Destination):TemplateResult=>{
      const members=eligible.filter(d=>position(d,mode)===z.key);
      const nested=groups.filter(g=>g.parent?`group:${g.parent}`===z.key:`floor:${g.floor}`===z.key);
      return html`<section class="zone" data-zone=${z.key}>
        <div class="row"><strong class="entry">${z.label} · ${members.length}</strong>
          ${z.key===unplaced?nothing:html`<button title=${t('Add')} @click=${()=>{
            this.adding=this.adding===z.key?'':z.key;this.search='';this.update();
          }}>${this.adding===z.key?'−':'+'}</button>`}</div>
        ${this.adding===z.key?addMenu(z.key):nothing}
        ${repeat(members,d=>d.id,row)}
        ${local?nested.map(g=>zone({key:`group:${g.id}`,label:str(g.name||g.id)})):nothing}
      </section>`;
    };
    return html`<h3>${t('Placement')}</h3>
      <small>${t('Drag or choose a destination')} ${t('Removing a placement also detaches children and links in this view.')}</small>
      ${checked.length?html`<div class="panel">${checked.length} · ${picker(checked)}
        <button @click=${()=>{this.selected.clear();this.update();}}>${t('Clear selection')}</button></div>`:nothing}
      <div class="board">${repeat(zoneList.filter(z=>!z.key.startsWith('group:')),z=>z.key,zone)}</div>`;
  }
}
