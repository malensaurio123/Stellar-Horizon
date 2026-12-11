# TCD | Stellar Horizon

![Stellar Horizon — original cover artwork](assets/setup-013.webp)

**A science fantasy tabletop roleplaying game system for Foundry Virtual Tabletop.**

**Version:** 1.0.0 · **Author:** Tostada-Chan · **Languages:** English and Spanish

## About Stellar Horizon

Stellar Horizon is a science fantasy roleplaying game set across thirty playable galaxies, where ancient civilizations, advanced technology, supernatural abilities, interstellar commerce and unexplored worlds coexist.

In the real world, Ashlarot Entertainment develops the virtual universe known as Stellar Horizon. Through the Atlas VRVisor, players enter a persistent universe in which they can build their own identities, pursue professions, establish relationships, explore distant planets and shape their stories.

Fifteen galaxies participate in the Galactic Unification Treaty, while fifteen remain outside it. Xerish is the central galaxy and the seat of the Council of All Thrones. The universal currency, Xenny (X), connects intergalactic markets alongside local currencies and barter.

The system is designed for long-term campaigns, open-ended character development and a wide range of playstyles, from traditional fantasy adventures to space exploration, diplomacy, trade and technological discovery.

## Core mechanics

- **3d8 resolution:** attribute checks, opposed rolls and situational modifiers, with critical successes and fumbles.
- **Level-free progression:** develop individual attributes, aptitudes and techniques through experience, training and practice rather than conventional character levels.
- **Eight fundamental attributes:** Strength, Dexterity, Vitality, Agility, Intelligence, Charisma, Cunning and Luck.
- **Three special attributes:** Psy, Ki and Perception, with species-specific affinities and access.
- **Modular techniques:** design supernatural and extraordinary abilities using Ether, prerequisites, range, magnitude and duration.
- **Flexible combat:** free attack and defense rolls, localized attacks, reactions, individual and area damage, kinetic protection and progressive conditions.
- **Physical inventory:** weight, containers, equipment, ammunition, consumables, material properties and item upgrades.
- **Professions and crafting:** professional disciplines, training, blueprints, resources, tools and manufacturing requirements.
- **Exploration and transportation:** planets, ecosystems, environmental hazards, vehicles, starships, robots and AI assistants.

## Foundry VTT integration

Stellar Horizon is a standalone game system, not a module or an extension of another RPG system.

It includes custom actor and item sheets, a cohesive science fantasy interface, combat chat cards, resource tracking, configurable system settings and native compendiums. The included journals provide rules, professional references and galactic records for players and Game Masters.

### Included content

| Catalog | Entries |
| --- | ---: |
| Playable species | 40 |
| Professions | 30 |
| Aptitudes | 30 |
| Techniques | 30 |
| Backgrounds | 30 |
| Bestiary creatures | 100 |
| Characters and contacts | 30 |
| Planets | 40 |
| Vehicles and starships | 30 |
| Robots and AI assistants | 30 |
| Weapons, armor, materials and other inventory items | 422 |

The catalogs contain illustrated entries, including portraits, equipment icons, planetary artwork and professional emblems. English and Spanish rulebook compendiums are also included.

## Installation

### Manual installation

1. Download the system ZIP from the repository's [Releases](https://github.com/malensaurio123/Stellar-Horizon/releases) page.
2. Close Foundry VTT and back up your world before updating an existing installation.
3. Extract the `stellar-horizon` folder into the `Data/systems/` directory of your configured Foundry user data location.
4. Confirm that the manifest is located at `Data/systems/stellar-horizon/system.json`.
5. Start Foundry VTT, open **Game Systems**, and create a world using the installed system.
6. Open the Compendium Packs sidebar to browse the included rules, characters and catalogs. Import entries into your world when you want to customize them.

Do not install the system in the `modules` directory or leave multiple copies of the same system inside `Data/systems/`. The system ID is `stellar-horizon`. Worlds created before the package ID change require a separate migration of their system references, flags, settings and stored asset paths; keep a backup and do not remove the previous installation until migration has been verified.

### Manifest installation

Open **Game Systems → Install System** in Foundry VTT and paste the following manifest URL into the Manifest URL field:

```text
https://github.com/malensaurio123/Stellar-Horizon/releases/latest/download/system.json
```

Click **Install**. The URL points to the latest published release. The manifest points to the versioned installation ZIP.

## Compatibility and localization

| Requirement | Status |
| --- | --- |
| Minimum declared Foundry version | V12 |
| Manifest `verified` version | V14 |
| English | Base interface language; localization in progress |
| Spanish | Native system localization |

The `verified` value reflects the package manifest, not a completed live compatibility test. Real-world testing in Foundry, including multiplayer permissions and combat, is still required. Later Foundry versions are not guaranteed to work.

The system uses Foundry's native localization files. Translation: Spanish [Core] can localize Foundry's own interface; Stellar Horizon provides its own translations for system-specific content. Some catalog descriptions, journals and dialogs still require translation or review.

## Rulebooks

The game includes thirteen core chapters covering the setting, universal mechanics, effects, species, professions, economy, inventory, crafting, transportation, creatures, exploration, Game Master guidance and character creation.

Illustrated PDF editions in English and Spanish are intended to accompany the release. These can be distributed through the [Releases](https://github.com/malensaurio123/Stellar-Horizon/releases) page alongside the system package.

## Development status

Version 1.0.0 includes bilingual localization and synchronized inventory weapons in combat. The system includes its main character sheets, combat workflows and illustrated catalogs, but localization, balance, compatibility and multiplayer testing remain in progress. Some mechanics require Game Master adjudication rather than full automation. Known historical test failures remain unresolved.

Please back up your worlds before updating, and report reproducible issues through the repository's [Issues](https://github.com/malensaurio123/Stellar-Horizon/issues) page, if enabled. Include your Foundry version, system version, steps to reproduce the issue and relevant error messages. Do not include private campaign data or credentials.

## Credits and artwork

**Game design, setting and project author:** Tostada-Chan.

Stellar Horizon uses AI-assisted development and AI-generated or AI-assisted illustrations and text. The project is independently developed and is not affiliated with, endorsed by or officially approved by Foundry Virtual Tabletop. Ashlarot Entertainment and the Atlas VRVisor are fictional elements of the setting.

## License

A distribution license has not yet been established. Public access to this repository does not by itself grant permission to redistribute, modify or commercially use its content. Refer to the applicable license notices once published.

Foundry Virtual Tabletop is a separate product and is required to run this system.

---

*Thirty galaxies. Countless worlds. Your story begins beyond the horizon.*

### Community translations

Stellar Horizon uses Foundry’s native localization API. The bundled `lang/en.json` and `lang/es.json` dictionaries contain system UI and catalog display translations. Other language modules can provide the same keys in their own locale files; missing translations fall back to English where available. Core-only language packs do not translate system-specific lore or arbitrary document text. Catalog identifiers, document data and gameplay values are independent of the display language.
