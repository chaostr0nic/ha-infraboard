import { html } from 'lit';
import { parseCard } from '../config/card.js';
import { accessPoints, resolve, value, type States } from '../state/resolve.js';
import { resolveTopology, type GlobalNode } from '../state/topology.js';
import { idOf, items, linkConflict, location, outsideSubnet, record, str, type Data } from './model.js';

export function networkPanel(view:Data, states:States, t:(s:string)=>string,root:Data={views:[view]}) {
  const rows:{id:string; address:string; place:string}[] = [], warnings:string[] = [];
  try {
    const card=parseCard(root);
    const parsed=card.views.find(v=>v.config.id===idOf(view))!;
    const seenEntities=new Set<string>();
    for (const {config} of card.views) for (const id of config.entities) {
      if (seenEntities.has(id)) continue;
      seenEntities.add(id);
      const state=states[id]?.state;
      if (!state || ['unknown','unavailable'].includes(state)) warnings.push(`${config.name} · ${state || t('Entity missing')}: ${id}`);
    }
    if (parsed.layout==='building') {
      const scene=resolve(parsed.config,states);
      const aps=accessPoints(parsed.config,states);
      for (const [mac,ids] of aps.duplicates) warnings.push(`${t('Duplicate AP MAC')}: ${mac} (${[...ids].join(', ')})`);
      for (const client of parsed.config.clients) {
        const key=value(client.ap,states);
        if (key && !aps.match(client)) warnings.push(`${t('Unknown AP')}: ${client.id} · ${key}`);
      }
      for (const d of scene.devices) rows.push({id:d.id,address:d.address ?? '',place:d.parent ?? d.floor ?? ''});
    } else {
      const scene=resolveTopology(parsed.config,states);
      const visit=(node:GlobalNode,parent:string)=>{
        rows.push({id:node.name,address:node.externalIp ?? node.labels.join(' · '),place:parent});
        node.children.forEach(child=>visit(child,node.name));
      };
      [...scene.homes,...scene.servers,...scene.mobiles].forEach(n=>visit(n,''));
    }
  } catch (e) {
    warnings.push(String(e));
    for (const d of items(view.devices).map(record)) rows.push({id:idOf(d),address:str(d.ip),place:location(view,d)});
  }
  const seen=new Set<string>();
  for (const {id,address} of rows) {
    if (!address) continue;
    if (seen.has(address)) warnings.push(`${t('Duplicate address')}: ${address}`);
    seen.add(address);
    if (outsideSubnet(address,str(view.subnet))) warnings.push(`${t('Outside subnet')}: ${id} · ${address}`);
  }
  const conflict=linkConflict(view);
  if (conflict) warnings.push(`${t('Port or link conflict')}: ${conflict}`);
  const ports=items(view.connections).map(record).filter(c=>c.source_port || c.target_port);
  return html`<h3>${t('Addresses')} <small>${view.subnet}</small></h3><div class="scroll"><table>
    <tr><th>IP</th><th>${t('Device')}</th><th>${t('Location')}</th></tr>
    ${rows.sort((a,b)=>a.address.localeCompare(b.address,'en',{numeric:true})).map(r=>html`<tr><td>${r.address||'—'}</td><td>${r.id}</td><td>${r.place}</td></tr>`)}
    </table></div><h3>${t('Ports')}</h3>${ports.length ? ports.map(c=>html`<p>${c.source} [${c.source_port??'—'}] ↔ ${c.target} [${c.target_port??'—'}]</p>`) : t('No entries')}
    <h3>${t('Validation')}</h3>${warnings.length ? warnings.map(w=>html`<p class="warning">${w}</p>`) : t('No warnings')}`;
}
