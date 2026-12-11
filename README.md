# Realms of Aelmoor — ARPG Test

A browser-playable, top-down fantasy action RPG prototype built with vanilla HTML, CSS and JavaScript. No build step or external dependencies are required.

## Run locally
Open `index.html` in a modern browser, or serve this folder with any static HTTP server.

## Controls
- **WASD / Arrow keys:** Move
- **Mouse click / Space:** Basic weapon attack
- **Q:** Class skill (5-second cooldown)
- **1:** Healing potion
- **Shift:** Dodge with a short invulnerability window
- **Inventory click:** Equip an item
- **Enter Dungeon:** Start or leave the five-wave Forgotten Cellar

## Implemented systems
- Three selectable classes: Vanguard, Arcanist and Ranger
- Top-down canvas movement and chasing enemy AI
- Contact attacks, boss wind-up telegraphs and dodge invulnerability
- Class skill damage, critical hits and healing potions
- Guardian boss milestones and five-wave dungeon run
- XP, levels, gold, stages and spendable skill points
- Random equipment drops, rarity tiers, six equipment slots and inventory
- Kill, guardian and dungeon quests with claimable gold rewards
- Local browser autosave and responsive desktop/mobile interface

## GitHub Pages
A GitHub Actions workflow in `.github/workflows/pages.yml` publishes the repository root on pushes to `main`. In repository **Settings → Pages**, ensure the source is configured for **GitHub Actions**. The first deployment must complete before the Pages URL becomes available.

## Prototype scope
This is a single-player, client-side prototype. Multiplayer networking, server-authoritative combat, accounts, matchmaking, cross-device cloud saves, PvP, full map-based dungeons, raids, crafting and production anti-cheat are not implemented yet. Save data is stored in the current browser's localStorage.

## License
All rights reserved unless the repository owner adds a different license.
