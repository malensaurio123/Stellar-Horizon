import {materialQuantity} from './materials.mjs?v=064';
import {preserveBookSource} from './book-source.mjs';
/* --- Almacenamiento --- */
const str=v=>String(v??'').trim();
const num=(v)=>Number.isFinite(Number(v))?Math.max(0,Number(v)):0;
const round=v=>Math.round(v*1000)/1000;
export const storageId=i=>str(i?.system?.details?.containerId);
const idOf=i=>i?.id??i?._id;
const list=a=>Array.from(a?.items??[]);
const find=(a,id)=>list(a).find(i=>idOf(i)===id);
export function dimensions(i){const d=i?.system?.details?.storageDimensions??{};return {volume:num(d.volume),length:num(d.length),width:num(d.width),height:num(d.height)};}
export function containerData(i){const s=i?.system??{},p=s.details?.containerProfile??{},old=s.details?.propiedades??{},use=str(old.Uso??s.description);const pot=/6 frascos/i.test(use),weapon=/una arma/i.test(use);return {capacity:num(p.capacity??old['Volumen L']),maxMass:num(p.maxMass),maxUnits:num(p.maxUnits??(pot?6:weapon?1:0)),length:num(p.length),width:num(p.width),height:num(p.height),protection:num(p.protection??use.match(/\+(\d+) protección/i)?.[1]),access:p.access??(/acceso rápido/i.test(use)?'quick':'normal'),allowed:p.allowed??(pot?'consumable':weapon?'weapon':'any'),compartments:p.compartments??(pot?'6 frascos':''),resistance:p.resistance??'',storage:p.storage??(/refrigerado/i.test(i?.name??'')?use:''),requirements:p.requirements??'',broken:Number(s.durability?.max??0)>0&&Number(s.durability?.value??0)<=0};}
export function carried(item,actor=item?.parent){let i=item;const seen=new Set();while(i&&storageId(i)){const id=storageId(i);if(seen.has(id))return false;seen.add(id);i=find(actor,id);if(i?.type!=='container')return false;}return !!i?.system?.equipped;}
export function children(actor,id){return list(actor).filter(i=>storageId(i)===id);}
export function subtreeMass(actor,i,seen=new Set()){const id=idOf(i);if(seen.has(id))return 0;seen.add(id);return num(i.system.weight)*num(i.system.quantity)+children(actor,id).reduce((n,c)=>n+subtreeMass(actor,c,seen),0);}
export function containerSummary(actor,i){const p=containerData(i),items=children(actor,idOf(i)),volume=round(items.reduce((n,c)=>n+dimensions(c).volume*num(c.system.quantity),0)),mass=round(items.reduce((n,c)=>n+subtreeMass(actor,c),0)),units=items.reduce((n,c)=>n+num(c.system.quantity),0);return {...p,accessLabel:({quick:"Rápido",normal:"Normal",closed:"Cerrado / lento"})[p.access]??p.access,allowedLabel:({any:"Cualquier objeto físico",consumable:"Consumibles",weapon:"Armas",material:"Materiales",component:"Componentes",equipment:"Equipamiento",tool:"Herramientas",armor:"Armaduras",cartridge:"Cartuchos",ammunition:"Municiones",container:"Contenedores"})[p.allowed]??p.allowed,id:idOf(i),name:i.name,carried:carried(i,actor),volume,mass,units,pct:p.capacity?Math.min(100,volume/p.capacity*100):0,over:volume>p.capacity||p.maxMass>0&&mass>p.maxMass||p.maxUnits>0&&units>p.maxUnits,items:items.map(c=>({id:idOf(c),name:c.name,img:c.img,quantity:c.system.quantity,volume:round(dimensions(c).volume*num(c.system.quantity)),mass:round(subtreeMass(actor,c)),container:c.type==='container'}))};}
export function containerProtection(item,actor=item?.parent){let i=item;const seen=new Set();let protection=0;while(storageId(i)){const id=storageId(i);if(seen.has(id))break;seen.add(id);i=find(actor,id);if(i?.type!=='container')break;const p=containerData(i);if(!p.broken)protection=Math.max(protection,p.protection);}return protection;}
export function storagePath(actor,item){const names=[],seen=new Set();let i=item;while(storageId(i)){const id=storageId(i);if(seen.has(id)){names.unshift('Ciclo inválido');break;}seen.add(id);i=find(actor,id);if(!i){names.unshift('Contenedor no encontrado');break;}names.unshift(i.name);}return names.join(' / ');}
const positive=(v,label,integer=false)=>{if(v===''||v==null||!Number.isFinite(Number(v))||Number(v)<0||(integer&&!Number.isSafeInteger(Number(v))))throw Error('Valor inválido: '+label);return Number(v);};
export function readDimensions(f){return Object.fromEntries(['volume','length','width','height'].map(k=>[k,positive(f[k],k)]));}
export function readContainer(f){if(!['any','consumable','weapon','material','component','equipment','tool','armor','cartridge','ammunition','container'].includes(f.allowed)||!['quick','normal','closed'].includes(f.access))throw Error('Selección inválida.');return {...Object.fromEntries(['capacity','maxMass','maxUnits','length','width','height','protection'].map(k=>[k,positive(f[k],k,['maxUnits','protection'].includes(k))])),access:f.access,allowed:f.allowed,compartments:str(f.compartments),resistance:str(f.resistance),storage:str(f.storage),requirements:str(f.requirements)};}
function validateContent(actor,container){const p=containerData(container),c=containerSummary(actor,container);if(c.items.length&&!container.system.physical)throw Error('Un contenedor con contenido debe ser físico.');if(c.items.length&&num(container.system.quantity)!==1)throw Error('Un contenedor con contenido debe ser una unidad individual.');if(c.over)throw Error('El contenido supera la capacidad, masa o número de unidades de '+container.name+'.');for(const i of children(actor,idOf(container))){const d=dimensions(i);if(p.allowed!=='any'&&p.allowed!==i.type)throw Error('Objeto no compatible con '+container.name+'.');if(!d.volume)throw Error('Indica el volumen por unidad de '+i.name+'.');const limits=[p.length,p.width,p.height];if(limits.some(Boolean)){const size=[d.length,d.width,d.height];if(size.some(v=>!v))throw Error('Indica las tres dimensiones exteriores de '+i.name+'.');if(limits.every(Boolean)){size.sort((a,b)=>a-b);limits.sort((a,b)=>a-b);}if(limits.some((v,j)=>v&&size[j]>v))throw Error(i.name+' no cabe por sus dimensiones en '+container.name+'.');}}}
export function validateStorageChange(actor,item,changes={}){if(!actor?.items)return;const original=list(actor),data=original.map(i=>({id:idOf(i),type:i.type,name:i.name,system:JSON.parse(JSON.stringify(i.system.toObject?.()??i.system))}));const copy={items:data},i=find(copy,idOf(item));if(!i)return;for(const [path,v] of Object.entries(changes)){if(!path.startsWith('system.'))continue;let o=i;const keys=path.split('.');for(const k of keys.slice(0,-1))o=o[k]??={};o[keys.at(-1)]=v;}if(storageId(i)){if(i.system.equipped)throw Error('Retira el objeto del contenedor antes de equiparlo.');if(!i.system.physical)throw Error('Solo se guardan objetos físicos.');let next=i,seen=new Set([idOf(i)]);while(storageId(next)){const id=storageId(next);if(seen.has(id))throw Error('No puedes crear un ciclo de contenedores.');seen.add(id);next=find(copy,id);if(next?.type!=='container'||!next.system.physical)throw Error('El contenedor no existe.');if(num(next.system.quantity)!==1)throw Error('El contenedor debe ser una unidad individual.');}}
 const ids=new Set(i.type==='container'?[idOf(i)]:[]);for(const [a,start] of [[actor,item],[copy,i]]){let n=start,seen=new Set();while(storageId(n)&&!seen.has(storageId(n))){const id=storageId(n);seen.add(id);ids.add(id);n=find(a,id);}}for(const id of ids){const c=find(copy,id);if(c)validateContent(copy,c);}}
