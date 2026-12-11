const ID='horizonte-estelar';

/* Actualización del compendio de robots */
export async function migrateRobotCatalog(pack, records, legacy={}){
 if(!pack)throw Error('Compendio de robots no encontrado.');
 const existing=new Map((await pack.getDocuments()).map(d=>[d.id,d]));
 const pending=records.filter(d=>!existing.has(d._id));
 const updates=[];
 for(const entry of records){
  const doc=existing.get(entry._id);if(!doc)continue;
  const old=new Set(['icons/svg/mystery-man.svg',...(legacy[entry._id]??[])]);
  const patch={_id:entry._id};
  if(old.has(doc.img)&&doc.img!==entry.img)patch.img=entry.img;
  if(old.has(doc.prototypeToken?.texture?.src)&&doc.prototypeToken?.texture?.src!==entry.prototypeToken.texture.src)patch['prototypeToken.texture.src']=entry.prototypeToken.texture.src;
  if(Object.keys(patch).length>1)updates.push(patch);
 }
 if(!pending.length&&!updates.length)return {added:0,updated:0};
 const locked=pack.locked;
 try{
  if(locked)await pack.configure({locked:false});
  for(let i=0;i<pending.length;i+=20)await pack.documentClass.createDocuments(pending.slice(i,i+20),{pack:pack.collection,keepId:true,keepEmbeddedIds:true});
  for(let i=0;i<updates.length;i+=20)await pack.documentClass.updateDocuments(updates.slice(i,i+20),{pack:pack.collection});
  const index=await pack.getIndex();
  if(records.some(d=>!index.has(d._id)))throw Error('Faltan robots del catálogo.');
  return {added:pending.length,updated:updates.length};
 }finally{if(locked)await pack.configure({locked:true});}
}
export async function updateRobotCatalog(){
 const load=async name=>{const r=await fetch(`systems/${ID}/data/${name}`,{cache:'no-cache'});if(!r.ok)throw Error(`${name}: HTTP ${r.status}`);return r.json();};
 const [records,legacy]=await Promise.all([load('robots.json'),load('robot-legacy-art.json')]);
 return migrateRobotCatalog(game.packs.get(`${ID}.robots`),records,legacy);
}
