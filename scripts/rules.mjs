export const ATTR = {fue:'Fuerza',des:'Destreza',vit:'Vitalidad',agi:'Agilidad',int:'Inteligencia',car:'Carisma',ast:'Astucia',sue:'Suerte',psy:'Psy',ki:'Ki',per:'Percepción'};
export const AVATAR_PASSIVE_BASE = 10;
export const SPECIAL = ['psy','ki','per'];
export const CAPS = [2,3,5,7,9,10,12,14,16,18,20];
export const clamp = (n,min,max)=>Math.min(max,Math.max(min,Number(n)||0));
export function capFor(type,challenge=0) { return type==='real'?5:type==='creature'?CAPS[clamp(Math.floor(challenge),0,10)]:type==='npc'?Math.max(10,CAPS[clamp(Math.floor(challenge),0,10)]):10; }
export const lifeFactor = s => Number(s.lifeFactor)>0?Number(s.lifeFactor):3;
export function calculate(type,s={}) {
 const cap=capFor(type,s.challenge), a={},base={},racial={};
 const source=s.details?.racialBonuses;
 const bonuses=type==='avatar'&&s.speciesUuid&&source?.uuid===s.speciesUuid?source.bonuses:{};
 for(const k of Object.keys(ATTR)){
  base[k]=clamp(Math.floor(s.attributes?.[k]||0),0,cap);
  racial[k]=clamp(Math.floor(bonuses?.[k]||0),0,10);
  a[k]=Math.min(cap,base[k]+racial[k]);
 }
 for(const k of SPECIAL) if(['real','creature'].includes(type)||!s.access?.[k]) {a[k]=0;racial[k]=0;}
 const {fue:F,des:D,vit:V,agi:A,int:I,ast:T,psy:P,ki:K,per:R}=a;
 const M=s.mental==='ast'?T:I; const d=n=>Math.min(cap,Math.floor(n+1e-9));
 const derived={
  'Impacto físico':d(.5*F+.5*D),'Impacto a distancia':d(.8*D+.2*T),
  'Esquiva':d(.625*A+.375*D+.2*R),'Bloqueo':d(.625*F+.375*V+.2*K),
  'Parada':d(.625*D+.375*A+.1*K+.1*R),'Iniciativa':d(.625*A+.375*T+.2*R),
  'Salvación física':d(.8*V+.2*F),'Salvación mental':d(.625*I+.375*T+.2*P),
  'Salvación refleja':d(.625*A+.375*D+.2*R)
 };
 if(!['real','creature'].includes(type)) {
  if(s.access?.psy) derived['Impacto Psy']=d(.625*M+.375*D+.2*P);
  if(s.access?.ki) derived['Impacto Ki']=d(.625*F+.375*D+.2*K);
 }
 if(['avatar','creature'].includes(type)){
  const w=(p,q,r)=>Math.floor((7*p+2*q+r)/10);const L=a.sue;
  Object.assign(derived,{'Esquiva':w(A,D,L),'Bloqueo':w(V,F,L),'Parada':w(D,A,L),'Iniciativa':w(A,T,L),'Salvación física':w(V,F,L),'Salvación mental':w(I,T,L),'Salvación refleja':w(A,D,L)});
  delete derived['Impacto Psy'];delete derived['Impacto Ki'];
 }
 const rawDodgeBonus=Number(s.combatProfiles?.esquiva?.bonus??0);
 const dodgeBonus=Number.isSafeInteger(rawDodgeBonus)&&Math.abs(rawDodgeBonus)<=30?rawDodgeBonus:0;
 const ether={psy:0,ki:0,per:0};
 const active=SPECIAL.filter(k=>a[k]>0&&s.access?.[k]);
 if(active.length){const primary=active.includes(s.affinity)?s.affinity:active[0],pool=6+M,each=Math.floor(pool/active.length); for(const k of active)ether[k]=each+(k===primary?pool%active.length:0)+a[k]*(k===primary?2:1);}
 const creatureVD=Math.floor(clamp(s.challenge,0,10));
 const baseHealth=(type==='avatar'?(s.lifeBase??12)+lifeFactor(s)*V+(s.lifeExtra??0):12+3*V)+(type==='avatar'||type==='real'?clamp(s.lifeBonus,0,10):0)+(type==='creature'?2*creatureVD:0);
 return {a,base,racial,cap,derived,passive:type==='creature'?creaturePassive(derived.Esquiva+dodgeBonus,s.challenge):type==='avatar'?AVATAR_PASSIVE_BASE+derived.Esquiva+dodgeBonus:14+derived.Esquiva,active:['avatar','creature'].includes(type)?undefined:16+derived.Esquiva,movement:4+Math.floor(A/2),load:20+8*F,healthMax:Math.max(1,baseHealth*(type==='creature'?Math.max(1,s.structure||1):1)),ether};
}
export function creaturePassive(dodge,vd=0){return 10+Math.floor(clamp(dodge,0,20)/2)+Math.floor(clamp(vd,0,10)/2);}
export const xpCost = value => 5*(Number(value)+2);
export function chance(dc,bonus=0){let hits=0;for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let c=1;c<=8;c++)if(a+b+c+bonus>=dc)hits++;return hits/512;}

export function etherState(type,s={}) {
 const calc=calculate(type,s), manual=type==='avatar'&&(s.etherMode==='manual'||(!s.etherMode&&Number(s.etherPool?.max)>0));
 const pools=SPECIAL.map(key=>{const max=Math.max(0,calc.ether[key]+(type==='avatar'&&calc.ether[key]>0?Number(s.etherBonus?.[key]??0)+Number(s.etherPurchased?.[key]??0):0));return {key,label:ATTR[key],max,value:clamp(s.ether?.[key],0,max)};});
 const max=manual?Math.max(0,Math.floor(Number(s.etherPool?.max)||0)):pools.reduce((n,r)=>n+r.max,0);
 const value=manual?clamp(s.etherPool?.value,0,max):pools.reduce((n,r)=>n+r.value,0);
 return {manual,pools,max,value};
}
