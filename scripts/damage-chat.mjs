import {visibleText,tr} from './localization.mjs';
import {setting,mayResolveDamage} from './settings.mjs';
import {setChatContent} from './safe-chat.mjs';
import {kineticForDamage} from './cartridges.mjs?v=055';
import {armorAbsorption} from './armors.mjs?v=054';
import {vehicleDamage} from './vehicles.mjs?v=050';
import {damageMultiplier} from './affinities.mjs?v=042';
import {damagePlan,mitigationBase,findProtection,SLOT_BY_ZONE,DAMAGE_SLOTS,validDamageFormula} from './damage.mjs?v=054';
import {escapeHTML as esc} from './identity.mjs?v=025';
const ID='horizonte-estelar',busy=new Set();
const status=m=>m.getFlag(ID,'damageResolution');
const check=m=>m.getFlag(ID,'check');
const allowed=m=>mayResolveDamage(game.user,m);
const canRoll=m=>m?.isContentVisible!==false&&(game.user?.isGM?allowed(m):m.isOwner===true);
const preferred=(targets,controlled)=>setting('targetPriority')==='controlled'?(controlled.length?controlled:targets):(targets.length?targets:controlled);
function selected(){const targets=Array.from(game.user?.targets??[]),controlled=Array.from(globalThis.canvas?.tokens?.controlled??[]);const chosen=preferred(targets,controlled);return chosen.length===1?chosen[0]:null;}
function targetFor(p){const t=p.areaAttack?Array.from(game.user?.targets??[]).find(t=>t.document?.uuid===p.aim?.targetUuid):selected();if(!t?.actor||!(p.vehicleAttack?['vehicle']:['avatar','real','creature']).includes(t.actor.type))return null;if(p.aim?.targetUuid&&t.document?.uuid!==p.aim.targetUuid)return null;return t;}
function canDamage(t){return !!t?.actor&&(game.user?.isGM||t.actor.isOwner);}
export function damagePanel(p,success){if(p.freeAttack)return freeDamagePanel(p);if(!success||!p.damageReady||!p.damageFormula)return '';return `<div class="he-damage-action"><strong>Daño ${p.aptitude?'de la aptitud':p.creatureAbility?'de la habilidad':p.technique?'de la técnica':'del arma'}: ${esc(p.damageFormula)} · ${esc(p.damageType||'Sin tipo')}</strong><small>Aplica únicamente si el objetivo no se defendió con éxito.</small><div class="he-damage-buttons"><div class="he-damage-multis"><span>Aplicar daño</span><button type="button" data-he-apply-damage="2">×2</button><button type="button" data-he-apply-damage="1">×1</button><button type="button" data-he-apply-damage="0.5">1/2</button><button type="button" data-he-apply-damage="0.25">1/4</button><button type="button" data-he-apply-damage="auto" class="he-damage-auto" hidden>Automático · según ficha</button></div><span class="he-damage-target" data-he-damage-target title="Selecciona un token"><i class="fa-solid fa-user"></i></span></div><small data-he-target-name>Selecciona un objetivo</small>${p.aim?.id==='small'?`<label>Zona del impacto<select data-he-damage-slot><option value="">Escoger zona</option>${Object.entries(DAMAGE_SLOTS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>`:''}<button type="button" data-he-cancel-damage class="he-damage-cancel">Anular impacto (defensa exitosa)</button><div data-he-damage-result></div></div>`;}
function resultHTML(s){if(s.state==='cancelled')return `<strong>Impacto anulado · sin daño${s.reason?' · '+esc(s.reason):''}</strong>`;if(s.state==='superseded')return '<strong>Tirada reemplazada por Inspiración</strong>';if(s.state==='pending')return '<strong>Resolución en curso. No repetir.</strong>';if(s.state==='error')return '<strong>Revisión necesaria por el director. No repetir automáticamente.</strong>';if(s.state!=='applied')return '';if(s.vehicle)return `<strong>Daño aplicado: ${s.damage} · ${esc(s.target)}</strong><small>Multiplicador: ×${s.multiplier}</small><small>Escudos: ${s.shieldBefore} → ${s.shieldAfter}</small><small>Umbral efectivo: ${s.threshold} · mitigación ${s.mitigated}</small><small>Blindaje: ${s.armorBefore}/${s.armorMax} → ${s.armorAfter}/${s.armorMax} (−${s.wear})</small>${s.part?`<small>${esc(s.part)}: −${s.partLost} · durabilidad ${s.partAfter}</small>`:''}<small>Integridad: ${s.integrityBefore} → ${s.integrityAfter}${s.integrityAfter===0?' · Inutilizado':''}</small>`;return `<strong>Daño aplicado: ${s.damage} · ${esc(s.target)}</strong><small>Multiplicador: ×${s.multiplier??1}${s.automatic?` · ${esc(({normal:"Normal",resistance:"Resistencia",immunity:"Inmunidad",vulnerability:"Vulnerabilidad"})[s.affinity]??"")}`:" · manual"}</small><small>Cinética: ${s.kineticBefore} → ${s.kineticAfter} (−${s.absorbed})</small><small>${s.item?`${esc(s.item)} · absorción ${Math.round((s.protectionFactor??0)*100)} % · mitigación ${s.mitigated} · durabilidad ${s.durabilityBefore}/${s.durabilityMax} → ${s.durabilityAfter}/${s.durabilityMax} (−${s.wear})`:'Sin protección asignada a la zona'}</small><small>Vida: ${s.lifeBefore} → ${s.lifeAfter} (−${s.lifeLost})${s.through>s.lifeLost?` · daño excedente ${s.through-s.lifeLost}`:''}</small>`;}
function sync(panel,m){
 const p=check(m)?.params;if(!p)return;if(p.freeAttack){syncFree(panel,m);return;}
 const t=targetFor(p),s=status(m),buttons=[...panel.querySelectorAll('[data-he-apply-damage]')],cancel=panel.querySelector('[data-he-cancel-damage]'),icon=panel.querySelector('[data-he-damage-target]'),name=panel.querySelector('[data-he-target-name]'),zone=panel.querySelector('[data-he-damage-slot]'),result=panel.querySelector('[data-he-damage-result]');
 const defense=m.getFlag(ID,'vehicleDefense');const locked=!!s||busy.has(m.id)||!allowed(m)||['pending','error','success'].includes(defense?.state);
 for(const b of buttons)b.disabled=locked||!canDamage(t)||!!(zone&&!zone.value)||!validDamageFormula(p.damageFormula);
 cancel.disabled=locked;
 icon.classList.toggle('he-target-on',!!t);
 icon.title=t?.name??tr('Selecciona un token');
 name.textContent=visibleText(s?.target??(t?`${t.name}${canDamage(t)?'':' · requiere director'}`:p.aim?.targetUuid?'Selecciona el objetivo original':'Selecciona un único token'));
 if(s){setChatContent(result,resultHTML(s));for(const b of buttons)b.hidden=true;cancel.hidden=true;if(zone)zone.disabled=true;}
 else{for(const b of buttons)b.hidden=b.dataset.heApplyDamage==='auto'&&(!setting('autoAffinity')||t?.actor?.type!=='creature');cancel.hidden=false;if(zone)zone.disabled=false;setChatContent(result,defense?`<small>${esc(defense.kind)} · ${defense.state==='failed'?'Fallida · puede aplicarse el daño':defense.state==='pending'?'Resolución de defensa en curso':defense.state==='error'?'Revisión por el director requerida':'Resuelta'}</small>`:'');}
}
export function refreshDamageTargets(){for(const panel of document.querySelectorAll('.he-damage-action[data-he-message]')){const m=game.messages.get(panel.dataset.heMessage);if(m)sync(panel,m);}}
async function resolve(m,panel,cancel=false,multiplier=1){if((!cancel&&(![2,1,.5,.25,'auto'].includes(multiplier)||(multiplier==='auto'&&!setting('autoAffinity'))))||!allowed(m)||busy.has(m.id)||status(m)||['pending','error','success'].includes(m.getFlag(ID,'vehicleDefense')?.state))return;const data=check(m),p=data?.params;if(!p?.damageReady||data.total<p.dc)return;const t=targetFor(p);if(!cancel&&!canDamage(t))return;const slot=SLOT_BY_ZONE[p.aim?.id]??panel.querySelector('[data-he-damage-slot]')?.value;if(!cancel&&(!DAMAGE_SLOTS[slot]||!validDamageFormula(p.damageFormula)))return;
 busy.add(m.id);sync(panel,m);let started=false;
 try{if(cancel){await m.setFlag(ID,'damageResolution',{state:'cancelled'});return;}
 const a=t.actor;const resolution=damageMultiplier(a,p.damageType,multiplier);multiplier=resolution.multiplier;const roll=await new (foundry.dice?.Roll??globalThis.Roll)(p.damageFormula).evaluate();if(!Number.isFinite(roll.total))throw Error('Daño inválido.');
 const scaled=Math.max(0,Math.floor((roll.total*multiplier)+1e-6));
 if(a.type==='vehicle'){const plan=vehicleDamage(a.system,scaled,{partId:p.vehiclePartId??'',bypass:!!p.vehicleBypass});const {changes,...report}=plan;if(status(m))return;const record={...report,state:'pending',vehicle:true,target:t.name,tokenUuid:t.document.uuid,multiplier,baseDamage:roll.total,by:game.user.id};await m.setFlag(ID,'damageResolution',record);started=true;await a.update(changes);await m.setFlag(ID,'damageResolution',{...record,state:'applied'});if(a.sheet?.rendered)await a.sheet.render({force:true});return;}
 const item=a.type==='real'?null:findProtection(a,slot),s=a.system,d=item?.system.durability;const plan=damagePlan({damage:scaled,kinetic:['real','creature'].includes(a.type)?0:kineticForDamage(a),health:s.health?.value,durability:d?.value,max:d?.max,base:mitigationBase(item,p.damageType),absorption:armorAbsorption(item,p.damageType),protectedZone:!!item});
 if(status(m))return;const record={...plan,state:'pending',target:t.name,tokenUuid:t.document.uuid,slot,item:item?.name??'',itemId:item?.id??'',by:game.user.id,...resolution,multiplier,baseDamage:roll.total,damage:scaled};await m.setFlag(ID,'damageResolution',record);started=true;
 if(item&&plan.wear)await item.update({'system.durability.value':plan.durabilityAfter});const changes={};if(plan.absorbed)changes['system.kinetic.value']=plan.kineticAfter;if(plan.lifeLost)changes['system.health.value']=plan.lifeAfter;if(Object.keys(changes).length)await a.update(changes);
 await m.setFlag(ID,'damageResolution',{...record,state:'applied'});if(a.sheet?.rendered)await a.sheet.render({force:true});
 }catch(e){console.error('Horizonte Estelar | daño',e);if(started)try{await m.setFlag(ID,'damageResolution',{...status(m),state:'error'});}catch{}ui.notifications.error('No se pudo resolver el daño. '+(started?'Revisa los valores antes de repetir.':e.message));}finally{busy.delete(m.id);sync(panel,m);refreshDamageTargets();}}
export function bindDamagePanel(message,root){const panel=root.querySelector('.he-damage-action');if(!panel?.querySelector)return;if(check(message)?.params?.freeAttack){bindFree(message,panel);return;}panel.dataset.heMessage=message.id; if(!panel.dataset.heBound){panel.dataset.heBound='1';for(const btn of panel.querySelectorAll('[data-he-apply-damage]'))btn.addEventListener('click',e=>{e.preventDefault();void resolve(message,panel,false,btn.dataset.heApplyDamage==='auto'?'auto':Number(btn.dataset.heApplyDamage));});panel.querySelector('[data-he-cancel-damage]').addEventListener('click',e=>{e.preventDefault();void resolve(message,panel,true);});panel.querySelector('[data-he-damage-slot]')?.addEventListener('change',()=>sync(panel,message));}sync(panel,message);}

/* Daño libre y resolución por objetivo */
function freeDamagePanel(p){
 if(!p.damageReady||!p.damageFormula)return '';
 return `<div class="he-damage-action he-free-damage"><strong>Daño · ${esc(p.damageType||'Sin tipo')}</strong><div class="he-damage-value" data-he-base-damage>—</div><button type="button" data-he-roll-damage>Tirar daño</button><small data-he-target-name>Sin objetivos seleccionados</small>${p.areaAttack||p.aim?.id==='small'?`<label>Zona de protección<select data-he-damage-slot>${p.areaAttack?'':'<option value="">Escoger zona</option>'}${Object.entries(DAMAGE_SLOTS).map(([k,v])=>`<option value="${k}"${p.areaAttack&&k==='torso'?' selected':''}>${v}</option>`).join('')}</select></label>`:''}<div class="he-damage-multis"><span>Aplicar daño</span><button type="button" data-he-apply-damage="2">×2</button><button type="button" data-he-apply-damage="1">×1</button><button type="button" data-he-apply-damage="0.5">½</button><button type="button" data-he-apply-damage="0.25">¼</button><button type="button" class="he-damage-auto" data-he-apply-damage="auto">Afinidad</button></div><button type="button" data-he-cancel-damage>Sin daño</button><div data-he-damage-result></div></div>`;
}
export function damageTargetKey(t){return String(t?.actor?.uuid??t?.document?.uuid??'').replace(/[^a-zA-Z0-9_-]/g,c=>'_'+c.charCodeAt(0).toString(16)+'_');}
export function freeDamageTargets(p,targets,controlled){
 const chosen=preferred(targets,controlled);
 const types=p.vehicleOrigin?['vehicle','avatar','real','creature']:['avatar','real','creature'];
 const valid=chosen.filter(t=>t?.actor&&types.includes(t.actor.type)&&damageTargetKey(t));
 if(!p.areaAttack&&chosen.length!==1)return [];
 const unique=new Map();for(const t of valid)if(!unique.has(damageTargetKey(t)))unique.set(damageTargetKey(t),t);return [...unique.values()];
}
const freeTargets=p=>freeDamageTargets(p,Array.from(game.user?.targets??[]),Array.from(globalThis.canvas?.tokens?.controlled??[]));
const openState=m=>status(m)??{state:'open',results:{}};
export function pendingFreeTargets(p,s,targets){if(s.state!=='open'||(!p.areaAttack&&Object.keys(s.results??{}).length))return [];return targets.filter(t=>!s.results?.[damageTargetKey(t)]);}
function syncFree(panel,m){
 const p=check(m)?.params,s=openState(m),targets=freeTargets(p),pending=pendingFreeTargets(p,s,targets),locked=busy.has(m.id)||!allowed(m)||s.state!=='open',eligible=pending.length>0&&pending.every(canDamage),slot=panel.querySelector('[data-he-damage-slot]');
 const value=panel.querySelector('[data-he-base-damage]'),roll=panel.querySelector('[data-he-roll-damage]'),name=panel.querySelector('[data-he-target-name]'),cancel=panel.querySelector('[data-he-cancel-damage]');
 value.textContent=Number.isFinite(s.baseDamage)?String(s.baseDamage):'—';roll.disabled=busy.has(m.id)||!canRoll(m)||s.state!=='open'||Number.isFinite(s.baseDamage)||(!p.areaAttack&&Object.keys(s.results??{}).length>0)||!validDamageFormula(p.damageFormula);roll.hidden=Number.isFinite(s.baseDamage)||(!p.areaAttack&&Object.keys(s.results??{}).length>0);
 name.textContent=visibleText(targets.length?`${targets.map(t=>t.name??t.actor.name).join(', ')}${pending.length!==targets.length?' · '+pending.length+' pendientes':''}${pending.some(t=>!canDamage(t))?' · requiere director':''}`:p.areaAttack?'Marca o selecciona los afectados':'Marca o selecciona un único objetivo');
 for(const b of panel.querySelectorAll('[data-he-apply-damage]')){b.hidden=b.dataset.heApplyDamage==='auto'&&(!setting('autoAffinity')||!pending.every(t=>t.actor.type==='creature'));b.disabled=locked||!eligible||(!setting('autoDamageRoll')&&!Number.isFinite(s.baseDamage))||!!(slot&&!slot.value)||!validDamageFormula(p.damageFormula);}
 cancel.disabled=locked||!eligible;if(slot)slot.disabled=locked;
 setChatContent(panel.querySelector('[data-he-damage-result]'),s.state!=='open'?resultHTML(s):Object.values(s.results??{}).map(r=>`<div class="he-free-damage-record"><strong>${esc(r.target??'Objetivo')}</strong>${r.state==='applied'?`<small>${r.damage} daño · Vida ${r.lifeBefore??r.integrityBefore} → ${r.lifeAfter??r.integrityAfter}${r.absorbed?` · Cinética −${r.absorbed}`:''}${r.wear?` · Durabilidad −${r.wear}`:''}</small>`:r.state==='cancelled'?'<small>Sin daño</small>':resultHTML(r)}</div>`).join(''));
}
async function saveOpen(m,s){await m.setFlag(ID,'damageResolution',s);}
async function ensureBase(m,p,s){if(Number.isFinite(s.baseDamage))return s;if(!validDamageFormula(p.damageFormula))throw Error('Daño inválido.');const roll=await new (foundry.dice?.Roll??globalThis.Roll)(p.damageFormula).evaluate();if(!Number.isFinite(roll.total))throw Error('Daño inválido.');const latest=openState(m);if(latest.state!=='open')throw Error('La tirada ya no está disponible.');if(Number.isFinite(latest.baseDamage))return latest;const next={...latest,baseDamage:Math.max(0,Math.floor(roll.total))};await saveOpen(m,next);return next;}
export async function resolveFreeDamage(m,panel,action,choice=1){
 if(!['roll','apply','cancel'].includes(action)||busy.has(m.id)||(action==='roll'?!canRoll(m):!allowed(m)))return;
 if(action==='apply'&&(![2,1,.5,.25,'auto'].includes(choice)||(choice==='auto'&&!setting('autoAffinity'))))return;
 const p=check(m)?.params;if(!p?.freeAttack||!p.damageReady)return;
 let s=openState(m);if(action==='apply'&&!setting('autoDamageRoll')&&!Number.isFinite(s.baseDamage))return;if(s.state!=='open'||(!p.areaAttack&&Object.keys(s.results??{}).length))return;const targets=pendingFreeTargets(p,s,freeTargets(p));
 if(action!=='roll'&&(!targets.length||!targets.every(canDamage)))return;
 const slot=panel.querySelector('[data-he-damage-slot]')?.value??SLOT_BY_ZONE[p.aim?.id]??'torso';if(action==='apply'&&!DAMAGE_SLOTS[slot])return;
 busy.add(m.id);syncFree(panel,m);let activeKey='';
 try{
  if(action!=='cancel')s=await ensureBase(m,p,s);
  if(action==='roll')return;
  for(const t of targets){
   s=openState(m);if(!pendingFreeTargets(p,s,[t]).length||!canDamage(t))continue;
   const key=damageTargetKey(t),a=t.actor,target=t.name??a.name;
   const common={target,tokenUuid:t.document?.uuid??'',by:game.user.id};
   if(action==='cancel'){await saveOpen(m,{...s,results:{...s.results,[key]:{...common,state:'cancelled'}}});continue;}
   const resolution=damageMultiplier(a,p.damageType,choice),scaled=Math.max(0,Math.floor(s.baseDamage*resolution.multiplier+1e-6));
   let record,changes,item;
   if(a.type==='vehicle'){
    const plan=vehicleDamage(a.system,scaled,{partId:p.vehiclePartId??'',bypass:!!p.vehicleBypass});const {changes:next,...report}=plan;changes=next;record={...report,...common,vehicle:true,...resolution,damage:scaled};
   }else{
    item=a.type==='real'?null:findProtection(a,slot);const d=item?.system.durability;
    const plan=damagePlan({damage:scaled,kinetic:a.type==='avatar'?kineticForDamage(a):0,health:a.system.health?.value,durability:d?.value,max:d?.max,base:mitigationBase(item,p.damageType),absorption:armorAbsorption(item,p.damageType),protectedZone:!!item});
    record={...plan,...common,slot,item:item?.name??'',itemId:item?.id??'',...resolution,damage:scaled};changes={};if(plan.absorbed)changes['system.kinetic.value']=plan.kineticAfter;if(plan.lifeLost)changes['system.health.value']=plan.lifeAfter;
   }
   await saveOpen(m,{...s,results:{...s.results,[key]:{...record,state:'pending'}}});activeKey=key;
   if(item&&record.wear)await item.update({'system.durability.value':record.durabilityAfter});if(Object.keys(changes).length)await a.update(changes);
   s=openState(m);await saveOpen(m,{...s,results:{...s.results,[key]:{...record,state:'applied'}}});activeKey='';if(a.sheet?.rendered)await a.sheet.render({force:true});
  }
 }catch(e){console.error('Horizonte Estelar | daño',e);if(activeKey)try{const current=openState(m);await saveOpen(m,{...current,results:{...current.results,[activeKey]:{...current.results[activeKey],state:'error'}}});}catch{}ui.notifications.error('No se pudo resolver el daño. '+(activeKey?'Revisa los valores antes de repetir.':e.message));}
 finally{busy.delete(m.id);syncFree(panel,m);refreshDamageTargets();}
}
function bindFree(m,panel){panel.dataset.heMessage=m.id;if(!panel.dataset.heBound){panel.dataset.heBound='1';panel.querySelector('[data-he-roll-damage]').addEventListener('click',e=>{e.preventDefault();void resolveFreeDamage(m,panel,'roll');});for(const b of panel.querySelectorAll('[data-he-apply-damage]'))b.addEventListener('click',e=>{e.preventDefault();void resolveFreeDamage(m,panel,'apply',b.dataset.heApplyDamage==='auto'?'auto':Number(b.dataset.heApplyDamage));});panel.querySelector('[data-he-cancel-damage]').addEventListener('click',e=>{e.preventDefault();void resolveFreeDamage(m,panel,'cancel');});panel.querySelector('[data-he-damage-slot]')?.addEventListener('change',()=>syncFree(panel,m));}syncFree(panel,m);}
