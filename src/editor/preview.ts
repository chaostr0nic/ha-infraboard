// HA mounts the editor and preview in separate shadow trees of one edit dialog.
export interface Selection { view:string; target:string; metric?:string; table?:boolean }
type Listener = (selection?:Selection)=>void;
interface Bridge {
  editor?: (selection:Selection)=>void;
  selection?:Selection;
  listeners:Set<Listener>;
}
const dialogs=new WeakMap<Element,Bridge>();

function bridge(node:Element) {
  let current:Node|null=node;
  while (current) {
    if (current instanceof Element && current.localName==='hui-dialog-edit-card') {
      let channel=dialogs.get(current);
      if (!channel) {
        channel={listeners:new Set()};
        dialogs.set(current,channel);
      }
      return channel;
    }
    current=current instanceof ShadowRoot ? current.host : current.parentNode;
  }
}

export function attachEditor(node:Element,open:(selection:Selection)=>void) {
  const channel=bridge(node);
  if (!channel) return;
  channel.editor=open;
  function publish(selection?:Selection) {
    if (!channel || channel.editor!==open) return;
    channel.selection=selection;
    for (const listener of channel.listeners) listener(selection);
  }
  return {publish,disconnect(){
    if (channel?.editor===open) {
      publish();
      delete channel.editor;
    }
  }};
}

export function attachPreview(node:Element,listener:Listener) {
  const channel=bridge(node);
  if (!channel) return;
  channel.listeners.add(listener);
  listener(channel.selection);
  return {open(selection:Selection){channel.editor?.(selection);},
    navigate(view:string,table:boolean){
      channel.editor?.({view,table,target:''});
    },
    disconnect(){channel.listeners.delete(listener);}};
}
