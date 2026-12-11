const ID='horizonte-estelar';
const folderId=f=>typeof f==='string'?f:f?.id??f?._id;

/* Carpeta de pruebas anterior */
export async function removeLegacyTestFolder(packs,folders){
 const all=Array.from(folders?.values?.()??[]), available=Array.from(packs?.values?.()??[]);
 const removed=[];
 for(const f of all){
  if(f.name!=='Pruebas'||f.type!=='Compendium')continue;
  const parent=all.find(p=>p.id===folderId(f.folder??f._source?.folder));
  if(parent?.name!=='Horizonte Estelar'||parent.type!=='Compendium')continue;
  if(all.some(p=>folderId(p.folder??p._source?.folder)===f.id))continue;
  if(available.some(p=>folderId(p.folder??p.metadata?.folder)===f.id))continue;
  await f.delete({deleteSubfolders:false,deleteContents:false});removed.push(f.id);
 }
 return removed;
}

/* Imágenes del catálogo */
export function portraitChanges(doc,entry){
 const patch={_id:entry.id};
 const old=Array.isArray(entry.old)?entry.old:[entry.old];
 if(old.includes(doc.img))patch.img=entry.img;
 if(entry.token&&old.includes(doc.prototypeToken?.texture?.src))patch['prototypeToken.texture.src']=entry.img;
 return Object.keys(patch).length>1?patch:null;
}
export async function migrateCatalogArt(file='catalog-art-069.json'){
 if(!game.user?.isGM)throw Error('Permiso insuficiente.');
 if(!/^catalog-art-[0-9]+[a-z]?\.json$/.test(file))throw Error('Catálogo inválido.');
 const response=await fetch(`systems/${ID}/data/${file}`,{cache:'no-cache'});
 if(!response.ok)throw Error(`Catálogo de imágenes: HTTP ${response.status}`);
 const changes=await response.json();
 for(const [name,entries] of Object.entries(changes)){
  const pack=game.packs.get(`${ID}.${name}`);if(!pack)continue;
  const byId=new Map(entries.map(e=>[e.id,e]));
  const docs=await pack.getDocuments();
  const updates=docs.map(d=>byId.has(d.id)?portraitChanges(d,byId.get(d.id)):null).filter(Boolean);
  if(!updates.length)continue;
  const locked=pack.locked;
  try{
   if(locked)await pack.configure({locked:false});
   for(let i=0;i<updates.length;i+=20)await pack.documentClass.updateDocuments(updates.slice(i,i+20),{pack:pack.collection});
  }finally{if(locked)await pack.configure({locked:true});}
 }
}
