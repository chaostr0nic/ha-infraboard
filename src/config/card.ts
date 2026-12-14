import { parseConfig, type Building } from './building.js';
import { parseTopology, type Topology } from './topology.js';
import { fail, list, object, optional, unique } from './shared.js';

export type View = { layout:'building'; config:Building; icon?:string } | { layout:'topology'; config:Topology; icon?:string };
export const defaultColors = {lan:'#3788d8', poe:'#facc15', wlan:'#8995a5', wan:'#d97706', online:'#22a06b', offline:'#dc4545'};
export interface CardConfig {
  views: View[]; defaultView: string; tabs: boolean; colors: Partial<typeof defaultColors>; internetLabel: string;
  animations:boolean; language?:string;
}
export function parseCard(input: unknown): CardConfig {
  const c = object(input,'config');
  const views = list(c.views,'views').map((raw,i): View => {
    const v = object(raw,`views[${i}]`), icon = optional(v.icon,'view.icon');
    if (v.layout === 'topology') return {layout:'topology',config:parseTopology(v),icon};
    return {layout:'building',config:parseConfig({views:[v]}),icon};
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
