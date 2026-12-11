// Ataques localizados: dificultad adicional (manual §7.15).
export const HIT_ZONES=Object.freeze([
 {id:'torso',label:'Torso / ataque normal',modifier:0},
 {id:'left-arm',label:'Brazo izquierdo',modifier:2},
 {id:'right-arm',label:'Brazo derecho',modifier:2},
 {id:'left-leg',label:'Pierna izquierda',modifier:2},
 {id:'right-leg',label:'Pierna derecha',modifier:2},
 {id:'head',label:'Cabeza',modifier:4},
 {id:'hands',label:'Manos',modifier:5},
 {id:'waist',label:'Cintura',modifier:2},
 {id:'feet',label:'Pies',modifier:5},
 {id:'small',label:'Objetivo pequeño específico',modifier:5}
].map(Object.freeze));
const counts=Array(25).fill(0);
for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let c=1;c<=8;c++)counts[a+b+c]++;
export function hitProbability(dc,bonus,mode='normal'){
 if(!Number.isFinite(dc)||!Number.isFinite(bonus))throw Error('Dificultad o bonificación inválida.');
 const p=counts.reduce((n,count,sum)=>n+(sum+bonus>=dc?count:0),0)/512;
 if(mode==='normal')return p;
 if(mode==='advantage')return 1-(1-p)**2;
 if(mode==='disadvantage')return p**2;
 throw Error('Modo inválido.');
}
export function zoneFor(id='torso',detail=''){
 const z=HIT_ZONES.find(x=>x.id===id);if(!z)throw Error('Zona de impacto inválida.');
 const part=String(detail??'').trim().slice(0,100);
 if(id==='small'&&!part)throw Error('Indica el objetivo pequeño al que apuntas.');
 return {...z,label:id==='small'?`${z.label}: ${part}`:z.label};
}
export const formatChance=p=>`${(100*p).toLocaleString('es-CL',{minimumFractionDigits:1,maximumFractionDigits:1})} %`;
