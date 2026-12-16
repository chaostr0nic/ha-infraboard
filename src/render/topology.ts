import { html, nothing, svg, type TemplateResult } from 'lit';
import type { GlobalNode, resolveTopology } from '../state/topology.js';
import {statusOf} from '../state/values.js';
import {textLines,textWidth} from '../layout/text.js';

type Scene = ReturnType<typeof resolveTopology>;
function panel(n: GlobalNode, x: number, y: number, w: number, scale:number, house = false): { graphic: TemplateResult; bottom: number } {
  const top = y + (house ? 36 : 0);
  const extra=Math.max(0,scale-1);
  const titleWidth=Math.max(12,w-48-(n.count?textWidth(n.count,10*scale)+6:0));
  const title=textLines(n.name,titleWidth,12*scale,true);
  const titleY=top-y+17+8*extra;
  let cursor = top + 28+10*extra+(title.length-1)*15*scale;
  const ipTop = cursor;
  const external=n.externalIp?textLines(n.externalIp,w-24,10*scale,true):[];
  if(external.length)cursor+=(30+(external.length-1)*14)*scale;
  const labels = n.labels.map((line,i) => {
    const key=n.metricKeys?.[i-n.labels.length+n.metricKeys.length];
    return textLines(line,w-24,10*scale).map(part=>{
      const baseline=cursor+8*scale;
      cursor+=14*scale;
      return svg`<text class="secondary" data-metric=${key??nothing} x="12" y=${baseline-y}>${part}</text>`;
    });
  });
  const summary=[];
  for(let i=0;i<n.summary.length;i+=2){
    const pair=n.summary.slice(i,i+2).map(s=>textLines(`• ${s}`,w/2-12,10*scale));
    const baseline=cursor-y+13*scale;
    summary.push(pair.map((lines,col)=>lines.map((part,j)=>svg`<text x=${10+col*w/2}
      y=${baseline+j*13*scale}>${part}</text>`)));
    cursor+=(8+13*Math.max(...pair.map(lines=>lines.length)))*scale;
  }
  const subnetTop = cursor;
  if (n.subnet) cursor += 21*scale;
  const childrenTop=cursor-y;
  const inset=Math.min(10,Math.max(0,(w-100)/2));
  // Keep each stack together. On wide hosts place the next group in the shortest lane.
  const dockerHost=!n.count&&n.children.some(child=>child.container||child.count);
  const lanes=dockerHost?Math.max(1,Math.min(4,n.children.length,Math.floor((w-inset)/(210*Math.max(1,scale)+inset)))):1;
  const childWidth=(w-inset)/lanes-inset;
  const ends=Array<number>(lanes).fill(childrenTop);
  const contents = n.children.map(child => {
    const lane=ends.indexOf(Math.min(...ends));
    const left=inset+lane*(childWidth+inset);
    const block=panel(child,left,ends[lane],childWidth,scale);
    const branch = svg`<path d=${`M${left-inset/2} ${childrenTop} V${ends[lane]+16} H${left}`}
      fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-width="1"/>`;
    ends[lane]=block.bottom+5;
    return svg`${branch}${block.graphic}`;
  });
  const bottom=y+Math.max(...ends)+6;
  return { bottom, graphic:svg`<svg x=${x} y=${y} width=${w} height=${bottom-y}>
    <g data-edit=${n.target ?? 'mobiles'}>
    ${house ? svg`<path class="frame" fill="transparent" d=${`M1 36 L${w/2} 1 L${w-1} 36 Z`}/>` : nothing}
      <title>${[n.name,n.externalIp,...n.labels,n.subnet].filter(Boolean).join(' · ')}</title>
      <rect x="1" y=${top-y} width=${w-2} height=${bottom-top-1} rx="4" class="frame" fill="#64748b" fill-opacity=".09"/>
      <foreignObject x="10" y=${top-y+6} width="16" height="16">
        ${html`<ha-icon style="--mdc-icon-size:16px" .icon=${n.icon}></ha-icon>`}
      </foreignObject>
      ${title.map((line,i)=>svg`<text x="32" y=${titleY+i*15*scale} font-size=${12*scale} font-weight="bold">${line}</text>`)}
      ${n.count?svg`<text class="secondary" x=${w-19} y=${titleY} text-anchor="end">${n.count}</text>`:nothing}
      ${labels}
      ${n.externalIp ? svg`<text class="secondary" x="12" y=${ipTop-y+6*scale} font-size=${9*scale}>EXTERNAL IP</text>
        ${external.map((line,i)=>svg`<text x="12" y=${ipTop-y+(22+14*i)*scale} font-weight="bold">${line}</text>`)}` : nothing}
      ${summary}
      ${n.subnet ? svg`<rect x="10" y=${subnetTop-y} width=${w-20} height=${18*scale} rx="4" fill="var(--infraboard-lan,#3788d8)" fill-opacity=".09"/>
        <text x=${w/2} y=${subnetTop-y+13*scale} text-anchor="middle">${n.subnet}</text>` : nothing}
      ${!n.target ? nothing : svg`<circle cx=${w-10} cy=${top-y+12} r="4" class=${`status-dot ${n.status??statusOf(n.online)}`}><title>${n.status??statusOf(n.online)}</title></circle>`}
    </g>${contents}
  </svg>` };
}

