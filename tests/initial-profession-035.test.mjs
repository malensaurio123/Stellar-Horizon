import assert from 'node:assert/strict';
import fs from 'node:fs';
import {initialProfessionTrait} from '../scripts/training.mjs';
import {traitChoices,combatParams,weaponProfile,combatDialogHTML} from '../scripts/combat.mjs';
import {learnedTraits,checkParams} from '../scripts/checks.mjs';
const jobs=JSON.parse(fs.readFileSync('data/profesiones.json')).map(d=>({...d,uuid:`Compendium.horizonte-estelar.profesiones.Item.${d._id}`}));
const actor={type:'avatar',system:{jobUuid:'',job:''},items:[]};
const keys=['fue','des','vit','agi','int','car','ast','sue','weapon','bloqueo','iniciativa','parada','esquiva'];
for(const job of jobs){actor.system.jobUuid=job.uuid;actor.system.job=job.name;assert.equal(keys.map(k=>initialProfessionTrait(actor,k,job)).filter(Boolean).length,1,job.name);}
const hunter=jobs.find(d=>d.name==='Cazador');actor.system.jobUuid=hunter.uuid;actor.system.job=hunter.name;
const initial=traitChoices(actor,'weapon',hunter);assert.equal(initial.length,1);assert.equal(initial[0].bonus,1);assert.match(initial[0].description,/presa previamente estudiada/);assert.equal(traitChoices(actor,'bloqueo',hunter).length,0);assert.equal(learnedTraits(actor,'des',hunter).length,0);
const taser=JSON.parse(fs.readFileSync('data/armas.json')).find(d=>d.name==='Taser de prueba');const p=weaponProfile(taser),a={des:3,agi:2,sue:2};const aim={target:{name:'Presa',uuid:'Scene.x.Token.y',dc:10}};const f={mode:'normal',mod:'0',zone:'torso',trait:initial[0].id};
const withTrait=combatParams('Taser',p,a,f,initial,[],false,aim),without=combatParams('Taser',p,a,{...f,trait:''},initial,[],false,aim);assert.equal(withTrait.bonus,without.bonus+1);assert.ok(withTrait.aim.chance>without.aim.chance);assert.match(combatDialogHTML('Taser',p,a,initial,[],false,aim),/presa previamente estudiada/);
const copy={...hunter,getFlag:(_ns,k)=>({linkedIdentity:true,identityKind:'job',identitySource:hunter.uuid})[k]};actor.items=[copy];assert.equal(traitChoices(actor,'weapon').length,1);
const smith=jobs.find(d=>d.name==='Herrero');actor.system.jobUuid=smith.uuid;assert.equal(traitChoices(actor,'weapon').length,0);const normal=learnedTraits(actor,'des',smith);assert.equal(normal.length,1);assert.equal(checkParams('des',3,{mode:'normal',difficulty:'13',mod:'0',trait:normal[0].id},normal).mod,1);assert.equal(traitChoices(actor,'weapon',hunter).length,0);actor.system.jobUuid='';assert.equal(traitChoices(actor,'weapon',hunter).length,0);
console.log('OK · 26 profesiones, Cazador, taser, condición, probabilidad, tiradas básicas, cambio y eliminación de trabajo.');
