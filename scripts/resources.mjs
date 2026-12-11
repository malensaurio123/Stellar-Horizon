// Resource formulas and validated changes; no arbitrary JavaScript formulas.
import {calculate,etherState,clamp,SPECIAL,ATTR,lifeFactor} from './rules.mjs?v=071';
const integer=(value,min=0,max=100000)=>{const n=Number(value);if(value===''||value===undefined||!Number.isSafeInteger(n)||n<min||n>max)throw Error('Valor entero fuera de rango.');return n;};
const field=(name,label,v,min=0,max=100000)=>`<label>${label}<input name="${name}" type="number" min="${min}" max="${max}" step="1" required value="${Number(v)||0}"></label>`;
const select=(name,label,options,selected)=>`<label>${label}<select name="${name}">${options.map(([k,l])=>`<option value="${k}"${k===selected?' selected':''}>${l}</option>`).join('')}</select></label>`;
const fill='<label class="he-dialog-check"><input type="checkbox" name="fill"> Rellenar al máximo al guardar</label>';
export function resourceConfig(key,s){
 const c=calculate('avatar',s),e=etherState('avatar',s);
 if(key==='health')return {title:'Configuración · Vida',html:`<p>Fórmula: base + Vitalidad × multiplicador + PV adquiridos + bonificador. Mínimo 1 PV máximo.</p><p>Vitalidad: <b>${c.a.vit}</b> · Máximo actual: <b>${c.healthMax}</b></p>${field('base','Vida base',s.lifeBase??12)}${field('factor','PV por Vitalidad',lifeFactor(s),1)}${field('purchased','PV adquiridos (XP)',s.lifeBonus??0,0,10)}${field('bonus','Bonificador adicional',s.lifeExtra??0,-100000)}${field('current','Vida actual',s.health.value)}${fill}`};
 if(key==='kinetic')return {title:'Configuración · Armadura cinética',html:`<p>Fórmula: capacidad de la fuente seleccionada + bonificador, mínimo 0. Usa el cartucho o protección aplicable; no se suman fuentes automáticamente.</p>${field('base','Capacidad base (cartucho / técnica)',s.kineticBase>=0?s.kineticBase:s.kinetic.max)}${field('bonus','Bonificador adicional',s.kineticBonus??0,-100000)}${field('current','Armadura actual',s.kinetic.value)}${fill}<p>Modo manual para técnicas y fuentes sin cartucho instalado. Para cartuchos, usa Inventario.</p>`};
 if(key==='ether')return {title:'Configuración · Éter',html:`<p>Automático: 6 + atributo mental + 2 × afinidad principal + afinidades secundarias activas; se reparte en reservas independientes. Los bonos se aplican a cada reserva activa.</p>${select('mode','Modo',[['auto','Automático · reservas independientes'],['manual','Manual · reserva total']],e.manual?'manual':'auto')}${select('mental','Atributo mental',[['int','Inteligencia'],['ast','Astucia']],s.mental==='ast'?'ast':'int')}${select('affinity','Afinidad principal',SPECIAL.map(k=>[k,ATTR[k]]),s.affinity??'psy')}<h4>Reservas automáticas</h4>${e.pools.map(r=>`<div class="he-dialog-pool"><strong>${r.label} · ${r.value}/${r.max} · Comprados: ${s.etherPurchased?.[r.key]??0}</strong>${field('bonus_'+r.key,'Bonificador',s.etherBonus?.[r.key]??0,-100000)}${field('current_'+r.key,'Actual',r.value)}</div>`).join('')}<h4>Reserva manual (solo en modo manual)</h4>${field('manualMax','Máximo manual',s.etherPool?.max??0)}${field('manualCurrent','Actual manual',s.etherPool?.value??0)}${fill}`};
}
export function resourceChanges(key,s,f){
 const full=f.fill==='on';
 if(key==='health'){
  const lifeBase=integer(f.base),lifeFactor=integer(f.factor,1),lifeBonus=integer(f.purchased,0,10),lifeExtra=integer(f.bonus,-100000),max=calculate('avatar',{...s,lifeBase,lifeFactor,lifeBonus,lifeExtra}).healthMax;
  return {'system.lifeBase':lifeBase,'system.lifeFactor':lifeFactor,'system.lifeBonus':lifeBonus,'system.lifeExtra':lifeExtra,'system.health.max':max,'system.health.value':full?max:Math.min(integer(f.current),max)};
 }
 if(key==='kinetic'){
  const base=integer(f.base),bonus=integer(f.bonus,-100000),max=Math.max(0,base+bonus);
  return {'system.kineticBase':base,'system.kineticBonus':bonus,'system.kinetic.max':max,'system.kinetic.value':full?max:Math.min(integer(f.current),max)};
 }
 if(key==='ether'){
  if(!['auto','manual'].includes(f.mode)||!['int','ast'].includes(f.mental)||!SPECIAL.includes(f.affinity))throw Error('Configuración de Éter inválida.');
  const changes={'system.etherMode':f.mode,'system.mental':f.mental,'system.affinity':f.affinity};
  if(f.mode==='manual'){const max=integer(f.manualMax);return {...changes,'system.etherPool.max':max,'system.etherPool.value':full?max:Math.min(integer(f.manualCurrent),max)};}
  const etherBonus=Object.fromEntries(SPECIAL.map(k=>[k,integer(f['bonus_'+k],-100000)]));
  const e=etherState('avatar',{...s,etherMode:'auto',mental:f.mental,affinity:f.affinity,etherBonus});
  for(const r of e.pools){changes['system.etherBonus.'+r.key]=etherBonus[r.key];changes['system.ether.'+r.key]=full?r.max:Math.min(integer(f['current_'+r.key]),r.max);}
  return changes;
 }
 throw Error('Recurso desconocido.');
}
export function adjustResource(key,s,delta,pool){
 if(!Number.isSafeInteger(delta))throw Error('Ajuste inválido.');
 if(key==='health')return {'system.health.value':clamp(s.health.value+delta,0,calculate('avatar',s).healthMax)};
 if(key==='kinetic')return {'system.kinetic.value':clamp(s.kinetic.value+delta,0,s.kinetic.max)};
 if(key==='ether'){
  const e=etherState('avatar',s);if(e.manual)return {'system.etherPool.value':clamp(e.value+delta,0,e.max)};
  const p=e.pools.find(r=>r.key===pool);return p?{['system.ether.'+p.key]:clamp(p.value+delta,0,p.max)}:{};
 }
 return {};
}
