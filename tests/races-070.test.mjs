import assert from 'node:assert/strict';
import fs from 'node:fs';
import {raceData,raceChanges} from '../scripts/races.mjs';
const docs=JSON.parse(fs.readFileSync('data/razas.json'));
for(const doc of docs){const d=raceData(doc);assert.equal(d.fundamentalRows.length,8);assert.equal(d.specialRows.length,3);assert.equal(Object.values(d.initial).reduce((a,b)=>a+b,0),doc.name==='Humano'?0:1);assert.equal(d.hasCustomInitial,doc.name!=='Humano');}
const doc={name:'Raza de prueba',type:'race',system:{durability:{value:0,max:0},details:{race:{traits:{fixed:'Conservar'}}}},documentName:'Item',isOwner:true};
const form={...raceData(doc).initial,access:'PKR',fue:'3',des:'10',psy:'2',per:'1'};
const apply=c=>doc.system.details.race=c['system.details.race'];
apply(raceChanges(doc,'attributes',form));assert.equal(raceData(doc).initial.fue,3);assert.equal(raceData(doc).initial.des,10);assert.equal(raceData(doc).initial.psy,2);assert.equal(raceData(doc).hasCustomInitial,true);assert.equal(raceData(doc).traits.fixed,'Conservar');
apply(raceChanges(doc,'profile',{nativeLanguage:'Prueba'}));assert.equal(raceData(doc).profile.access,'PKR');assert.equal(raceData(doc).initial.fue,3);
apply(raceChanges(doc,'attributes',{...form,access:'KR'}));assert.equal(raceData(doc).initial.psy,0);assert.equal(raceData(doc).specialRows[0].enabled,false);assert.equal(raceData(doc).initial.per,1);
for(const fue of ['-1','11','2.5','','abc'])assert.throws(()=>raceChanges(doc,'attributes',{...form,fue}));
assert.throws(()=>raceChanges(doc,'attributes',{...form,access:'bad'}));
apply(raceChanges(doc,'attributes',{...raceData(doc).initial,fue:0,des:0,per:0,access:'KR'}));assert.equal(raceData(doc).hasCustomInitial,false);
let dialog, updates=0, renders=0;class Sheet{};globalThis.foundry={applications:{api:{DocumentSheetV2:Sheet,HandlebarsApplicationMixin:B=>class extends B{},DialogV2:{prompt:async cfg=>{dialog=cfg;return form;}}}}};globalThis.game={packs:new Map(),i18n:{localize:x=>x},user:{isGM:true}};globalThis.ui={notifications:{warn:msg=>{throw Error(msg);}}};
const {configureRace,itemContext}=await import('../scripts/sheets.mjs');doc.update=async c=>{updates++;apply(c);};const app={document:doc,_heEditMode:true,render:async()=>{renders++;}};await configureRace.call(app,{preventDefault(){}},{dataset:{section:'attributes'}});assert.equal(updates,1);assert.equal(renders,1);for(const key of Object.keys(form))assert.match(dialog.content,new RegExp(`name="${key}"`));assert.equal(raceData(doc).initial.fue,3);app._heEditMode=false;await configureRace.call(app,{preventDefault(){}},{dataset:{section:'attributes'}});assert.equal(updates,1);
const tpl=fs.readFileSync('templates/item-070.hbs','utf8');assert.match(tpl,/data-action="heRaceConfig" data-section="attributes"/);assert.match(tpl,/raceData\.fundamentalRows/);assert.match(tpl,/raceData\.specialRows/);assert.equal(itemContext({...app,_heEditMode:true}).raceData.initial.fue,3);
console.log('OK: 40 razas originales, atributos personalizados, límites, acceso, preservación de datos, acción de diálogo y bloqueo.');
