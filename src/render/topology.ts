import { html, nothing, svg, type TemplateResult } from 'lit';
import type { GlobalNode, resolveTopology } from '../state/topology.js';

type Scene = ReturnType<typeof resolveTopology>;
function panel(n: GlobalNode, x: number, y: number, w: number, house = false): { graphic: TemplateResult; bottom: number } {
  const top = y + (house ? 36 : 0);
  let cursor = top + 28;
  const ipTop = cursor;
  if (n.externalIp) cursor += 30;
  const labels = n.labels.map(line => {
    const baseline = cursor + 8;
    cursor += 14;
    return svg`<text class="secondary" x="12" y=${baseline-y}>${line}</text>`;
  });
  const summaryTop = cursor;
  cursor += Math.ceil(n.summary.length / 2) * 21;
  const subnetTop = cursor;
  if (n.subnet) cursor += 21;
  const childrenTop = cursor;
  const contents = n.children.map(child => {
    const inset = Math.min(10, Math.max(0,(w-100)/2));
    const block = panel(child,inset,cursor-y,w-2*inset);
    const branch = svg`<path d=${`M${inset/2} ${childrenTop-y} V${cursor-y+16} H${inset}`}
      fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-width="1"/>`;
    cursor = y + block.bottom + 5;
    return svg`${branch}${block.graphic}`;
  });
  const bottom = cursor + 6;
  return { bottom, graphic:svg`<svg x=${x} y=${y} width=${w} height=${bottom-y}>
    ${house ? svg`<path class="frame" fill="none" d=${`M1 36 L${w/2} 1 L${w-1} 36 Z`}/>` : nothing}
    <g data-detail=${n.detail ?? nothing} role=${n.detail ? 'button' : nothing} tabindex=${n.detail ? '0' : nothing}
       aria-label=${n.detail ? `Details: ${n.name}` : nothing}>
      <title>${[n.name,n.externalIp,...n.labels,n.subnet].filter(Boolean).join(' · ')}</title>
      <rect x="1" y=${top-y} width=${w-2} height=${bottom-top-1} rx="4" class="frame" fill="#64748b" fill-opacity=".09"/>
      <foreignObject x="10" y=${top-y+6} width="16" height="16">
        ${html`<ha-icon style="--mdc-icon-size:16px" .icon=${n.icon}></ha-icon>`}
      </foreignObject>
      <svg x="32" y=${top-y} width=${w-48} height="25"><text y="17" font-size="12" font-weight="bold">${n.name}</text></svg>
      ${labels}
      ${n.externalIp ? svg`<text class="secondary" x="12" y=${ipTop-y+6} font-size="9">EXTERNAL IP</text>
        <text x="12" y=${ipTop-y+22} font-weight="bold">${n.externalIp}</text>` : nothing}
      ${n.summary.map((s,i) => svg`<svg x=${10+(i%2)*(w/2)} y=${summaryTop-y+Math.floor(i/2)*21}
        width=${w/2-12} height="20"><text y="13">• ${s}</text></svg>`)}
      ${n.subnet ? svg`<rect x="10" y=${subnetTop-y} width=${w-20} height="18" rx="4" fill="var(--infraboard-lan,#3788d8)" fill-opacity=".09"/>
        <text x=${w/2} y=${subnetTop-y+13} text-anchor="middle">${n.subnet}</text>` : nothing}
      ${n.online === undefined ? nothing : svg`<circle cx=${w-10} cy=${top-y+12} r="2.7" fill=${n.online ? 'var(--infraboard-online,#22a06b)' : 'var(--infraboard-offline,#dc4545)'}/>`}
    </g>${contents}
  </svg>` };
}

export function topologyDiagram(scene: Scene, internetLabel = 'Internet') {
  const blocks: TemplateResult[] = [], cables: string[] = [];
  function column(nodes: GlobalNode[], x: number, top: number, house: boolean) {
    let y = top;
    for (const [i,n] of nodes.entries()) {
      const block = panel(n,x,y,204,house);
      blocks.push(block.graphic);
      const center = x+102;
      cables.push(i === 0 ? `M240 60 V84 H${center} V${y}` :
        `M240 84 V${y+(house ? 48 : 16)} H${x < 240 ? x+204 : x}`);
      y = block.bottom + 14;
    }
    return y;
  }
  const left = column(scene.homes,8,105,true);
  const right = column(scene.servers,268,108,false);
  let bottom = Math.max(left,right);
  if (scene.mobiles.length) {
    const y = left + 10;
    const mobilePanel = panel({name:'Mobile devices · away',icon:'mdi:cellphone',labels:[],summary:[],children:scene.mobiles},8,y,204);
    cables.push(`M240 60 V${y-8} H110 V${y}`);
    blocks.push(mobilePanel.graphic);
    bottom = Math.max(bottom,mobilePanel.bottom+12);
  }
  return { width:480, height:bottom, content:html`<ha-card><svg viewBox=${`0 0 480 ${bottom}`} role="group" aria-label=${scene.title} font-size="10">
    ${cables.map(d => svg`<path d=${d} fill="none" stroke="var(--infraboard-lan,#3788d8)" stroke-width="1.7" stroke-linejoin="round"/>`)}
    <rect x="165" y="12" width="150" height="48" rx="4" class="frame" fill="#64748b" fill-opacity=".1"/>
    <foreignObject x="183" y="23" width="24" height="24">${html`<ha-icon .icon=${'mdi:web'}></ha-icon>`}</foreignObject>
    <text x="215" y="34" font-size="12" font-weight="bold">${internetLabel}</text><text x="215" y="48" class="secondary">WAN</text>
    ${blocks}</svg></ha-card>` };
}
