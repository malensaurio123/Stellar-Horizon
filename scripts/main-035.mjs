import {defaultPlayerLink,migratePlayerPrototypes} from './token-links.mjs?v=030';
import {refreshDamageTargets} from './damage-chat.mjs?v=031';
import {decorateChat} from './checks.mjs?v=035';
import {registerModels, actorTypes,itemTypes} from './models.mjs?v=025';
import {registerSheets} from './sheets.mjs?v=035';
import {seed} from './seed.mjs';
import * as rules from './rules.mjs?v=025';
Hooks.once('init',()=>{
 Hooks.on(Number(game.release?.generation??14)>=13?'renderChatMessageHTML':'renderChatMessage',decorateChat);
 Hooks.on('controlToken',refreshDamageTargets);Hooks.on('targetToken',refreshDamageTargets);Hooks.on('updateChatMessage',refreshDamageTargets);
 registerModels();registerSheets(actorTypes,itemTypes);
 Hooks.on('preCreateActor',defaultPlayerLink);
 game.settings.register('horizonte-estelar','playerLinkMigration',{scope:'world',config:false,type:Boolean,default:false});
 game.settings.register('horizonte-estelar','seedVersion',{scope:'world',config:false,type:String,default:''});
 game.horizonteEstelar={seed,rules};
 console.log('Horizonte Estelar | Alfa 0.1.28 · Tostada-Chan');
});
Hooks.once('ready',async()=>{
 if(!game.user.isGM)return;
 if(game.users.activeGM&&game.users.activeGM.id!==game.user.id)return;
 try{if(!game.settings.get('horizonte-estelar','playerLinkMigration')){await migratePlayerPrototypes(game.actors);await game.settings.set('horizonte-estelar','playerLinkMigration',true);}}catch(e){console.error('Horizonte Estelar | Vinculación de prototipos',e);ui.notifications.warn('No se pudieron actualizar todos los prototipos de jugador.');}
 if(game.settings.get('horizonte-estelar','seedVersion')===game.system.version)return;
 try{await seed();}catch(e){console.error('Horizonte Estelar | Error inicializando',e);ui.notifications.error('Horizonte Estelar: error al preparar compendios. Revisa F12.');}
});
