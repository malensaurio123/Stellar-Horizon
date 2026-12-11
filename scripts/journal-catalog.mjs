const ID='horizonte-estelar';
/* Actualización de diarios oficiales */
export function journalChanges(doc, entry){
 const previous=new Map((entry.previous?.pages??[]).map(p=>[p._id,p]));
 const updates=[],creates=[];
 for(const next of entry.document.pages){
  const current=doc.pages.get(next._id), old=previous.get(next._id);
  if(!current){creates.push(next);continue;}
  if(!old||current.text?.content===next.text.content)continue;
  if(current.text?.content===old.text.content&&current.name===old.name)
   updates.push({_id:next._id,name:next.name,'text.content':next.text.content,'text.format':next.text.format});
 }
 return {updates,creates};
}
export async function migrateJournalCatalog(file='journal-catalog-100w.json'){
 if(!game.user?.isGM)throw Error('Permiso insuficiente.');
 if(!/^journal-(catalog-100w|combat-100x)\.json$/.test(file))throw Error('Catálogo inválido.');
 const response=await fetch(`systems/${ID}/data/${file}`,{cache:'no-cache'});
 if(!response.ok)throw Error(`Diarios: HTTP ${response.status}`);
 const entries=await response.json();
 for(const name of ['manual','registros','trabajos']){
  const pack=game.packs.get(`${ID}.${name}`);
  if(!pack)throw Error(`Compendio no disponible: ${name}`);
  const locked=pack.locked;
  try{
   if(locked)await pack.configure({locked:false});
   for(const entry of entries.filter(x=>x.pack===name)){
    const doc=await pack.getDocument(entry.document._id);
    if(!doc){await pack.documentClass.createDocuments([entry.document],{pack:pack.collection,keepId:true,keepEmbeddedIds:true});continue;}
    const {updates,creates}=journalChanges(doc,entry);
    if(updates.length)await doc.updateEmbeddedDocuments('JournalEntryPage',updates);
    if(creates.length)await doc.createEmbeddedDocuments('JournalEntryPage',creates,{keepId:true});
   }
  }finally{if(locked)await pack.configure({locked:true});}
 }
}
