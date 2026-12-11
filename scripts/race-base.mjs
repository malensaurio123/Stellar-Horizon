import {refreshRacialBonuses} from './racial-bonuses.mjs?v=071';
const ID='horizonte-estelar';
const keys=['fue','des','vit','agi','int','car','ast','sue'];
const zero='0 / 0 / 0 / 0 / 0 / 0 / 0 / 0';
/* Bonificadores fundamentales de raza */
export function baseRacePatch(doc,entry){
 if(doc.type!=='race')return null;
 const initial=doc.system?.details?.race?.initial??{};
 if(keys.some(k=>Number(initial[k]??0)!==0))return null;
 const patch={_id:entry.id};
 for(const k of keys)patch[`system.details.race.initial.${k}`]=entry.base[k];
 const next=keys.map(k=>entry.base[k]).join(' / ');
 const description=doc.system?.description??'',fund=doc.system?.details?.propiedades?.Fundamentales??'';
 if(description.includes('**Fundamentales:** '+zero))patch['system.description']=description.replace('**Fundamentales:** '+zero,'**Fundamentales:** '+next);
 if(fund.startsWith(zero))patch['system.details.propiedades.Fundamentales']=fund.replace(zero,next);
 return patch;
}
async function load(file){const r=await fetch(`systems/${ID}/data/${file}.json`,{cache:'no-cache'});if(!r.ok)throw Error(`${file}: HTTP ${r.status}`);return r.json();}
export async function migrateRaceBase(){
 const entries=await load('race-base-100h'),byId=new Map(entries.map(e=>[e.id,e]));
 const pack=game.packs.get(`${ID}.razas`);if(!pack)throw Error('Compendio de razas no disponible');
 const updates=(await pack.getDocuments()).map(d=>byId.has(d.id)?baseRacePatch(d,byId.get(d.id)):null).filter(Boolean);
 if(updates.length){const locked=pack.locked;try{if(locked)await pack.configure({locked:false});await pack.documentClass.updateDocuments(updates,{pack:pack.collection});}finally{if(locked)await pack.configure({locked:true});}}
 const current=new Map((await pack.getDocuments()).map(d=>[d.uuid,d]));
 const actors=[...Array.from(game.actors??[])];for(const scene of game.scenes??[])for(const token of scene.tokens??[])if(!token.actorLink&&token.actor)actors.push(token.actor);
 for(const actor of new Map(actors.filter(a=>a.type==='avatar').map(a=>[a.uuid,a])).values()){
  const race=current.get(actor.system.speciesUuid);if(race)await refreshRacialBonuses(actor,race);
 }
}
/* Manual racial */
export async function migrateRaceManual(){
 const entry=await load('race-manual-100h'),pack=game.packs.get(`${ID}.manual`);if(!pack)throw Error('Manual no disponible');
 const doc=await pack.getDocument(entry.id);if(!doc)return;
 const patches=entry.pages.filter(p=>doc.pages.get(p.id)?.text?.content===p.old).map(p=>({_id:p.id,'text.content':p.content}));
 if(!patches.length)return;
 const locked=pack.locked;try{if(locked)await pack.configure({locked:false});await doc.updateEmbeddedDocuments('JournalEntryPage',patches);}finally{if(locked)await pack.configure({locked:true});}
}
