import { css, html, nothing, svg, type TemplateResult } from 'lit';
import { metricLineHeight, type Geometry, type Row } from '../layout/building.js';

export const icons: Record<string,string> = {
  'access-point': 'mdi:access-point', router: 'mdi:router-wireless', switch: 'mdi:switch',
  server: 'mdi:server', service: 'mdi:cube-outline', ups: 'mdi:battery-charging',
  nas: 'mdi:nas', desktop: 'mdi:desktop-classic', camera: 'mdi:cctv', doorbell: 'mdi:doorbell-video',
  speaker: 'mdi:speaker', laptop: 'mdi:laptop', phone: 'mdi:cellphone', vm:'mdi:desktop-classic', container:'mdi:docker'
};
export const styles = css`
  :host { display:flex; flex-direction:column; height:100%; min-width:0; color:var(--primary-text-color); }
  .scene, ha-card { display:flex; flex-direction:column; flex:1 1 auto; min-height:0; min-width:0; }
  nav, .metric-tools { flex:none; }
  ha-card { overflow:hidden; }
  ha-card > svg { flex:1 1 auto; min-height:0; width:100%; height:auto; display:block; font-family:var(--paper-font-body1_-_font-family, Arial,sans-serif); }
  text { fill:currentColor; }
  .secondary { fill:var(--secondary-text-color,var(--infraboard-wlan,#8995a5)); }
  .frame { stroke:#64748b; stroke-opacity:.6; }
  [data-detail], [data-expand] { cursor:pointer; }
  .device-lines { font:13px/1.2 Arial,sans-serif; color:var(--primary-text-color); }
  .device-header,.metric-line { display:flex; align-items:center; gap:4px; white-space:nowrap; }
  .device-header strong,.device-header span { white-space:normal; word-break:break-all; }
  .metric-line { overflow:hidden; }
  .device-header span { margin-inline-start:auto; flex-shrink:0; max-width:100%; font-size:12px; }
  .device-header.stacked { flex-direction:column; align-items:stretch; justify-content:center; gap:1px; }
  .device-header.stacked span { text-align:right; }
  .metric-line,.device-header span { color:var(--secondary-text-color,#8995a5); }
  .metric-line { font-size:12px; }
  .metric-line span { overflow:hidden; text-overflow:ellipsis; min-width:0; }
  .metric-tools { display:flex; justify-content:flex-end; padding:2px 6px; }
  .metric-tools button { font:inherit; font-size:.8em; min-height:28px; color:var(--primary-color); background:transparent; border:0; cursor:pointer; }
  .poe { stroke:var(--infraboard-poe,#facc15); stroke-dasharray:4 8; pointer-events:none; }
  .wan-pulse { display:none; }
  @media (prefers-reduced-motion:no-preference) {
    .animated { --flow-period:1.4s; }
    .animated .poe { animation:ib-power var(--flow-period) linear infinite; }
    .animated .poe.reverse { animation-direction:reverse; }
    .animated .wan-pulse { display:inline; animation:ib-wan var(--flow-period) linear infinite; }
    .animated .wan-pulse.reverse { animation-direction:reverse; mix-blend-mode:screen; }
    .animated .wlan-active path { animation:ib-radio var(--flow-period) linear infinite; }
    .animated .wlan-active path:nth-of-type(2) { animation-delay:calc(var(--flow-period) / 4); }
    .animated .wlan-active path:nth-of-type(3) { animation-delay:calc(var(--flow-period) / 2); }
  }
  @keyframes ib-power { to { stroke-dashoffset:-12; } }
  @keyframes ib-wan { from { stroke-dashoffset:12; } to { stroke-dashoffset:-100; } }
  @keyframes ib-radio {
    0%, 50%, 100% { stroke:var(--infraboard-wlan,#8995a5); }
    25% { stroke:var(--infraboard-lan,#3788d8); }
  }
  nav { display:flex; flex-wrap:wrap; gap:4px; padding:4px; }
  nav button { font:inherit; border:0; color:inherit; background:none; padding:8px; cursor:pointer; }
  nav button[aria-pressed=true] { color:var(--primary-color); border-bottom:2px solid currentColor; }
`;
function renderRow(r: Row, g: Geometry) {
  const { x,y,w,h,device:d } = r;
  const inline = r.style === 'rack' || r.style === 'child';
  const ap = r.style === 'ap';
  const size = inline ? 14 : 18;
  const iconX = x+(r.style === 'child' ? 3 : 10);
  const textX = x+r.textInset;
  const readings=r.expanded ? d.readings : d.readings.slice(0,1);
  const inset=r.rightInset;
  const expandable=d.readings.length>1;
  return svg`<g aria-label=${d.name} data-expand=${expandable ? d.id : nothing} role=${expandable ? 'button' : nothing}
    tabindex=${expandable ? '0' : nothing} aria-expanded=${expandable ? String(r.expanded) : nothing}>
    <title>${d.id}</title>
    <rect class=${r.style==='child' ? '' : 'frame'} x=${x} y=${y} width=${w} height=${h} rx="4"
      fill=${ap || d.type === 'switch' ? 'var(--infraboard-lan,#3788d8)' : '#64748b'} fill-opacity=${r.style==='child' ? 0 : ap ? .09 : .12}/>
    <foreignObject x=${iconX} y=${y+(h-size)/2} width=${size} height=${size}>
      ${html`<ha-icon style=${`display:block;--mdc-icon-size:${size}px;line-height:${size}px`}
        .icon=${d.icon ?? icons[d.type] ?? 'mdi:devices'}></ha-icon>`}
    </foreignObject>
    <foreignObject x=${textX} y=${y} width=${Math.max(1,x+w-textX-inset)} height=${h}>
      ${html`<div class="device-lines" title=${d.id}><div class=${r.stackedAddress?'device-header stacked':'device-header'} style=${`height:${r.headerHeight}px`}>
        <strong>${d.name}</strong>${r.address ? html`<span>${r.address}</span>` : nothing}
      </div>${readings.map(m=>html`<div class="metric-line" style=${`height:${metricLineHeight}px`}>
        <span data-detail=${m.entity} role="button" tabindex="0">${m.text}</span></div>`)}</div>`}
    </foreignObject>
    ${d.wireless || !g.showStatus || d.online === undefined ? nothing : svg`<circle cx=${x+w-10} cy=${r.headerHeight/2+y}
      r="2.7" fill=${d.online ? 'var(--infraboard-online,#22a06b)' : 'var(--infraboard-offline,#dc4545)'}><title>${d.online ? 'Online' : 'Offline'}</title></circle>`}
  </g>`;
}
export function diagram(g: Geometry, internetLabel = 'Internet', animations=true, toolbar:TemplateResult|typeof nothing=nothing) {
  const colors = { lan:'var(--infraboard-lan,#3788d8)', logical:'var(--infraboard-wlan,#8995a5)',
    wan:g.wan?.online===false ? 'var(--infraboard-offline,#dc4545)' : 'var(--infraboard-wan,#d97706)' };
  return html`<ha-card>${toolbar}<svg class=${animations?'animated':''} viewBox=${`0 0 ${g.width} ${g.height}`} role="group" aria-label=${g.title}>
    <path d=${`M5 65 L${g.width/2} 5 L${g.width-5} 65 Z`} fill="none" stroke="#64748b"/>
    <text x=${g.width/2} y=${g.subnet ? 40 : 46} font-size="13" font-weight="bold" text-anchor="middle">${g.title}</text>
    ${g.subnet ? svg`<text class="secondary" x=${g.width/2} y="56" font-size="10" text-anchor="middle">${g.subnet}</text>` : nothing}
    ${g.floors.map(f => svg`<rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} fill="#64748b" fill-opacity=".04"/>
      <text x=${g.labelX} y=${f.y+18} font-size="12" font-weight="bold">${f.label}</text>`)}
    ${g.groups.map(f => svg`<rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} rx="4" fill="#64748b" fill-opacity=".12"/>
      <text x=${f.x+13} y=${f.y+15} font-size="10" font-weight="bold">${f.label}</text>`)}
    ${g.paths.map(p => svg`<path d=${p.d} fill="none" stroke=${colors[p.ink]} stroke-width=${p.ink === 'logical' ? 1 : 1.7} stroke-linejoin="round"/>`)}
    ${g.paths.filter(p=>p.flow).map(p=>svg`<path class=${`poe ${p.flow}`} d=${p.d} fill="none" stroke-width="1.7" stroke-linejoin="round"/>`)}
    ${g.waves.map(p => svg`<g class=${p.active?'wlan-active':''} transform=${`translate(${p.x} ${p.y}) rotate(90)`} fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-width="1.7">
      <path d="M-3 5 Q0 2 3 5"/><path d="M-7 0 Q0 -7 7 0"/><path d="M-11 -5 Q0 -15 11 -5"/>
      <circle cy="9" r="1.2" fill="var(--infraboard-wlan,#8995a5)"/></g>`)}
    ${g.wan?.online ? ['#fff4d6','#ffe680'].map((color,i)=>svg`<g class=${i?'wan-pulse reverse':'wan-pulse'}
      fill="none" stroke=${color} stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d=${g.wan!.d} pathLength="100" stroke-dasharray="12 100" opacity=".35"/>
      <path d=${g.wan!.d} pathLength="100" stroke-dasharray="6 106" opacity=".55"/>
      <path d=${g.wan!.d} pathLength="100" stroke-dasharray="2 110"/>
    </g>`) : nothing}
    ${g.wan?.online===false ? svg`<path transform=${`translate(${g.wan.middle} ${g.wan.y})`}
      d="M-5 -5 L5 5 M-5 5 L5 -5" stroke=${colors.wan} stroke-width="2.5" stroke-linecap="round"/>` : nothing}
    ${g.rows.map(r => renderRow(r,g))}
    ${g.wan ? svg`<g transform=${`translate(${g.wan.x} ${g.wan.y})`}>
      <g fill="none" stroke="var(--infraboard-wan,#d97706)" stroke-width="1.4"><circle r="11"/><ellipse rx="5" ry="11"/><path d="M-11 0 H11 M-9 -6 H9 M-9 6 H9"/></g>
      <text y="-16" font-size="10" text-anchor="middle">${internetLabel}</text>
      <text x=${g.wan.middle-g.wan.x} y="16" style="fill:var(--infraboard-wan,#d97706)" font-size="9" text-anchor="middle">${g.wan.label}</text></g>` : nothing}
  </svg></ha-card>`;
}
