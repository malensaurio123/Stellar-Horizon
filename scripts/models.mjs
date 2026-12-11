import { ATTR, SPECIAL, calculate, capFor } from './rules.mjs?v=071';
const {NumberField, StringField, BooleanField, SchemaField, ObjectField}=foundry.data.fields;
const integer=(initial=0,min=0,max=undefined)=>new NumberField({required:true,nullable:false,integer:true,initial,min,...(max===undefined?{}:{max})});
const number=(initial=0)=>new NumberField({required:true,nullable:false,initial,min:0});
const text=(initial='')=>new StringField({required:true,nullable:false,initial,blank:true});
const flag=(initial=false)=>new BooleanField({required:true,initial});
const obj=()=>new ObjectField({required:true,nullable:false,initial:{}});
const pool=(initial=0)=>new SchemaField({value:integer(initial),max:integer(initial)});
const map=(keys,make)=>new SchemaField(Object.fromEntries(keys.map(k=>[k,make()])));
export const actorTypes=['real','avatar','npc','creature','vehicle','planet'];
export const itemTypes=['material','component','weapon','armor','equipment','tool','container','consumable','ammunition','cartridge','modification','technique','aptitude','race','profession','background','blueprint','book','generic'];
class BaseActorData extends foundry.abstract.TypeDataModel {
 static type='npc';
 static defineSchema(){const type=this.type;return {
  description:text(),notes:text(),linkedActor:text(),species:text(),speciesUuid:text(),job:text(),jobUuid:text(),attributes:map(Object.keys(ATTR),()=>integer(0,0,type==='real'?5:type==='avatar'?10:20)),xp:map(Object.keys(ATTR),()=>integer()),
  generalXP:integer(),lifeBonus:integer(0,0,10),lifeBase:integer(12),lifeFactor:integer(3),lifeExtra:integer(0,-100000),kineticBase:integer(-1,-1),kineticBonus:integer(0,-100000),etherBonus:map(SPECIAL,()=>integer(0,-100000)),etherPurchased:map(SPECIAL,()=>integer(0,0,10)),mental:text('int'),affinity:text('psy'),access:map(SPECIAL,()=>flag()),
  health:pool(12),etherPool:pool(),etherMode:text(''),kinetic:pool(),fuel:pool(),energy:pool(),ether:map(SPECIAL,()=>integer()),karma:integer(),inspiration:flag(),xenny:number(),challenge:integer(0,0,10),structure:integer(1,1,16),combatProfiles:obj(),details:obj()
 };}
 prepareDerivedData(){super.prepareDerivedData(); const type=this.parent?.type??this.constructor.type;if(type==='vehicle'||type==='planet')return;const c=calculate(type,this);this.health.max=c.healthMax;this.health.value=Math.min(this.health.value,c.healthMax);}
}
class BaseItemData extends foundry.abstract.TypeDataModel {
 static physical=true;
 static defineSchema(){return {description:text(),notes:text(),quantity:number(1),weight:number(),price:number(),rarity:text('Común'),quality:text('Estándar'),physical:flag(this.physical),equipped:flag(),durability:pool(),combatProfile:obj(),blockBonus:integer(0,-30,30),details:obj()};}
}
const abstractItems=new Set(['technique','aptitude','race','profession','background','blueprint']);
export function registerModels(){
 CONFIG.Actor.dataModels=Object.fromEntries(actorTypes.map(type=>[type,class extends BaseActorData{static type=type;} ]));
 CONFIG.Item.dataModels=Object.fromEntries(itemTypes.map(type=>[type,class extends BaseItemData{static physical=!abstractItems.has(type);} ]));
}
