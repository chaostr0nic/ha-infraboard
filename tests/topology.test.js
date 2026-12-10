import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { parseCard } from '../.build/config/card.js';
import { resolveTopology } from '../.build/state/topology.js';

const view = name => parse(readFileSync(`examples/${name}.yaml`,'utf8')).views[0];
test('both standalone fixtures compose into one card with a validated default view', () => {
  const views = [view('home'),view('global')];
  const config = parseCard({views,appearance:{default_view:'global',tabs:false}});
  assert.deepEqual(config.views.map(v => v.layout),['building','topology']);
  assert.equal(config.defaultView,'global');
  assert.equal(config.tabs,false);
  assert.equal(parseCard({views:[views[1]]}).defaultView,'global');
  assert.throws(() => parseCard({views:[views[1],views[1]]}),/duplicate/);
  assert.throws(() => parseCard({views,appearance:{default_view:'missing'}}),/unknown view/);
});

test('topology resolves live WAN, nested services and explicit away presence without stale rows', () => {
  const v = view('global');
  v.devices[0].ip_entity = 'wan';
  v.devices[1].children[0].containers = {entity:'inventory',attribute:'list',name_key:'service',domain_key:'domain'};
  v.mobiles = [{id:'phone',name:'Phone',presence:{entity:'tracker',offline:['away']},network:'network',detail_entity:'tracker'}];
  const config = parseCard({views:[v]}).views[0].config;
  assert.deepEqual([...config.entities].sort(),['inventory','network','tracker','wan']);
  const states = {
    wan:{state:'observed address',attributes:{}},tracker:{state:'away',attributes:{}},
    network:{state:'Mobile data',attributes:{}},
    inventory:{state:'ok',attributes:{list:['Simple',{service:'Web',domain:'example.org'},{}]}}
  };
  const scene = resolveTopology(config,states);
  assert.equal(scene.homes[0].externalIp,'observed address');
  assert.equal(scene.mobiles[0].detail,'tracker');
  assert.deepEqual(scene.mobiles[0].labels,['Mobile data']);
  const services = scene.servers[0].children[0].children;
  assert.deepEqual(services.slice(-2).map(n => [n.name,n.labels]),[['Simple',[]],['Web',['example.org']]]);
  for (const state of ['home','unknown','unavailable','other']) {
    assert.deepEqual(resolveTopology(config,{tracker:{state,attributes:{}}}).mobiles,[]);
  }
  assert.equal(resolveTopology(config,{}).servers[0].children[0].children.length,services.length-2);
});
