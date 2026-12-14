import { deviceWidths } from '../config/building.js';
import { items, record, type Data } from './model.js';

// Operate on a copy: only apply the exact removals shown in the preview.
export function simplify(config:Data) {
  const draft=structuredClone(config), changes:string[]=[];
  function remove(node:Data,path:string,key:string) {
    if (node[key]===undefined) return;
    changes.push(`${path}.${key}: ${JSON.stringify(node[key])}`);
    delete node[key];
  }
  function defaults(node:Data,path:string,values:Data) {
    for (const [key,value] of Object.entries(values)) {
      if (node[key]===value) remove(node,path,key);
    }
  }
  defaults(record(draft.appearance),'appearance',{tabs:true,animations:true});
  items(draft.device_templates).map(record).forEach((template,i)=>{
    if (template.layout==='building') remove(record(template.device),`device_templates[${i}].device`,'signal');
  });
  items(draft.views).map(record).forEach((view,index)=>{
    const root=`views[${index}]`;
    if (view.layout==='topology') {
      remove(view,root,'floors');
      return;
    }
    for (const key of ['wide_layout','compact_layout','expand_metrics','shorten_ip','show_signal']) remove(view,root,key);
    defaults(view,root,{show_status:true,show_address:true,show_connections:true,show_subnet:true,
      show_offline_clients:false,unknown_ap:'unassigned',lan_width:deviceWidths.lan_width.initial,wlan_width:deviceWidths.wlan_width.initial});
    for (const section of ['devices','clients']) {
      items(view[section]).map(record).forEach((node,i)=>{
        const path=`${root}.${section}[${i}]`;
        for (const key of ['detail_entity','expand_metrics','signal']) remove(node,path,key);
        if (section==='devices' && Array.isArray(node.metrics) && !node.metrics.length) remove(node,path,'metrics');
        if (section==='clients' && node.ap_map && !Object.keys(record(node.ap_map)).length) remove(node,path,'ap_map');
      });
    }
  });
  return {draft,changes};
}
