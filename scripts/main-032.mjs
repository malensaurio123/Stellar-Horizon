import {defaultPlayerLink,migratePlayerPrototypes} from './token-links.mjs?v=030';
import {refreshDamageTargets} from './damage-chat.mjs?v=031';
import {decorateChat} from './checks.mjs?v=030';
import {registerModels, actorTypes,itemTypes} from './models.mjs?v=025';
import {registerSheets} from './sheets.mjs?v=033';
import {seed} from './seed.mjs';
import * as rules from './rules.mjs?v=025';
Hooks.once('init',()=>{
 Hooks.on(Number(game.release?.generation??14)>=13?'renderChatMessageHTML':'renderChatMessage',decorateChat);
 Hooks.on('controlToken',refreshDamageTargets);Hooks.on('targetToken',refreshDamageTargets);Hooks.on('updateChatMessage',refreshDamageTargets);
 registerModels();registerSheets(actorTypes,itemTypes);
 Hooks.on('preCreateActor',defaultPlayerLink);
 game.settings.register('stellar-horizon','playerLinkMigration',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('stellar-horizon','seedVersion',{scope:'world',config:false,type:String,default:''});
 game.stellarHorizon={seed,rules};
 console.log('Stellar Horizon | Alfa 0.1.26 · Tostada-Chan');
});
Hooks.once('ready',async()=>{
 if(!game.user.isGM)return;
 if(game.users.activeGM&&game.users.activeGM.id!==game.user.id)return;
 try{if(!game.settings.get('stellar-horizon','playerLinkMigration')){await migratePlayerPrototypes(game.actors);await game.settings.set('stellar-horizon','playerLinkMigration',true);}}catch(e){console.error('Stellar Horizon | Vinculación de prototipos',e);ui.notifications.warn('No se pudieron actualizar todos los prototipos de jugador.');}
 if(game.settings.get('stellar-horizon','seedVersion')===game.system.version)return;
 try{await seed();}catch(e){console.error('Stellar Horizon | Error inicializando',e);ui.notifications.error('Stellar Horizon: error al preparar compendios. Revisa F12.');}
});
