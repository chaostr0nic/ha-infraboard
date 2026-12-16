import type {Contribution,DefaultMetric} from '../adapters/index.js';
import type {Metrics} from '../config/card.js';
import {metricLabel} from '../config/shared.js';
import type {Registry} from '../registry.js';
import {metricValue,type States} from './values.js';

function format(m:DefaultMetric,states:States){
  let text=m.literal??metricValue(m,states);
  if(!text)return;
  const native=m.literal||m.attribute?'':states[m.entity]?.attributes.unit_of_measurement;
  let unit=typeof native==='string'?native:'';
  const n=Number(text.replace(',','.'));
  const round=(n:number)=>String(Number(n.toFixed(2)));
  if(m.format==='duration'){
    const minutes=Math.floor((Date.now()-Date.parse(text))/60000);
    if(!Number.isFinite(minutes)||minutes<0)return;
    text=`${Math.floor(minutes/1440)}d ${Math.floor(minutes/60)%24}h ${minutes%60}min`;
    unit='';
  }else if(m.format==='motion'){
    if(!['on','off'].includes(text))return;
  }else if(m.format){
    if(!Number.isFinite(n)||n<0)return;
    if(m.format==='minutes'){
      const factor=new Map([['s',1/60],['min',1],['h',60],['d',1440]]).get(unit);
      if(!factor)return;
      text=round(n*factor);unit='min';
    }else if(m.format==='gb'){
      const match=unit.match(/^([kKMGT]?)(i?)B$/);
      if(!match)return;
      text=round(n*(match[2]?1024:1000)**(' KMGT'.indexOf(match[1].toUpperCase()||' '))/1e9);unit='GB';
    }else{
      if(n>(m.format==='volume'?1:100))return;
      text=round(m.format==='volume'?n*100:n);unit='%';
    }
  }
  unit=m.unit??unit;
  const label=m.label??metricLabel(m.entity);
  return `${label?label+': ':''}${text}${unit?' '+unit:''}`;
}

export function readings(config:Metrics,out:Contribution,reg:Registry){
  const rows=new Map<string,{text:string;entity:string;key:string}>();
  const defaults=config.automatic?out.metrics.filter(m=>!config.exclude.includes(m.key)):[];
  for(const [key,override] of Object.entries(config.overrides)){
    if(!defaults.some(m=>m.key===key)&&!config.exclude.includes(key)){
      if(override.entity)defaults.push({key,entity:override.entity});
      else if(config.automatic)out.warnings.push(`${key}: unresolved metric`);
    }
  }
  const all=defaults.map(m=>{
    const patch=config.overrides[m.key];
    return {...(patch?.entity||patch?.attribute?{key:m.key,label:m.label,entity:m.entity}:m),...patch};
  });
  config.custom.forEach((m,i)=>all.push({...m,key:`custom.${i}`}));
  for(const item of all){
    const m=item.entity?reg.bind(item):item;
    if(m.entity)out.dependencies.add(m.entity);
    const text=format(m,reg.ha.states);
    if(!text){out.warnings.push(`${item.entity}: reading unavailable or invalid unit`);continue;}
    rows.set(JSON.stringify([m.entity,m.attribute,m.literal]),{text,entity:m.entity,key:m.key});
  }
  return [...rows.values()];
}
