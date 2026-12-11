// Sin modificar atributos adquiridos. Una sola fuente racial por avatar.
import {raceData} from './races.mjs?v=071';
import {ATTR,SPECIAL} from './rules.mjs?v=071';
const codes={psy:'P',ki:'K',per:'R'};
const accessCopy=s=>Object.fromEntries(SPECIAL.map(k=>[k,!!s?.[k]]));
export function racialSelectionChanges(actor,item){
 if(actor.type!=='avatar')return {};
 if(item&&(item.type!=='race'||!item.uuid))throw Error('Raza inválida.');
 const s=actor.system,old=s.details?.racialBonuses;
 const previous=old?.uuid===s.speciesUuid&&old?.profile&&old?.previousAccess?accessCopy(old.previousAccess):accessCopy(s.access);
 const d=item?raceData(item):null, profile=d?.profile.access??'';
 const access=profile?Object.fromEntries(SPECIAL.map(k=>[k,profile.includes(codes[k])])):previous;
 const snapshot={uuid:item?.uuid??'',bonuses:Object.fromEntries(Object.keys(ATTR).map(k=>[k,d?.initial[k]??0])),profile,previousAccess:previous};
 return {'system.details.racialBonuses':snapshot,...Object.fromEntries(SPECIAL.map(k=>['system.access.'+k,access[k]]))};
}
export function racialAccessLocked(s){return !!s.speciesUuid&&s.details?.racialBonuses?.uuid===s.speciesUuid&&!!s.details.racialBonuses.profile;}
export async function refreshRacialBonuses(actor,item){
 if(actor?.type!=='avatar'||!actor.system.speciesUuid||actor.system.speciesUuid!==item?.uuid)return false;
 const changes=racialSelectionChanges(actor,item),next=changes['system.details.racialBonuses'];
 const old=actor.system.details?.racialBonuses;
 if(JSON.stringify(old)===JSON.stringify(next)&&SPECIAL.every(k=>!!actor.system.access[k]===changes['system.access.'+k]))return false;
 await actor.update(changes);return true;
}
function avatars(){const a=[...Array.from(game.actors??[])];for(const scene of game.scenes??[])for(const token of scene.tokens??[])if(!token.actorLink&&token.actor)a.push(token.actor);return [...new Map(a.filter(x=>x.type==='avatar').map(x=>[x.uuid,x])).values()];}
const activeGM=()=>!!game.user?.isGM&&(!game.users?.activeGM||game.users.activeGM.id===game.user.id);
export function registerRacialBonuses(hooks){
 hooks.on('updateItem',(item)=>{if(item.type!=='race'||item.parent||!activeGM())return;void (async()=>{for(const actor of avatars())try{await refreshRacialBonuses(actor,item);}catch(e){console.error('Horizonte Estelar | Bono racial',e);}})();});
 hooks.once('ready',async()=>{if(!activeGM())return;for(const actor of avatars()){const uuid=actor.system.speciesUuid;if(!uuid)continue;try{const item=await fromUuid(uuid);if(item?.type==='race')await refreshRacialBonuses(actor,item);}catch(e){console.warn('Horizonte Estelar | Raza no resuelta',uuid,e);}}});
}
