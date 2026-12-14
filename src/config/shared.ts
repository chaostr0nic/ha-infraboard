export interface Source { entity: string; attribute?: string }
export interface Mapping extends Source { online: string[]; offline: string[]; automatic?:boolean; invert?:boolean }

export function trackerId(entity:string) {
  return entity.replace(/^device_tracker\./,'');
}
export function metricLabel(entity:string) {
  const labels:Record<string,string>={cpu_usage:'CPU',memory_usage:'RAM',battery_charge:'Battery',
    temperature:'Temperature',free_space:'Free',clients:'Clients',uptime:'Uptime'};
  const key=Object.keys(labels).find(k=>entity.toLowerCase().includes(k));
  return key ? labels[key] : undefined;
}
export function flag(value:unknown,path:string,fallback=false) {
  if (value===undefined) return fallback;
  if (typeof value!=='boolean') fail(path,'expected a boolean');
  return value;
}

export function fail(path: string, message: string): never { throw new Error(`InfraBoard: ${path}: ${message}`); }
export function object(value: unknown, path: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(path, 'expected a mapping');
  return value as Record<string, unknown>;
}
export function list(value: unknown, path: string): unknown[] {
  if (!Array.isArray(value)) fail(path, 'expected a list');
  return value;
}
export function text(value: unknown, path: string): string {
  if (typeof value !== 'string' || !value.trim()) fail(path, 'expected non-empty text');
  return value;
}
export function optional(value: unknown, path: string) { return value === undefined ? undefined : text(value, path); }
export function displayName(node: Record<string,unknown>, path:string):string {
  const name=node.name;
  if (name == null || (typeof name === 'string' && !name.trim())) return text(node.id,`${path}.id`);
  return text(name,`${path}.name`);
}
export function unique(ids: string[], path: string) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) fail(path, `duplicate ID "${id}"`);
    seen.add(id);
  }
  return seen;
}
export function bindings() {
  const entities = new Set<string>();
  function tracker(input:unknown) {
    const entity=optional(input,'tracker');
    if (entity) {
      if (!/^device_tracker\.[a-z0-9_]+$/.test(entity)) fail('tracker','expected a device_tracker entity ID');
      entities.add(entity);
    }
    return entity;
  }
  function source(value: unknown, path: string): Source {
    const obj = typeof value === 'string' ? { entity: value } : object(value, path);
    const entity = text(obj.entity, `${path}.entity`);
    entities.add(entity);
    return { entity, attribute: optional(obj.attribute, `${path}.attribute`) };
  }
  function mapping(value: unknown, path: string): Mapping | undefined {
    if (value === undefined) return;
    const m = typeof value==='string' ? {entity:value} : object(value, path);
    const states = (key: string) => m[key] === undefined ? [] : list(m[key], `${path}.${key}`).map(s => text(s, `${path}.${key}`));
    const online = states('online'), offline = states('offline');
    if (online.some(s => offline.includes(s))) fail(path, 'online and offline values overlap');
    return { ...source(m, path), online, offline, automatic:m.online===undefined && m.offline===undefined,
      invert:flag(m.invert,`${path}.invert`) };
  }
  return { entities, source, mapping, tracker };
}
