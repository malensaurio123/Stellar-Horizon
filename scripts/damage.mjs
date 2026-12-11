const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const positive=v=>Math.max(0,Math.floor(Number(v)||0));
export const SLOT_BY_ZONE=Object.freeze({torso:'torso',head:'head','left-arm':'leftArm','right-arm':'rightArm','left-leg':'leftLeg','right-leg':'rightLeg',hands:'leftHand',waist:'waist',feet:'leftFoot'});
export const DAMAGE_SLOTS={head:'Cabeza',leftArm:'Brazo izq.',rightArm:'Brazo der.',torso:'Torso',leftHand:'Mano izq.',rightHand:'Mano der.',waist:'Cintura',leftLeg:'Pierna izq.',rightLeg:'Pierna der.',leftFoot:'Pie izq.',rightFoot:'Pie der.'};
export function mitigationBase(item,type){
 const raw=item?.system?.details?.propiedades?.['Mitigación'];
 if(norm(raw)==='prototipo'&&item?.name?.startsWith('Protección de prueba'))return 5;
 if(typeof raw==='number')return positive(raw);
 if(raw&&typeof raw==='object')return positive(Object.entries(raw).find(([k])=>norm(k)===norm(type))?.[1]??Object.entries(raw).find(([k])=>norm(k)==='todos')?.[1]);
 let all=0; for(const part of String(raw??'').split(/[;,]/)){const m=norm(part).match(/^(.+?)\s+(\d+)$/);if(!m)continue;if(m[1]===norm(type))return positive(m[2]);if(['todos','todo','universal'].includes(m[1]))all=positive(m[2]);}return all;
}
export function damagePlan({damage,kinetic,health,durability=0,max=0,base=0,absorption=0.8,protectedZone=false}){
 damage=positive(damage);kinetic=positive(kinetic);health=positive(health);max=positive(max);durability=Math.min(max,positive(durability));base=positive(base);
 const absorbed=Math.min(damage,kinetic),residual=damage-absorbed,ratio=max>0?durability/max:0;
 const factor=!protectedZone||ratio===0?0:Math.max(0,Math.min(1,Number(absorption)||0))*ratio;
 const effective=protectedZone&&residual>0?Math.min(residual,Math.max(0,Math.round(residual*factor))):0;
 const mitigated=effective,wear=protectedZone&&residual>0?Math.min(durability,Math.max(1,mitigated)):0;
 const through=residual-mitigated,lifeLost=Math.min(health,through);
 return {damage,absorbed,residual,effective,mitigated,wear,through,lifeLost,kineticBefore:kinetic,kineticAfter:kinetic-absorbed,lifeBefore:health,lifeAfter:health-lifeLost,durabilityBefore:durability,durabilityAfter:durability-wear,durabilityMax:max,protectionFactor:factor};
}
const SLOT_CANDIDATES={head:['head'],leftArm:['leftArm','arms'],rightArm:['rightArm','arms'],torso:['torso'],leftHand:['leftHand','hands'],rightHand:['rightHand','hands'],waist:['waist'],leftLeg:['leftLeg','legs'],rightLeg:['rightLeg','legs'],leftFoot:['leftFoot','feet'],rightFoot:['rightFoot','feet']};
export function findProtection(actor,slot){const items=Array.from(actor.items??[]).filter(i=>i.type==='armor'&&i.system?.equipped);const candidates=SLOT_CANDIDATES[slot]??[slot];for(const key of candidates){const found=items.find(i=>i.system?.details?.equippedSlot===key);if(found)return found;}return null;}
export function validDamageFormula(formula){return /^\d{1,5}$|^\d{1,2}d\d{1,3}(?:\s*[+-]\s*\d{1,4})?$/i.test(String(formula??'').trim());}
