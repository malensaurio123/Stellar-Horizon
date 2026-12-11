import assert from 'node:assert/strict';
import {calculate,etherState} from '../scripts/rules.mjs';
import {resourceChanges,resourceConfig,adjustResource} from '../scripts/resources.mjs';
const s={health:{value:12,max:12},kinetic:{value:4,max:8},etherPool:{value:0,max:0},etherMode:'auto',attributes:{vit:2,int:4,psy:3,ki:2},xp:{},access:{psy:true,ki:true,per:false},ether:{psy:5,ki:2,per:0},affinity:'psy',mental:'int',generalXP:8,karma:10,inspiration:false,details:{}};
const apply=changes=>{for(const [path,v] of Object.entries(changes)){const keys=path.split('.').slice(1);let o=s;for(const k of keys.slice(0,-1))o=o[k]??={};o[keys.at(-1)]=v;}};
assert.equal(calculate('avatar',s).healthMax,18);
apply(resourceChanges('health',s,{base:'12',factor:'3',purchased:'2',bonus:'3',current:'99'}));assert.equal(s.health.max,23);assert.equal(s.health.value,23);assert.equal(calculate('avatar',s).healthMax,23);
apply(adjustResource('health',s,-3));assert.equal(s.health.value,20);apply(adjustResource('health',s,3));assert.equal(s.health.value,23);apply(adjustResource('health',s,-999));assert.equal(s.health.value,0);
apply(resourceChanges('kinetic',s,{base:'8',bonus:'2',current:'4'}));assert.deepEqual(s.kinetic,{value:4,max:10});apply(adjustResource('kinetic',s,99));assert.equal(s.kinetic.value,10);apply(adjustResource('kinetic',s,-3));assert.equal(s.kinetic.value,7);
apply(resourceChanges('ether',s,{mode:'auto',mental:'int',affinity:'psy',bonus_psy:'2',bonus_ki:'1',bonus_per:'99',current_psy:'5',current_ki:'2',current_per:'3'}));assert.equal(etherState('avatar',s).max,21);assert.equal(etherState('avatar',s).pools[2].max,0);apply(adjustResource('ether',s,-3,'psy'));assert.equal(s.ether.psy,2);assert.equal(s.ether.ki,2);apply(adjustResource('ether',s,3,'ki'));assert.equal(s.ether.ki,5);assert.deepEqual(adjustResource('ether',s,2),{});
apply(resourceChanges('ether',s,{mode:'manual',mental:'int',affinity:'psy',manualMax:'15',manualCurrent:'11'}));assert.equal(etherState('avatar',s).value,11);apply(adjustResource('ether',s,-3));assert.equal(s.etherPool.value,8);
assert.throws(()=>resourceChanges('health',s,{base:'-1'}));assert.throws(()=>adjustResource('health',s,1.5));
assert.match(resourceConfig('health',s).html,/Vitalidad/);assert.match(resourceConfig('kinetic',s).html,/cartucho/);
class DocumentSheetV2{};const calls=[];
class Picker{constructor(opts){this.opts=opts;calls.push(['picker',opts]);}async render(){await this.opts.callback('portraits/new.webp');}}
class Popout{constructor(opts){calls.push(['modern',opts]);}render(){calls.push(['render']);}}
class LegacyPopout{constructor(src,opts){calls.push(['legacy',src,opts]);}render(){calls.push(['render']);}}
const DialogV2={async prompt(opts){calls.push(['dialog',opts]);return {base:'12',factor:'3',purchased:'2',bonus:'3',current:'12'};}};
globalThis.foundry={applications:{api:{DocumentSheetV2,DialogV2,HandlebarsApplicationMixin:base=>class extends base{}},apps:{FilePicker:Picker,ImagePopout:Popout}}};globalThis.game={i18n:{localize:k=>k},packs:new Map()};globalThis.ui={notifications:{error:m=>{throw Error(m)},warn:m=>calls.push(['warn',m])}};
const {actorContext,applyAdjustment,portraitAction,openResourceConfig}=await import('../scripts/sheets.mjs');
const app={document:{type:'avatar',documentName:'Actor',name:'Avatar',uuid:'Actor.example',img:'old.webp',system:s,items:[],isOwner:true,async update(changes){if(changes.img)this.img=changes.img;else apply(changes);}},_heEditMode:false,async render(){}};
const event={preventDefault(){}};
assert.equal((await actorContext(app)).resources.length+(await actorContext(app)).headerStats.length,6);
await portraitAction.call(app,event);assert.equal(calls.at(-2)[0],'modern');
app._heEditMode=true;await portraitAction.call(app,event);assert.equal(app.document.img,'portraits/new.webp');
await openResourceConfig.call(app,event,{dataset:{heResource:'health'}});assert.equal(s.health.value,12);
app._heEditMode=false;const field={value:'-3',dataset:{heAdjust:'health'}};await applyAdjustment(app,field);assert.equal(s.health.value,9);assert.equal(field.value,'');await applyAdjustment(app,field);assert.equal(s.health.value,9);await applyAdjustment(app,{value:'+3',dataset:{heAdjust:'health'}});assert.equal(s.health.value,12);
app.document.isOwner=false;await applyAdjustment(app,{value:'-3',dataset:{heAdjust:'health'}});assert.equal(s.health.value,12);app.document.isOwner=true;
console.log('OK: fórmulas y bonos de los tres recursos, límites, ajustes firmados y limpieza, reservas independientes, seis indicadores, permisos, configuración emergente y retrato (API simulada).');
// V12 exposes the image tools globally. Check constructor shape and callback.
delete foundry.applications.apps;globalThis.ImagePopout=LegacyPopout;globalThis.FilePicker=Picker;
const legacy=await import('../scripts/sheets.mjs?portrait-v12');
await legacy.portraitAction.call(app,event);assert.equal(calls.at(-2)[0],'legacy');assert.equal(calls.at(-2)[2].shareable,true);
app._heEditMode=true;await legacy.portraitAction.call(app,event);assert.equal(app.document.img,'portraits/new.webp');
console.log('OK: adaptadores de retrato V12 y V13/V14 (simulados).');
