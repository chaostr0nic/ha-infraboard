import { css, html, nothing, svg } from 'lit';
import type { Geometry, Row } from '../layout/building.js';
import type { Building } from '../config/building.js';
import type { Rate } from '../state/telemetry.js';

export const icons: Record<string,string> = {
  tahoma:'mdi:window-shutter',
  'nintendo-switch':'mdi:nintendo-switch', television:'mdi:television', client:'mdi:devices',
  'access-point': 'mdi:access-point', router: 'mdi:router-wireless', switch: 'mdi:switch',
  server: 'mdi:server', service: 'mdi:cube-outline', ups: 'mdi:battery-charging',
  nas: 'mdi:nas', desktop: 'mdi:desktop-classic', camera: 'mdi:cctv', doorbell: 'mdi:doorbell-video',
  speaker: 'mdi:speaker', laptop: 'mdi:laptop', phone: 'mdi:cellphone', vm:'mdi:desktop-classic', container:'mdi:docker',
  docker:'mdi:docker','docker-stack':'mdi:layers-triple-outline','docker-container':'mdi:docker'
};
export const styles = css`
  :host { display:flex; flex-direction:column; height:100%; min-width:0; min-height:0; color:var(--primary-text-color); }
  .scene { overflow:auto; }
  nav { position:relative;z-index:2; }
  .scene, ha-card { display:flex; flex-direction:column; flex:1 1 auto; min-height:0; min-width:0; }
  nav { flex:none; }
  ha-card { overflow:hidden; }
  ha-card > svg { flex:1 1 auto; min-height:0; width:100%; height:auto; display:block; font-family:var(--paper-font-body1_-_font-family, Arial,sans-serif); }
  text { fill:currentColor; }
  .secondary { fill:var(--secondary-text-color,var(--infraboard-wlan,#8995a5)); }
  .frame { stroke:#64748b; stroke-opacity:.6; }
  [data-preview] [data-edit] { cursor:pointer; }
  [data-preview] [data-edit]:hover { --edit-outline:#8bd5ff; }
  [data-preview] [data-edit][data-selected] { --edit-outline:#20d6bf; }
  [data-preview] [data-edit]:is(:hover,[data-selected]) > :is(rect,path,.frame) {
    stroke:var(--edit-outline); stroke-width:2; stroke-opacity:1;
  }
  [data-preview] .wire:is(:hover,[data-selected]) > path { stroke-width:3; }
  [data-preview] .wire > .hit { stroke:transparent !important; stroke-width:5 !important; }
  .wan-pulse { pointer-events:none; }
  .status-dot { stroke:#101820; stroke-opacity:.45; stroke-width:1; }
  .status-dot.unknown { fill:var(--infraboard-unknown,#8995a5); }
  .status-dot.online { fill:var(--infraboard-online,#42e58b); }
  .status-dot.offline { fill:var(--infraboard-offline,#ff6363); }
  .status-dot.warning { fill:#facc15; }
  @keyframes ib-warning { 50% {opacity:.32} }
  @media (prefers-reduced-motion:no-preference) {
    .scene[data-animate] .status-dot.warning { animation:ib-warning 1s ease-in-out infinite; }
  }
  .device-lines { font:calc(13px * var(--ib-font-scale))/1.2 Arial,sans-serif; color:var(--primary-text-color); }
  .device-header,.metric-line { display:flex; align-items:center; gap:4px; white-space:nowrap; }
  .device-header strong,.device-header span { white-space:normal; word-break:break-all; }
  .device-header span { margin-inline-start:auto; flex-shrink:0; max-width:100%; font-size:calc(12px * var(--ib-font-scale)); }
  .device-header.stacked { flex-direction:column; align-items:stretch; justify-content:center; gap:1px; }
  .device-header.stacked span { text-align:right; }
  .metric-line,.device-header span { color:var(--secondary-text-color,#8995a5); }
  .metric-line { font-size:calc(12px * var(--ib-font-scale)); }
  .wifi-band {display:flex;align-items:center;justify-content:flex-end;gap:4px;white-space:nowrap;
    color:var(--secondary-text-color,#8995a5);font:calc(11px * var(--ib-font-scale)) Arial,sans-serif}
  .wifi-band ha-icon {--mdc-icon-size:calc(14px * var(--ib-font-scale));line-height:1}
  .wifi-band.offline {opacity:.55}
  .roof-count { display:flex; align-items:center; justify-content:center; gap:4px; height:100%; font-size:calc(10px * var(--ib-font-scale)); white-space:nowrap; }
  .roof-count ha-icon { --mdc-icon-size:14px; line-height:14px; }
  .roof-count i { width:7px; height:7px; border-radius:50%; box-shadow:0 0 0 .6px #10182070; }
  .roof-count .online { background:var(--infraboard-online,#42e58b); }
  .roof-count .offline { background:var(--infraboard-offline,#ff6363); }
  .metric-line button { font:inherit; color:inherit; padding:0; border:0; background:none; cursor:pointer; white-space:pre-line; text-align:start; }
  .metric-line button:hover, .metric-line button:focus-visible { text-decoration:underline; }
  .poe { stroke:var(--infraboard-poe,#facc15); stroke-dasharray:4 8; pointer-events:none; }
  .wan-pulse { display:none; fill:none; stroke:#fff; stroke-width:1.7; stroke-dasharray:4 48; stroke-linejoin:round; }
  @media (prefers-reduced-motion:no-preference) {
    .animated { --flow-period:1.4s; }
    .animated .poe { animation:ib-power var(--flow-period) linear infinite; }
    .animated .poe.reverse { animation-direction:reverse; }
    .animated .wan-pulse { display:inline; animation:ib-wan 5.45s linear infinite; }
    .animated .wan-pulse.reverse { animation-direction:reverse; animation-delay:-2.725s; }
    .animated .wlan-active path { animation:ib-radio var(--flow-period) linear infinite; }
    .animated .wlan-active path:nth-of-type(2) { animation-delay:calc(var(--flow-period) / 4); }
    .animated .wlan-active path:nth-of-type(3) { animation-delay:calc(var(--flow-period) / 2); }
  }
  @keyframes ib-power { to { stroke-dashoffset:-12; } }
  @keyframes ib-wan { to { stroke-dashoffset:-52; } }
  @keyframes ib-radio {
    0%, 50%, 100% { stroke:var(--infraboard-wlan,#8995a5); }
    25% { stroke:var(--infraboard-lan,#3788d8); }
  }
  nav { display:flex; flex-wrap:wrap; gap:4px; padding:4px; }
  nav button { font:inherit; border:0; color:inherit; background:none; padding:8px; cursor:pointer; }
  nav button[aria-pressed=true] { color:var(--primary-color); border-bottom:2px solid currentColor; }
`;
function renderRow(r: Row, g: Geometry, target?:string) {
  const { x,y,w,h,device:d } = r;
  const inline = r.style === 'rack' || r.style === 'child';
  const ap = r.style === 'ap';
  const size = inline ? 14 : 18;
  const iconX = x+(r.style === 'child' ? 3 : 10);
  const textX = x+r.textInset;
  const inset=r.rightInset;
  return svg`<g aria-label=${d.name} data-edit=${target ?? nothing}>
    <title>${d.hostname ?? d.id}</title>
    <rect class=${r.style==='child' ? '' : 'frame'} x=${x} y=${y} width=${w} height=${h} rx="4"
      fill=${ap || d.type === 'switch' ? 'var(--infraboard-lan,#3788d8)' : '#64748b'} fill-opacity=${r.style==='child' ? 0 : ap ? .09 : .12}/>
    <foreignObject x=${iconX} y=${y+(h-size)/2} width=${size} height=${size}>
      ${html`<ha-icon style=${`display:block;--mdc-icon-size:${size}px;line-height:${size}px`}
        .icon=${d.icon ?? icons[d.type] ?? 'mdi:devices'}></ha-icon>`}
    </foreignObject>
    <foreignObject x=${textX} y=${y} width=${Math.max(1,x+w-textX-inset)} height=${h}>
      ${html`<div class="device-lines" title=${d.hostname ?? d.id}><div class=${r.stackedAddress?'device-header stacked':'device-header'} style=${`height:${r.headerHeight}px`}>
        <strong>${d.name}</strong>${r.address ? html`<span>${r.address}</span>` : nothing}
      </div>${r.metricLines.map(line=>html`<div class="metric-line" style=${`line-height:${g.metricLineHeight}px`}>
        ${line.map((m,i)=>html`${i ? html`<span aria-hidden="true">·</span>` : nothing}
          <button type="button" data-metric=${m.key} @click=${(e:Event)=>m.entity&&e.currentTarget?.dispatchEvent(new CustomEvent('hass-more-info',
            {detail:{entityId:m.entity},bubbles:true,composed:true}))}>${m.text}</button>`)}
      </div>`)}</div>`}
    </foreignObject>
    ${d.band?svg`<foreignObject x=${x+4} y=${y+h-g.metricLineHeight-7} width=${w-14} height=${g.metricLineHeight}
        pointer-events="none">
      ${html`<div class=${d.band.offline?'wifi-band offline':'wifi-band'} style="height:100%">
        <ha-icon .icon=${d.band.offline?'mdi:wifi-off':'mdi:wifi'}></ha-icon>${d.band.text}
      </div>`}
    </foreignObject>`:nothing}
    <circle cx=${x+w-10} cy=${r.headerHeight/2+y}
      r="4" class=${`status-dot ${d.status}`}><title>${d.status}</title></circle>
  </g>`;
}
function pulse(d:string,r:Rate|undefined,reverse:boolean,measured=true) {
  if (measured && !r?.bps) return nothing;
  const duration=r ? Math.max(.65,8-1.6*Math.log10(1+r.bps/100000)) : 5.45;
  return svg`<path class=${reverse?'wan-pulse reverse':'wan-pulse'} d=${d}
    style=${`animation-duration:${duration}s;animation-delay:${reverse?-duration/2:0}s`}/>`;
}
const roofLabels={online:'Online',offline:'Offline',lan:'LAN',wlan:'WLAN',aps:'APs'};
const roofIcons={lan:'mdi:lan',wlan:'mdi:wifi',aps:'mdi:access-point'};
export function diagram(g: Geometry, internetLabel = 'Internet', animations=true, config?:Building) {
  const targets=new Map<string,string>();
  if (config) {
    config.groups.forEach((item,i)=>targets.set(item.id,`groups/${i}`));
    for(const r of g.rows)targets.set(r.device.id,`device/${r.device.config.id}`);
  }
  const colors = { lan:'var(--infraboard-lan,#3788d8)', logical:'var(--infraboard-wlan,#8995a5)',
    wan:g.wan?.online===false ? 'var(--infraboard-offline,#dc4545)' : 'var(--infraboard-wan,#d97706)' };
  return html`<ha-card><svg class=${animations?'animated':''} viewBox=${`0 0 ${g.width} ${g.height}`} role="group" aria-label=${g.title}>
    <g data-edit="settings"><path d=${`M5 ${g.roofHeight} L${g.width/2} 5 L${g.width-5} ${g.roofHeight} Z`} fill="transparent" stroke="#64748b"/>
    <text x=${g.width/2} y=${(g.subnet ? 40 : 46)+20*g.extra} font-size=${13*g.scale} font-weight="bold" text-anchor="middle">${g.title}</text>
    ${g.subnet ? svg`<text class="secondary" x=${g.width/2} y=${56+34*g.extra} font-size=${10*g.scale} text-anchor="middle">${g.subnet}</text>` : nothing}
    ${g.roof.map((key,i)=>{
      const step=Math.min(80*(1+g.extra),(g.width-85)/g.roof.length);
      return svg`<foreignObject x=${g.width/2+(i-g.roof.length/2)*step} y=${g.roofHeight-27} width=${step} height="20">
        ${html`<div class="roof-count">${key==='online'||key==='offline' ? html`<i class=${key}></i>` :
          html`<ha-icon .icon=${roofIcons[key]}></ha-icon>`}${roofLabels[key]} ${g.counts[key]}</div>`}
      </foreignObject>`;
    })}
    </g>
    ${g.floors.map((f,i) => svg`<g data-edit=${config?.floors[i] ? `floors/${i}` : nothing}>
      <rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} fill="#64748b" fill-opacity=".04"/>
      <text x=${g.labelX} y=${f.y+18+12*g.extra} font-size=${12*g.scale} font-weight="bold">${f.label}</text></g>`)}
    ${g.groups.map(f => svg`<g data-edit=${targets.get(f.id) ?? nothing}><rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} rx="4" fill="#64748b" fill-opacity=".12"/>
      <text x=${f.x+13} y=${f.y+15+10*g.extra} font-size=${10*g.scale} font-weight="bold">${f.label}</text></g>`)}
    ${g.paths.map(p => {
      const index=config && p.link ? config.connections.indexOf(p.link) : -1;
      const target=p.ink==='wan' ? 'wan' : index>=0 ? `connections/${index}` : nothing;
      return svg`<g class="wire" data-edit=${target} fill="none">
        <path d=${p.d} stroke=${colors[p.ink]} stroke-width=${p.ink === 'logical' ? 1 : 1.7} stroke-linejoin="round"/>
        ${config && target!==nothing ? svg`<path class="hit" d=${p.d}/>` : nothing}</g>`;
    })}
    ${g.paths.filter(p=>p.flow).map(p=>svg`<path class=${`poe ${p.flow}`} d=${p.d} fill="none" stroke-width="1.7" stroke-linejoin="round"/>`)}
    ${g.waves.map(p => svg`<g class=${p.active?'wlan-active':''} transform=${`translate(${p.x} ${p.y}) rotate(90)`} fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-width="1.7">
      <path d="M-3 5 Q0 2 3 5"/><path d="M-7 0 Q0 -7 7 0"/><path d="M-11 -5 Q0 -15 11 -5"/>
      <circle cy="9" r="1.2" fill="var(--infraboard-wlan,#8995a5)"/></g>`)}
    ${g.paths.map(p=>{
      const rates=p.link && g.traffic.get(p.link);
      return rates ? svg`${pulse(p.d,rates.download,!!p.reversed)}${pulse(p.d,rates.upload,!p.reversed)}` : nothing;
    })}
    ${g.wan && g.wan.online!==false && (g.measured || g.wan.online) ?
      svg`${pulse(g.wan.d,g.wanRates?.upload,false,g.measured)}${pulse(g.wan.d,g.wanRates?.download,true,g.measured)}` : nothing}
    ${g.wan?.online===false ? svg`<path data-edit="wan" transform=${`translate(${g.wan.middle} ${g.wan.y})`}
      d="M-5 -5 L5 5 M-5 5 L5 -5" stroke=${colors.wan} stroke-width="2.5" stroke-linecap="round"/>` : nothing}
    ${g.rows.map(r => renderRow(r,g,targets.get(r.device.id)))}
    ${g.wan ? svg`<g data-edit="wan" transform=${`translate(${g.wan.x} ${g.wan.y})`}>
      <rect x="-13" y="-13" width="26" height="26" rx="5" fill="transparent"/>
      <g fill="none" stroke="var(--infraboard-wan,#d97706)" stroke-width="1.4"><circle r="11"/><ellipse rx="5" ry="11"/><path d="M-11 0 H11 M-9 -6 H9 M-9 6 H9"/></g>
      <circle cx="10" cy="-9" r="3" class=${`status-dot ${g.wan.online===undefined?'unknown':g.wan.online?'online':'offline'}`}/>
      <text x=${g.wan.underRack?Math.max(0,8+19*g.scale-g.wan.x):0} y="-16" font-size=${10*g.scale} text-anchor="middle">${internetLabel}</text>
      ${g.wan.online===false ? nothing : [g.wanRates?.download,g.wanRates?.upload].map((r,i)=>r ?
        svg`<text x=${g.wan!.middle-g.wan!.x} y=${i?-6:-19-13*g.extra} font-size=${10*g.scale} text-anchor="middle">${i?'↑':'↓'} ${r.text}</text>` : nothing)}
      <text x=${g.wan.middle-g.wan.x} y=${16+9*g.extra} style="fill:var(--infraboard-wan,#d97706)" font-size=${9*g.scale} text-anchor="middle">${g.wan.label}</text></g>` : nothing}
  </svg></ha-card>`;
}
