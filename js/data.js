const GameData={
 classes:{
  Vanguard:{hp:125,attack:13,defense:4,crit:5,skill:"Whirlwind",description:"Durable melee fighter"},
  Arcanist:{hp:88,attack:18,defense:1,crit:9,skill:"Arcane Nova",description:"Powerful spell damage"},
  Ranger:{hp:102,attack:15,defense:2,crit:12,skill:"Piercing Shot",description:"Fast precision attacker"}
 },
 enemies:[
  {name:"Mossfang",hp:34,attack:6,xp:18,gold:5,color:"#83a66a",size:15,speed:48},
  {name:"Gloom Wisp",hp:27,attack:8,xp:22,gold:7,color:"#8b80d8",size:12,speed:66},
  {name:"Ashen Brute",hp:76,attack:11,xp:45,gold:15,color:"#b76e53",size:21,speed:32},
  {name:"Briar Stalker",hp:45,attack:9,xp:30,gold:10,color:"#a0a64e",size:16,speed:58}
 ],
 boss:{name:"Thornmaw, Meadow Tyrant",hp:330,attack:16,xp:220,gold:125,color:"#b94c45",size:38,speed:28},
 items:[
  {name:"Worn Iron Sword",slot:"Weapon",attack:3,rarity:"common",icon:"⚔"},
  {name:"Oakguard Buckler",slot:"Offhand",defense:2,rarity:"common",icon:"🛡"},
  {name:"Ranger's Charm",slot:"Charm",crit:3,rarity:"rare",icon:"✧"},
  {name:"Crown of the First Flame",slot:"Head",attack:5,defense:3,rarity:"legendary",icon:"♛"},
  {name:"Leather Vest",slot:"Chest",defense:3,rarity:"common",icon:"🥋"},
  {name:"Traveler's Boots",slot:"Feet",defense:1,rarity:"common",icon:"👢"},
  {name:"Runebound Greatblade",slot:"Weapon",attack:8,rarity:"epic",icon:"⚔"},
  {name:"Warden's Mantle",slot:"Chest",defense:6,rarity:"rare",icon:"◈"},
  {name:"Sunfire Signet",slot:"Charm",attack:2,crit:5,rarity:"epic",icon:"☼"}
 ],
 zones:["Whispering Meadow","Murkwood Thicket","Sunken Archive","Emberfall Ridge","The Hollow Crown"],
 quests:[
  {id:"slimes",name:"Clear the Meadow",goal:5,reward:35,description:"Defeat 5 creatures."},
  {id:"elite",name:"Prove Your Strength",goal:1,reward:75,description:"Defeat a guardian boss."},
  {id:"dungeon",name:"Delve Deep",goal:1,reward:100,description:"Complete a dungeon run."}
 ]
};