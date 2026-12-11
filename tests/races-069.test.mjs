import assert from 'node:assert/strict';
import fs from 'node:fs';
import {raceData,raceChanges,exposurePreview,raceTraitRecords} from '../scripts/races.mjs';
import {identityDescription} from '../scripts/narrative.mjs';
const docs=JSON.parse(fs.readFileSync('data/razas.json'));
assert.equal(docs.length,40);
const known={'Draekari':'fuego','Pyraxi':'fuego','Cryovari':'frio','Karkh':'cortante','Synthera':'veneno','Silicari':'perforante','Amorfi':'contundente','Quitrón':'acido'};
for(const doc of docs){const d=raceData(doc);assert.ok(d.profile.nativeLanguage&&d.biology.size&&d.biology.longevity&&d.traits.fixed&&d.traits.scalable&&d.traits.derived&&d.traits.domain&&d.traits.attribute,doc.name);assert.equal(d.profile.access,doc.system.details.principal['Acceso especial']);assert.equal(d.tolerance.type,known[doc.name]??'');if(d.hasExposure)assert.equal(d.tolerance.attribute,'vit');}
const original=docs.find(x=>x.name==='Cryovari'),doc=structuredClone(original);
const apply=(changes)=>doc.system.details.race=changes['system.details.race'];
apply(raceChanges(doc,'profile',{...raceData(doc).profile,nativeLanguage:'Nuevo'}));
apply(raceChanges(doc,'biology',{...raceData(doc).biology,anatomy:'Prueba'}));
apply(raceChanges(doc,'traits',{...raceData(doc).traits,fixed:'Nuevo rasgo'}));
apply(raceChanges(doc,'exposure',{type:'frio',attribute:'vit',condition:'Frío compatible'}));
assert.equal(raceData(doc).profile.nativeLanguage,'Nuevo');assert.equal(raceData(doc).biology.anatomy,'Prueba');assert.equal(raceTraitRecords(doc)['Rasgo fijo'],'Nuevo rasgo');assert.match(identityDescription(doc),/Nuevo rasgo/);assert.deepEqual(doc.system.details.propiedades,original.system.details.propiedades);assert.equal(doc.system.description,original.system.description);assert.throws(()=>raceChanges(doc,'exposure',{type:'frio',attribute:''}));assert.throws(()=>raceChanges(doc,'profile',{access:'invalid'}));assert.throws(()=>raceChanges({type:'generic'},'profile',{}));
for(const [attribute,hits] of [[0,[2,3,4,5,6]],[3,[2,3,4,5,7]],[6,[2,3,4,6,7]],[9,[2,3,5,6,8]]]){let exposure=0,observed=[];for(let i=1;i<=10;i++){const result=exposurePreview(exposure,3,30,attribute);exposure=result.total;while(observed.length<result.grade)observed.push(i);}assert.deepEqual(observed,hits);}
assert.equal(exposurePreview(0,3,30,0).total,2.55);assert.equal(exposurePreview(0,.01,30,0).total,.0085);
class Sheet{};globalThis.foundry={applications:{api:{DocumentSheetV2:Sheet,HandlebarsApplicationMixin:B=>class extends B{}}}};globalThis.game={packs:new Map(),i18n:{localize:x=>x},user:{isGM:true}};const {itemContext}=await import('../scripts/sheets.mjs');const c=itemContext({document:{...original,documentName:'Item',isOwner:true},_heEditMode:true});assert.deepEqual(c.tabs.map(t=>t.id),['principal','biologia','propiedades','tolerancias','descripcion']);assert.ok(c.panels.every(p=>!p.showRecord));assert.ok(c.race&&c.raceData.hasExposure);console.log('OK: 40 perfiles, ocho adaptaciones, edición aislada, reglas de exposición, pestañas y consulta.');
