import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { parseConfig } from '../.build/config/building.js';
import { resolve } from '../.build/state/resolve.js';
import { layout } from '../.build/layout/building.js';

const home = () => parse(readFileSync('examples/home.yaml', 'utf8'));
const state = (state, attributes = {}) => ({ state, attributes });

test('approved home fixture preserves floor, rack, cable and WAN geometry', () => {
  const input = home();
  Object.assign(input.views[0],{compact_layout:false,shorten_ip:false});
  const scene = layout(resolve(parseConfig(input), {}));
  assert.equal(scene.width,611);
  assert.deepEqual(scene.floors.map(f => f.label.split(' ')[0]), ['DG','OG','EG','KG']);
  const rack=scene.groups[0];
  assert.deepEqual([rack.x,rack.w], [62,300]);
  for (const r of scene.rows.filter(r=>!r.device.wireless && !r.device.parent)) {
    assert.equal(r.x+r.w,rack.x+rack.w,r.device.id);
  }
  assert.ok(scene.rows.filter(r=>r.style==='rack').every(r=>r.y+r.h<=rack.y+rack.h));
  const center=id=>{
    const r=scene.rows.find(r=>r.device.id===id);
    return Math.floor(r.y+r.h/2);
  };
  assert.deepEqual([scene.wan.x,scene.wan.y,scene.wan.label], [581,center('unifi'),'Kupfer / DSL']);
  const cables = scene.paths.filter(p => p.d.startsWith('M75 ')).map(p => p.d);
  const switchY=center('switch');
  assert.deepEqual(cables,['ap-dg','nas','ap-og','ho-og','ap-eg','doorbell','ap-kg'].map((id,i)=>
    `M75 ${switchY-6+2*i} H${17+5*i} V${center(id)} H62`));
  assert.deepEqual(scene.paths.filter(p => p.d.startsWith('M339 ')).map(p => p.d), [
    `M339 ${switchY-5} H344 V${center('router')+5} H339`, `M339 ${switchY+5} H344 V${center('ups')} H339`,
    `M339 ${switchY} H349 V${center('proxmox')} H339`, `M339 ${center('router')-4} H376 V${scene.wan.y} H568`
  ]);
  assert.equal(scene.rows.length, home().views[0].devices.length);
  assert.ok(scene.rows.every(r => r.device.online === undefined));
});

test('validation rejects unsupported layouts, duplicate IDs, broken references and cycles', () => {
  assert.throws(() => parseConfig(parse(readFileSync('examples/global.yaml', 'utf8'))), /expected building/);
  for (const [edit, error] of [
    [v => v.devices.push(v.devices[0]), /duplicate ID/],
    [v => v.devices[0].floor = 'missing', /floor/],
    [v => v.groups[0].parent = 'rack', /cycle/],
    [v => v.devices[0].parent = 'missing', /parent/],
    [v => v.connections[0].target = 'missing', /endpoints/],
    [v => v.clients = [{ id:'roaming', parent:'roaming', ap:'fixture', ap_map:{} }], /independent endpoints/],
    [v => v.wan.source = 'missing', /source/]
  ]) {
    const config = home();
    edit(config.views[0]);
    assert.throws(() => parseConfig(config), error);
  }
});

test('roaming uses explicit bindings, replaces the static row, and handles unknown AP and presence', () => {
  const input = home(), v = input.views[0];
  // Synthetic state keys deliberately do not identify installation entities.
  const binding = { entity:'fixture', attribute:'association' };
  v.clients = [{ id:'wks', ap:binding, ap_map:{ first:'ap-dg', second:'ap-kg' },
    ip_entity:{ entity:'fixture', attribute:'address' },
    status:{ entity:'fixture', attribute:'reachable', online:['yes'], offline:['no'] } }];
  const config = parseConfig(input);
  const client = (model) => model.devices.filter(d => d.id === 'wks');
  for (const [ap, floor, online] of [['first','DG',true],['second','KG',true],['other','unassigned',undefined]]) {
    const model = resolve(config, { fixture:state('present', { association:ap, address:'fixture address', reachable:
      online === undefined ? 'unknown' : online ? 'yes' : 'no' }) });
    const [row] = client(model);
    assert.equal(client(model).length, 1);
    assert.deepEqual([row.floor,row.address,row.online], [floor,'fixture address',online]);
    assert.equal(model.connections.filter(c => c.target === 'wks').length, ap === 'other' ? 0 : 1);
    assert.equal(layout(model).rows.filter(r => r.device.id === 'wks').length, 1);
  }
  assert.equal(client(resolve(config, { fixture:state('unavailable',{ reachable:'yes' }) }))[0].online, undefined);
  assert.equal(client(resolve(config, { fixture:state('present',{association:'second',reachable:'no'}) })).length,0);
  v.unknown_ap = 'omit';
  assert.equal(client(resolve(parseConfig(input), {})).length, 0);
  v.clients[0].presence = { entity:'presence', online:['home'], offline:['away'] };
  assert.equal(client(resolve(parseConfig(input), { fixture:state('ok',{ association:'first' }) })).length, 0);
});

