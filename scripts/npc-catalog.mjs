const ID='horizonte-estelar';
const generic='icons/svg/mystery-man.svg';

/* Actualización de personajes y contactos */
export async function migrateNpcCatalog(pack, records){
 if(!pack)throw Error('Compendio de personajes no encontrado.');
 const existing=new Map((await pack.getDocuments()).map(d=>[d.id,d]));
 const pending=records.filter(d=>!existing.has(d._id));
 const updates=[];
 for(const entry of records){
  const doc=existing.get(entry._id);if(!doc)continue;
  const patch={_id:entry._id};
  if(doc.img===generic)patch.img=entry.img;
  if(doc.prototypeToken?.texture?.src===generic)patch['prototypeToken.texture.src']=entry.img;
  if(!doc.system?.details?.npcProfile||!Object.keys(doc.system.details.npcProfile).length){
   patch['system.details.npcProfile']=entry.system.details.npcProfile;
   if(!doc.system?.species)patch['system.species']=entry.system.species;
   if(!doc.system?.job)patch['system.job']=entry.system.job;
  }
  if(Object.keys(patch).length>1)updates.push(patch);
 }
 if(!pending.length&&!updates.length)return {added:0,updated:0};
 const locked=pack.locked;
 try{
  if(locked)await pack.configure({locked:false});
  for(let i=0;i<pending.length;i+=20)await pack.documentClass.createDocuments(pending.slice(i,i+20),{pack:pack.collection,keepId:true,keepEmbeddedIds:true});
  for(let i=0;i<updates.length;i+=20)await pack.documentClass.updateDocuments(updates.slice(i,i+20),{pack:pack.collection});
  const index=await pack.getIndex();
  if(records.some(d=>!index.has(d._id)))throw Error('Faltan personajes del catálogo.');
  return {added:pending.length,updated:updates.length};
 }finally{if(locked)await pack.configure({locked:true});}
}
export async function updateNpcCatalog(){
 const response=await fetch(`systems/${ID}/data/ejemplos.json`,{cache:'no-cache'});
 if(!response.ok)throw Error(`Personajes: HTTP ${response.status}`);
 return migrateNpcCatalog(game.packs.get(`${ID}.ejemplos`),await response.json());
}
