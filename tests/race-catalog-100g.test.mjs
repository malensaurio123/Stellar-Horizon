import assert from 'node:assert/strict';
import fs from 'node:fs';
import {raceData} from '../scripts/races.mjs';
import {raceCatalogPatch,migrateRaceCatalog} from '../scripts/race-catalog.mjs';
const entries=JSON.parse(fs.readFileSync('data/race-affinities-100g.json')),races=JSON.parse(fs.readFileSync('data/razas.json'));
assert.equal(races.length,40);assert.equal(races[0].name,'Humano');assert.equal(races[0].img,'systems/horizonte-estelar/assets/retratos/humano.webp');
const counts={psy:0,ki:0,per:0};
for(const d of races){const v=raceData(d),e=entries.find(e=>e.id===d._id);assert.deepEqual(v.initial,e.initial);for(const k of Object.keys(counts))counts[k]+=v.initial[k];assert.ok(fs.existsSync(d.img.replace('systems/horizonte-estelar/','')));assert.equal(raceCatalogPatch(d,e),null);}
assert.deepEqual(counts,{psy:8,ki:15,per:16});
const docs=races.map((d,i)=>{const a=structuredClone(d);a.id=d._id;a.uuid='Compendium.horizonte-estelar.razas.Item.'+a.id;a.system.details.race.initial=entries[i].previous;a.system.description=a.system.description.replace(/(?<=\*\*Especiales:\*\* ).*?(?= \*\*Acceso:)/,'0 en cada atributo habilitado.');a.system.details.propiedades.Fundamentales=a.system.details.propiedades.Fundamentales.replace(/(?<=\*\*Especiales:\*\* ).*?(?= \*\*Acceso:)/,'0 en cada atributo habilitado.');return a;});docs[0].name='Humano virtual';docs[0].img=entries[0].oldImages[0];
const custom=structuredClone(docs[1]);custom.system.details.race.initial.per=3;assert.equal(raceCatalogPatch(custom,entries[1]),null);
const apply=(doc,patch)=>{for(const [path,v] of Object.entries(patch)){const keys=path.split('.');let o=doc;for(const k of keys.slice(0,-1))o=o[k]??={};o[keys.at(-1)]=structuredClone(v);}};
const actor={uuid:'Actor.test',type:'avatar',system:{speciesUuid:docs[19].uuid,species:'Cryovari',attributes:{ki:2},details:{},access:{}}};actor.update=async p=>apply(actor,p);
let locked=true;const pack={collection:'horizonte-estelar.razas',get locked(){return locked},configure:async p=>{locked=p.locked},getDocuments:async()=>docs,documentClass:{updateDocuments:async ps=>{assert.equal(locked,false);for(const p of ps)apply(docs.find(d=>d.id===p._id),p);}}};globalThis.game={packs:new Map([[pack.collection,pack]]),actors:[actor],scenes:[]};globalThis.fetch=async()=>({ok:true,json:async()=>entries});await migrateRaceCatalog();assert.equal(docs[0].name,'Humano');assert.equal(docs[0].img,races[0].img);assert.equal(actor.system.details.racialBonuses.bonuses.ki,1);assert.equal(actor.system.attributes.ki,2);assert.equal(locked,true);await migrateRaceCatalog();assert.equal(actor.system.details.racialBonuses.bonuses.ki,1);console.log('OK: 40 retratos, 39 afinidades compatibles, migración del humano, bonos sin duplicación y personalizaciones.');
