import type {Source} from './shared.js';

export interface RateSource extends Source {unit?:string}
export interface Traffic {download?:RateSource;upload?:RateSource}
export interface Connection extends Traffic {
  source:string;target:string;type:'lan'|'wlan';poe?:boolean;source_port?:string;target_port?:string;
}
export interface Floor {id:string;label:string;min_height?:number;lan_gap?:number;wlan_gap?:number}
export interface Group {id:string;name:string;floor:string;parent?:string}
export const deviceWidths={lan_width:{min:180,max:500,initial:300},wlan_width:{min:140,max:400,initial:200}};
export const columnLimits={min:1,max:4,initial:3};
export const counters=['online','offline','lan','wlan','aps'] as const;
export interface Building {
  title:string; subnet?:string; show_subnet:boolean; roof:(typeof counters[number])[];
  floors:Floor[];groups:Group[];connections:Connection[];
  wan?:{source:string;label:string}; lan_width:number;wlan_width:number;
  wlan_columns:'auto'|number;max_wlan_columns:number;
  show_address:boolean;show_connections:boolean;
}
export function normalizeMac(input:unknown) {
  if(typeof input!=='string') return;
  const mac=input.toLowerCase().trim();
  if (/^(?:[0-9a-f]{12}|(?:[0-9a-f]{2}:){5}[0-9a-f]{2}|(?:[0-9a-f]{2}-){5}[0-9a-f]{2})$/.test(mac))
    return mac.match(/[0-9a-f]{2}/g)?.join(':');
}
