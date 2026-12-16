import {css,html} from 'lit';

export const zoomStyles=css`
  .board {display:flex;flex-direction:column;flex:1;min-height:0;min-width:0}
  .board:is(:fullscreen,.expanded) {
    position:fixed;inset:0;width:100%;height:100%;box-sizing:border-box;margin:0;border:none;
    background:var(--card-background-color,#fff);color:var(--primary-text-color);z-index:9999;
    padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)
  }
  .scene[data-diagram] {position:relative;overflow:hidden;touch-action:pan-x pan-y;user-select:none}
  .scene[data-zoomed] {touch-action:none;cursor:grab}
  .scene[data-zoomed]:active {cursor:grabbing}
  .scene[data-diagram] ha-card>svg {transform-origin:0 0;transform:var(--ib-transform,none)}
  .zoom {position:absolute;bottom:8px;right:8px;display:flex;flex-direction:column;border-radius:10px;
    background:var(--card-background-color,#fff);box-shadow:0 1px 5px #0004;opacity:.82}
  .zoom:hover,.zoom:focus-within {opacity:1}
  .zoom button {cursor:pointer;border:none;background:none;color:inherit;width:36px;height:36px;--mdc-icon-size:19px}
  .zoom button:disabled {opacity:.35;cursor:default}
  nav .zoom {position:static;flex-direction:row;box-shadow:none;background:none}
  nav .zoom button {padding:4px;width:30px}
`;

type Point={x:number;y:number};
type Gesture=Point&{distance:number};
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(v,max));
const controls=[['Zoom in','plus',1.25],['Zoom out','minus',.8],['Reset zoom','fit-to-screen-outline',0]] as const;

// Keep offsets relative to the SVG viewport so resizing and fullscreen preserve the focus.
export class DiagramZoom {
  private scale=1;
  private x=0;
  private y=0;
  private last?:Gesture;
  private tap?:Point&{time:number};
  private moved=false;
  private viewport?:HTMLElement;
  constructor(private update:()=>void){}
  get zoomed(){return this.scale>1;}
  private paint(){
    this.viewport?.style.setProperty('--ib-transform',this.zoomed?
      `translate(${this.x*100}%,${this.y*100}%) scale(${this.scale})`:'none');
  }
  private change(factor:number,from:Point={x:.5,y:.5},to=from){
    const prev=this.scale;
    this.scale=factor?clamp(prev*factor,1,4):1;
    this.x=clamp(to.x-(from.x-this.x)*this.scale/prev,1-this.scale,0);
    this.y=clamp(to.y-(from.y-this.y)*this.scale/prev,1-this.scale,0);
    this.paint();
    if(prev!==this.scale&&[prev,this.scale].some(n=>n===1||n===4))this.update();
  }
  private point(x:number,y:number,distance=0):Gesture{
    const rect=this.viewport!.getBoundingClientRect();
    return {x:(x-rect.left)/rect.width,y:(y-rect.top)/rect.height,distance};
  }
  private touch(e:TouchEvent){
    const [a,b]=e.touches;
    return b?this.point((a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2,
      Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)):this.point(a.clientX,a.clientY);
  }
  private start=(e:TouchEvent)=>{
    this.moved=e.touches.length>1;
    this.last=this.touch(e);
    if(this.moved&&e.cancelable)e.preventDefault();
  };
  private move=(e:TouchEvent)=>{
    if(!this.last)return;
    this.moved=true;
    if(!this.zoomed&&e.touches.length===1)return;
    if(e.cancelable)e.preventDefault();
    const next=this.touch(e);
    this.change(next.distance&&this.last.distance?next.distance/this.last.distance:1,this.last,next);
    this.last=next;
  };
  private end=(e:TouchEvent)=>{
    this.last=e.touches.length?this.touch(e):undefined;
    const a=e.changedTouches[0];
    if(this.moved||e.type==='touchcancel'){this.tap=undefined;return;}
    if(this.tap&&e.timeStamp-this.tap.time<320&&Math.hypot(a.clientX-this.tap.x,a.clientY-this.tap.y)<26){
      if(e.cancelable)e.preventDefault();
      this.change(this.zoomed?0:2,this.point(a.clientX,a.clientY));
      this.tap=undefined;
    }else this.tap={x:a.clientX,y:a.clientY,time:e.timeStamp};
  };
  private wheel=(e:WheelEvent)=>{
    if(!e.ctrlKey)return;
    e.preventDefault();
    this.change(Math.exp(-e.deltaY*(e.deltaMode ? .04 : .002)),this.point(e.clientX,e.clientY));
  };
  private down=(e:PointerEvent)=>{
    if(e.pointerType==='touch'||e.button!==0)return;
    this.moved=false;
    if(this.zoomed)this.last=this.point(e.clientX,e.clientY);
  };
  private drag=(e:PointerEvent)=>{
    if(e.pointerType==='touch'||!this.last||!(e.buttons&1)||!this.zoomed)return;
    const next=this.point(e.clientX,e.clientY);
    if(!this.moved){
      if(Math.hypot(next.x-this.last.x,next.y-this.last.y)<.005)return;
      this.viewport!.setPointerCapture(e.pointerId);
      this.moved=true;
    }
    this.change(1,this.last,next);
    this.last=next;
  };
  private listeners?:AbortController;
  attach(viewport?:HTMLElement){
    if(this.viewport===viewport)return;
    this.listeners?.abort();
    this.viewport=viewport;
    this.last=undefined;this.tap=undefined;this.moved=false;
    if(!viewport)return;
    this.paint();
    this.listeners=new AbortController();
    const options={signal:this.listeners.signal,passive:false};
    viewport.addEventListener('wheel',this.wheel,options);
    viewport.addEventListener('touchstart',this.start,options);
    viewport.addEventListener('touchmove',this.move,options);
    viewport.addEventListener('touchend',this.end,options);
    viewport.addEventListener('touchcancel',this.end,options);
    viewport.addEventListener('pointerdown',this.down,options);
    viewport.addEventListener('pointermove',this.drag,options);
    viewport.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')this.last=undefined;},options);
    viewport.addEventListener('click',e=>{if(this.moved)e.stopImmediatePropagation();},{...options,capture:true});
  }
  render(t:(key:string)=>string){
    return html`<div class="zoom">${controls.map(([label,icon,factor])=>html`
      <button type="button" title=${t(label)} aria-label=${t(label)}
        ?disabled=${factor>1?this.scale===4:!this.zoomed}
        @click=${()=>this.change(factor)}><ha-icon .icon=${'mdi:'+icon}></ha-icon></button>`)}</div>`;
  }
}
