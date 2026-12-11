import assert from 'node:assert/strict';
import fs from 'node:fs';
import {vehicleFormFields,operationStation,vehicleReference,vehiclePassive,vehicleRecordList,vehiclePanels} from '../scripts/vehicles.mjs';
import {quickOperations} from '../scripts/vehicle-combat.mjs';
const station=(id,role,familiar='Autorizada')=>({id,name:'Estación '+id,role,operator:'Operador '+id,operatorType:'PJ',familiar,agi:5,des:4,int:6,ast:3,complexity:'Convencional'});
const p=station('p','Piloto'),g=station('g','Artillero'),pending=station('g2','Artillero','Pendiente');
const system={health:{value:12,max:12},kinetic:{value:0,max:0},fuel:{value:0,max:0},energy:{value:0,max:0},details:{vehicleProfile:{MAN:5,SEN:5,stations:[p,pending,g],parts:[{id:'motor',name:'Motor',current:10,max:10}],weapons:[{id:'old',name:'Ataque antiguo',kind:'Ataque manual',station:'',damage:'10',damageType:'Contundente',precision:4,resource:'Ninguno',cost:0}]}}};
assert.equal(operationStation(system,{kind:'Ataque manual',station:''}).id,'g');
assert.equal(operationStation(system,{kind:'Ataque manual',station:'Estación g'}).id,'g');
assert.equal(operationStation(system,{kind:'Ataque manual',station:'g'}).id,'g');
assert.equal(operationStation(system,{kind:'Ataque manual',station:'deleted'}),undefined);
const fields=vehicleFormFields(system,'weapons',{station:'Estación g',part:'Motor'});assert.equal(fields.find(f=>f.key==='station').options.find(o=>o.selected).value,'g');assert.equal(fields.find(f=>f.key==='part').options.find(o=>o.selected).value,'motor');assert.equal(fields.find(f=>f.key==='damageType').options.length,16);
let response,dialogs=[],messages=[],warnings=[],seq=0;
class Sheet{};class Roll{constructor(f){this.formula=f;}async evaluate(){this.total=20;this.dice=[{results:[6,6,6].map(result=>({result}))}];return this;}async toMessage(data){messages.push(data);return {getFlag:(s,k)=>data.flags?.[s]?.[k]};}}
globalThis.foundry={utils:{randomID:()=>`new-${++seq}`},dice:{Roll},applications:{api:{DocumentSheetV2:Sheet,HandlebarsApplicationMixin:B=>class extends B{},DialogV2:{prompt:async d=>{dialogs.push(d);return response;}}}}};
globalThis.game={user:{isGM:true,targets:new Set()},messages:{contents:[]},packs:new Map(),i18n:{localize:k=>k}};globalThis.ui={notifications:{warn:m=>warnings.push(m)}};globalThis.CONFIG={ChatMessage:{documentClass:{getSpeaker:()=>({})}}};
const {actorContext,vehicleAction,planetRecordAction}=await import('../scripts/sheets.mjs');
const actor={id:'a',name:'Vehículo',type:'vehicle',documentName:'Actor',isOwner:true,items:[],system:structuredClone(system),async update(c){for(const [key,v] of Object.entries(c)){const parts=key.split('.');let obj=this;for(const k of parts.slice(0,-1))obj=obj[k]??={};obj[parts.at(-1)]=structuredClone(v);}}};
const app={document:actor,_heEditMode:true,async render(){}};const ev={preventDefault(){}};const run=(group,id)=>vehicleAction.call(app,ev,{dataset:{heVehicleGroup:group,heVehicleId:id}});
response={station:'p',dc:'17'};await run('quick','quick-0');assert.match(dialogs.at(-1).content,/Estación p/);assert.equal(quickOperations(actor.system)[0].defaultDC,17);assert.equal(vehiclePassive(actor.system),19);
// Manual configuration stores IDs, with legacy-name conversion.
response={name:'Cañón',kind:'Ataque manual',station:'Estación g',part:'Motor',damage:'10',damageType:'Eléctrico',precision:'5',resource:'Ninguno',cost:'0'};await planetRecordAction.call(app,ev,{dataset:{hePlanetGroup:'weapons'}});const w=vehicleRecordList(actor.system,'weapons').at(-1);assert.equal(w.station,'g');assert.equal(w.part,'motor');assert.match(dialogs.at(-1).content,/<select name="station">/);assert.match(dialogs.at(-1).content,/<select name="damageType">/);
// Free evasion remains a roll without pending impact, preserving linked fixed defense tests elsewhere.
app._heEditMode=false;response={approved:'on',mode:'normal',mod:'0',dc:'17'};await run('quick','quick-0');assert.match(dialogs.at(-1).content,/Maniobra libre/);assert.equal(messages.at(-1).flags['horizonte-estelar'].check.params.dc,17);
// An old unassigned weapon auto-resolves the authorized artillery station and attacks.
const tok={name:'Objetivo',document:{uuid:'Scene.x.Token.y'},actor:{type:'vehicle',system:structuredClone(system)}};game.user.targets=new Set([tok]);response={approved:'on',compatible:'on',mode:'normal',mod:'0',cover:'0',zone:''};await run('weapons','old');assert.equal(messages.at(-1).flags['horizonte-estelar'].check.params.vehicleOperator,g.operator);
// Missing or pending stations give a real dialog and route, not dead buttons.
actor.system.details.vehicleProfile.stations=[];response={};const count=messages.length;await run('quick','quick-1');assert.match(dialogs.at(-1).content,/Sin estación asignada/);assert.equal(app._heTab,'operaciones');assert.equal(messages.length,count);assert.equal((await actorContext(app)).vehicleData.quick[0].ready,false);
actor.system.details.vehicleProfile.stations=[pending];await run('weapons','old');assert.match(dialogs.at(-1).content,/Familiarización pendiente/);assert.equal(messages.length,count);
assert.equal(warnings.length,0,warnings.join('\n'));const template=fs.readFileSync('templates/actor-049.hbs','utf8');assert.match(template,/data-he-vehicle-group="quick" data-he-vehicle-id="{{id}}" {{#unless ..\/..\/canEdit}}disabled/);assert.match(template,/Configurar · {{status}}/);assert.match(template,/class="he-vehicle-run"/);
console.log('OK: selectores, referencias anteriores, configuración en edición, evasión libre, ataque automático y guía de preparación.');