export function topologyDiagram(scene: Scene, internetLabel = 'Internet',t=(key:string)=>key,availableWidth=0) {
  const blocks: TemplateResult[] = [], cables: string[] = [];
  const ports=new Map<string,number>();
  const {scale}=scene;
  // Preserve the 480-unit phone layout. Beyond 125% grow columns, not text and icons.
  const width=Math.max(480,availableWidth/1.25);
  const center=width/2, columnWidth=center-36;
  const leftEdge=center-28,rightEdge=center+28;
  let offset=0;
  const vpns=scene.vpns.map(vpn=>{
    const lines=textLines(`${vpn.name} · ${vpn.source} → ${vpn.target}`,columnWidth,10*scale);
    const y=63+offset,height=(18+(lines.length-1)*13)*scale;
    offset+=height+2*scale;
    return {vpn,lines,y,height};
  });
  function column(nodes: GlobalNode[], x: number, top: number, house: boolean) {
    let y = top;
    for (const [i,n] of nodes.entries()) {
      const block = panel(n,x,y,columnWidth,scale,house);
      if (n.target) ports.set(n.target,y+(house?60:28));
      blocks.push(block.graphic);
      cables.push(i === 0 ? `M${center} 60 V${84+offset} H${x+columnWidth/2} V${y}` :
        `M${center} ${84+offset} V${y+(house ? 48 : 16)} H${house?leftEdge:rightEdge}`);
      y = block.bottom + 14;
    }
    return y;
  }
  const ends=[column(scene.homes,8,105+offset,true),column(scene.servers,rightEdge,108+offset,false)];
  // Keep roaming devices clear of the house, server panels and central VPN lanes.
  for(const children of [scene.mobiles,scene.unknown]){
    const labelled=new Set<number>();
    for(const device of children){
      const side=ends[0]<=ends[1]?0:1,x=side?rightEdge:8;
      if(!labelled.has(side)){
        blocks.push(svg`<text class="secondary" x=${x+4} y=${ends[side]+12*scale}>${t(children===scene.mobiles?'Mobile devices · away':'Location unknown')}</text>`);
        ends[side]+=18*scale;labelled.add(side);
      }
      const block=panel(device,x,ends[side],columnWidth,scale);
      blocks.push(block.graphic);ends[side]=block.bottom+10;
    }
  }
  const bottom=Math.max(...ends);
  return { width, height:bottom, content:html`<ha-card><svg viewBox=${`0 0 ${width} ${bottom}`} role="group" aria-label=${scene.title} font-size=${10*scale}>
    ${scene.showConnections?cables.map(d => svg`<path d=${d} fill="none" stroke="var(--infraboard-lan,#3788d8)" stroke-width="1.7" stroke-linejoin="round"/>`):nothing}
    <g data-edit="appearance" transform=${`translate(${center-240} 0)`}><rect x="165" y="12" width="150" height="48" rx="4" class="frame" fill="#64748b" fill-opacity=".1"/>
    <foreignObject x="183" y="23" width="24" height="24">${html`<ha-icon .icon=${'mdi:web'}></ha-icon>`}</foreignObject>
    <text x="215" y="33" font-size=${12*scale} font-weight="bold">${internetLabel}</text><text x="215" y=${35+13*scale} class="secondary">WAN</text>
    </g>${blocks}
    ${(scene.showConnections?vpns:[]).map(({vpn,lines,y,height},i)=>{
      const color=vpn.online===undefined?'#8995a5':vpn.online?'var(--infraboard-online,#42e58b)':'var(--infraboard-offline,#ff6363)';
      const lane=leftEdge+6+18*(i+1)/(scene.vpns.length+1);
      return svg`<g data-edit=${`vpns/${i}`}>
        <title>${vpn.name}: ${vpn.source} → ${vpn.target}</title>
        <path d=${`M${leftEdge} ${ports.get(vpn.from)} H${lane} V${ports.get(vpn.to)} H${rightEdge}`} fill="none" stroke=${color} stroke-dasharray="4 3" stroke-width="1.8"/>
        <rect x="10" y=${y} width=${columnWidth+16} height=${height} rx="4" fill=${color} fill-opacity=".12"/>
        ${lines.map((line,j)=>svg`<text x="14" y=${y+(j+1)*13*scale}>${line}</text>`)}
        ${vpn.online===undefined ? nothing : svg`<circle cx=${columnWidth+20} cy=${y+height/2} r="3" fill=${color}/>`}
      </g>`;
    })}</svg></ha-card>` };
}
