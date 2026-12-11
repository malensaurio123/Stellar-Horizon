import {registerLocalization} from './localization.mjs';
import {registerSystemSettings,setting} from './settings.mjs';
import {migrateJournalCatalog} from './journal-catalog.mjs?v=100x';
import {updateRobotCatalog} from './robot-catalog.mjs?v=100n';
import {updateNpcCatalog} from './npc-catalog.mjs?v=100';
import {migrateRaceBase,migrateRaceManual} from './race-base.mjs?v=100h';
import {migrateRaceCatalog} from './race-catalog.mjs?v=100g';
import {removeLegacyTestFolder,migrateCatalogArt} from './catalog-art.mjs?v=100';
import {registerRacialBonuses} from './racial-bonuses.mjs?v=071';
import {registerLegacyComponents} from './legacy-components.mjs?v=065';
import {registerContainerGuards} from './containers.mjs?v=064';
import {registerKineticGuards} from './cartridges.mjs?v=061';
import {defaultPlayerLink,migratePlayerPrototypes} from './token-links.mjs?v=030';
import {refreshDamageTargets} from './damage-chat.mjs?v=100x';
import {decorateChat} from './checks.mjs?v=100x';
import {registerModels, actorTypes,itemTypes} from './models.mjs?v=072';
import {registerSheets} from './sheets.mjs?v=100-inventory';
import {seed} from './seed.mjs';
import * as rules from './rules.mjs?v=071';
Hooks.once('init',()=>{
 registerLocalization();
 registerSystemSettings();
 Hooks.on('heSettingsChanged',refreshDamageTargets);
 Hooks.on('heSettingsChanged',()=>{document.body?.classList.toggle('he-compact-chat',setting('compactChat'));});
 Hooks.on(Number(game.release?.generation??14)>=13?'renderChatMessageHTML':'renderChatMessage',decorateChat);
 Hooks.on('controlToken',refreshDamageTargets);Hooks.on('targetToken',refreshDamageTargets);Hooks.on('updateChatMessage',refreshDamageTargets);
 registerModels();registerRacialBonuses(Hooks);registerLegacyComponents(Hooks);registerSheets(actorTypes,itemTypes);registerKineticGuards(Hooks);registerContainerGuards(Hooks);
 Hooks.on('preCreateActor',defaultPlayerLink);
 game.settings.register('stellar-horizon','playerLinkMigration',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt069',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100a',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100b',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100c',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100d',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100e',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100f',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','raceAffinities100g',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','raceBase100h',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','raceManual100h',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100h',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100i',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100j',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100k',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','npcCatalog100l',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100m',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','robotCatalog100n',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100o',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100p',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100r',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100q',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100s',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100t',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100u',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','catalogArt100v',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','journalCatalog100w',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','journalCombat100x',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','seedVersion',{scope:'world',config:false,type:String,default:''});
 game.stellarHorizon={seed,rules};
 console.log('Stellar Horizon | 1.0.0 · Tostada-Chan');
});
Hooks.once('ready',async()=>{
 document.body?.classList.toggle('he-compact-chat',setting('compactChat')); 
 if(!game.user.isGM)return;
 if(game.users.activeGM&&game.users.activeGM.id!==game.user.id)return;
 try{if(!game.settings.get('stellar-horizon','playerLinkMigration')){await migratePlayerPrototypes(game.actors);await game.settings.set('stellar-horizon','playerLinkMigration',true);}}catch(e){console.error('Stellar Horizon | Vinculación de prototipos',e);ui.notifications.warn('No se pudieron actualizar todos los prototipos de jugador.');}
 const secrets=game.packs.get('stellar-horizon.secretos');
 if(secrets)try{await secrets.configure({ownership:{PLAYER:'NONE',TRUSTED:'NONE',ASSISTANT:'NONE',GAMEMASTER:'OWNER'}});}catch(e){console.error('Stellar Horizon | Permisos de dirección',e);ui.notifications.error('No se pudieron configurar los permisos del compendio de dirección.');}
 if(!setting('autoCatalogUpdates'))return;
 try{await removeLegacyTestFolder(game.packs,game.packs.folders??game.folders);}
 catch(e){console.error('Stellar Horizon | Carpeta de compendios',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt069')){await migrateCatalogArt();await game.settings.set('stellar-horizon','catalogArt069',true);}}
 catch(e){console.error('Stellar Horizon | Imágenes del catálogo',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100a')){await migrateCatalogArt('catalog-art-100.json');await game.settings.set('stellar-horizon','catalogArt100a',true);}}
 catch(e){console.error('Stellar Horizon | Retratos del bestiario',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100b')){await migrateCatalogArt('catalog-art-100b.json');await game.settings.set('stellar-horizon','catalogArt100b',true);}}
 catch(e){console.error('Stellar Horizon | Retratos del bestiario',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100c')){await migrateCatalogArt('catalog-art-100c.json');await game.settings.set('stellar-horizon','catalogArt100c',true);}}
 catch(e){console.error('Stellar Horizon | Retratos del bestiario',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100d')){await migrateCatalogArt('catalog-art-100d.json');await game.settings.set('stellar-horizon','catalogArt100d',true);}}
 catch(e){console.error('Stellar Horizon | Retratos del bestiario',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100e')){await migrateCatalogArt('catalog-art-100e.json');await game.settings.set('stellar-horizon','catalogArt100e',true);}}
 catch(e){console.error('Stellar Horizon | Retratos del bestiario',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100f')){await migrateCatalogArt('catalog-art-100f.json');await game.settings.set('stellar-horizon','catalogArt100f',true);}}
 catch(e){console.error('Stellar Horizon | Retratos raciales',e);}
 try{if(!game.settings.get('stellar-horizon','raceAffinities100g')){await migrateRaceCatalog();await game.settings.set('stellar-horizon','raceAffinities100g',true);}}catch(e){console.error('Stellar Horizon | Afinidades raciales',e);}
 try{if(!game.settings.get('stellar-horizon','raceBase100h')){await migrateRaceBase();await game.settings.set('stellar-horizon','raceBase100h',true);}}catch(e){console.error('Stellar Horizon | Bonos raciales',e);}
 try{if(!game.settings.get('stellar-horizon','raceManual100h')){await migrateRaceManual();await game.settings.set('stellar-horizon','raceManual100h',true);}}catch(e){console.error('Stellar Horizon | Manual racial',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100h')){await migrateCatalogArt('catalog-art-100h.json');await game.settings.set('stellar-horizon','catalogArt100h',true);}}catch(e){console.error('Stellar Horizon | Retratos profesionales',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100i')){await migrateCatalogArt('catalog-art-100i.json');await game.settings.set('stellar-horizon','catalogArt100i',true);}}catch(e){console.error('Stellar Horizon | Emblemas profesionales',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100j')){await migrateCatalogArt('catalog-art-100j.json');await game.settings.set('stellar-horizon','catalogArt100j',true);}}catch(e){console.error('Stellar Horizon | Emblemas de aptitudes',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100k')){await migrateCatalogArt('catalog-art-100k.json');await game.settings.set('stellar-horizon','catalogArt100k',true);}}catch(e){console.error('Stellar Horizon | Emblemas de técnicas y trasfondos',e);}
 try{if(!game.settings.get('stellar-horizon','npcCatalog100l')){await updateNpcCatalog();await game.settings.set('stellar-horizon','npcCatalog100l',true);}}catch(e){console.error('Stellar Horizon | Personajes y contactos',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100m')){await migrateCatalogArt('catalog-art-100m.json');await game.settings.set('stellar-horizon','catalogArt100m',true);}}catch(e){console.error('Stellar Horizon | Retratos planetarios',e);}
 try{if(!game.settings.get('stellar-horizon','robotCatalog100n')){await updateRobotCatalog();await game.settings.set('stellar-horizon','robotCatalog100n',true);}}catch(e){console.error('Stellar Horizon | Robots y asistentes IA',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100o')){await migrateCatalogArt('catalog-art-100o.json');await game.settings.set('stellar-horizon','catalogArt100o',true);}}catch(e){console.error('Stellar Horizon | Retratos de vehículos y naves',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100p')){await migrateCatalogArt('catalog-art-100p.json');await game.settings.set('stellar-horizon','catalogArt100p',true);}}catch(e){console.error('Stellar Horizon | Retratos de armas y armaduras',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100q')){await migrateCatalogArt('catalog-art-100q.json');await game.settings.set('stellar-horizon','catalogArt100q',true);}}catch(e){console.error('Stellar Horizon | Retratos de materiales y componentes',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100r')){await migrateCatalogArt('catalog-art-100r.json');await game.settings.set('stellar-horizon','catalogArt100r',true);}}catch(e){console.error('Stellar Horizon | Retratos de inventario',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100s')){await migrateCatalogArt('catalog-art-100s.json');await game.settings.set('stellar-horizon','catalogArt100s',true);}}catch(e){console.error('Stellar Horizon | Contenedores y equipo',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100t')){await migrateCatalogArt('catalog-art-100t.json');await game.settings.set('stellar-horizon','catalogArt100t',true);}}catch(e){console.error('Stellar Horizon | Portadas de libros',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100u')){await migrateCatalogArt('catalog-art-100u.json');await game.settings.set('stellar-horizon','catalogArt100u',true);}}catch(e){console.error('Stellar Horizon | Retratos de objetos genéricos',e);}
 try{if(!game.settings.get('stellar-horizon','catalogArt100v')){await migrateCatalogArt('catalog-art-100v.json');await game.settings.set('stellar-horizon','catalogArt100v',true);}}catch(e){console.error('Stellar Horizon | Retratos de planos',e);}
 try{if(!game.settings.get('stellar-horizon','journalCatalog100w')){await migrateJournalCatalog();await game.settings.set('stellar-horizon','journalCatalog100w',true);}}catch(e){console.error('Stellar Horizon | Diarios oficiales',e);}
 try{if(!game.settings.get('stellar-horizon','journalCombat100x')){await migrateJournalCatalog('journal-combat-100x.json');await game.settings.set('stellar-horizon','journalCombat100x',true);}}catch(e){console.error('Stellar Horizon | Manual de combate',e);}
 if(game.settings.get('stellar-horizon','seedVersion')===game.system.version)return;
 try{await seed();}catch(e){console.error('Stellar Horizon | Error inicializando',e);ui.notifications.error('Stellar Horizon: error al preparar compendios. Revisa F12.');}
});
