import {calculate} from './rules.mjs?v=071';
import {bookKey} from './book-source.mjs';
export {bookKey,preserveBookSource} from './book-source.mjs';
// Fuente de estudio independiente del ejemplar y del dominio de aptitudes/técnicas.
import {carried} from './containers.mjs?v=060';
export const BOOK_TYPES=Object.freeze({book:'Libro',manual:'Manual',treatise:'Tratado',journal:'Diario / crónica',other:'Otro'});
export const BOOK_ATTRIBUTES=Object.freeze({int:'Inteligencia',ast:'Astucia',des:'Destreza',fue:'Fuerza',vit:'Vitalidad',agi:'Agilidad',car:'Carisma',sue:'Suerte'});
export const BOOK_REFERENCES=['aptitude','technique','profession','blueprint','background'];
const text=v=>String(v??'').trim();
const integer=(v,min,max,label)=>{if(v===''||v==null||!Number.isSafeInteger(Number(v))||Number(v)<min||Number(v)>max)throw Error(`${label}: valor fuera de rango (${min}–${max}).`);return Number(v);};
const valid=(v,o,f)=>Object.hasOwn(o,v)?v:f;
export function bookData(i){
 const d=i?.system?.details??{},p=d.bookProfile??{},legacy=d.contenido??{};
 const refs=Array.isArray(d.curriculum)?d.curriculum.filter(x=>typeof x?.uuid==='string'&&x.uuid).map(x=>x.kind==='recipe'?{...x,kind:'blueprint'}:x):[];
 const kind=valid(p.kind,BOOK_TYPES,refs.length?'manual':'book'),mode=p.mode==='reading'?'reading':'study';
 const attr=valid(p.attribute,BOOK_ATTRIBUTES,'int'),development=valid(p.development,BOOK_ATTRIBUTES,attr);
 const bounded=(v,min,max,f)=>Number.isSafeInteger(Number(v))&&v!==''&&v!=null&&Number(v)>=min&&Number(v)<=max?Number(v):f;
 return {kind,kindLabel:BOOK_TYPES[kind],mode,study:mode==='study',author:text(p.author),language:text(p.language),subject:text(p.subject),content:String(p.content??Object.entries(legacy).map(([k,v])=>`${k}: ${typeof v==='string'?v:JSON.stringify(v)}`).join('\n')),requirements:text(p.requirements),attribute:attr,attributeLabel:BOOK_ATTRIBUTES[attr],minimum:bounded(p.minimum,0,20,0),dc:bounded(p.dc,0,100,13),development,developmentLabel:BOOK_ATTRIBUTES[development],developmentDC:bounded(p.developmentDC,0,100,13),goal:bounded(p.goal,1,100,3),time:text(p.time),references:refs};
}
export function bookChanges(i,f){
 if(i?.type!=='book'||!Object.hasOwn(BOOK_TYPES,f.kind)||!['reading','study'].includes(f.mode)||!Object.hasOwn(BOOK_ATTRIBUTES,f.attribute)||!Object.hasOwn(BOOK_ATTRIBUTES,f.development))throw Error('Perfil de lectura inválido.');
 const {kind,mode,attribute,development}=f;
 return {'system.details.bookProfile':{kind,mode,attribute,development,author:text(f.author),language:text(f.language),subject:text(f.subject),content:String(f.content??''),requirements:text(f.requirements),minimum:integer(f.minimum,0,20,'Atributo mínimo'),dc:integer(f.dc,0,100,'Dificultad de comprensión'),developmentDC:integer(f.developmentDC,0,100,'Dificultad de desarrollo'),goal:integer(f.goal,1,100,'Marcas'),time:text(f.time)}};
}
export function bookRecords(actor){const raw=actor?.system?.details?.bookStudies;return Array.isArray(raw)?raw:[];}
export function bookProgress(actor,i){const p=bookData(i),r=bookRecords(actor).find(x=>x.key===bookKey(i)),understood=r?.understood===true,marks=understood?Math.min(p.goal,Math.max(0,Math.floor(Number(r?.marks)||0))):0,complete=understood&&marks>=p.goal;return {understood,marks,goal:p.goal,complete,pct:marks/p.goal*100,phase:understood?'development':'comprehension',status:!p.study?'Lectura libre':complete?'Estudio completado':understood?'Comprendido · en estudio':'Pendiente de comprensión'};}
export function assertBookStudy(actor,i,phase){
 if(!actor?.isOwner||!['avatar','real'].includes(actor.type)||i?.type!=='book'||!bookKey(i)||actor.items?.get?.(i.id)!==i)throw Error('Libro no disponible para este lector.');
 if(!i.system?.physical||!(Number(i.system.quantity)>0)||!carried(i,actor))throw Error('Equipa el libro o guárdalo en un contenedor que lleves encima.');
 if(Number(i.system.durability?.max)>0&&Number(i.system.durability?.value)<=0)throw Error('El ejemplar está deteriorado e inutilizable.');
 if(actor.system.health?.value<=0)throw Error('El personaje no puede actuar a 0 PV.');
 const p=bookData(i),s=bookProgress(actor,i);if(!p.study||s.complete||s.phase!==phase)throw Error('No hay una etapa de estudio disponible.');
 if((actor.type==='avatar'?calculate(actor.type,actor.system).a[p.attribute]:Number(actor.system.attributes?.[p.attribute]??0))<p.minimum)throw Error(`Requiere ${p.attributeLabel} permanente ≥ ${p.minimum}.`);
 return {p,s};
}
export function bookStudyResult(actor,i,phase,success){const {p,s}=assertBookStudy(actor,i,phase);const understood=s.understood||(phase==='comprehension'&&success),marks=s.marks+(phase==='development'&&success?1:0),key=bookKey(i);return {understood,marks,goal:p.goal,change:{'system.details.bookStudies':[...bookRecords(actor).filter(x=>x.key!==key),{key,name:i.name,understood,marks}]}};}
export function bookReference(i,ref){if(ref?.documentName!=='Item'||!BOOK_REFERENCES.includes(ref.type)||!ref.uuid||ref.parent?.documentName==='Actor')throw Error('Selecciona una definición de aptitud, técnica, profesión, trasfondo o plano.');const list=bookData(i).references;if(list.some(x=>x.uuid===ref.uuid))throw Error('La referencia ya existe.');return [...list,{uuid:ref.uuid,name:ref.name,kind:ref.type}];}
