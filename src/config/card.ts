import { parseConfig, type Building } from './building.js';
import { parseTopology, type Topology } from './topology.js';
import { fail, list, object, optional, unique } from './shared.js';

export type View = { layout:'building'; config:Building; icon?:string } | { layout:'topology'; config:Topology; icon?:string };
export interface CardConfig { views: View[]; defaultView: string; tabs: boolean }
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
  return {views, defaultView, tabs};
}
