// Presentación exclusivamente: 10 celdas iguales, con relleno parcial exacto.
export function resourceSegments(value,max){
 const ratio=Number.isFinite(value)&&Number.isFinite(max)&&max>0?Math.max(0,Math.min(1,value/max)):0;
 return Array.from({length:10},(_,i)=>({fill:Math.round(Math.max(0,Math.min(100,ratio*1000-i*100))*1e8)/1e8}));
}
