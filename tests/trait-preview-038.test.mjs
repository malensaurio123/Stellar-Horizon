import assert from 'node:assert/strict';
import {traitField,syncTraitPreview,traitDescription} from '../scripts/trait-preview.mjs';
import {combatDialogHTML,combatParams,weaponProfile} from '../scripts/combat.mjs';
import {checkDialogHTML,checkParams} from '../scripts/checks.mjs';
const description='+1 Iniciativa en situaciones previamente evaluadas. '+ 'Texto extenso para comprobar que se conserva íntegramente. '.repeat(8);
const traits=[{id:'t1',name:'Coordinación táctica',description,bonus:1},{id:'t2',name:'Otro rasgo',description:'<texto> & explicación',bonus:2}];
const entries=traits.map(t=>({dataset:{heTraitEntry:t.id},hidden:true}));const select={value:''},preview={hidden:true,querySelectorAll:()=>entries};const root={querySelector:s=>s==='[name=trait]'?select:preview};
for(const value of ['','t1','t2','']){select.value=value;syncTraitPreview(root);assert.equal(preview.hidden,!value);assert.deepEqual(entries.map(e=>e.hidden),traits.map(t=>t.id!==value));}
const html=traitField('Rasgo aplicable',traits);assert.match(html,/<option value="t1">Coordinación táctica<\/option>/);assert.ok(html.includes(description));assert.ok(html.includes('&lt;texto&gt; &amp; explicación'));assert.ok(!html.includes('<texto>'));
assert.equal(traitDescription({system:{description:'Descripción',details:{propiedades:{'Bonificación inicial':'+1'}}}}),'+1\nDescripción');
const p=weaponProfile({system:{details:{}}}),a={fue:3,des:3,agi:3,sue:3},aim={target:{name:'Objetivo',uuid:'Scene.x.Token.y',dc:10}},form={mode:'normal',mod:'0',zone:'torso',trait:'t1'};
for(const rendered of [combatDialogHTML('Ataque',p,a,traits,[],false,aim),checkDialogHTML('fue',3,traits)]){assert.ok(rendered.includes(description));assert.match(rendered,/<option value="t1">Coordinación táctica<\/option>/);}
assert.equal(combatParams('Ataque',p,a,form,traits,[],false,aim).bonus,combatParams('Ataque',p,a,{...form,trait:''},traits,[],false,aim).bonus+1);
assert.equal(checkParams('fue',3,{mode:'normal',mod:'0',difficulty:'13',trait:'t1'},traits).mod,1);
console.log('OK: explicación íntegra, selección/cambio/ocultación, escape HTML, integración en combate y atributos, bonos intactos.');