export function moveChanges(actor,item,destination,dim=dimensions(item)){if(!item?.system?.physical)throw Error('Solo se guardan objetos físicos.');if(item.system.details?.reserved||item.system.details?.ownerReservation)throw Error('El objeto está reservado.');const dest=str(destination);if(dest){const c=find(actor,dest);if(c?.type!=='container'||containerData(c).broken)throw Error('Selecciona un contenedor operativo.');if(num(c.system.quantity)!==1)throw Error('El contenedor debe tener cantidad 1.');}const changes={'system.details.containerId':dest,'system.details.storageDimensions':dim};if(dest!==storageId(item)){changes['system.details.equippedSlot']='';changes['system.equipped']=!dest&&carried(item,actor);}validateStorageChange(actor,item,changes);return changes;}
export function registerContainerGuards(Hooks){Hooks.on('preDeleteItem',i=>{if(i.type==='container'&&children(i.parent,idOf(i)).length){ui.notifications.warn('Vacía el contenedor antes de eliminarlo.');return false;}});Hooks.on('preUpdateItem',(i,changes)=>{const a=i.parent;const flat=foundry.utils.flattenObject(changes);if(!a?.items){try{if(i.type==='container'){const raw=i.system.toObject?.()??i.system;const merged=foundry.utils.mergeObject({system:clone(raw)},foundry.utils.expandObject(flat),{inplace:false});validateInitialChanges(i,{'system':merged.system,'system.details':merged.system.details,'system.quantity':merged.system.quantity,'system.physical':merged.system.physical,'system.durability':merged.system.durability});}}catch(e){ui.notifications.warn(e.message);return false;}return;}if(!storageId(i)&&i.type!=='container'&&!flat['system.details.containerId'])return;const relevant=Object.keys(flat).some(k=>/^system\.(quantity|weight|physical|equipped|details\.(containerId|containerProfile|storageDimensions))/.test(k));if(!relevant)return;try{const raw=i.system.toObject?.()??i.system;const merged=foundry.utils.mergeObject({system:JSON.parse(JSON.stringify(raw))},foundry.utils.expandObject(flat),{inplace:false});validateStorageChange(a,i,{'system.quantity':merged.system.quantity,'system.weight':merged.system.weight,'system.physical':merged.system.physical,'system.equipped':merged.system.equipped,'system.details':merged.system.details});}catch(e){ui.notifications.warn(e.message);return false;}});}

