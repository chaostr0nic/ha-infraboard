import {statusOf,type Status} from './values.js';

type Container={name:string;status?:Status;online?:boolean;running?:boolean};
interface Stack<T> {name:string;count:string;status:Status;members:T[]}
const compare=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'});

// Called once per host. Only the displayed names change; IDs and targets stay intact.
export function dockerGroups<T extends Container>(containers:T[]):(T|Stack<T>)[]{
  const prefixes=new Map<string,T[]>(),result:(T|Stack<T>)[]=[];
  for(const item of containers){
    const prefix=/^([^-_]+)[-_].+/.exec(item.name)?.[1];
    if(!prefix){result.push(item);continue;}
    const list=prefixes.get(prefix)??[];
    list.push(item);prefixes.set(prefix,list);
  }
  for(const [name,list] of prefixes){
    if(list.length<2){result.push(list[0]);continue;}
    const states=list.map(item=>item.status??statusOf(item.online));
    const status=states.every(s=>s==='offline')?'offline':
      states.includes('warning')||states.includes('offline')&&states.includes('online')?'warning':
      states.includes('unknown')?'unknown':'online';
    const members=list.map(item=>({...item,name:item.name.slice(name.length+1)}));
    members.sort((a,b)=>compare.compare(a.name,b.name));
    const running=list.filter(c=>c.running??c.online??(c.status==='online')).length;
    const count=`${states.includes('unknown')?'?':running}/${list.length}`;
    result.push({name,count,status,members});
  }
  return result.sort((a,b)=>compare.compare(a.name,b.name));
}
