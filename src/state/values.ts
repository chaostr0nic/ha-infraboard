import type {Mapping,Source} from '../config/shared.js';
export type States=Record<string,{state:string;attributes:Record<string,unknown>}|undefined>;
export type Status='online'|'offline'|'unknown'|'warning';
export function upsStatus(state?:string):Status{
  const text=state?.toUpperCase().replace(/[_-]/g,' ')??'';
  if(/\b(OFF|OFFLINE)\b/.test(text))return 'offline';
  if(/\b(OB|DISCHRG|LB|RB|ON BATTERY|DISCHARGING|LOW BATTERY|REPLACE BATTERY)\b/.test(text))return 'warning';
  if(/\b(OL|ONLINE|CHRG|CHARGING)\b/.test(text))return 'online';
  return statusOf(automatic(state));
}
export function statusOf(online?:boolean):Status{return online===undefined?'unknown':online?'online':'offline';}
export function rawValue(source:Source|undefined,states:States){
  if(!source)return;
  const entity=states[source.entity];
  if(!entity || ['unavailable','unknown'].includes(entity.state))return;
  return source.attribute?entity.attributes[source.attribute]:entity.state;
}
export function value(source:Source|undefined,states:States){
  const raw=rawValue(source,states);
  if(!['string','number','boolean'].includes(typeof raw))return;
  const result=String(raw).trim();
  if(result && !['unavailable','unknown'].includes(result.toLowerCase()))return result;
}
const positive=new Set(['on','online','running','connected','home','active','up','true']);
const negative=new Set(['off','offline','stopped','disconnected','not_home','inactive','down','false','suspended']);
export function automatic(state?:string){
  if(!state)return;
  if(positive.has(state.toLowerCase()))return true;
  if(negative.has(state.toLowerCase()))return false;
}
export function mapped(mapping:Mapping|undefined,states:States){
  if(!mapping)return;
  const state=value(mapping,states)??(!mapping.attribute?states[mapping.entity]?.state:undefined);
  if(state===undefined)return;
  const result=mapping.automatic?automatic(state):mapping.online.includes(state)?true:mapping.offline.includes(state)?false:undefined;
  return result===undefined?undefined:mapping.invert?!result:result;
}
export function metricValue(source:Source,states:States){
  const text=value(source,states);
  if(!text || !/^[+-]?(?:\d+[.,]\d+|[.,]\d+|\d+)(?:e[+-]?\d+)?$/i.test(text))return text;
  const number=Number(text.replace(',','.'));
  if(!Number.isFinite(number))return text;
  const rounded=String(Number(number.toFixed(2)));
  return text.includes(',')?rounded.replace('.',','):rounded;
}
