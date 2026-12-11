export const isPlayerActor=a=>['avatar','real'].includes(a?.type);
export function defaultPlayerLink(actor){if(isPlayerActor(actor))actor.updateSource({'prototypeToken.actorLink':true});}
export async function migratePlayerPrototypes(actors){let count=0;for(const actor of actors){if(isPlayerActor(actor)&&!actor.prototypeToken?.actorLink){await actor.update({'prototypeToken.actorLink':true});count++;}}return count;}
