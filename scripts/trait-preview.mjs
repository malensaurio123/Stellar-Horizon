import {escapeHTML as esc} from './identity.mjs?v=025';
import {learning,study} from './training.mjs?v=071';
// Texto informativo únicamente: no cambia la elegibilidad ni los bonos de tirada.
export function traitDescription(item){
 const grade=learning(item)?.grades?.[(study(item).grade??0)-1];
 const raw=String(item.system?.details?.propiedades?.['Bonificación inicial']??'').trim();
 const description=String(item.system?.description??'').trim();
 return [...new Set([String(grade?.effect??'').trim()||raw,description].filter(Boolean))].join('\n');
}
export function traitField(label,traits){
 return `<label>${esc(label)}<select name="trait" aria-label="${esc(label)}"><option value="">Ninguno</option>${traits.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</select></label><div class="he-trait-preview" data-he-trait-preview hidden aria-live="polite">${traits.map(t=>`<div data-he-trait-entry="${esc(t.id)}" hidden><strong>${esc(t.name)}</strong><p>${esc(t.description||'Sin descripción registrada.')}</p></div>`).join('')}</div>`;
}
export function syncTraitPreview(root){
 const select=root.querySelector('[name=trait]'),preview=root.querySelector('[data-he-trait-preview]');
 if(!select||!preview)return;
 let visible=false;
 for(const entry of preview.querySelectorAll('[data-he-trait-entry]')){entry.hidden=!select.value||entry.dataset.heTraitEntry!==select.value;if(!entry.hidden)visible=true;}
 preview.hidden=!visible;
}
