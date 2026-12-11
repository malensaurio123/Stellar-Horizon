import assert from 'node:assert/strict';
import {calculate,chance,xpCost} from '../scripts/rules.mjs';
let c=calculate('avatar',{});
assert.equal(c.healthMax,12);assert.equal(c.load,20);assert.equal(c.passive,10);assert.equal(c.ether.psy,0);
assert.equal(xpCost(0),10);assert.equal(chance(14),.5);assert.equal(chance(34,10),1/512);
assert.equal(calculate('creature',{challenge:10,structure:16,attributes:{vit:20}}).healthMax,1472);
let r=calculate('real',{attributes:{fue:10,psy:10},access:{psy:true}});assert.equal(r.a.fue,5);assert.equal(r.a.psy,0);
let m=calculate('avatar',{attributes:{int:4,psy:3,ki:2,per:1},access:{psy:true,ki:true,per:true},affinity:'psy'});assert.equal(Object.values(m.ether).reduce((a,b)=>a+b,0),19);
console.log('OK: fórmulas iniciales, límite real, Vida titánica con VD, carga, XP, Éter y distribución 3d8.');