/* --- Referencias --- */
const clone=v=>JSON.parse(JSON.stringify(v));
export const initialContents=i=>i?.system?.details?.initialContents??[];
export function storageSnapshot(item,quantity,dim){
 if(item.parent?.documentName==='Actor')throw Error('No se copian existencias de otro actor.');
 if(!item.system?.physical)throw Error('Solo se guardan objetos físicos.');
 const q=item.type==='material'?materialQuantity(item,quantity):positive(quantity,'cantidad',true);if(!q||q>1000000)throw Error('Cantidad fuera de rango.');
 const source=clone(item.toObject?.()??item);for(const key of ['_id','id','folder','ownership','pack','sort','_stats'])delete source[key];
 source.system={...source.system,quantity:q,equipped:false,details:{...source.system.details,containerId:'',equippedSlot:'',storageDimensions:dim}};
 return preserveBookSource(source,item);
}
/* --- Identificadores --- */
function expandInitial(root,entries,makeId,parentId='',depth=0){
 if(depth>16)throw Error('Demasiados niveles de almacenamiento.');
 const source=clone(root.toObject?.()??root),id=makeId();
 for(const key of ['id','folder','ownership','pack','sort','_stats'])delete source[key];
 source._id=id;source.system={...source.system,equipped:false,details:{...source.system.details,containerId:parentId,equippedSlot:''}};
 delete source.system.details.initialContents;
 if(source.type==='material')materialQuantity(source,source.system.quantity);
 if(!source.system.physical||source.type!=='material'&&(!Number.isSafeInteger(Number(source.system.quantity))||Number(source.system.quantity)<1))throw Error('Cantidad u objeto físico inválido.');
 if(entries.length&&(source.type!=='container'||Number(source.system.quantity)!==1))throw Error('El contenedor con contenido debe ser una unidad individual.');
 return [source,...entries.flatMap(entry=>expandInitial(entry,initialContents(entry),makeId,id,depth+1))];
}
export function initialPlan(root,entries=initialContents(root),makeId){
 let n=0;const sources=expandInitial(root,entries,makeId??(()=>`initial-${++n}`));const actor={items:sources};
 for(const c of sources.filter(x=>x.type==='container'))validateContent(actor,c);
 return sources;
}
export function initialSummary(root){
 /* --- Contenedores vacíos --- */
 const entries=initialContents(root);if(!entries.length)return containerSummary(null,root);
 let n=0;const sources=expandInitial(root,entries,()=>`preview-${++n}`),summary=containerSummary({items:sources},sources[0]);
 return {...summary,items:summary.items.map((x,index)=>({...x,index}))};
}
export function validateInitialChanges(item,changes){
 if(item.type!=='container'||item.parent?.documentName==='Actor')return;
 const raw=clone(item.toObject?.()??item);for(const [path,v] of Object.entries(changes)){if(!path.startsWith('system.'))continue;let o=raw;const keys=path.split('.');for(const k of keys.slice(0,-1))o=o[k]??={};o[keys.at(-1)]=v;}
 if(initialContents(raw).length)initialPlan(raw);
}
export async function createFilledContainer(actor,source,destination='',makeId=()=>foundry.utils.randomID()){
 const sources=initialPlan(source,initialContents(source),makeId),root=sources[0];
 root.system.details.containerId=destination;root.system.equipped=destination?false:!!source.system.equipped;root.system.details.equippedSlot=destination?'':source.system.details?.equippedSlot??'';
 if(actor.type==='real'&&sources.some(i=>['armor','cartridge'].includes(i.type)))throw Error('El contenido incluye equipamiento exclusivo del avatar.');
 if(destination){const all={items:[...list(actor),...sources]};validateStorageChange(all,root,{'system.details.containerId':destination});if(containerData(find(actor,destination)).broken)throw Error('Contenedor roto.');}
 const created=await actor.createEmbeddedDocuments('Item',sources,{keepId:true});
 if(created.length!==sources.length||sources.some(s=>!created.some(i=>idOf(i)===s._id)))throw Error('No se pudo crear el conjunto completo de objetos. Revisa el inventario.');
 return created.find(i=>idOf(i)===root._id);
}
