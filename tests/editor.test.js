import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCard } from '../.build/config/card.js';
import { layout } from '../.build/layout/building.js';
import { resolve } from '../.build/state/resolve.js';
import { linkConflict, outsideSubnet, place, removeNode, rename, write } from '../.build/editor/model.js';

function fixture() {
  return { appearance:{default_view:'home', custom:true}, views:[{
    id:'home',layout:'building',floors:['ground','first'],groups:[{id:'rack',floor:'ground'}],
    devices:[{id:'ap',type:'access-point',floor:'first'}, {id:'server',type:'server',parent:'rack', floor:'ground'},
      {id:'vm',type:'service',parent:'server',floor:'ground',extension:{opaque:true}},
      {id:'laptop',type:'laptop',floor:'first'}],
    connections:[{source:'server',target:'ap',type:'lan',source_port:1}],
    clients:[{id:'laptop',ap:'fixture',ap_map:{observed:'ap'}}],
    wan:{source:'server',type:'copper'}
  }]};
}
test('ID-only fixtures render, anonymous devices fail, named legacy services still load',()=>{
  const c=fixture(), parsed=parseCard(c);
  assert.equal(parsed.views[0].config.devices[1].name,'server');
  delete c.views[0].devices[0].id;
  assert.throws(()=>parseCard(c),/device.id/);
  const global={views:[{id:'global',layout:'topology',devices:[
    {id:'host',type:'server',children:[{name:'legacy'}, {id:'svc'}]}]}]};
  assert.deepEqual(parseCard(global).views[0].config.hosts[0].children.map(n=>n.name),['legacy','svc']);
  global.views[0].devices[0].children[1].id='host';
  assert.throws(()=>parseCard(global),/duplicate/);
});
test('renaming updates typed references within their own scope and preserves unknown data',()=>{
  const c=fixture(), v=c.views[0];
  rename(c,['views',0,'devices',1],'hypervisor');
  assert.equal(v.wan.source,'hypervisor');
  assert.equal(v.devices[2].parent,'hypervisor');
  assert.equal(v.connections[0].source,'hypervisor');
  rename(c,['views',0,'devices',0],'access');
  assert.equal(v.clients[0].ap_map.observed,'access');
  rename(c,['views',0,'clients',0],'mobile');
  assert.equal(v.devices[3].id,'mobile');
  rename(c,['views',0,'floors',0],'basement');
  rename(c,['views',0,'groups',0],'cabinet');
  assert.equal(v.devices[1].parent,'cabinet');
  rename(c,['views',0],'building');
  assert.equal(c.appearance.default_view,'building');
  assert.deepEqual(v.devices[2].extension,{opaque:true});
  const before=structuredClone(c);
  assert.throws(()=>rename(c,['views',0,'devices',1],'access'),/Duplicate/);
  assert.deepEqual(c,before);
  assert.doesNotThrow(()=>parseCard(c));
});
test('placement and deletion repair redundant floors, links, clients and containment',()=>{
  const c=fixture(), v=c.views[0];
  assert.throws(()=>place(v,v.groups[0],'parent','vm'),/cycle/);
  place(v,v.groups[0],'floor','first');
  assert.equal(parseCard(c).views[0].config.devices[2].floor,'first');
  removeNode(v,v.groups[0],false);
  assert.equal(v.devices[1].floor,'first');
  assert.equal(v.devices[2].parent,'server');
  removeNode(v,v.devices[1],true);
  assert.equal(v.wan,undefined);
  assert.deepEqual(v.connections,[]);
  assert.ok(!v.devices.some(d=>d.id==='vm'));
  removeNode(v,v.devices[0],true);
  assert.deepEqual(v.clients[0].ap_map,{});
  assert.doesNotThrow(()=>parseCard(c));
});
test('diagnostics distinguish ports on different devices and handle CIDR boundaries',()=>{
  const c=fixture(),v=c.views[0];
  v.connections.push({source:'vm',target:'server',target_port:'1',type:'lan'});
  assert.match(linkConflict(v),/server/);
  v.connections[1].target_port=2;
  assert.equal(linkConflict(v),'');
  v.connections.push({source:'ap',target:'server',type:'lan'});
  assert.match(linkConflict(v),/↔/);
  assert.equal(outsideSubnet('192.0.2.128','192.0.2.0/25'),true);
  assert.equal(outsideSubnet('192.0.2.127','192.0.2.0/25'),false);
  assert.equal(outsideSubnet('192.0.2.128',''),false);
});
test('configured rack metrics expand their row; optional color and label overrides validate',()=>{
  const c=fixture();
  write(c,['views',0,'devices',1,'metrics'],[{entity:'fixture',label:'Load'}]);
  write(c,['appearance','colors','lan'],'#112233');
  write(c,['appearance','internet_label'],'ISP');
  const config=parseCard(c);
  const states={fixture:{state:'5',attributes:{}}};
  const scene=layout(resolve(config.views[0].config,states));
  assert.equal(config.internetLabel,'ISP');
  assert.equal(config.colors.lan,'#112233');
  assert.equal(scene.rows.find(r=>r.device.id==='server').h,47);
  write(c,['appearance','colors','lan'],'invalid');
  assert.throws(()=>parseCard(c),/#RRGGBB/);
});
