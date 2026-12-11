const text=v=>String(v??'').trim();
export function bookKey(i){return text(i?.flags?.['stellar-horizon']?.bookSource||i?.getFlag?.('stellar-horizon','bookSource')||i?._stats?.compendiumSource||i?.flags?.core?.sourceId||i?.uuid||i?.id);}
export function preserveBookSource(source,item){if(source.type==='book'){const key=bookKey(item);if(key)source.flags={...source.flags,'stellar-horizon':{...source.flags?.['stellar-horizon'],bookSource:key}};}return source;}
