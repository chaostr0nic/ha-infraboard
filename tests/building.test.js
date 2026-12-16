import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { parseCard } from '../.build/config/card.js';
import { Registry } from '../.build/registry.js';
import { resolve } from '../.build/state/resolve.js';
import { layout } from '../.build/layout/building.js';

const home = () => parse(readFileSync('examples/home.yaml', 'utf8'));
const state = (state, attributes = {}) => ({ state, attributes });

test('approved home fixture preserves floor, rack, cable and WAN geometry', () => {
  const input = home();
  const scene = layout(resolve(parseCard(input), new Registry({states:{}})));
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
  const basement=scene.floors.at(-1);
  assert.equal(scene.wan.label,'Kupfer / DSL');
  assert.equal(scene.wan.x,32); // Center of the seven LAN lanes in this fixture.
  assert.ok(scene.wan.y>rack.y+rack.h && scene.wan.y+16<basement.y+basement.h);
  const cables = scene.paths.filter(p => p.d.startsWith('M75 ')).map(p => p.d);
  const switchY=center('switch');
  assert.deepEqual(cables,['ap-dg','nas','ap-og','ho-og','ap-eg','doorbell','ap-kg'].map((id,i)=>
    `M75 ${switchY-6+2*i} H${17+5*i} V${center(id)} H62`));
  assert.deepEqual(scene.paths.filter(p => p.d.startsWith('M339 ')).map(p => p.d), [
    `M339 ${switchY-5} H344 V${center('router')+5} H339`, `M339 ${switchY+5} H344 V${center('ups')} H339`,
    `M339 ${switchY} H349 V${center('proxmox')} H339`, `M339 ${center('router')-4} H376 V${scene.wan.y} H45`
  ]);
  assert.equal(scene.rows.length, home().devices.length);
  assert.ok(scene.rows.every(r => r.device.online === undefined));
});

test('roaming, unresolved APs, normalized aliases and fixed overrides',()=>{
  const config=home();
  const ap=config.devices.find(d=>d.id==='ap-dg');
  ap.overrides.mac='AA:BB:CC:DD:EE:FF';
  const phone={id:'mobile',type:'phone',local:{placement:'automatic'},overrides:{ap_entity:'sensor.ap',network_status:'binary_sensor.wifi'}};
  config.devices.push(phone);
  const run=()=>resolve(parseCard(config),new Registry({states:{'sensor.ap':state('aabbccddeeff'),'binary_sensor.wifi':state('on')}}));
  assert.equal(run().byId.get('mobile').floor,'DG');
  config.devices.find(d=>d.id==='ap-og').overrides.macs=['aa-bb-cc-dd-ee-ff'];
  const unresolved=run();
  assert.equal(unresolved.byId.get('mobile').floor,undefined);
  assert.ok(unresolved.devices.some(d=>d.id==='mobile'));
  assert.ok(!layout(unresolved).rows.some(r=>r.device.id==='mobile'));
  phone.local.ap_map={'aa-bb-cc-dd-ee-ff':'ap-og'};
  assert.equal(run().byId.get('mobile').floor,'OG');
  phone.local={placement:'fixed',floor:'EG',connection:'wlan'};
  assert.equal(run().byId.get('mobile').floor,'EG');
});

test('nested racks inherit floors, PoE direction survives routing, hidden links keep rows',()=>{
  const input=home();
  input.local.groups.push({id:'shelf',parent:'rack'});
  input.devices.find(d=>d.id==='ups').local.group='shelf';
  Object.assign(input.local.connections[0],{from:'ap-dg',to:'switch',poe:true});
  const scene=()=>layout(resolve(parseCard(input),new Registry({states:{}})));
  assert.ok(scene().paths.some(p=>p.flow==='reverse'));
  assert.equal(scene().rows.find(r=>r.device.id==='ups').device.floor,'KG');
  input.appearance={show_connections:false};
  assert.equal(scene().paths.length,0);
  assert.equal(scene().rows.length,input.devices.length);
});
