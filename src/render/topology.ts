import { html, nothing, svg, type TemplateResult } from 'lit';
import type { Fact, GlobalNode, resolveTopology } from '../state/topology.js';
import {statusOf} from '../state/values.js';
import {textLines,textWidth} from '../layout/text.js';

type Scene = ReturnType<typeof resolveTopology>;
type Translate=(key:string)=>string;
const wanColor='var(--infraboard-wan,#d97706)';
const offlineColor='var(--infraboard-offline,#ff6363)';
function icon(name:string,x:number,y:number,size:number,color='currentColor'){
  return svg`<foreignObject x=${x} y=${y} width=${size} height=${size}>
    ${html`<ha-icon style=${`display:block;--mdc-icon-size:${size}px;line-height:${size}px;color:${color}`} .icon=${name}></ha-icon>`}
  </foreignObject>`;
}
function dot(n:GlobalNode,x:number,y:number){
  const status=n.status??statusOf(n.online);
  return svg`<circle cx=${x} cy=${y} r="4" class=${`status-dot ${status}`}><title>${status}</title></circle>`;
}
// Wrap complete icon/value pairs before splitting a single long zone or address.
function factRows(facts:Fact[],width:number,scale:number){
  const size=13*scale,space=width-24;
  const rows:{fact:Fact;text:string;width:number}[][]=[];
  let used=0;
  for(const fact of facts){
    for(const text of textLines(fact.text,Math.max(12,space-size-4),10*scale)){
      const w=size+4+textWidth(text,10*scale);
      if(!rows.length||used+w>space){rows.push([]);used=0;}
      rows[rows.length-1].push({fact,text,width:w});
      used+=w+10;
    }
  }
  return rows.map((row,i)=>{
    const gap=(space-row.reduce((sum,c)=>sum+c.width,0))/Math.max(1,row.length-1);
    let x=12;
    return svg`<g transform=${`translate(0 ${i*19*scale})`}>${row.map(c=>{
      const {battery,hint}=c.fact,left=x;
      x+=c.width+gap;
      const color=battery===undefined?'currentColor':battery<=20?offlineColor:battery<=50?'#facc15':'var(--infraboard-online,#42e58b)';
      return svg`<g class="secondary"><title>${hint?`${hint}: ${c.text}`:c.text}</title>
        ${icon(c.fact.icon,left,0,size,color)}
        <text x=${left+size+4} y=${10.5*scale}>${c.text}</text></g>`;
    })}</g>`;
  });
}

function containerRow(n:GlobalNode,x:number,y:number,w:number,scale:number){
  const end=w-20,line=14*scale;
  const names=textLines(n.name,w-46,11*scale,true);
  const labels=n.labels.flatMap((label,i)=>textLines(label,w-36,10*scale).map(text=>({
    text,key:n.metricKeys?.[i-n.labels.length+n.metricKeys.length]
  })));
  const inline=names.length===1&&labels.length===1&&
    textWidth(n.name,11*scale,true)+textWidth(labels[0].text,10*scale)+54<=w;
  const height=Math.max(24,10+line*(names.length+(inline?0:labels.length)));
  const baseline=5+11*scale;
  return {bottom:y+height,graphic:svg`<g transform=${`translate(${x} ${y})`} data-edit=${n.target??nothing}>
    <rect width=${w} height=${height} fill="transparent"/>
    ${icon(n.icon,5,baseline-11,13)}
    ${names.map((part,i)=>svg`<text x="23" y=${baseline+i*line} font-weight="bold" font-size=${11*scale}>${part}</text>`)}
    ${labels.map((label,i)=>svg`<text class="secondary" data-metric=${label.key??nothing} text-anchor="end"
      x=${end} y=${baseline+(inline?0:names.length+i)*line}>${label.text}</text>`)}
    ${dot(n,w-9,baseline-4*scale)}
  </g>`};
}

