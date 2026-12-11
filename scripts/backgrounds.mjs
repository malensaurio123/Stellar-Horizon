// Manual V, 5.1–5.9: experiencias previas, no clase ni atributos gratuitos.
export const BACKGROUND_SCOPES={virtual:'Universo virtual',real:'Mundo real'};
export const BACKGROUND_SECTIONS={
 profile:{scope:'Ámbito',origin:'Procedencia y sociedad de referencia',technology:'Contexto tecnológico',requirements:'Condiciones de acceso / historia previa',trait:'Particularidad narrativa'},
 benefits:{domain:'Aptitud de dominio sugerida',knowledge:'Conocimientos y experiencias',languages:'Idiomas aprendibles',jargon:'Jergas y notaciones',sources:'Fuentes de formación',opportunities:'Oportunidades de aprendizaje y acceso'},
 social:{contacts:'Contactos y redes potenciales',resources:'Recursos y acceso a bienes',economy:'Perfil económico cualitativo',reputation:'Reconocimiento y alcance local',obligations:'Favores, obligaciones, deudas y riesgos'}
};
export const BACKGROUND_REF_TYPES={aptitude:'Aptitud',technique:'Técnica',profession:'Profesión',book:'Libro / manual',blueprint:'Plano'};
const text=v=>String(v??'').trim();
const fields=(d,section)=>Object.fromEntries(Object.keys(BACKGROUND_SECTIONS[section]).map(k=>[k,text(d?.[k])]));
const check=i=>{if(i?.type!=='background')throw Error('Solo se admiten trasfondos.');};
export function backgroundData(item){
 const s=item?.system??{},d=s.details??{},p=d.background??{},legacy=d.propiedades??{};
 const combined=text(legacy['Contactos y recursos']);
 const [contacts,...rest]=combined.split(';');
 const profile=fields({scope:'virtual',trait:s.description,...p.profile},'profile');
 if(!Object.hasOwn(BACKGROUND_SCOPES,profile.scope))profile.scope='virtual';
 return {profile,scopeLabel:BACKGROUND_SCOPES[profile.scope],benefits:fields({domain:legacy['Aptitud opcional'],...p.benefits},'benefits'),social:fields({contacts,resources:rest.join(';').trim(),...p.social},'social'),references:(Array.isArray(p.references)?p.references:[]).map(r=>({...r,typeLabel:BACKGROUND_REF_TYPES[r.kind]??r.kind}))};
}
export function backgroundChanges(item,section,form){check(item);if(!Object.hasOwn(BACKGROUND_SECTIONS,section))throw Error('Sección inválida.');const p=structuredClone(item.system?.details?.background??{});const value=fields(form,section);if(section==='profile'&&!Object.hasOwn(BACKGROUND_SCOPES,value.scope))throw Error('Ámbito inválido.');p[section]=value;return {'system.details.background':p};}
export function backgroundReference(item,doc,form,index=-1){check(item);const p=structuredClone(item.system?.details?.background??{});const list=Array.isArray(p.references)?p.references:[];if(!doc?.uuid||doc.parent||!Object.hasOwn(BACKGROUND_REF_TYPES,doc.type)||doc.uuid===item.uuid||!text(doc.name))throw Error('Referencia de trasfondo inválida.');if(index!==-1&&(!Number.isInteger(index)||!list[index]))throw Error('Referencia inexistente.');if(list.some((x,i)=>i!==index&&x.uuid===doc.uuid))throw Error('La referencia ya está vinculada.');const v={uuid:doc.uuid,name:text(doc.name),kind:doc.type,requirements:text(form.requirements),source:text(form.source)};if(index===-1)list.push(v);else list[index]=v;p.references=list;return {'system.details.background':p};}
export function backgroundRemove(item,index){check(item);const p=structuredClone(item.system?.details?.background??{});if(!Number.isInteger(index)||!p.references?.[index])throw Error('Referencia inexistente.');p.references.splice(index,1);return {'system.details.background':p};}
