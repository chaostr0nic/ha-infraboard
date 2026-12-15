import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parse} from 'yaml';
import {parseCard} from '../.build/config/card.js';
import {removeDevice,simplify,write} from '../.build/editor/model.js';
import {RegistryAccess,Registry} from '../.build/registry.js';
import {resolve} from '../.build/state/resolve.js';

const demo=()=>parse(readFileSync('examples/integrations.yaml','utf8'));
test('schema rejects stale and invalid config with actionable errors',()=>{
  assert.throws(()=>parseCard({views:[]}),/schema: 2/);
  for(const [mutate,message] of [
    [d=>d.devices.push(d.devices[0]),/duplicate ID/],
    [d=>d.local.wan.inherit_status=true,/inherit_status/],
    [d=>d.devices[3].parent='dns',/cycle/],
    [d=>d.devices[0].local.group='bad',/group/],
    [d=>d.local.connections.forEach(x=>x.source_port=1),/port conflict/],
    [d=>d.devices[0].sources[0].integration='bad',/expected fritz/],
    [d=>d.devices[0].overrides={status:{entity:'sensor.test',online:['x'],offline:['x']}},/overlap/]
  ]){
    const data=demo();mutate(data);assert.throws(()=>parseCard(data),message);
  }
});
test('editor promotes shorthand and simplifies without removing explicit overrides or HA fields',()=>{
  const d=demo();
  d.grid_options={columns:12};
  d.devices[0].overrides={status:'binary_sensor.test'};
  write(d,['devices',0,'overrides','status','invert'],true);
  const result=simplify(d);
  assert.deepEqual(result.devices[0].overrides.status,{entity:'binary_sensor.test',invert:true});
  assert.deepEqual(result.grid_options,d.grid_options);
  assert.deepEqual(parseCard(result),parseCard(d));
  assert.equal(result.general,undefined);
});
test('authenticated cache shares requests, refreshes on registry events and unsubscribes',async()=>{
  const calls=[],events=new Map(),connection={
    async sendMessagePromise({type}){calls.push(type);return type.endsWith('linked_devices')?{linked_devices:['peer']}:[];},
    async subscribeEvents(cb,name){events.set(name,cb);return ()=>events.delete(name);}
  };
  const first=new RegistryAccess(()=>{}),second=new RegistryAccess(()=>{});
  first.update({connection},['one']);second.update({connection},['one']);
  await new Promise(setImmediate);
  assert.equal(calls.length,3);
  assert.deepEqual(first.snapshot().links.get('one'),['peer']);
  events.get('entity_registry_updated')();await new Promise(setImmediate);
  assert.equal(calls.length,6);
  first.disconnect();assert.equal(events.size,2);
  second.disconnect();assert.equal(events.size,0);
});
test('removing a node retains its guests and removes obsolete links',()=>{
  const d=demo();
  const next=removeDevice(d,3);
  assert.equal(parseCard(next).devices.find(x=>x.id==='dns').local.group,'rack');
  assert.ok(!next.local.connections.some(x=>x.to==='node'));
  assert.equal(d.devices[4].parent,'node');
  assert.equal(removeDevice(d,0).local.wan,undefined);
});
test('registry ID wins after rename; removed entry does not bind to a reused entity ID',()=>{
  const config=parseCard({schema:2,devices:[{id:'one',type:'switch',overrides:{status:{entity:'sensor.old',registry_id:'stable'}}}]});
  const run=entities=>resolve(config,new Registry({states:{'sensor.old':{state:'off'},'sensor.new':{state:'on'}}},{entities})).inventory[0].status;
  assert.equal(run([{id:'stable',entity_id:'sensor.new'}]),'online');
  assert.equal(run([]),'unknown');
  assert.equal(run([{id:'stable',entity_id:'sensor.new',disabled_by:'user'}]),'unknown');
});
