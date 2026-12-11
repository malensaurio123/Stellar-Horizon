import {refreshRacialBonuses} from './racial-bonuses.mjs?v=071';
const ID='horizonte-estelar';

/* Actualización de afinidades raciales */
export function raceCatalogPatch(doc,entry){
 if(doc.type!=='race')return null;
 const patch={_id:entry.id};
 if(entry.name&&doc.name===entry.oldName)patch.name=entry.name;
 if(entry.img&&entry.oldImages.includes(doc.img))patch.img=entry.img;
 const current=doc.system?.details?.race?.initial??{};
 if(Object.entries(entry.previous).every(([key,value])=>Number(current[key]??0)===value)){
  const access=doc.system?.details?.race?.profile?.access??'';
  const codes={psy:'P',ki:'K',per:'R'};
  const compatible=Object.entries(codes).every(([key,code])=>!entry.initial[key]||access.includes(code));
  if(compatible){
   if(Object.entries(entry.initial).some(([key,value])=>Number(current[key]??0)!==value))patch['system.details.race.initial']=entry.initial;
   const desc=doc.system?.description??'',fund=doc.system?.details?.propiedades?.Fundamentales??'';
   const from='0 en cada atributo habilitado.';
   const to=entry.fundamentales.match(/\*\*Especiales:\*\* (.*?) \*\*Acceso:/)?.[1];
   if(to&&desc.includes(from))patch['system.description']=desc.replace(from,to);
   if(to&&fund.includes(from))patch['system.details.propiedades.Fundamentales']=fund.replace(from,to);
  }
 }
 return Object.keys(patch).length>1?patch:null;
}

/* Compendio y avatares vinculados */
export async function migrateRaceCatalog(){
 const response=await fetch(`systems/${ID}/data/race-affinities-100g.json`,{cache:'no-cache'});
 if(!response.ok)throw Error(`Afinidades raciales: HTTP ${response.status}`);
 const entries=await response.json(),byId=new Map(entries.map(e=>[e.id,e]));
 const pack=game.packs.get(`${ID}.razas`);if(!pack)throw Error('Compendio de razas no disponible');
 const docs=await pack.getDocuments(),updates=docs.map(d=>byId.has(d.id)?raceCatalogPatch(d,byId.get(d.id)):null).filter(Boolean);
 if(updates.length){const locked=pack.locked;try{if(locked)await pack.configure({locked:false});await pack.documentClass.updateDocuments(updates,{pack:pack.collection});}finally{if(locked)await pack.configure({locked:true});}}
 const current=new Map((await pack.getDocuments()).filter(d=>byId.has(d.id)).map(d=>[d.uuid,d]));
 const actors=[...Array.from(game.actors??[])];for(const scene of game.scenes??[])for(const token of scene.tokens??[])if(!token.actorLink&&token.actor)actors.push(token.actor);
 for(const actor of new Map(actors.filter(a=>a.type==='avatar').map(a=>[a.uuid,a])).values()){
  const race=current.get(actor.system.speciesUuid);if(!race)continue;
  if(actor.system.species==='Humano virtual'&&race.name==='Humano')await actor.update({'system.species':'Humano'});
  await refreshRacialBonuses(actor,race);
 }
}
