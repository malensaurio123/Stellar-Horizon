import {localizeSurface} from './localization.mjs';
/* --- Presentación segura del chat --- */
const TAGS=new Set(['SECTION','DIV','SPAN','I','B','STRONG','SMALL','LABEL','SELECT','OPTION','BUTTON','P','BR','EM','UL','LI']);
const ATTRS=new Set(['class','title','type','value','selected','disabled','hidden','aria-live','aria-label']);
const DATA=new Set(['data-he-apply-damage','data-he-cancel-damage','data-he-damage-target','data-he-target-name','data-he-damage-slot','data-he-damage-result','data-he-base-damage','data-he-roll-damage']);
export function chatFragment(markup){
 const template=document.createElement('template');template.innerHTML=String(markup??'');
 for(const node of [...template.content.querySelectorAll('*')]){
  if(!TAGS.has(node.tagName)){node.remove();continue;}
  for(const a of [...node.attributes])if(!ATTRS.has(a.name)&&!DATA.has(a.name))node.removeAttribute(a.name);
 }
 localizeSurface(template.content);
 return template.content;
}
export function setChatContent(node,markup){
 if(typeof node?.replaceChildren==='function')node.replaceChildren(chatFragment(markup));
 else if(node)node.textContent=String(markup??'');
}
