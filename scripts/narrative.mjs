import {raceData,raceTraitRecords} from './races.mjs?v=071';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function inline(s){return esc(s).replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');}
export function formattedText(value){
 const lines=String(value??'').replace(/\r\n?/g,'\n').split('\n');
 const out=[];let list=[];
 const flush=()=>{if(list.length){out.push('<ul class="he-lore-list">'+list.map(x=>'<li>'+inline(x)+'</li>').join('')+'</ul>');list=[];}};
 for(const line of lines){const s=line.trim();if(!s){flush();continue;}const m=s.match(/^[-*]\s+(.+)$/);if(m){list.push(m[1]);continue;}flush();out.push('<p>'+inline(s)+'</p>');}flush();return out.join('');
}
export function identityDescription(item){
 const text=String(item?.system?.description??'');
 if(item?.type==='race'){
  const r=raceData(item);const entries={'Acceso especial':r.accessLabel,'Idioma nativo':r.profile.nativeLanguage,'Otros idiomas':r.profile.languages,'Comunicación':r.profile.communication,'Procedencia':r.profile.origin,'Talla y longevidad':[r.biology.size,r.biology.longevity].filter(Boolean).join('; '),'Biología y ambiente':r.biology.biology,'Anatomía y sentidos':r.biology.anatomy,'Necesidades':r.biology.needs,'Tratamiento':r.biology.treatment,'Adaptaciones ambientales':r.biology.environment,...raceTraitRecords(item)};
  const freeText=text.split(/\r?\n/).filter(line=>!/^\s*[-*]\s+\*\*[^*]+:\*\*/.test(line)).join('\n').trim();
  return '<div class="he-lore-sections">'+(freeText?formattedText(freeText):'')+Object.entries(entries).filter(([,v])=>v).map(([k,v])=>`<section class="he-lore-block"><h4>${esc(k)}</h4>${formattedText(v)}</section>`).join('')+'</div>';
 }
 if(item?.type==='profession'){
  /* --- Formato profesional --- */
  const m=text.match(/^(.+?:\s*formación profesional abierta\.)\s*(.*?)\s*Oportunidades:\s*(.*?)\.\s*(No concede atributos ni técnicas automáticamente\.)\s*$/s);
  if(m)return `<div class="he-lore-sections"><p class="he-lore-lead">${inline(m[1])}</p><section class="he-lore-block"><h4>Formación fundamental</h4>${formattedText(m[2])}</section><section class="he-lore-block"><h4>Oportunidades profesionales</h4>${formattedText(m[3])}</section><p class="he-lore-rule">${inline(m[4])}</p></div>`;
 }
 return formattedText(text);
}
export function characterNotes(system={},type='real'){
 const n=system.details?.narrative??{};
 if(type==='creature'){
  const c=system.details?.creatureNotes??{};
  return [
   {label:'Resumen de encuentro',icon:'fa-paw',path:'system.description',value:system.description??'',rows:5,hint:'Qué es la criatura, cómo se presenta y qué impresión genera.'},
   {label:'Comportamiento',icon:'fa-eye',path:'system.details.creatureNotes.behavior',value:c.behavior??'',rows:4,hint:'Rutinas, agresividad, patrón de caza o reacción habitual.'},
   {label:'Debilidades y observaciones',icon:'fa-burst',path:'system.details.creatureNotes.weaknesses',value:c.weaknesses??'',rows:4,hint:'Pistas tácticas, vulnerabilidades, resistencias conocidas o señales útiles.'},
   {label:'Notas del director',icon:'fa-note-sticky',path:'system.notes',value:system.notes??'',rows:6,hint:'Botín, condiciones especiales, variantes o cualquier recordatorio importante.'}
  ];
 }
 return [
  {label:'Historia del personaje',icon:'fa-book-open',path:'system.details.narrative.history',value:n.history??'',rows:7,hint:'Origen, acontecimientos y evolución del personaje.'},
  {label:'Descripción y apariencia',icon:'fa-user',path:'system.description',value:system.description??'',rows:4,hint:'Aspecto, personalidad y forma de presentarse.'},
  {label:'Particularidades',icon:'fa-fingerprint',path:'system.details.narrative.particularities',value:n.particularities??'',rows:4,hint:'Costumbres, manías, gustos, temores o detalles distintivos.'},
  {label:'Objetivos y motivaciones',icon:'fa-bullseye',path:'system.details.narrative.goals',value:n.goals??'',rows:4,hint:'Metas, deseos y asuntos pendientes.'},
  {label:'Vínculos y relaciones',icon:'fa-users',path:'system.details.narrative.relationships',value:n.relationships??'',rows:4,hint:'Familia, amistades, rivales y personas importantes.'},
  {label:'Notas importantes',icon:'fa-note-sticky',path:'system.notes',value:system.notes??'',rows:6,hint:'Recordatorios, descubrimientos y datos que quieras conservar.'}
 ].filter(f=>type!=='avatar'||f.path!=='system.details.narrative.history');
}
