import assert from 'node:assert/strict';
import {combatParams,combatDialogHTML,weaponProfile,defenseProfile} from '../scripts/combat.mjs';
import {chatCard,checkParams,checkDialogHTML} from '../scripts/checks.mjs';
import {resolveFreeDamage,freeDamageTargets,damageTargetKey,pendingFreeTargets} from '../scripts/damage-chat.mjs';
const a={fue:4,des:4,agi:4,sue:4},p=weaponProfile({name:'Daga',system:{}}),form={mode:'normal',mod:'0',zone:'head'};
const params=combatParams('Impacto',p,a,form,[],[],false,{free:true});assert.equal(params.dc,null);assert.equal(params.bonus,0);assert.equal(params.aim.id,'head');assert.equal(params.freeAttack,true);
const area=combatParams('Área',p,a,{...form,zone:'area'},[],[],false,{free:true});assert.equal(area.bonus,4);assert.equal(area.areaAttack,true);
const def=combatParams('Esquiva',defenseProfile({},'esquiva'),a,form,[],[],true,{free:true,defense:true});assert.equal(def.freeDefense,true);assert.equal(def.dc,null);assert.equal(def.aim,undefined);
assert.doesNotMatch(combatDialogHTML('Impacto',p,a,[],[],false,{free:true}),/name="difficulty"|name="attackTotal"|PROBABILIDAD/);
assert.doesNotMatch(combatDialogHTML('Defensa',p,a,[],[],true,{free:true,defense:true}),/name="attackTotal"|name="zone"/);
assert.match(combatDialogHTML('Área',p,a,[],[],false,{free:true}),/value="area"/);
const card=chatCard({...area,damageReady:true,damageFormula:'2d6',damageType:'Fuego'},[{kept:true,dice:[2,3,4]}],13);assert.match(card,/Tirar daño/);assert.doesNotMatch(card,/DIFICULTAD|Fallo|Éxito|PROBABILIDAD/);
assert.match(chatCard(def,[{kept:true,dice:[8,8,2]}],22),/Crítico natural/);
assert.equal(checkParams('fue',4,form,[],true).dc,null);assert.doesNotMatch(checkDialogHTML('fue',4,[],null,true),/name="difficulty"/);assert.match(checkDialogHTML('fue',4,[],13),/name="difficulty"/);
function token(id,owner=true){const actor={type:'creature',uuid:'Actor.'+id,name:id,isOwner:owner,system:{health:{value:40}},items:[],async update(changes){if('system.health.value' in changes)this.system.health.value=changes['system.health.value'];}};return {actor,name:id,document:{uuid:'Scene.s.Token.'+id}};}
const t1=token('A'),t2=token('B'),t3=token('C'),dup={...t1,document:{uuid:'Scene.s.Token.dup'}};
assert.equal(freeDamageTargets(area,[t1,dup,t2],[]).length,2);assert.equal(freeDamageTargets(params,[t1,t2],[]).length,0);assert.deepEqual(freeDamageTargets(area,[],[t2]),[t2]);
let rolls=0;class Roll{constructor(f){this.total=12;}async evaluate(){rolls++;return this;}}
globalThis.foundry={dice:{Roll}};globalThis.game={user:{isGM:true,id:'gm',targets:new Set()},messages:new Map()};globalThis.canvas={tokens:{controlled:[]}};globalThis.document={querySelectorAll:()=>[]};globalThis.ui={notifications:{error:s=>{throw Error(s);}}};
const fields=new Map();const panel={querySelector(k){if(k==='[data-he-damage-slot]')return null;if(!fields.has(k))fields.set(k,{textContent:'',innerHTML:''});return fields.get(k);},querySelectorAll(){return [];}};
function msg(id,p){let state;return {id,isOwner:true,getFlag(_id,key){if(key==='check')return {params:{...p,damageReady:true,damageFormula:'2d6',damageType:'Fuego'}};if(key==='damageResolution')return state;},async setFlag(_id,key,v){state=structuredClone(v);}};}
const m=msg('one',area);await resolveFreeDamage(m,panel,'roll');assert.equal(rolls,1);assert.equal(m.getFlag('','damageResolution').baseDamage,12);
game.user.targets=new Set([t1,t2]);await resolveFreeDamage(m,panel,'apply',.5);assert.equal(t1.actor.system.health.value,34);assert.equal(t2.actor.system.health.value,34);assert.equal(rolls,1);
await resolveFreeDamage(m,panel,'apply',2);assert.equal(t1.actor.system.health.value,34);assert.equal(rolls,1);
game.user.targets=new Set([t3]);await resolveFreeDamage(m,panel,'cancel');assert.equal(t3.actor.system.health.value,40);await resolveFreeDamage(m,panel,'apply',1);assert.equal(t3.actor.system.health.value,40);
const records=m.getFlag('','damageResolution').results;assert.equal(Object.keys(records).length,3);assert.equal(records[damageTargetKey(t3)].state,'cancelled');
const single=msg('two',params);game.user.targets=new Set();canvas.tokens.controlled=[t1];await resolveFreeDamage(single,panel,'apply',1);assert.equal(t1.actor.system.health.value,22);canvas.tokens.controlled=[t2];await resolveFreeDamage(single,panel,'apply',1);assert.equal(t2.actor.system.health.value,34);assert.equal(rolls,2);
const noPerm=msg('three',area);game.user.isGM=false;game.user.targets=new Set([token('D',false)]);await resolveFreeDamage(noPerm,panel,'apply',1);assert.equal(noPerm.getFlag('','damageResolution'),undefined);
console.log('OK: tiradas libres, zona, defensa, daño sin objetivo, área, multiplicador, selección, permisos, resolución única.');
