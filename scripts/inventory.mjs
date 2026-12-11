import {preserveBookSource} from './book-source.mjs';
export const INVENTORY_CATEGORIES=Object.freeze({weapon:'Armas',armor:'Armaduras',equipment:'Equipamiento',tool:'Herramientas',container:'Contenedores',consumable:'Consumibles',ammunition:'Municiones',cartridge:'Cartuchos cinéticos',material:'Materiales',component:'Componentes',modification:'Modificaciones',book:'Libros y manuales',generic:'Otros objetos',recipe:'Recetas',blueprint:'Planos',technique:'Técnicas',aptitude:'Aptitudes',race:'Razas',profession:'Profesiones',background:'Trasfondos'});
const nonnegative=n=>Number.isFinite(Number(n))?Math.max(0,Number(n)):0;
export function inventorySummary(items){
 const physical=items.filter(i=>i.physical),groups=new Map();
 let load=0;
 for(const item of physical){
  const key=item.category??'generic';
  if(!groups.has(key))groups.set(key,{key,label:INVENTORY_CATEGORIES[key]??item.type??'Otros objetos',items:[]});
  groups.get(key).items.push(item);
  if(item.carried??item.equipped)load+=nonnegative(item.weight)*nonnegative(item.quantity);
 }
 return {items:physical,groups:[...groups.values()],load};
}
export function inventoryDropSource(item,ownedItems){
 if(!item?.system?.physical)throw Error('Solo puedes incorporar objetos físicos al inventario.');
 const source=item.toObject();
 for(const key of ['_id','folder','ownership','pack'])delete source[key];
 source.sort=Math.max(0,...Array.from(ownedItems??[],i=>nonnegative(i.sort)))+100000;
 source.system={...source.system,equipped:false,details:{...source.system.details,equippedSlot:'',containerId:''}};
 if(source.type==='weapon'&&item.uuid){source.flags??={};source.flags['stellar-horizon']={...source.flags['stellar-horizon'],combatSource:item.uuid};}
 return preserveBookSource(source,item);
}
