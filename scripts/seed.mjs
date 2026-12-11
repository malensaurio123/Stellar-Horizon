const ID='horizonte-estelar'; const ROOT=`systems/${ID}/data/`;
let running=null;
async function load(file){if(!/^[a-z][a-z0-9-]*\.json$/.test(file))throw Error('Catálogo inválido.');const response=await fetch(ROOT+file,{cache:'no-cache'});if(!response.ok)throw Error(`${file}: HTTP ${response.status}`);return response.json();}
export function seed(options={}){if(!game.user.isGM)return Promise.reject(Error('Solo el director puede inicializar compendios.'));if(running)return running;running=populate(options).finally(()=>{running=null;});return running;}
async function populate({worldFallback=false}={}){
 const index=await load('index.json');const results=[];
 for(const meta of index){
  let pack=game.packs.get(`${ID}.${meta.name}`);
  const fallbackName=`he-${meta.name}`;
  if(worldFallback){pack=game.packs.get(`world.${fallbackName}`);if(!pack)try{pack=await (foundry.documents.collections?.CompendiumCollection ?? globalThis.CompendiumCollection).createCompendium({label:`HE · ${meta.label}`,name:fallbackName,type:meta.type});}catch(error){results.push({pack:meta.name,error:String(error)});continue;}}
  if(!pack){results.push({pack:meta.name,error:'Compendio no encontrado; comprobar system.json y reiniciar Foundry.'});continue;}
  let relock=false;
  try{
   const docs=await load(`${meta.name}.json`);
   if(meta.secret)await pack.configure({ownership:{PLAYER:'NONE',TRUSTED:'NONE',ASSISTANT:'NONE',GAMEMASTER:'OWNER'}});
   const existing=await pack.getIndex();const pending=docs.filter(d=>!existing.has(d._id));
   if(pending.length){await pack.configure({locked:false});relock=true;
    for(let i=0;i<pending.length;i+=20){const batch=pending.slice(i,i+20);const cls=pack.documentClass??CONFIG[meta.type].documentClass;await cls.createDocuments(batch,{pack:pack.collection,keepId:true,keepEmbeddedIds:true});}
   }
   const verified=await pack.getIndex();const missing=docs.filter(d=>!verified.has(d._id));
   if(missing.length)throw Error(`${missing.length} documentos no encontrados después de importar.`);
   results.push({pack:meta.name,expected:docs.length,added:pending.length,actual:verified.size});
  }catch(error){console.error('Horizonte Estelar |',meta.name,error);results.push({pack:meta.name,error:String(error)});}
  finally{if(relock)try{await pack.configure({locked:true});}catch(e){console.error('No se pudo volver a bloquear',meta.name,e);}}
 }
 console.table(results);const failures=results.filter(r=>r.error);if(failures.length)ui.notifications.warn(`Horizonte Estelar: ${failures.length} paquetes requieren revisión. Consulta F12 y game.horizonteEstelar.seed().`);else ui.notifications.info(`Horizonte Estelar: ${results.length} compendios listos.`);
 if(!worldFallback&&!failures.length)await game.settings.set(ID,'seedVersion',game.system.version);
 return results;
}
