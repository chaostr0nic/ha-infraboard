import test from 'node:test';
import assert from 'node:assert/strict';
import {parseCard} from '../.build/config/card.js';
import {Registry} from '../.build/registry.js';
import {resolve} from '../.build/state/resolve.js';
import {childType} from '../.build/adapters/index.js';

function fixture(type,domain){
  const states={},entities=[],devices=[{id:'root',name:'Unit',identifiers:[[domain,domain==='hassio'?'core':'root']]}];
  const d={id:'one',type,sources:[{integration:domain,device_id:'root'}],local:{floor:'G'}};
  const data={schema:2,devices:[d],local:{floors:['G']}};
  function add(key,state,attributes={},kind='sensor',device_id='root',platform=domain,extra={}){
    const entity_id=`${kind}.renamed_${entities.length}`;
    entities.push({entity_id,translation_key:key,device_id,platform,...extra});
    states[entity_id]={state,attributes};
    return entity_id;
  }
  const run=()=>resolve(parseCard(data),new Registry({states},{entities,devices}));
  const live=()=>run().inventory[0];
  const values=()=>live().readings.map(x=>x.text);
  return {devices,d,states,entities,add,run,live,values,data};
}

test('WAN reads router Internet only, separates DSL and converts live byte rates',()=>{
  const f=fixture('router','fritz');
  f.data.local.wan={router:'one'};
  f.add('is_linked','on',{},'binary_sensor');
  f.add('kb_s_received','125',{unit_of_measurement:'kB/s'});
  f.add('external_ip','198.51.100.10');
  assert.equal(f.run().wanOnline,undefined);
  assert.equal(f.run().wanRates.download.bps,1e6);
  assert.equal(f.run().wanRates.upload,undefined);
  assert.equal(f.live().external,'198.51.100.10');
  f.add('is_connected','off',{},'binary_sensor');
  assert.equal(f.run().wanOnline,false);
  assert.equal(f.live().status,'unknown');
});
test('NUT, linked metadata, manual overrides and absent measurements',()=>{
  const f=fixture('ups','nut');
  f.devices[0].connections=[['mac','aa:bb:cc:dd:ee:ff']];
  f.devices.push({id:'tracker',name:'Other'});
  f.add('ups_status','OB LB');
  f.add('battery_runtime','150',{unit_of_measurement:'s'});
  const charge=f.add('battery_charge','0');
  f.add('ups_test_result','unavailable');
  f.add('','home',{mac:'AABBCCDDEEFF',ip:'192.0.2.4',host_name:'ups'},'device_tracker','tracker','fritz');
  assert.equal(f.live().status,'online');
  assert.equal(f.live().ip,'192.0.2.4');
  assert.deepEqual(f.values(),['Battery: 0 %','Runtime: 2.5 min']);
  f.d.overrides={ip:'192.0.2.5',status:{entity:charge,online:['1'],offline:['0']}};
  f.d.metrics={exclude:['ups.runtime'],overrides:{'ups.battery_charge':{label:'Power'}},custom:[{entity:charge,label:'Charge',unit:'%'}]};
  assert.deepEqual(f.values(),['Charge: 0 %']);
  assert.equal(f.live().ip,'192.0.2.5');
  assert.equal(f.live().status,'offline');
  f.states[charge].state='unavailable';
  assert.equal(f.live().status,'unknown');
  assert.deepEqual(f.values(),[]);
});
test('no name matching or guessing for ambiguous linked trackers',()=>{
  const f=fixture('nas','asustor');
  for(const id of ['one','two']){
    f.devices.push({id,name:'Unit'});
    f.add('','home',{ip:'192.0.2.4'},'device_tracker',id,'fritz');
  }
  assert.equal(f.live().ip,undefined);
  f.devices.forEach(d=>d.connections=[['mac','AA:BB:CC:DD:EE:FF']]);
  assert.equal(f.live().ip,undefined);
  assert.match(f.live().out.warnings.join(),/select a linked tracker/);
  f.d.sources.push({integration:'fritz',device_id:'one'});
  assert.equal(f.live().ip,'192.0.2.4');
  assert.equal(f.run().devices.length,1);
});
test('Proxmox status, node metrics, VM selection and application counters',()=>{
  const f=fixture('server','proxmoxve');
  f.add('status','on',{},'binary_sensor');
  f.add('node_cpu','10');
  f.add('node_memory_percentage','55');
  assert.deepEqual(f.values(),['CPU: 10 %','RAM: 55 %']);
  assert.equal(f.live().status,'online');
  assert.equal(childType({model:'Storage'}),undefined);
  assert.equal(childType({model:'Container'}),'container');
  f.d.type='vm';
  f.devices.push({id:'stats'});
  f.d.sources.push({integration:'technitiumdns',device_id:'stats'});
  for(const key of ['queries','refused'])f.add('',key==='queries'?'42':'0',{},'sensor','stats','technitiumdns',{unique_id:`technitiumdns_dns_stats_${key}_unit`});
  assert.deepEqual(f.values(),['Queries: 42','Refused: 0']);
});
test('Core version, SSID count, AP clients and state use role-specific entities',()=>{
  const ha=fixture('vm','hassio');
  ha.add('','on',{installed_version:'2026.1.1',latest_version:'2026.2.0'},'update');
  assert.deepEqual(ha.values(),['Core: 2026.1.1']);
  const f=fixture('access-point','unifi');
  f.add('device_state','disconnected');
  f.add('device_clients','3');
  assert.equal(f.live().status,'offline');
  assert.deepEqual(f.values(),['Clients: 3']);
  f.d.sources[0].role='wlan';
  f.add('wlan_clients','12');
  assert.deepEqual(f.values(),['WLAN: Unit','Clients: 12']);
});
test('ASUSTOR multiple volumes, health and network remain independent',()=>{
  const f=fixture('nas','asustor');
  f.add('volume_free','1000',{unit_of_measurement:'MB'});
  f.add('volume_free','12',{unit_of_measurement:'GB'});
  f.add('disk_status','failed');
  assert.deepEqual(f.values(),['Free 1: 1 GB','Free 2: 12 GB','HDD: failed']);
  assert.equal(f.live().status,'unknown');
});
test('OMV uses selected connected storage only',()=>{
  const f=fixture('vm','omv');
  for(const id of ['a','b']){
    f.devices.push({id,via_device_id:'root'});
    f.add('filesystem_free_percent',id==='a'?'10':'22',{},'sensor',id);
  }
  assert.deepEqual(f.values(),[]);
  f.d.sources[0].drive_id='b';
  assert.deepEqual(f.values(),['Free: 22 %']);
});
test('Reolink separates motion from AI and Alexa idle is not offline',()=>{
  const f=fixture('camera','reolink');
  f.add('','on',{device_class:'motion'},'binary_sensor','root','reolink',{unique_id:'fixture_motion'});
  f.add('person','off',{device_class:'motion'},'binary_sensor');
  f.add('wifi_signal','unavailable');
  assert.deepEqual(f.values(),['Motion: on']);
  assert.equal(f.live().out.suggested,'wlan');
  const a=fixture('speaker','alexa_devices');
  a.add('','idle',{volume_level:0.35},'media_player');
  assert.deepEqual(a.values(),['Playback: idle','Volume: 35 %']);
  assert.equal(a.live().status,'unknown');
});
