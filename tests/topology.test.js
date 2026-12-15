import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parse} from 'yaml';
import {parseCard} from '../.build/config/card.js';
import {Registry} from '../.build/registry.js';
import {resolve} from '../.build/state/resolve.js';
import {resolveTopology} from '../.build/state/topology.js';

const demo=()=>parse(readFileSync('examples/global.yaml','utf8'));
test('mobile location and WLAN are independent and mutually exclusive in Global',()=>{
  const input=demo();
  input.devices.at(-1).sources=[{integration:'mobile_app',device_id:'app'},{integration:'unifi',device_id:'wifi'}];
  for(const [state,counts] of [['home',[1,0,0]],['work',[0,1,0]],['not_home',[0,1,0]],['unavailable',[0,0,1]]]){
    const model=resolve(parseCard(input),new Registry({devices:{app:{id:'app'},wifi:{id:'wifi'}},
      entities:{'device_tracker.gps':{device_id:'app',platform:'mobile_app'},'device_tracker.wifi':{device_id:'wifi',platform:'unifi'}},
      states:{'device_tracker.gps':{state,attributes:{}},'device_tracker.wifi':{state:'not_home',attributes:{}}}}));
    const g=resolveTopology(model);
    assert.deepEqual([g.homes[0].children.length-1,g.mobiles.length,g.unknown.length],counts);
    assert.equal(model.byId.get('phone').status,'unknown');
    assert.ok(!model.devices.includes(model.byId.get('phone')));
  }
});
test('global VPN, manual nesting and Portainer list bind to live entities',()=>{
  const input=demo();
  input.devices[2].global.containers={entity:'sensor.list',attribute:'items',domain_key:'url'};
  input.global.connections[0].status='binary_sensor.vpn';
  const states={'sensor.list':{state:'1',attributes:{items:[{Names:['/web'],url:'example.org',State:'running'}]}},'binary_sensor.vpn':{state:'on'}};
  const run=()=>resolveTopology(resolve(parseCard(input),new Registry({states})));
  assert.equal(run().vpns[0].online,true);
  assert.equal(run().servers[0].children[0].children[0].name,'web');
  states['sensor.list'].state='unavailable';
  assert.equal(run().servers[0].children[0].children.length,1);
});
