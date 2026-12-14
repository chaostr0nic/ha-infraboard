import { css, html, nothing, svg } from 'lit';
import { metricLineHeight, type Geometry, type Row } from '../layout/building.js';

export const icons: Record<string,string> = {
  'access-point': 'mdi:access-point', router: 'mdi:router-wireless', switch: 'mdi:switch',
  server: 'mdi:server', service: 'mdi:cube-outline', ups: 'mdi:battery-charging',
  nas: 'mdi:nas', desktop: 'mdi:desktop-classic', camera: 'mdi:cctv', doorbell: 'mdi:doorbell-video',
  speaker: 'mdi:speaker', laptop: 'mdi:laptop', phone: 'mdi:cellphone', vm:'mdi:desktop-classic', container:'mdi:docker'
};
export const styles = css`
  :host { display:block; color:var(--primary-text-color); }
  ha-card { overflow:hidden; }
  ha-card > svg { width:100%; height:auto; display:block; font-family:var(--paper-font-body1_-_font-family, Arial,sans-serif); }
  text { fill:currentColor; }
  .secondary { fill:var(--secondary-text-color,var(--infraboard-wlan,#8995a5)); }
  .frame { stroke:#64748b; stroke-opacity:.6; }
  [data-detail] { cursor:pointer; }
  nav { display:flex; flex-wrap:wrap; gap:4px; padding:4px; }
  nav button { font:inherit; border:0; color:inherit; background:none; padding:8px; cursor:pointer; }
  nav button[aria-pressed=true] { color:var(--primary-color); border-bottom:2px solid currentColor; }
`;
function renderRow(r: Row, g: Geometry) {
  const { x,y,w,h,device:d } = r;
  const inline = r.style === 'rack' || r.style === 'child';
  const ap = r.style === 'ap';
  const size = inline ? 14 : 18;
  const iconX = x+(r.style === 'child' ? 1 : 7);
  const textX = x+(r.style === 'child' ? 20 : inline ? 26 : 30);
  const headerHeight = h - metricLineHeight * d.metricLines.length;
  const baseline = inline ? y+headerHeight/2+3.5 : y+(ap ? 16 : 11);
  const address = g.showAddress ? d.address ?? d.domain : undefined;
  const metrics = d.metricLines;
  const secondaryY = ap ? 30 : 22;
  return svg`<g data-detail=${d.detail_entity ?? nothing} role=${d.detail_entity ? 'button' : nothing}
    tabindex=${d.detail_entity ? '0' : nothing} aria-label=${d.detail_entity ? `Details: ${d.name}` : nothing}>
    <title>${[d.name,address,...metrics].filter(Boolean).join(' · ')}</title>
    ${r.style === 'child' ? nothing : svg`<rect class="frame" x=${x} y=${y} width=${w} height=${h} rx="4"
      fill=${ap || d.type === 'switch' ? 'var(--infraboard-lan,#3788d8)' : '#64748b'} fill-opacity=${ap ? .09 : .12}/>`}
    <foreignObject x=${iconX} y=${y+(headerHeight-size)/2} width=${size} height=${size}>
      ${html`<ha-icon style=${`display:block;--mdc-icon-size:${size}px;line-height:${size}px`}
        .icon=${d.icon ?? icons[d.type] ?? 'mdi:devices'}></ha-icon>`}
    </foreignObject>
    <svg x=${textX} y=${y} width=${Math.max(1,x+w-textX-(inline && address ? 95 : 12))} height=${h}>
      <text y=${baseline-y} font-size=${ap ? 11 : inline ? 10 : 10.5} font-weight=${ap ? 'bold' : 'normal'}>${d.name}</text>
    </svg>
    ${address ? svg`<svg x=${inline ? Math.max(x,x+w-95) : textX} y=${y}
      width=${inline ? Math.min(w,95) : Math.max(1,x+w-textX-4)} height=${h}>
      <text class="secondary" x=${inline ? Math.min(w,95)-17 : 0} y=${inline ? baseline-y : secondaryY}
        font-size=${inline ? 10 : 9.5} text-anchor=${inline ? 'end' : 'start'}>${address}</text></svg>` : nothing}
    ${metrics.length ? svg`<svg x=${textX} y=${y} width=${Math.max(1,x+w-textX-4)} height=${h}>
      ${metrics.map((line,i) => svg`<text class="secondary" y=${(inline ? baseline-y+metricLineHeight : secondaryY + Number(Boolean(address))*metricLineHeight) + i*metricLineHeight}
        font-size="9.5">${line}</text>`)}</svg>` : nothing}
    ${!g.showStatus || d.online === undefined ? nothing : svg`<circle cx=${x+w-8} cy=${inline ? y+headerHeight/2 : y+7}
      r="2.7" fill=${d.online ? 'var(--infraboard-online,#22a06b)' : 'var(--infraboard-offline,#dc4545)'}><title>${d.online ? 'Online' : 'Offline'}</title></circle>`}
  </g>`;
}
export function diagram(g: Geometry, internetLabel = 'Internet') {
  const colors = { lan:'var(--infraboard-lan,#3788d8)', logical:'var(--infraboard-wlan,#8995a5)', wan:'var(--infraboard-wan,#d97706)' };
  return html`<ha-card><svg viewBox=${`0 0 ${g.width} ${g.height}`} role="group" aria-label=${g.title}>
    <path d=${`M5 65 L${g.width/2} 5 L${g.width-5} 65 Z`} fill="none" stroke="#64748b"/>
    <text x=${g.width/2} y="46" font-size="13" font-weight="bold" text-anchor="middle">${g.title}</text>
    ${g.floors.map(f => svg`<rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} fill="#64748b" fill-opacity=".04"/>
      <text x=${g.labelX} y=${f.y+18} font-size="12" font-weight="bold">${f.label}</text>`)}
    ${g.shaft ? svg`<rect x=${g.shaft.x} y=${g.shaft.y} width=${g.shaft.w} height=${g.shaft.h} fill="var(--infraboard-lan,#3788d8)" fill-opacity=".07"/>` : nothing}
    ${g.groups.map(f => svg`<rect class="frame" x=${f.x} y=${f.y} width=${f.w} height=${f.h} rx="4" fill="#64748b" fill-opacity=".12"/>
      <text x=${f.x+13} y=${f.y+15} font-size="10" font-weight="bold">${f.label}</text>`)}
    ${g.paths.map(p => svg`<path d=${p.d} fill="none" stroke=${colors[p.ink]} stroke-width=${p.ink === 'logical' ? 1 : 1.7} stroke-linejoin="round"/>`)}
    ${g.waves.map(p => svg`<g transform=${`translate(${p.x} ${p.y}) rotate(90)`}>
      <path d="M-11 -5 Q0 -15 11 -5 M-7 0 Q0 -7 7 0 M-3 5 Q0 2 3 5" fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-width="1.7"/>
      <circle cy="9" r="1.2" fill="var(--infraboard-wlan,#8995a5)"/></g>`)}
    ${g.rows.map(r => renderRow(r,g))}
    ${g.wan ? svg`<g transform=${`translate(${g.wan.x} ${g.wan.y})`}>
      <g fill="none" stroke="var(--infraboard-wan,#d97706)" stroke-width="1.4"><circle r="11"/><ellipse rx="5" ry="11"/><path d="M-11 0 H11 M-9 -6 H9 M-9 6 H9"/></g>
      <text y="-16" font-size="10" text-anchor="middle">${internetLabel}</text>
      <text x="-47" y="13" style="fill:var(--infraboard-wan,#d97706)" font-size="9" text-anchor="middle">${g.wan.label}</text></g>` : nothing}
  </svg></ha-card>`;
}
