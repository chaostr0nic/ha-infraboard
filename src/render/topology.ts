import { html, nothing, svg, type TemplateResult } from 'lit';
import type { GlobalNode, resolveTopology } from '../state/topology.js';
import {statusOf} from '../state/values.js';

type Scene = ReturnType<typeof resolveTopology>;
function panel(n: GlobalNode, x: number, y: number, w: number, house = false): { graphic: TemplateResult; bottom: number } {
  const top = y + (house ? 36 : 0);
  let cursor = top + 28;
  const ipTop = cursor;
  if (n.externalIp) cursor += 30;
  const labels = n.labels.map((line,i) => {
    const baseline = cursor + 8;
    cursor += 14;
    const key=n.metricKeys?.[i-n.labels.length+n.metricKeys.length];
    return svg`<text class="secondary" data-metric=${key??nothing} x="12" y=${baseline-y}>${line}</text>`;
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
    <g data-edit=${n.target ?? 'mobiles'}>
    ${house ? svg`<path class="frame" fill="transparent" d=${`M1 36 L${w/2} 1 L${w-1} 36 Z`}/>` : nothing}
      <title>${[n.name,n.externalIp,...n.labels,n.subnet].filter(Boolean).join(' · ')}</title>
      <rect x="1" y=${top-y} width=${w-2} height=${bottom-top-1} rx="4" class="frame" fill="#64748b" fill-opacity=".09"/>
      <foreignObject x="10" y=${top-y+6} width="16" height="16">
        ${html`<ha-icon style="--mdc-icon-size:16px" .icon=${n.icon}></ha-icon>`}
      </foreignObject>
      <svg x="32" y=${top-y} width=${w-48-(n.count?n.count.length*6+5:0)} height="25"><text y="17" font-size="12" font-weight="bold">${n.name}</text></svg>
      ${n.count?svg`<text class="secondary" x=${w-19} y=${top-y+17} text-anchor="end">${n.count}</text>`:nothing}
      ${labels}
      ${n.externalIp ? svg`<text class="secondary" x="12" y=${ipTop-y+6} font-size="9">EXTERNAL IP</text>
        <text x="12" y=${ipTop-y+22} font-weight="bold">${n.externalIp}</text>` : nothing}
      ${n.summary.map((s,i) => svg`<svg x=${10+(i%2)*(w/2)} y=${summaryTop-y+Math.floor(i/2)*21}
        width=${w/2-12} height="20"><text y="13">• ${s}</text></svg>`)}
      ${n.subnet ? svg`<rect x="10" y=${subnetTop-y} width=${w-20} height="18" rx="4" fill="var(--infraboard-lan,#3788d8)" fill-opacity=".09"/>
        <text x=${w/2} y=${subnetTop-y+13} text-anchor="middle">${n.subnet}</text>` : nothing}
      ${!n.target ? nothing : svg`<circle cx=${w-10} cy=${top-y+12} r="4" class=${`status-dot ${n.status??statusOf(n.online)}`}><title>${n.status??statusOf(n.online)}</title></circle>`}
    </g>${contents}
  </svg>` };
}

export function topologyDiagram(scene: Scene, internetLabel = 'Internet',t=(key:string)=>key) {
  const blocks: TemplateResult[] = [], cables: string[] = [];
  const ports=new Map<string,number>();
  const offset=scene.vpns.length*20;
  function column(nodes: GlobalNode[], x: number, top: number, house: boolean) {
    let y = top;
    for (const [i,n] of nodes.entries()) {
      const block = panel(n,x,y,204,house);
      if (n.target) ports.set(n.target,y+(house?60:28));
      blocks.push(block.graphic);
      const center = x+102;
      cables.push(i === 0 ? `M240 60 V${84+offset} H${center} V${y}` :
        `M240 ${84+offset} V${y+(house ? 48 : 16)} H${x < 240 ? x+204 : x}`);
      y = block.bottom + 14;
    }
    return y;
  }
  const ends=[column(scene.homes,8,105+offset,true),column(scene.servers,268,108+offset,false)];
  // Keep roaming devices clear of the house, server panels and central VPN lanes.
  for(const children of [scene.mobiles,scene.unknown]){
    const labelled=new Set<number>();
    for(const device of children){
      const side=ends[0]<=ends[1]?0:1,x=side?268:8;
      if(!labelled.has(side)){
        blocks.push(svg`<text class="secondary" x=${x+4} y=${ends[side]+12} font-size="10">${t(children===scene.mobiles?'Mobile devices · away':'Location unknown')}</text>`);
        ends[side]+=18;labelled.add(side);
      }
      const block=panel(device,x,ends[side],204);
      blocks.push(block.graphic);ends[side]=block.bottom+10;
    }
  }
  const bottom=Math.max(...ends);
  return { width:480, height:bottom, content:html`<ha-card><svg viewBox=${`0 0 480 ${bottom}`} role="group" aria-label=${scene.title} font-size="10">
    ${scene.showConnections?cables.map(d => svg`<path d=${d} fill="none" stroke="var(--infraboard-lan,#3788d8)" stroke-width="1.7" stroke-linejoin="round"/>`):nothing}
    <g data-edit="appearance"><rect x="165" y="12" width="150" height="48" rx="4" class="frame" fill="#64748b" fill-opacity=".1"/>
    <foreignObject x="183" y="23" width="24" height="24">${html`<ha-icon .icon=${'mdi:web'}></ha-icon>`}</foreignObject>
    <text x="215" y="34" font-size="12" font-weight="bold">${internetLabel}</text><text x="215" y="48" class="secondary">WAN</text>
    </g>${blocks}
    ${(scene.showConnections?scene.vpns:[]).map((vpn,i)=>{
      const color=vpn.online===undefined?'#8995a5':vpn.online?'var(--infraboard-online,#42e58b)':'var(--infraboard-offline,#ff6363)';
      const lane=218+18*(i+1)/(scene.vpns.length+1);
      return svg`<g data-edit=${`vpns/${i}`}>
        <title>${vpn.name}: ${vpn.source} → ${vpn.target}</title>
        <path d=${`M212 ${ports.get(vpn.from)} H${lane} V${ports.get(vpn.to)} H268`} fill="none" stroke=${color} stroke-dasharray="4 3" stroke-width="1.8"/>
        <rect x="10" y=${63+i*20} width="220" height="18" rx="4" fill=${color} fill-opacity=".12"/>
        <svg x="14" y=${63+i*20} width="210" height="18"><text y="13">${vpn.name} · ${vpn.source} → ${vpn.target}</text></svg>
        ${vpn.online===undefined ? nothing : svg`<circle cx="224" cy=${72+i*20} r="3" fill=${color}/>`}
      </g>`;
    })}</svg></ha-card>` };
}
