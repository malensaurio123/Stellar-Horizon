/* --- Técnicas --- */
import {ATTR,calculate,etherState} from './rules.mjs?v=071';
import {acquired} from './training.mjs?v=071';
import {validDamageFormula} from './damage.mjs?v=031';
const AFFINITIES={ki:['ki','fue','des'],psy:['psy','int','des'],per:['per','des','agi'],none:['des','ast','sue']};
const integer=(v,min,max)=>{const n=Number(v);if(v===''||v==null||!Number.isSafeInteger(n)||n<min||n>max)throw Error('Valor de técnica inválido.');return n;};
export function techniqueConfig(item){
 const d=item.system?.details??{},raw=d.techniqueCombat;
 /* --- Compatibilidad --- */
 if(raw)return raw;
 if(item.name==='Golpe de Ki'||item.id==='0b7d9d730443458f'||String(item.getFlag?.('horizonte-estelar','trainingSource')??item.getFlag?.('horizonte-estelar','combatSource')??'').endsWith('0b7d9d730443458f'))return {enabled:true,affinity:'ki',cost:3,damage:'2d3',kiMultiplier:1,damageType:'Fuerza',bonus:0};
 const affinity=Object.keys(AFFINITIES).find(k=>ATTR[k]===d.principal?.Afinidad)??'none';
 return {enabled:false,affinity,cost:Math.max(0,Math.floor(Number(d.principal?.['Coste Éter'])||0)),damage:'',kiMultiplier:0,damageType:'Fuerza',bonus:0};
}
export const TECHNIQUE_MODES={attack:'Ataque',check:'Prueba sin daño',effect:'Efecto sin tirada'};
export const TECHNIQUE_KINDS=['Sin definir','Ofensiva','Defensiva','Apoyo','Curación','Control','Movimiento','Utilidad','Profesional','Personalizada'];
export const TECHNIQUE_ACTIONS=['Sin definir','Principal','Reacción','Interacción gratuita','Fuera de combate','Especial'];
const text=v=>String(v??'').trim();
const keys=['psy','ki','per'];
export function techniqueCosts(c){return Object.fromEntries(keys.map(k=>[k,c.costs?.[k]??(c.affinity===k?c.cost:0)]));}
export function validateTechnique(raw){
 if(!Object.hasOwn(AFFINITIES,raw.affinity))throw Error('Afinidad inválida.');
 const mode=raw.mode??'attack';if(!Object.hasOwn(TECHNIQUE_MODES,mode))throw Error('Modo inválido.');
 const costs=Object.fromEntries(keys.map(k=>[k,integer(techniqueCosts(raw)[k],0,1000)]));
 const cost=Object.values(costs).reduce((a,b)=>a+b,0),kiMultiplier=integer(raw.kiMultiplier,0,10),bonus=integer(raw.bonus,-30,30),damage=text(raw.damage),damageType=text(raw.damageType).slice(0,60);
 if(raw.enabled&&mode==='attack'&&!validDamageFormula(damage))throw Error('Indica una fórmula de daño válida, p. ej. 2d3 o 1d6+2.');
 if(!raw.costs&&Number(raw.cost)>0&&raw.affinity==='none')throw Error('Elige una afinidad para gastar Éter.');
 const mental=raw.mental??'actor';if(!['actor',...Object.keys(ATTR).filter(k=>!keys.includes(k))].includes(mental))throw Error('Atributo de presupuesto inválido.');
 const profileKeys=raw.profileKeys??AFFINITIES[raw.affinity];if(!Array.isArray(profileKeys)||profileKeys.length!==3||new Set(profileKeys).size!==3||profileKeys.some(k=>!Object.hasOwn(ATTR,k)))throw Error('Selecciona tres atributos distintos.');
 return {enabled:!!raw.enabled,affinity:raw.affinity,cost,costs,mode,mental,profileKeys,damage,kiMultiplier,damageType,bonus};
}
export function techniqueDefinition(item){const d=item.system?.details??{},t=d.techniqueDefinition??{};return {profile:{kind:'Sin definir',action:d.propiedades?.Acción??'Sin definir',range:'',targets:'',duration:'',magnitude:'',...t.profile},requirements:{conditions:d.propiedades?.Requisito??'',components:'',equipment:'',knowledge:'',...t.requirements},effects:{effect:d.propiedades?.Ejecución??'',critical:'',fumble:'',maintenance:'',...t.effects},learning:{sources:d.fabricacion?.Aprendizaje??'',practice:'',comprehension:'',...t.learning},modules:Array.isArray(t.modules)?t.modules:[]};}
export function techniqueDefinitionChanges(item,section,f,index=-1){if(item.type!=='technique')throw Error('Solo técnicas.');const d=structuredClone(item.system?.details?.techniqueDefinition??{}),base=techniqueDefinition(item);if(section==='modules'){const list=base.modules.map(x=>({...x}));if(f.remove){if(!list[index])throw Error('Módulo inexistente.');list.splice(index,1);}else{const v={name:text(f.name),affinity:f.affinity,cost:integer(f.cost,0,1000),purpose:text(f.purpose),requirements:text(f.requirements),marks:integer(f.marks,1,999),effect:text(f.effect)};if(!v.name||!keys.includes(v.affinity))throw Error('Nombre y reserva requeridos.');if(index===-1)list.push(v);else{if(!list[index])throw Error('Módulo inexistente.');list[index]=v;}}d.modules=list;}else{if(!['profile','requirements','effects','learning'].includes(section))throw Error('Sección inválida.');d[section]=Object.fromEntries(Object.keys(base[section]).map(k=>[k,text(f[k])]));}return {'system.details.techniqueDefinition':d};}
export function techniqueDamage(config,a){
 const base=config.damage.replace(/\s/g,'');const extra=config.kiMultiplier*(a.ki??0);
 if(/^\d+$/.test(base))return String(Number(base)+extra);
 const m=base.match(/^(\d+d\d+)([+-]\d+)?$/i);if(!m)throw Error('Fórmula de daño inválida.');const n=Number(m[2]??0)+extra;return m[1]+(n>0?'+'+n:n<0?String(n):'');
}
export function techniqueState(actor,item){
 if(!acquired(item))throw Error('Esta técnica aún no se ha aprendido.');
 const config=validateTechnique(techniqueConfig(item));if(!config.enabled)throw Error('Esta técnica todavía no tiene ejecución configurada.');
 const s=actor.system,a=calculate(actor.type,s).a,e=etherState(actor.type,s),k=config.affinity,used=keys.filter(x=>config.costs[x]>0),required=new Set([...used,...(k==='none'?[]:[k])]);
 for(const x of required)if(!s.access?.[x]||!a[x])throw Error('Necesitas acceso y al menos 1 punto de '+ATTR[x]+'.');
 const m=a[config.mental==='actor'?(s.mental==='ast'?'ast':'int'):config.mental]??0;
 if(config.cost>m+used.reduce((n,x)=>n+a[x],0)||used.some(x=>config.costs[x]>m+a[x]))throw Error('La técnica supera tu capacidad modular (atributo de apoyo + afinidades).');
 if(e.manual&&used.length>1)throw Error('La técnica mixta requiere reservas independientes de Éter.');
 const spend={},refund={};for(const x of used){const value=e.manual?e.value:e.pools.find(r=>r.key===x)?.value??0;if(value<config.costs[x])throw Error('Éter insuficiente en '+ATTR[x]+'.');const path=e.manual?'system.etherPool.value':'system.ether.'+x;spend[path]=value-config.costs[x];refund[path]=value;}
 const damage=config.mode==='attack'?techniqueDamage(config,a):'',affinity=e.manual?'Reserva total':used.length?used.map(x=>`${ATTR[x]} ${config.costs[x]}`).join(' · '):ATTR[k]??'Sin afinidad';
 const available=e.manual?e.value:used.reduce((n,x)=>n+(e.pools.find(r=>r.key===x)?.value??0),0);
 return {config,profile:{keys:config.profileKeys,weights:[70,20,10],bonus:config.bonus,techniqueInfo:{cost:config.cost,available,affinity,damage,damageType:config.damageType}},damage,spend,refund};
}
export function techniqueSummary(item){const c=techniqueConfig(item),costs=techniqueCosts(c),p=c.profileKeys??AFFINITIES[c.affinity];return {...c,costs,mode:c.mode??'attack',mental:c.mental??'actor',profileKeys:p,modeLabel:TECHNIQUE_MODES[c.mode??'attack'],affinityLabel:ATTR[c.affinity]??'Sin afinidad',formula:c.enabled?p?.map((k,i)=>`${ATTR[k]} ${[70,20,10][i]}%`).join(' · '):'',damageLabel:c.enabled&&(c.mode??'attack')==='attack'?`${c.damage}${c.kiMultiplier?' + '+c.kiMultiplier+' × Ki':''}`:'—'};}
