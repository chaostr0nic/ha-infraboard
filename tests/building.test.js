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
  const scene = layout(resolve(parseConfig(home()), {}));
  assert.deepEqual([scene.width, scene.height], [480, 850]);
  assert.deepEqual(scene.floors.map(f => [f.y, f.h]), [[65,180],[245,140],[385,165],[550,292]]);
  assert.deepEqual(scene.groups[0], { x:62, y:647, w:291, h:184, label:'SERVER RACK' });
  assert.deepEqual(scene.wan, { x:450, y:674, label:'Kupfer / DSL' });
  const cables = scene.paths.filter(p => p.d.startsWith('M75 ')).map(p => p.d);
  assert.deepEqual(cables, [
    'M75 694 H17 V110 H62', 'M75 696 H22 V221 H62', 'M75 698 H27 V290 H62',
    'M75 700 H32 V355 H62', 'M75 702 H37 V430 H62', 'M75 704 H42 V477 H62', 'M75 706 H47 V595 H62'
  ]);
  assert.deepEqual(scene.paths.filter(p => p.d.startsWith('M330 ')).map(p => p.d), [
    'M330 695 H335 V683 H330', 'M330 705 H335 V722 H330', 'M330 700 H340 V744 H330', 'M330 674 H437'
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
  for (const [ap, floor, online] of [['first','DG',true],['second','KG',false],['other','unassigned',undefined]]) {
    const model = resolve(config, { fixture:state('present', { association:ap, address:'fixture address', reachable:
      online === undefined ? 'unknown' : online ? 'yes' : 'no' }) });
    const [row] = client(model);
    assert.equal(client(model).length, 1);
    assert.deepEqual([row.floor,row.address,row.online], [floor,'fixture address',online]);
    assert.equal(model.connections.filter(c => c.target === 'wks').length, ap === 'other' ? 0 : 1);
    assert.equal(layout(model).rows.filter(r => r.device.id === 'wks').length, 1);
  }
  assert.equal(client(resolve(config, { fixture:state('unavailable',{ reachable:'yes' }) }))[0].online, undefined);
  v.unknown_ap = 'omit';
  assert.equal(client(resolve(parseConfig(input), {})).length, 0);
  v.clients[0].presence = { entity:'presence', online:['home'], offline:['away'] };
  assert.equal(client(resolve(parseConfig(input), { fixture:state('ok',{ association:'first' }) })).length, 0);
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

test('optional status lists, live metric updates and hidden connections preserve topology', () => {
  const input = home(), view = input.views[0];
  const ap = view.devices.find(d => d.type === 'access-point');
  ap.status = { entity:'fixture', online:['connected'] };
  ap.metrics = [{ entity:'fixture', attribute:'clients', label:'Clients' },
    { entity:'load', unit:'%' }];
  const config = parseConfig(input);
  assert.ok(config.entities.has('load'));
  const scene = (config, states) => layout(resolve(config, states));
  const row = g => g.rows.find(r => r.device.id === ap.id);
  const missing = scene(config,{ fixture:state('unavailable',{clients:4}) });
  assert.equal(row(missing).h,40);
  const states = { fixture:state('connected',{clients:0}), load:state('50') };
  const visible = scene(config,states);
  assert.equal(row(visible).device.online,true);
  assert.deepEqual(row(visible).device.metricLines,['Clients: 0','50 %']);
  assert.equal(row(visible).h,64);
  Object.assign(view,{ show_address:false, show_status:false, show_connections:false });
  const hidden = scene(parseConfig(input), states);
  assert.deepEqual(hidden.rows,visible.rows);
  assert.deepEqual([hidden.showAddress,hidden.showStatus,hidden.paths,hidden.waves,hidden.shaft,hidden.wan],
    [false,false,[],[],undefined,undefined]);
  ap.status.offline = ['connected'];
  assert.throws(() => parseConfig(input), /overlap/);
});
