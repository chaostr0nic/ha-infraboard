import { css } from 'lit';
export const editorStyles = css`
  .tabs{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--secondary-background-color,#8881)}
  .tabs button{flex:1;background:transparent;border:0;padding:9px 3px}
  .tabs button[aria-pressed=true]{color:var(--primary-color);background:var(--bg);box-shadow:0 1px 4px #0002}
  .board{max-height:62vh;overflow:auto;padding:2px;scrollbar-gutter:stable}
  .zone{border:1px solid var(--edge);background:var(--secondary-background-color,#8881);border-radius:10px;padding:8px;margin:6px 0}
  .zone .zone{margin-inline-start:12px;background:var(--bg)}
  .zone.drop{border-color:var(--primary-color);box-shadow:inset 0 0 0 2px var(--primary-color)}
  .placed{border-top:1px solid var(--edge);padding:4px 0}
  .placed.moving{opacity:.55}
  .placed .grip{cursor:grab;touch-action:none;user-select:none;font-size:21px;padding:4px 9px}
  .placed .grip:active{cursor:grabbing}
  .placed>details{font-size:.9em;margin:0 0 3px 40px;padding:4px;border:0}
  .placed ha-icon{--mdc-icon-size:18px}
  :host{display:block;color:var(--primary-text-color);font:inherit;--edge:var(--divider-color,#8885);--bg:var(--card-background-color,#fff)}
  *{box-sizing:border-box}header,.toolbar,.actions,.tile,.check{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .check,.panel,code{overflow-wrap:anywhere}
  .device-heading{display:flex;align-items:center;gap:12px;padding:12px;background:var(--secondary-background-color,#8881);border-radius:12px}
  .device-heading ha-icon{color:var(--primary-color);--mdc-icon-size:26px}
  .device-heading div{flex:1;min-width:0;overflow-wrap:anywhere}
  .linked-source{margin:4px 0 10px 16px;padding-inline-start:12px;border-inline-start:2px solid var(--edge);overflow-wrap:anywhere}
  .linked-source small{display:block;color:var(--secondary-text-color)}
  .branches{margin-inline-start:13px;border-inline-start:1px solid var(--edge);padding-inline-start:10px}
  .fold{padding:6px;min-width:28px}
  .unknown{color:#8995a5}
  .warn-dot{color:#facc15}
  @keyframes ib-warning{50%{opacity:.32}}
  @media(prefers-reduced-motion:no-preference){:host([data-animate]) .warn-dot{animation:ib-warning 1s ease-in-out infinite}}
  .device-heading small,.suggestion small{display:block;margin-top:3px}
  .device-heading span{font-size:.85em;white-space:nowrap}
  .suggestion{width:100%;margin-top:6px;overflow-wrap:anywhere;text-align:start}
  details.device-section{padding:0 12px;margin:7px 0}
  details.device-section[open]{padding-bottom:12px}
  .device-section>summary{padding:12px 0}
  .device-section>summary::after{content:'';display:block;clear:both}
  .device-section>summary small{float:right;max-width:56%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .device-section[open]>summary{border-bottom:1px solid var(--edge);margin-bottom:10px}
  .device-section>button{margin:3px;overflow-wrap:anywhere}
  .batch{max-height:240px}textarea{width:100%;margin:8px 0;box-sizing:border-box;color:inherit;background:var(--bg);border:1px solid var(--edge);font:13px monospace}
  header{margin:8px 0 16px}header strong{font-size:1.15em} h3{margin:14px 0 8px}small{color:var(--secondary-text-color);overflow-wrap:anywhere}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:8px;margin:12px 0}
  button,input,select{font:inherit;color:inherit;background:var(--bg);border:1px solid var(--edge);border-radius:8px;max-width:100%;padding:8px}
  button,select,summary{cursor:pointer}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color)}
  button:hover,.tile:focus-within{border-color:var(--primary-color)}button:disabled{opacity:.55}
  .tile{padding:12px;text-align:start;min-height:44px}.tile ha-icon{color:var(--primary-color)}.tile small{margin-inline-start:auto}
  label{display:grid;gap:3px;margin:8px 0;font-size:.92em}input,select{width:100%;min-width:0}input[type=checkbox]{width:auto}
  input:disabled{color:var(--secondary-text-color);background:var(--secondary-background-color,#8881);cursor:default}
  .width-slider{display:flex;align-items:center;gap:12px}
  .width-slider label{flex:1;min-width:0}
  .width-value{float:right;font-variant-numeric:tabular-nums}
  .width-slider input{margin:0;padding:0;cursor:pointer;accent-color:var(--primary-color)}
  ha-selector{display:block;margin:8px 0}.check{margin:12px 0}fieldset,details,.panel{min-width:0;margin:10px 0;border:1px solid var(--edge);border-radius:10px;padding:10px}
  summary{font-weight:500;overflow-wrap:anywhere}summary small{font-weight:400}.row{display:flex;align-items:center;gap:4px;padding:3px 0}
  .row .entry{flex:1;min-width:0;text-align:start;overflow-wrap:anywhere}.row button{min-height:36px}.row[draggable=true]{cursor:grab}
  .warning,[role=alert]{color:var(--error-color,#b00020);overflow-wrap:anywhere}.online{color:#22a06b}.offline{color:#dc4545}
  table{width:100%;border-collapse:collapse;font-size:.9em}td,th{text-align:start;padding:5px;border-bottom:1px solid var(--edge);overflow-wrap:anywhere}
  .scroll{overflow:auto}.actions,.toolbar{margin:8px 0}.actions button:first-child{color:var(--primary-color)}
`;