function panel(n: GlobalNode, x: number, y: number, w: number, scale:number,t:Translate, house = false): { graphic: TemplateResult; bottom: number } {
  if(n.container&&!n.children.length&&!n.summary.length&&!n.subnet&&!n.externalIp)return containerRow(n,x,y,w,scale);
  const top = y + (house ? 36 : 0);
  const extra=Math.max(0,scale-1);
  const badge=n.count??n.totals;
  const badgeWidth=badge?textWidth(badge,10*scale)+10:0;
  const stacked=!!badge&&w-52-badgeWidth<textWidth(n.name,12*scale,true);
  const titleWidth=Math.max(12,w-52-(stacked?0:badgeWidth));
  const title=textLines(n.name,titleWidth,12*scale,true);
  const titleY=top-y+17+8*extra;
  let cursor = top + 28+10*extra+(title.length-1)*15*scale;
  const badgeY=stacked?cursor-y+7*scale:titleY;
  if(stacked)cursor+=16*scale;
  const info:TemplateResult[]=[];
  function facts(items:Fact[]){
    const lines=factRows(items,w,scale);
    info.push(svg`<g transform=${`translate(0 ${cursor-y})`}>${lines}</g>`);
    cursor+=lines.length*19*scale;
  }
  if(n.facts)facts(n.facts);
  const addresses:Fact[]=[];
  if(n.externalIp)addresses.push({icon:'mdi:web',text:n.externalIp,hint:t('External IP')});
  if(n.subnet)addresses.push({icon:'mdi:ip-network-outline',text:n.subnet,hint:t('Subnet')});
  if(addresses.length)facts(addresses);
  const labels = n.labels.map((line,i) => {
    const key=n.metricKeys?.[i-n.labels.length+n.metricKeys.length];
    return textLines(line,w-24,10*scale).map(part=>{
      const baseline=cursor+8*scale;
      cursor+=14*scale;
      return svg`<text class="secondary" data-metric=${key??nothing} x="12" y=${baseline-y}>${part}</text>`;
    });
  });
  const summary=[];
  if(n.target==='home'){
    const icons=['mdi:lan','mdi:wifi','mdi:access-point'];
    facts(n.summary.map((text,i)=>({text,icon:icons[i]})));
  }else for(let i=0;i<n.summary.length;i+=2){
    const pair=n.summary.slice(i,i+2).map(s=>textLines(`• ${s}`,w/2-12,10*scale));
    const baseline=cursor-y+13*scale;
    summary.push(pair.map((lines,col)=>lines.map((part,j)=>svg`<text x=${10+col*w/2}
      y=${baseline+j*13*scale}>${part}</text>`)));
    cursor+=(8+13*Math.max(...pair.map(lines=>lines.length)))*scale;
  }
  const inset=Math.min(10,Math.max(0,(w-100)/2));
  const contents:TemplateResult[]=[];
  function heading(label:string){
    const lines=textLines(t(label),w-24,10*scale,true);
    contents.push(svg`<path d=${`M10 ${cursor-y+3} H${w-10}`} class="frame" fill="none"/>
      ${lines.map((line,i)=>svg`<text class="secondary" x="12" y=${cursor-y+4+14*scale*(i+1)} font-weight="bold">${line}</text>`)}`);
    cursor+=6+(6+14*lines.length)*scale;
  }
  function list(children:GlobalNode[]){
    const start=cursor-y;
    for(const child of children){
      const block=panel(child,inset,cursor-y,w-2*inset,scale,t);
      if(!child.mobile)contents.push(svg`<path d=${`M${inset/2} ${start} V${cursor-y+13} H${inset}`}
        fill="none" stroke="var(--infraboard-wlan,#8995a5)" stroke-opacity=".6"/>`);
      contents.push(block.graphic);
      cursor=y+block.bottom+(child.container?1:6);
    }
  }
  list(n.children.filter(c=>!c.container&&!c.count&&!c.mobile));
  const mobiles=n.children.filter(c=>c.mobile);
  if(mobiles.length){heading('Mobile devices');list(mobiles);}
  const stacks=n.children.filter(c=>c.count);
  const lanes=Math.max(1,Math.min(4,stacks.length,Math.floor((w-inset)/(210*Math.max(1,scale)+inset))));
  const childWidth=(w-inset)/lanes-inset;
  for(let i=0;i<stacks.length;i+=lanes){
    const row=stacks.slice(i,i+lanes).map((child,j)=>{
      const left=inset+j*(childWidth+inset);
      return {left,block:panel(child,left,cursor-y,childWidth,scale,t)};
    });
    const end=Math.max(...row.map(r=>r.block.bottom));
    for(const {left,block} of row)contents.push(svg`<rect class="frame" rx="5" x=${left} y=${cursor-y}
      width=${childWidth} height=${end-cursor+y} fill="#64748b" fill-opacity=".09"/>${block.graphic}`);
    cursor=y+end+8;
  }
  const containers=n.children.filter(c=>c.container);
  if(containers.length&&!n.count)heading('Standalone containers');
  list(containers);
  const bottom=cursor+6;
  return { bottom, graphic:svg`<svg x=${x} y=${y} width=${w} height=${bottom-y}>
    <g data-edit=${n.target ?? 'mobiles'}>
    ${house ? svg`<path class="frame" fill="transparent" d=${`M1 36 L${w/2} 1 L${w-1} 36 Z`}/>` : nothing}
      <title>${[n.name,n.externalIp,...n.labels,n.subnet].filter(Boolean).join(' · ')}</title>
      <rect x="1" y=${top-y} width=${w-2} height=${bottom-top-1} rx="5" class=${n.count?'':'frame'} fill="#64748b" fill-opacity=${n.count?0:.09}/>
      ${icon(n.icon,10,top-y+6,16)}
      ${title.map((line,i)=>svg`<text x="32" y=${titleY+i*15*scale} font-size=${12*scale} font-weight="bold">${line}</text>`)}
      ${badge?svg`<text class="secondary" data-metric=${n.totals?'docker.running':nothing} x=${w-20} y=${badgeY} text-anchor="end">${badge}</text>`:nothing}
      ${info}${labels}${summary}
      ${n.target?dot(n,w-10,top-y+12):nothing}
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
      const block = panel(n,x,y,columnWidth,scale,t,house);
      if (n.target) ports.set(n.target,y+(house?60:28));
      blocks.push(block.graphic);
      cables.push(i === 0 ? `M${center} ${84+offset} H${x+columnWidth/2} V${y}` :
        `M${center} ${84+offset} V${y+(house ? 48 : 16)} H${house?leftEdge:rightEdge}`);
      y = block.bottom + 14;
    }
    return y;
  }
  const ends=[column(scene.homes,8,105+offset,true),column(scene.servers,rightEdge,141+offset,false)];
  // Keep roaming devices clear of the house, server panels and central VPN lanes.
  for(const children of [scene.mobiles,scene.unknown]){
    const labelled=new Set<number>();
    for(const device of children){
      const side=ends[0]<=ends[1]?0:1,x=side?rightEdge:8;
      if(!labelled.has(side)){
        blocks.push(svg`<text class="secondary" x=${x+4} y=${ends[side]+12*scale}>${t(children===scene.mobiles?'Mobile devices · away':'Location unknown')}</text>`);
        ends[side]+=18*scale;labelled.add(side);
      }
      const block=panel(device,x,ends[side],columnWidth,scale,t);
      blocks.push(block.graphic);ends[side]=block.bottom+10;
    }
  }
  const bottom=Math.max(...ends);
  const broken=scene.online===false,wan=broken?offlineColor:wanColor;
  const cut=72+offset;
  if(cables.length)cables.unshift(`M${center} 60 ${broken?`V${cut-7} M${center} ${cut+7}`:''} V${84+offset}`);
  return { width, height:bottom, content:html`<ha-card><svg class=${scene.animations?'animated':''} viewBox=${`0 0 ${width} ${bottom}`} role="group" aria-label=${scene.title} font-size=${10*scale}>
    ${scene.showConnections?svg`<g stroke=${wan} fill="none" stroke-width="1.7" stroke-linejoin="round">
      ${cables.map(d=>svg`<path d=${d}/>${scene.online?svg`<path class="wan-pulse" d=${d}/>`:nothing}`)}
      ${broken&&cables.length?svg`<path d="M-4 -4 L4 4 M-4 4 L4 -4" transform=${`translate(${center} ${cut})`}/>`:nothing}
    </g>`:nothing}
    <g data-edit="appearance" transform=${`translate(${center-240} 0)`}><rect x="165" y="12" width="150" height="48" rx="4" class="frame" fill="#64748b" fill-opacity=".1"/>
    ${icon('mdi:web',183,23,24,wan)}
    <text x="215" y="33" font-size=${12*scale} font-weight="bold">${internetLabel}</text><text x="215" y=${35+13*scale} style=${`fill:${wan}`}>WAN</text>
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
