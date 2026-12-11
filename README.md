# Realms of Aelmoor — ARPG Test

A browser-playable top-down fantasy action RPG prototype built with vanilla HTML, CSS and JavaScript. No build step or external dependencies are required.

## Game modes

- **[Top-down Action RPG](index.html):** real-time movement, weapon attacks, class skills, dodge, equipment and dungeon encounters.
- **[Auto Battle Idle RPG](auto-battle.html):** automatic combat, enemy progression, guardian bosses, upgrades, randomized loot, milestones and offline rewards.

## Run locally
Open `index.html` or `auto-battle.html` in a modern browser, or serve this folder with any static HTTP server.

## Action RPG controls
- **WASD / Arrow keys:** Move
- **Mouse click / Space:** Basic weapon attack
- **Q:** Class skill
- **1:** Healing potion
- **Shift:** Dodge
- **Inventory click:** Equip an item
- **Enter Dungeon:** Start or leave the five-wave Forgotten Cellar

## Auto Battle Idle RPG
- Automatic hero and enemy combat with critical hits and enemy retaliation
- Four regions with scaling enemies and guardian bosses every ten stages
- Gold, gems, XP, levels and automatic stage advancement
- Weapon, armor and vitality upgrades with escalating costs
- Random Common, Rare, Epic and Legendary equipment
- Equipment inventory and equip actions
- Milestone tracker
- Local browser saves and up to eight hours of offline gold simulation
- Pause, resume and skip-stage controls

## GitHub Pages
A GitHub Actions workflow in `.github/workflows/pages.yml` publishes the repository root on pushes to `main`. In repository **Settings → Pages**, ensure the source is configured for **GitHub Actions**.

## Prototype scope
Both modes are single-player, client-side prototypes. Saves are local to the current browser. Multiplayer networking, server-authoritative combat, accounts, cloud saves, PvP and production anti-cheat are not implemented.

## License
All rights reserved unless the repository owner adds a different license.


## Expanded RPG systems
The main action RPG now includes a local-persistence Realm Systems hub:

- Character profile, currencies and mount unlock
- Talent tree with weapon, cleave, arcane, guardian, precision and ultimate talents
- Eleven professions: mining, herbalism, skinning, blacksmithing, alchemy, tailoring, leatherworking, engineering, cooking, fishing and archaeology
- Gathering materials, profession ranks and two-primary-profession specialization
- Gear forge: affix rerolls, tempering, masterworking and legendary aspect collection
- Nightmare dungeon tiers, rifts, raid encounters and loot rewards
- World boss encounters, public events, boonstone and riftstone territory objectives
- Guild progression, contributions, siege skirmishes, PvP arena ranks and honor
- Companion roster, roles, summoning and training

The new systems persist locally in the browser and integrate character gold, XP, attack, defense and inventory with the existing action RPG save. These are playable single-player prototype simulations; true online guild warfare, matchmaking, raid groups, shared world state and server-authoritative character data require a multiplayer backend.
