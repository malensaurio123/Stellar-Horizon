import assert from 'node:assert/strict';
import {calculate,etherState,xpCost} from '../scripts/rules.mjs';
import {xpOptions} from '../scripts/progression.mjs';
import {racialSelectionChanges,refreshRacialBonuses,racialAccessLocked,registerRacialBonuses} from '../scripts/racial-bonuses.mjs';
import {identityChanges} from '../scripts/identity.mjs';
const race=(uuid,initial,access='PKR')=>({uuid,name:uuid,type:'race',system:{details:{race:{initial,profile:{access}}}}});
const actor={type:'avatar',system:{attributes:{fue:3,ki:2,vit:4,des:9},xp:{fue:25},speciesUuid:'',access:{psy:false,ki:false,per:false},details:{},health:{value:12,max:24}}};
actor.update=async changes=>{for(const [path,v] of Object.entries(changes)){const keys=path.split('.');let obj=actor;for(const k of keys.slice(0,-1))obj=obj[k]??={};obj[keys.at(-1)]=structuredClone(v);}};
const select=async r=>actor.update({...identityChanges('species',r),...racialSelectionChanges(actor,r)});
const a=race('Item.a',{fue:1,ki:1,vit:2,des:4});await select(a);
let c=calculate('avatar',actor.system);assert.equal(c.a.fue,4);assert.equal(c.a.ki,3);assert.equal(c.a.vit,6);assert.equal(c.healthMax,30);assert.equal(c.load,52);assert.equal(c.a.des,10);assert.equal(c.base.des,9);assert.equal(xpOptions(actor.system).find(x=>x.key==='fue').cost,xpCost(3));assert.ok(etherState('avatar',actor.system).max>0);assert.equal(actor.system.attributes.fue,3);assert.equal(actor.system.xp.fue,25);assert.ok(racialAccessLocked(actor.system));
await select(a);assert.equal(calculate('avatar',actor.system).a.fue,4);assert.equal(await refreshRacialBonuses(actor,a),false);
a.system.details.race.initial.fue=2;assert.equal(await refreshRacialBonuses(actor,a),true);assert.equal(calculate('avatar',actor.system).a.fue,5);
const b=race('Item.b',{fue:0,psy:2,ki:7},'PR');await select(b);c=calculate('avatar',actor.system);assert.equal(c.a.fue,3);assert.equal(c.a.ki,0);assert.equal(c.a.psy,2);assert.equal(actor.system.attributes.ki,2);assert.equal(await refreshRacialBonuses(actor,a),false);
await actor.update({'system.speciesUuid':'','system.species':'',...racialSelectionChanges(actor,null)});assert.equal(calculate('avatar',actor.system).a.fue,3);assert.equal(calculate('avatar',actor.system).a.psy,0);assert.equal(actor.system.access.ki,false);assert.equal(actor.system.attributes.ki,2);
await select(a);assert.equal(calculate('real',actor.system).a.fue,3);assert.equal(calculate('npc',actor.system).a.fue,3);const stale={...actor.system,speciesUuid:'Item.unrelated'};assert.equal(calculate('avatar',stale).a.fue,3);
// Migración de avatar existente sin snapshot.
const old={...actor.system,details:{}};actor.system=old;assert.equal(await refreshRacialBonuses(actor,a),true);assert.equal(calculate('avatar',actor.system).a.fue,5);
console.log('OK: selección, cambio, retirada, edición racial, migración, no acumulación, Vida, carga, Éter, XP base, límite y aislamiento.');
