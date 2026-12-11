import {storageId} from './containers.mjs?v=064';
export const COMBAT_ITEM_TYPES=Object.freeze({weapon:'Nueva arma',armor:'Nueva protección',technique:'Nueva técnica'});
export function checkCombatType(type){if(!Object.hasOwn(COMBAT_ITEM_TYPES,type))throw Error('Sección de combate desconocida.');}
export function ownItem(actor,item){return !!item&&(item.parent===actor||!!(actor.uuid&&item.parent?.uuid===actor.uuid));}
function provenance(item){return [item.getFlag?.('stellar-horizon','combatSource'),item.getFlag?.('core','sourceId'),item._stats?.compendiumSource,item._stats?.duplicateSource,item._source?._stats?.compendiumSource,item._source?._stats?.duplicateSource].filter(Boolean);}
export function findCombatItem(actor,item){
 if(ownItem(actor,item))return actor.items.get(item.id)??item;
 return item.uuid?Array.from(actor.items).find(i=>i.type===item.type&&provenance(i).includes(item.uuid)):undefined;
}
export async function addCombatItem(actor,type,item=null){
 checkCombatType(type);
 if(!actor.isOwner||actor.type!=='avatar')throw Error('No tienes permiso para modificar este avatar.');
 if(item&&(item.documentName!=='Item'||item.type!==type))throw Error('Este objeto no corresponde a esta sección.');
 const equip=type!=='technique';
 const existing=item?findCombatItem(actor,item):null;
 if(existing){if(equip&&storageId(existing))throw Error('Retira el objeto del contenedor antes de equiparlo.');if(equip&&!existing.system.equipped)await existing.update({'system.equipped':true});return existing;}
 let source;
 if(item){
  source=item.toObject();
  for(const k of ['_id','_stats','folder','ownership','sort','pack'])delete source[k];
  source.flags??={};source.flags['stellar-horizon']={...source.flags['stellar-horizon'],combatSource:item.uuid};
  // No heredar el estado de identidad de otro actor.
  for(const k of ['identityKind','identitySource','linkedIdentity'])delete source.flags['stellar-horizon'][k];
 }else source={name:COMBAT_ITEM_TYPES[type],type,system:{description:'',notes:'',quantity:1,details:{}}};
 source.system={...source.system,physical:equip,equipped:equip};
 const [created]=await actor.createEmbeddedDocuments('Item',[source]);
 if(!created)throw Error('Foundry no creó el objeto.');
 return created;
}

// Eliminar únicamente el Item integrado en este avatar, nunca su origen.
export async function removeCombatItem(actor,id,type){
 checkCombatType(type);
 if(!actor.isOwner||actor.type!=='avatar')throw Error('No tienes permiso para modificar este avatar.');
 const item=actor.items.get(id);
 if(!ownItem(actor,item)||item.type!==type)throw Error('El objeto ya no existe o no corresponde a esta sección.');
 return actor.deleteEmbeddedDocuments('Item',[item.id]);
}
