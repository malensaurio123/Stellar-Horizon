import {validDamageFormula} from './damage.mjs?v=031';
import {ATTR} from './rules.mjs?v=071';
export const CREATURE_PROFILES={physical:{label:'Fuerza / contacto',keys:['fue','des','sue']},agile:{label:'Destreza / agilidad',keys:['des','agi','sue']},ranged:{label:'Ataque a distancia',keys:['des','ast','sue']},mental:{label:'Ataque mental',keys:['int','ast','sue']},vital:{label:'Vitalidad / corporal',keys:['vit','fue','sue']}};
export const ACTION_KINDS={attack:'Ataque individual',area:'Ataque en área',effect:'Efecto / habilidad'};
export function validateCreatureAction(raw){
 const name=String(raw.name??'').trim().slice(0,100),kind=raw.kind,profile=raw.profile,damage=String(raw.damage??'').trim(),effect=String(raw.effect??'').trim().slice(0,4000),range=String(raw.range??'').trim().slice(0,120),damageType=String(raw.damageType??'').trim().slice(0,60),bonus=Number(raw.bonus??0);
 if(!name||!Object.hasOwn(ACTION_KINDS,kind)||!Object.hasOwn(CREATURE_PROFILES,profile)||!Number.isSafeInteger(bonus)||Math.abs(bonus)>30)throw Error('Perfil de habilidad inválido.');
 if(kind!=='effect'&&!validDamageFormula(damage))throw Error('Indica daño válido: 2d6, 1d8+2 o 10.');
 if(kind==='effect'&&!effect)throw Error('Describe el efecto de la habilidad.');
 return {name,kind,profile,damage:kind==='effect'?'':damage,effect,range,damageType,bonus};
}
export function creatureActions(s){
 if(Array.isArray(s.details?.creatureActions))return s.details.creatureActions;
 const c=s.details?.combate??{},out=[];
 if(validDamageFormula(c.Daño))out.push({id:'ordinary',name:String(c['Ataque ordinario']??'Ataque ordinario'),kind:'attack',profile:'physical',damage:String(c.Daño),damageType:String(c['Tipo de daño']??'Físico'),bonus:0,effect:'',range:'Contacto'});
 if(c['Capacidad conocida']){const [name,...rest]=String(c['Capacidad conocida']).split(':');out.push({id:'known',name:rest.length?name:'Capacidad conocida',kind:'effect',profile:'physical',damage:'',damageType:'',bonus:0,effect:rest.length?rest.join(':').trim():name,range:''});}
 return out;
}
export function creatureActionRows(s){return creatureActions(s).map(a=>({...a,kindLabel:ACTION_KINDS[a.kind]??a.kind,summary:[ACTION_KINDS[a.kind],a.kind!=='effect'?a.damage:null,a.kind!=='effect'?a.damageType:null,a.range].filter(Boolean).join(' · ')}));}
export function creatureProfile(a){return {keys:CREATURE_PROFILES[a.profile].keys,weights:[70,20,10],bonus:a.bonus};}
