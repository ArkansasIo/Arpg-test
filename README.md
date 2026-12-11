# Realms of Aelmoor — ARPG Test

A lightweight, browser-playable top-down fantasy action RPG built with vanilla HTML, CSS and JavaScript. No build step or external dependencies are required.

## Run
Open `index.html` in a modern browser, or serve this folder with any static HTTP server. GitHub Pages can publish the repository root directly.

## Controls
- **WASD / Arrow keys:** Move
- **Mouse click / Space:** Basic weapon attack
- **Q:** Arc Strike skill
- **1:** Healing potion
- **Shift:** Dodge

## Current systems
- Top-down canvas arena and player movement
- Vanguard, Arcanist and Ranger class data
- Enemy spawning, contact damage and simple boss milestones
- Basic attacks, critical hits, Arc Strike and dodge invulnerability
- XP, levels, gold and stage progression
- Random equipment drops, rarity tiers, inventory and equipment slots
- Healing potions, quest/log panels and local autosave
- Responsive desktop/mobile layout

## GitHub Pages
In repository Settings → Pages, choose **Deploy from a branch**, select **main** and **/(root)**, then save.

## Scope
This is a playable prototype foundation. It is single-player and client-side: multiplayer, authoritative server combat, account authentication, matchmaking, persistence across devices, full dungeon maps, PvP, and production anti-cheat are not implemented. Browser localStorage is not a cloud save.

## License
All rights reserved unless the repository owner adds a different license.