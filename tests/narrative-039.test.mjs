import assert from 'node:assert/strict';
import fs from 'node:fs';
import {identityDescription,formattedText,characterNotes} from '../scripts/narrative.mjs';
import {identityPreview} from '../scripts/identity.mjs';
const read=name=>JSON.parse(fs.readFileSync(`data/${name}.json`));
const races=read('razas'),jobs=read('profesiones');
for(const d of [...races,...jobs,...read('pruebas').filter(d=>['race','profession'].includes(d.type))]){
 const html=identityDescription(d);assert.ok(html.length);assert.doesNotMatch(html,/\*\*/);assert.doesNotMatch(identityPreview(d),/\*\*/);
}
const cryo=identityDescription(races.find(d=>d.name==='Cryovari'));for(const label of ['Idioma nativo','Talla y longevidad','Rasgo fijo','Rasgo escalable','Derivado racial','Aptitud racial de dominio'])assert.ok(cryo.includes(`<h4>${label}</h4>`));assert.ok(cryo.includes('15/20/25/30 %'));assert.ok(cryo.includes('Kryal'));
const hunter=identityDescription(jobs.find(d=>d.name==='Cazador'));assert.match(hunter,/Formación fundamental/);assert.match(hunter,/Identifica rastros de fauna conocida/);assert.match(hunter,/Cotos, gremios, suministros/);
assert.equal(formattedText('**Hola** <script>alert(1)</script>'),'<p><strong>Hola</strong> &lt;script&gt;alert(1)&lt;/script&gt;</p>');
const sys={description:'Descripción anterior',notes:'Nota anterior',linkedActor:'Actor.abc',details:{trainingProfile:{languages:'Kryal'},narrative:{history:'Historia anterior'}}};
const fields=characterNotes(sys);assert.equal(fields.length,6);assert.equal(fields[0].value,'Historia anterior');assert.equal(fields.find(f=>f.path==='system.notes').value,'Nota anterior');assert.equal(fields.find(f=>f.path==='system.description').value,'Descripción anterior');assert.equal(sys.details.trainingProfile.languages,'Kryal');
const source=fs.readFileSync('templates/actor-039.hbs','utf8');assert.match(source,/\{\{#if \.\.\/characterNarrative\}\}/);assert.match(source,/data-he-path="\{\{path\}\}"/);
// Check balanced Handlebars blocks in both active templates.
for(const name of ['actor','item']){const text=fs.readFileSync(`templates/${name}-039.hbs`,'utf8');const stack=[];for(const m of text.matchAll(/\{\{([#/])([a-zA-Z]+)\b[^}]*\}\}/g)){if(m[1]==='#')stack.push(m[2]);else assert.equal(stack.pop(),m[2],name);}assert.equal(stack.length,0);}
class Sheet{};globalThis.foundry={applications:{api:{DocumentSheetV2:Sheet,HandlebarsApplicationMixin:B=>class extends B{}}}};globalThis.game={packs:new Map(),i18n:{localize:x=>x},user:{isGM:true}};globalThis.ui={notifications:{error:e=>{throw Error(e);}}};
const {saveChange,itemContext}=await import('../scripts/sheets.mjs');
const actor={isOwner:true,system:structuredClone(sys),async update(changes){for(const [path,val] of Object.entries(changes)){let obj=this;const parts=path.split('.');for(const k of parts.slice(0,-1))obj=obj[k]??={};obj[parts.at(-1)]=val;}}};
const app={document:actor,_heEditMode:true,async render(){}};
for(const f of fields){await saveChange(app,{target:{matches:()=>true,dataset:{hePath:f.path},type:'textarea',value:'Texto: '+f.label}});}
assert.equal(actor.system.details.trainingProfile.languages,'Kryal');assert.equal(actor.system.linkedActor,'Actor.abc');assert.equal(characterNotes(actor.system)[0].value,'Texto: Historia del personaje');app._heEditMode=false;await saveChange(app,{target:{matches:()=>true,dataset:{hePath:'system.notes'},type:'textarea',value:'No permitido'}});assert.equal(actor.system.notes,'Texto: Notas importantes');
for(const d of [races[0],jobs[0]]){const c=itemContext({document:{...d,documentName:'Item',isOwner:true},_heEditMode:false});assert.equal(c.identityItem,true);assert.ok(c.descriptionHTML);}
console.log(`OK: ${races.length} razas, ${jobs.length} profesiones, ejemplos, escape HTML, seis campos narrativos, guardado y bloqueo, plantillas equilibradas.`);
