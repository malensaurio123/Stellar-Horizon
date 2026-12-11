import {calculate} from './rules.mjs?v=071';
// Catálogo y aprendizaje: las definiciones no equivalen a capacidades adquiridas.
export const TRAIN_TYPES=['aptitude','technique','background','profession'];
export const learning=i=>i?.system?.details?.learning;
export const study=i=>i?.system?.details?.study??{grade:0,marks:0};
export const acquired=i=>!learning(i)||study(i).grade>0;
const sourceOf=i=>i.getFlag?.('horizonte-estelar','trainingSource')??i.flags?.['horizonte-estelar']?.trainingSource??i.getFlag?.('horizonte-estelar','combatSource');
export function findTraining(actor,uuid){return Array.from(actor.items??[]).find(i=>sourceOf(i)===uuid||i.uuid===uuid);}
export function stage(i){const l=learning(i);return l?.grades?.[study(i).grade]??null;}
export function requirements(actor,i){const g=stage(i);if(!g)return [];const unmet=[];for(const [k,n] of Object.entries(g.attributes??{}))if((actor.type==='avatar'?calculate(actor.type,actor.system).a[k]:Number(actor.system.attributes?.[k]??0))<n)unmet.push(`${k.toUpperCase()} ≥ ${n}`);for(const k of g.access??[])if(!actor.system.access?.[k])unmet.push(`Acceso ${k}`);for(const ref of g.requires??[])if(!Array.from(actor.items??[]).some(x=>sourceOf(x)===ref&&acquired(x)))unmet.push('Aptitud previa requerida: '+ref.split('.').at(-1));return unmet;}
export function trainingRow(actor,i){const l=learning(i),s=study(i),g=stage(i),missing=requirements(actor,i),grade=s.grade??0;return {id:i.id,name:i.name,img:i.img,description:i.system.description,category:l?.category??'Registro libre',managed:!!i.getFlag?.('horizonte-estelar','identityKind'),structured:!!l,grade,gradeLabel:grade?['','I','II','III'][grade]??String(grade):'—',marks:s.marks??0,goal:g?.marks??0,hasNext:!!g,blocked:missing.length>0,requirements:missing.join(' · '),condition:g?.condition??'',effect:grade?l?.grades?.[grade-1]?.effect??'':l?.grades?.[0]?.effect??'',state:grade?'Adquirida':missing.length?'Bloqueada':s.marks?'En aprendizaje':l?'Disponible / descubierta':'Adquirida / registro libre',pct:g?.marks?Math.min(100,(s.marks??0)*100/g.marks):0};}
export function learnedBonus(i){const l=learning(i);if(!l)return null;return acquired(i)?Number(l.grades?.[study(i).grade-1]?.bonus??0):0;}
export async function addTraining(actor,item,{identityKind='',identitySource='',grant=false}={}){if(!actor.isOwner||actor.type!=='avatar'||!TRAIN_TYPES.includes(item?.type))throw Error('Entrada de formación inválida.');if(learning(item)?.fixed&&!grant)throw Error('Esta aptitud biológica se obtiene al seleccionar su raza.');const existing=findTraining(actor,item.uuid);if(existing)return existing;const source=item.toObject();for(const k of ['_id','_stats','folder','ownership','sort','pack'])delete source[k];source.flags={...source.flags,'horizonte-estelar':{trainingSource:item.uuid,...(identityKind?{identityKind,identitySource}: {})}};source.system={...source.system,physical:false,equipped:false,details:{...source.system.details}};if(learning(item))source.system.details.study={grade:grant&&learning(item).fixed?1:0,marks:0};const [created]=await actor.createEmbeddedDocuments('Item',[source]);return created;}
export function advanceStudy(actor,i,marks,approve=false){const g=stage(i),s=study(i);if(!g)throw Error('No hay otro grado disponible.');if(requirements(actor,i).length)throw Error('No cumple los requisitos permanentes.');if(!Number.isInteger(marks)||marks<0||marks>g.marks)throw Error('Marcas fuera de rango.');if(approve&&marks<g.marks)throw Error('Faltan marcas de aprendizaje.');return {grade:s.grade+(approve?1:0),marks:approve?0:marks};}

// Aptitudes profesionales iniciales
const scopeOfInitial=Object.freeze({FUE:'fue',DES:'des',VIT:'vit',AGI:'agi',INT:'int',CAR:'car',AST:'ast',SUE:'sue',Impacto:'weapon',Bloqueo:'bloqueo',Iniciativa:'iniciativa'});
export function linkedProfession(actor){
 if(actor?.type!=='avatar'||!actor.system?.jobUuid)return null;
 return Array.from(actor.items??[]).find(i=>i.type==='profession'&&i.getFlag?.('horizonte-estelar','linkedIdentity')&&i.getFlag?.('horizonte-estelar','identityKind')==='job'&&i.getFlag?.('horizonte-estelar','identitySource')===actor.system.jobUuid)??null;
}
export function initialProfessionTrait(actor,key,definition=linkedProfession(actor)){
 if(actor?.type!=='avatar'||!actor.system?.jobUuid||definition?.type!=='profession')return null;
 if(definition!==linkedProfession(actor)&&definition.uuid!==actor.system.jobUuid)return null;
 const details=definition.system?.details;
 if(details?.curriculum?.length)return null;
 const raw=String(details?.propiedades?.['Aptitud inicial orientativa']??'').trim();
 const parsed=raw.match(/^([+-]\d+)\s+(\S+)/);
 if(!parsed||scopeOfInitial[parsed[2]]!==key)return null;
 const bonus=Number(parsed[1]);if(!Number.isSafeInteger(bonus)||Math.abs(bonus)>3)return null;
 // En armas, la condición de distancia / cuerpo a cuerpo / presa se verifica en mesa.
 return {id:'initial-job:'+actor.system.jobUuid,name:definition.name+' · Aptitud inicial',description:raw,bonus,structured:true,initial:true};
}

// Interpret the 26 original domain descriptions without changing acquisition state.
export function legacyAptitudeTrait(i,key){const raw=String(i?.system?.details?.propiedades?.['Bonificación inicial']??'').trim();const m=raw.match(/^([+-]\d+)\s+(\S+)/);const scope=m?scopeOfInitial[m[2]]:null;return {eligible:!scope||!key||scope===key,bonus:scope&&m?Math.max(-3,Math.min(3,Number(m[1]))):0};}
