import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resourceSegments} from '../scripts/resource-segments.mjs';
let cases=0;
for(let max=0;max<=100;max++)for(let value=-1;value<=max+1;value++){
 const cells=resourceSegments(value,max).map(s=>s.fill);cases++;
 assert.equal(cells.length,10);assert.ok(cells.every(n=>n>=0&&n<=100));assert.ok(cells.filter(n=>n>0&&n<100).length<=1);
 assert.ok(cells.every((n,i)=>i===0||cells[i-1]>=n));
 assert.ok(Math.abs(cells.reduce((a,b)=>a+b,0)-(max?1000*Math.max(0,Math.min(1,value/max)):0))<1e-6);
}
assert.deepEqual(resourceSegments(9,9).map(s=>s.fill),Array(10).fill(100));assert.deepEqual(resourceSegments(0,0).map(s=>s.fill),Array(10).fill(0));
const manifest=JSON.parse(fs.readFileSync(new URL('../system.json',import.meta.url),'utf8'));
assert.equal(manifest.version,'0.1.18');assert.deepEqual(manifest.compatibility,{minimum:'12',verified:'14'});
const tpl=fs.readFileSync(new URL('../templates/actor-026.hbs',import.meta.url),'utf8');assert.ok(tpl.includes('{{#each segments}}'));assert.ok(tpl.includes('data-he-adjust'));assert.ok(tpl.includes('heResourceConfig'));
console.log(`OK: ${cases} combinaciones; segmentos, límites, manifiesto y controles.`);
