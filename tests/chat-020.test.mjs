import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decorateChat} from '../scripts/checks.mjs';
const data={params:{key:'fue',label:'Fuerza',mode:'normal',bonus:0,mod:0,dc:13},groups:[{dice:[8,1,3],kept:true}],total:12,repeated:false};
function fixture(){const classes=new Set();let card=null;const native={dice:[8,1,3],total:12};const content={querySelector:()=>card,insertAdjacentHTML:(_where,html)=>{card=html;},classList:{add:k=>classes.add(k)}};return {root:{querySelector:()=>content},classes,native,get card(){return card;}};}
for(const legacy of [false,true]){const f=fixture(),m={isContentVisible:true,getFlag:()=>data};decorateChat(m,legacy?[f.root]:f.root);assert.match(f.card,/Fallo/);assert.ok(f.classes.has('he-native-check'));assert.deepEqual(f.native.dice,[8,1,3]);const first=f.card;f.classes.clear();decorateChat(m,f.root);assert.equal(f.card,first);assert.ok(f.classes.has('he-native-check'));}
for(const m of [{isContentVisible:false,getFlag:()=>data},{isContentVisible:true,getFlag:()=>undefined}]){const f=fixture();decorateChat(m,f.root);assert.equal(f.card,null);assert.equal(f.classes.size,0);}
const css=fs.readFileSync(new URL('../styles/holograma-020.css',import.meta.url),'utf8');assert.match(css,/\.he-native-check \.dice-roll\{display:none!important;\}/);
const manifest=JSON.parse(fs.readFileSync(new URL('../system.json',import.meta.url)));assert.equal(manifest.version,'0.1.10');assert.deepEqual(manifest.compatibility,{minimum:'12',verified:'14'});assert.equal(manifest.packs.length,22);
console.log('OK: un panel, marcado idempotente, privacidad, mensajes ajenos intactos, estilo y manifiesto.');
