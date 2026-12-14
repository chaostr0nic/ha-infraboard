import type { RateSource } from '../config/building.js';

export interface Rate {text:string; bps:number; entity:string}
export function rate(source:RateSource|undefined,raw:string|undefined,unit:unknown):Rate|undefined {
  if (!source || !raw) return;
  const match=raw.trim().match(/^(\d+(?:[.,]\d+)?(?:e[+-]?\d+)?)\s*(.*)$/i);
  if (!match) return;
  const suffix=source.unit || match[2] || (typeof unit==='string' ? unit : '');
  const parsed=suffix.replace(/\s/g,'').match(/^([kKmMgGtT]?)(i?)(b|B|bit|bits|byte|bytes)(?:\/s|ps|\/sec)$/);
  if (!parsed) return;
  const power='kmgt'.indexOf(parsed[1].toLowerCase())+1;
  const bps=Number(match[1].replace(',','.'))*(parsed[1]?(parsed[2]?1024:1000)**power:1)*
    (parsed[3]==='B'||parsed[3].startsWith('byte')?8:1);
  if (!Number.isFinite(bps)) return;
  const scale=Math.min(4,Math.max(0,Math.floor(Math.log10(bps || 1)/3)));
  const text=`${Number((bps/1000**scale).toFixed(2))} ${['','k','M','G','T'][scale]}bit/s`;
  return {bps,text,entity:source.entity};
}

export function bandText(raw?:string) {
  if (!raw) return;
  const key=raw.toLowerCase().replace(/\s|[gm]hz/g,'').replace(',','.');
  if (['ng','2g','2.4g','2.4','2'].includes(key)) return '2.4 GHz';
  if (['na','5g','5'].includes(key)) return '5 GHz';
  if (['6e','6g','6'].includes(key)) return '6 GHz';
  const mhz=Number(key)*(Number(key)<10?1000:1);
  if (mhz>=2400 && mhz<2500) return '2.4 GHz';
  if (mhz>=4900 && mhz<5925) return '5 GHz';
  if (mhz>=5925 && mhz<=7125) return '6 GHz';
}
export function signalText(raw?:string,unit?:unknown) {
  const match=raw?.match(/^(-?\d+(?:[.,]\d+)?)\s*(%|dBm)?$/i);
  if (!match) return;
  const n=Math.round(Number(match[1].replace(',','.')));
  const percent=(match[2] || unit)==='%';
  if (percent ? n<0 || n>100 : n>=0 || n< -130) return;
  const bars=percent ? Math.ceil(n/25) : n>=-55?4:n>=-67?3:n>=-75?2:1;
  return {bars,text:percent ? `${n}%` : `${n} dBm`};
}
