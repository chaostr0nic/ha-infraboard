import { parseConfig, type Building } from './building.js';
import { parseTopology, type Topology } from './topology.js';
import { fail, list, object, optional, text, unique } from './shared.js';

export type View = { layout:'building'; config:Building; icon?:string } | { layout:'topology'; config:Topology; icon?:string };
export const defaultColors = {lan:'#3788d8', poe:'#facc15', wlan:'#8995a5', wan:'#d97706', online:'#42e58b', offline:'#ff6363'};
export interface CardConfig {
  views: View[]; defaultView: string; tabs: boolean; colors: Partial<typeof defaultColors>; internetLabel: string;
  animations:boolean; language?:string;
}
export function parseCard(input: unknown): CardConfig {
  const c = object(input,'config');
  const raw=list(c.views,'views').map((v,i)=>object(v,`views[${i}]`));
  const buildings=new Map<string,Building>();
  for (const v of raw) if (v.layout!=='topology') {
    const config=parseConfig({views:[v]});
    buildings.set(config.id,config);
  }
  const views = raw.map((v): View => {
    const icon = optional(v.icon,'view.icon');
    if (v.layout === 'topology') return {layout:'topology',config:parseTopology(v,buildings),icon};
    return {layout:'building',config:buildings.get(text(v.id,'view.id'))!,icon};
  });
  if (!views.length) fail('views','expected at least one view');
  const ids = unique(views.map(v => v.config.id),'views');
  const appearance = object(c.appearance ?? {},'appearance');
  const defaultView = optional(appearance.default_view,'default_view') ?? views[0].config.id;
  if (!ids.has(defaultView)) fail('default_view','unknown view ID');
  const tabs = appearance.tabs === undefined ? true : appearance.tabs;
  if (typeof tabs !== 'boolean') fail('appearance.tabs','expected a boolean');
  const palette = object(appearance.colors ?? {},'appearance.colors');
  const colors: Partial<typeof defaultColors> = {};
  for (const key of Object.keys(defaultColors) as (keyof typeof defaultColors)[]) {
    const color = optional(palette[key],`colors.${key}`);
    if (color && !/^#[0-9a-f]{6}$/i.test(color)) fail(`colors.${key}`,'expected #RRGGBB');
    if (color) colors[key] = color;
  }
  const animations = appearance.animations === undefined ? true : appearance.animations;
  if (typeof animations !== 'boolean') fail('appearance.animations','expected a boolean');
  return {views, defaultView, tabs, colors, animations, language:optional(appearance.language,'language'),
    internetLabel:optional(appearance.internet_label,'internet_label') ?? 'Internet'};
}
