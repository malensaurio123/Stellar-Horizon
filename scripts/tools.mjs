import {equipmentData} from './equipment.mjs?v=061';
export const TOOL_FIELDS={general:'Uso general',extraction:'Extracción y recolección',craft:'Fabricación y refinamiento',repair:'Reparación y mantenimiento',medical:'Tratamiento médico',analysis:'Inspección y diagnóstico',other:'Otro oficio'};
export const TOOL_COMPLEXITY={simple:'Sencilla',professional:'Profesional',specialized:'Especializada'};
export const TOOL_QUALITY=['Sin límite definido','Deficiente','Estándar','Buena','Excelente','Excepcional'];
const attrs=['fue','des','vit','agi','int','car','ast','sue'];
const text=v=>String(v??'').trim();
const fields=['name','target','method','requirements','installation','supplies','time','output','complication'];
const legacy={
 'Kit de primeros auxilios':['medical','Tratamiento','Instrumental y consumibles; conocimientos de tratamiento.'],
 'Pico minero':['extraction','Extracción manual','Rendimiento según depósito.'],
 'Extractor láser':['extraction','Extracción láser','Energía y formación requeridas.'],
 'Kit de herrería':['craft','Metalurgia artesanal','Taller y receta según proceso.'],
 'Instrumental de artífice':['craft','Ensamblaje fino','Mantenimiento y ensamblaje.'],
 'Kit de alquimia':['craft','Preparación alquímica','Taller según receta.'],
 'Herramientas de mecánico':['repair','Reparación convencional','Según diagnóstico y requisitos del objeto.']
};
export function toolMethod(f){const m=Object.fromEntries(fields.map(k=>[k,text(f[k])]));if(!m.name)throw Error('Indica el nombre del método.');if(!Object.hasOwn(TOOL_FIELDS,f.kind)||!Object.hasOwn(TOOL_COMPLEXITY,f.complexity)||!['effect','check'].includes(f.mode)||!attrs.includes(f.attribute)||!TOOL_QUALITY.includes(f.quality))throw Error('Perfil profesional inválido.');const dc=f.dc===''||f.dc==null?null:Number(f.dc);if(dc!==null&&(!Number.isInteger(dc)||dc<0||dc>100))throw Error('Dificultad fuera de rango (0–100).');return {...m,kind:f.kind,complexity:f.complexity,mode:f.mode,attribute:f.attribute,quality:f.quality,dc};}
export function toolData(i){if(i?.type!=='tool')return null;const p=equipmentData(i),d=i.system.details??{},raw=d.toolMethods,l=legacy[i.name];const blank={name:'Uso profesional',kind:'general',complexity:'simple',mode:p.mode,attribute:p.attribute,quality:TOOL_QUALITY[0],dc:null,target:'',method:p.function,requirements:p.requirements,installation:'',supplies:'',time:p.duration,output:p.effect,complication:''};const fallback=l?[{...blank,kind:l[0],name:l[1],method:p.function,requirements:[p.requirements,l[2]].filter(Boolean).join(' · ')}]:[];const methods=(Array.isArray(raw)?raw:fallback).map(x=>{const m=toolMethod({...blank,...x});return {...m,kindLabel:TOOL_FIELDS[m.kind],complexityLabel:TOOL_COMPLEXITY[m.complexity],modeLabel:m.mode==='check'?'Prueba 3d8':'Sin tirada',dcLabel:m.dc===null?'Según situación':String(m.dc)};});return {methods,blank};}
export function toolContext(m){return [TOOL_FIELDS[m.kind],TOOL_COMPLEXITY[m.complexity],m.target&&'Objetivo / recurso: '+m.target,m.method&&'Método: '+m.method,m.requirements&&'Requisitos: '+m.requirements,m.installation&&'Instalación: '+m.installation,m.supplies&&'Insumos / energía externa: '+m.supplies,m.time&&'Tiempo: '+m.time,m.quality!==TOOL_QUALITY[0]&&'Calidad máxima: '+m.quality].filter(Boolean).join(' · ');}
export function toolMethodsChange(i,index,form){const methods=toolData(i)?.methods;if(!methods)throw Error('No es una herramienta.');if(index!==-1&&(!Number.isInteger(index)||index<0||index>=methods.length))throw Error('Método no disponible.');const next=methods.map(toolMethod);if(form===null){if(index<0)throw Error('Método no disponible.');next.splice(index,1);}else if(index===-1){if(next.length>=50)throw Error('Máximo 50 métodos.');next.push(toolMethod(form));}else next[index]=toolMethod(form);return {'system.details.toolMethods':next};}
