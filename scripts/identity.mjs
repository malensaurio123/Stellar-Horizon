import {localizeSurface,visibleText} from './localization.mjs';
import {formattedText,identityDescription} from './narrative.mjs?v=070';
export const kinds={species:{pack:'razas',type:'race',label:'raza'},job:{pack:'profesiones',type:'profession',label:'trabajo'}};
export const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
export function identityChanges(kind,item){
 const k=kinds[kind];if(!k||item?.type!==k.type||!item.uuid)throw Error('El documento no corresponde a '+(k?.label??'la selección')+'.');
 return {['system.'+kind]:item.name,['system.'+kind+'Uuid']:item.uuid};
}
export function identityPreview(item){
 const e=escapeHTML, s=item.system??{}, data=s.details?.propiedades??{};
 if(item.type==='race')return `<div class="he-choice-preview"><img src="${e(item.img)}" alt=""><div><h3>${e(item.name)}</h3><div class="he-lore-content">${identityDescription(item)}</div></div></div>`;
 return `<div class="he-choice-preview"><img src="${e(item.img)}" alt=""><div><h3>${e(item.name)}</h3><div class="he-lore-content">${identityDescription(item)}</div></div></div><details open><summary>Rasgos, aptitudes y formación</summary><dl>${Object.entries(data).map(([k,v])=>`<dt>${e(k)}</dt><dd>${formattedText(Array.isArray(v)?v.join(' · '):v)}</dd>`).join('')}</dl></details>`;
}
export async function getIdentity(kind,uuid,name){
 if(!kinds[kind])return null;
 if(uuid){try{const doc=await fromUuid(uuid);if(doc?.type===kinds[kind].type)return doc;}catch{}}
 if(!name)return null;
 try{const pack=game.packs.get('stellar-horizon.'+kinds[kind].pack);const idx=await pack?.getIndex();const entry=idx?.find?.(i=>i.name===name);return entry?await pack.getDocument(entry._id):null;}catch{return null;}
}
export async function pickIdentity(api,kind,current){
 const k=kinds[kind],pack=game.packs.get('stellar-horizon.'+k.pack);if(!pack)throw Error('Compendio no disponible.');
 const docs=[...await pack.getDocuments()].filter(d=>d.type===k.type).sort((a,b)=>a.name.localeCompare(b.name,'es'));
 if(!docs.length)throw Error('Compendio vacío.');
 const chosen=docs.find(d=>d.uuid===current)??null;
 const empty='<div class="he-choice-empty"><p>Selecciona una opción para ver su retrato, descripción y rasgos principales.</p></div>';
 const html=`<div class="he-choice"><label>Escoge ${k.label}<select name="choice"><option value="">— Elegir ${k.label} —</option>${docs.map(d=>`<option value="${escapeHTML(d.uuid)}" ${d===chosen?'selected':''}>${escapeHTML(d.name)}</option>`).join('')}</select></label><div data-he-preview>${chosen?identityPreview(chosen):empty}</div></div>`;
 const value=await api.DialogV2.wait({window:{title:visibleText('Seleccionar '+k.label)},position:{width:650},classes:['he-choice-dialog'],content:html,modal:true,rejectClose:false,render:(_event,dialog)=>{const root=dialog.element;localizeSurface(root);const sel=root.querySelector('[name=choice]');sel?.addEventListener('change',()=>{const d=docs.find(i=>i.uuid===sel.value);const preview=root.querySelector('[data-he-preview]');preview.innerHTML=d?identityPreview(d):empty;localizeSurface(preview);});},buttons:[{action:'accept',label:visibleText('Aceptar'),default:true,callback:(_e,b)=>b.form.elements.choice.value||null},{action:'cancel',label:visibleText('Cancelar'),callback:()=>null}]});
 return docs.find(d=>d.uuid===value)??null;
}
