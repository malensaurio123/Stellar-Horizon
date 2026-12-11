const ID = 'horizonte-estelar';

/* --- Configuración del sistema --- */
export const defaults = Object.freeze({damageAuthority:'gm',targetPriority:'target',autoAffinity:true,autoDamageRoll:true,compactChat:false,autoCatalogUpdates:true});
export function setting(key){
 if(!Object.hasOwn(defaults,key))throw Error('Unknown system setting');
 try{return globalThis.game?.settings?.get(ID,key)??defaults[key];}catch{return defaults[key];}
}
export function registerSystemSettings(){
 const add=(key,scope,type,choices)=>game.settings.register(ID,key,{name:`HE.Settings.${key}.Name`,hint:`HE.Settings.${key}.Hint`,scope,config:true,type,default:defaults[key],...(choices?{choices}:{}),onChange:()=>globalThis.Hooks?.callAll('heSettingsChanged')});
 add('damageAuthority','world',String,{gm:'HE.Settings.GM',owner:'HE.Settings.Owner'});
 add('autoAffinity','world',Boolean);
 add('autoDamageRoll','world',Boolean);
 add('autoCatalogUpdates','world',Boolean);
 add('targetPriority','client',String,{target:'HE.Settings.Target',controlled:'HE.Settings.Controlled'});
 add('compactChat','client',Boolean);
}
export function mayResolveDamage(user,message){
 if(!user||message?.isContentVisible===false)return false;
 if(user.isGM)return !game.users?.activeGM||game.users.activeGM.id===user.id;
 return setting('damageAuthority')==='owner'&&message?.isOwner===true;
}
