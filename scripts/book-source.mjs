const text=v=>String(v??'').trim();
export function bookKey(i){return text(i?.flags?.['horizonte-estelar']?.bookSource||i?.getFlag?.('horizonte-estelar','bookSource')||i?._stats?.compendiumSource||i?.flags?.core?.sourceId||i?.uuid||i?.id);}
export function preserveBookSource(source,item){if(source.type==='book'){const key=bookKey(item);if(key)source.flags={...source.flags,'horizonte-estelar':{...source.flags?.['horizonte-estelar'],bookSource:key}};}return source;}
