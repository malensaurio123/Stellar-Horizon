import {ATTR,SPECIAL,calculate,etherState,xpCost} from './rules.mjs?v=071';
export const pointCost=n=>n>=10?null:n<5?10:15;
export function xpOptions(s){
 const c=calculate('avatar',s),e=etherState('avatar',s),total=Object.values(s.etherPurchased??{}).reduce((a,b)=>a+Number(b),0);
 return [...Object.entries(ATTR).map(([key,label])=>({key,label,cost:xpCost(c.base[key]),blocked:c.base[key]>=c.cap?'Máximo alcanzado':SPECIAL.includes(key)&&!s.access?.[key]?'Sin acceso':''})),{key:'life',label:'Vida máxima (+1 PV)',cost:pointCost(s.lifeBonus??0),blocked:(s.lifeBonus??0)>=10?'Máximo alcanzado':''},...e.pools.map(p=>({key:'ether_'+p.key,label:'Éter '+p.label+' (+1 máximo)',cost:pointCost(total),blocked:e.manual?'Solo en modo automático':total>=10?'Máximo alcanzado':c.ether[p.key]<=0?'Requiere atributo especial activo':''}))];
}
export function spendXP(s,key,amount){
 if(!Number.isSafeInteger(amount)||amount<1)throw Error('Introduce una cantidad entera positiva.');
 const opt=xpOptions(s).find(o=>o.key===key);if(!opt||opt.blocked)throw Error(opt?.blocked||'Destino inválido.');
 let cost=amount,changes={};
 if(key==='life'||key.startsWith('ether_')){
  const pool=key.slice(6),current=key==='life'?(s.lifeBonus??0):Object.values(s.etherPurchased??{}).reduce((a,b)=>a+Number(b),0);
  if(current+amount>10)throw Error('La compra supera el máximo de 10 puntos.');
  cost=Array.from({length:amount},(_,i)=>pointCost(current+i)).reduce((a,b)=>a+b,0);
  changes[key==='life'?'system.lifeBonus':'system.etherPurchased.'+pool]=(key==='life'?current:(s.etherPurchased?.[pool]??0))+amount;
  if(key==='life')changes['system.health.max']=calculate('avatar',{...s,lifeBonus:current+amount}).healthMax;
 }else changes['system.xp.'+key]=(s.xp?.[key]??0)+amount;
 if(cost>s.generalXP)throw Error('XP general insuficiente: necesitas '+cost+' XP.');
 return {...changes,'system.generalXP':s.generalXP-cost};
}
export function restChanges(s,fraction){
 if(![.2,.5,1].includes(fraction))throw Error('Descanso inválido.');
 if(s.health.value<=0)throw Error('Un avatar muerto no puede recuperarse descansando.');
 const heal=(v,m)=>Math.min(m,v+Math.ceil(m*fraction));
 const e=etherState('avatar',s),m=calculate('avatar',s).healthMax;
 const changes={'system.health.value':heal(s.health.value,m)};
 if(e.manual)changes['system.etherPool.value']=heal(e.value,e.max);
 else for(const p of e.pools)changes['system.ether.'+p.key]=heal(p.value,p.max);
 return changes;
}