test('roaming follows live BSSIDs, rejects ambiguous ownership and honors manual overrides', () => {
  const input=home(), view=input.views[0];
  const first=view.devices.find(d=>d.id==='ap-dg'), second=view.devices.find(d=>d.id==='ap-kg');
  first.mac='02:00:00:00:00:0a';
  first.macs=['02:00:00:00:00:0b'];
  second.mac_entity={entity:'inventory',attribute:'radios'};
  view.clients=[{id:'wks',ap:{entity:'fixture',attribute:'association'}}];
  view.unknown_ap='omit';
  const config=parseConfig(input);
  assert.ok(config.entities.has('inventory'));
  const placement=(association,radios,model=config)=>{
    const scene=resolve(model,{fixture:state('ok',{association}),inventory:state('ok',{radios})});
    return scene.devices.find(d=>d.id==='wks')?.floor;
  };
  assert.equal(placement('02000000000A',[]),'DG');
  assert.equal(placement('02-00-00-00-00-0B',[]),'DG');
  assert.equal(placement('02000000000c',['02:00:00:00:00:0C']),'KG');
  assert.equal(placement('02000000000c',[]),undefined);
  assert.equal(placement('02000000000a',first.mac),undefined);
  view.clients[0].ap_map={[first.mac]:second.id};
  assert.equal(placement('02000000000A',first.mac,parseConfig(input)),'KG');
});

test('arbitrary floors and nested groups inherit placement without network links', () => {
  const config = parseConfig({ views:[{ id:'test', name:'Test', layout:'building', floors:['Lab'],
    groups:[{ id:'outer', name:'Outer', floor:'Lab' },{ id:'inner', name:'Inner', parent:'outer', floor:'Lab' }],
    devices:[{ id:'host', name:'Host', type:'server', parent:'inner' },{ id:'vm', name:'VM', type:'service', parent:'host' }]
  }] });
  const g = layout(resolve(config, {}));
  assert.equal(g.groups.length, 2);
  assert.equal(g.rows[1].device.floor, 'Lab');
  assert.deepEqual(g.paths.map(p => p.ink), ['logical']);
});

test('PoE retains power direction when LAN routing normalizes the endpoints', () => {
  const input=home(), link=input.views[0].connections[0];
  link.poe=true;
  const poweredPath=()=>layout(resolve(parseConfig(input),{})).paths.find(p=>p.flow);
  const forward=poweredPath();
  assert.equal(forward.flow,'forward');
  [link.source,link.target]=[link.target,link.source];
  assert.deepEqual(poweredPath(),{...forward,flow:'reverse'});
  link.type='wlan';
  assert.throws(()=>parseConfig(input),/requires a LAN connection/);
});

test('optional status lists, live metric updates and hidden connections preserve topology', () => {
  const input = home(), view = input.views[0];
  const ap = view.devices.find(d => d.type === 'access-point');
  view.compact_layout=false;
  ap.status = { entity:'fixture', online:['connected'] };
  ap.metrics = [{ entity:'fixture', attribute:'clients', label:'Clients' },
    { entity:'load', unit:'%' }];
  const config = parseConfig(input);
  assert.ok(config.entities.has('load'));
  const scene = (config, states) => layout(resolve(config, states));
  const row = g => g.rows.find(r => r.device.id === ap.id);
  const missing = scene(config,{ fixture:state('unavailable',{clients:4}) });
  assert.equal(row(missing).h,row(missing).headerHeight);
  const states = { fixture:state('connected',{clients:0}), load:state('50') };
  const visible = scene(config,states);
  assert.equal(row(visible).device.online,true);
  assert.deepEqual(row(visible).device.readings,[{entity:'fixture',text:'Clients: 0'},{entity:'load',text:'50 %'}]);
  assert.equal(row(visible).h,row(visible).headerHeight+22);
  assert.deepEqual(row(visible).metricLines,[row(visible).device.readings]);
  const narrow=row(scene({...config,lan_width:180},{...states,load:state('12345678')}));
  assert.deepEqual(narrow.metricLines.map(line=>line.map(m=>m.entity)),[['fixture'],['load']]);
  assert.equal(narrow.h,narrow.headerHeight+37);
  Object.assign(view,{ show_address:false, show_status:false, show_connections:false });
  const hidden = scene(parseConfig(input), states);
  assert.deepEqual(hidden.rows.map(r=>r.device),visible.rows.map(r=>r.device));
  assert.deepEqual([hidden.showAddress,hidden.showStatus,hidden.paths,hidden.waves,hidden.wan],
    [false,false,[],[],undefined]);
  ap.status.offline = ['connected'];
  assert.throws(() => parseConfig(input), /overlap/);
});
