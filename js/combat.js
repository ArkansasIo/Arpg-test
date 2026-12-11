const Combat={
 spawnEnemy(state,canvas,forceBoss=false){
  const boss=forceBoss||(state.kills>0&&state.kills%10===0&&!state.bossesDefeated.includes(state.kills));
  const base=boss?GameData.boss:GameData.enemies[Math.floor(Math.random()*GameData.enemies.length)];
  const scale=1+Math.floor(state.stage/5)*.22+(state.dungeon?state.dungeon.wave*.12:0);
  const hp=Math.floor(base.hp*scale);
  const angle=Math.random()*Math.PI*2,dist=260;const ex=Math.max(base.size,Math.min(canvas.width-base.size,state.x+Math.cos(angle)*dist)),ey=Math.max(base.size,Math.min(canvas.height-base.size,state.y+Math.sin(angle)*dist));state.enemy={...base,maxHp:hp,hp,x:ex,y:ey,attackTimer:0,windup:0,boss};
  return state.enemy;
 },
 hit(state,amount){
  const e=state.enemy;if(!e)return null;
  e.hp=Math.max(0,e.hp-amount);
  if(e.hp>0)return null;
  state.enemy=null;window.AetherAudio?.sfx("loot");state.kills++;state.gold+=e.gold;state.xp+=e.xp;
  state.log.unshift(`Defeated ${e.name} · +${e.xp} XP · +${e.gold} gold`);
  if(e.boss){state.bossesDefeated.push(state.kills);state.quests.elite.progress=1;state.log.unshift("Guardian defeated! The meadow trembles.");}
  if(Math.random()<(e.boss ? 0.1 : 0.48)&&state.inventory.length<30){
   const pool=GameData.items;const item={...pool[Math.floor(Math.random()*pool.length)]};
   state.inventory.push(item);window.AetherAudio?.sfx("loot");state.log.unshift(`Found ${item.name} (${item.rarity})`);
  }
  if(!e.boss&&state.quests.slimes.progress<state.quests.slimes.goal)state.quests.slimes.progress++;
  while(state.xp>=state.xpNext){state.xp-=state.xpNext;state.level++;state.xpNext=Math.floor(state.xpNext*1.32);state.maxHp+=10;state.hp=state.maxHp;state.attack+=2;state.skillPoints++;state.levelUp=true;state.log.unshift("Level up! You gained a skill point.");}
  if(state.kills%5===0)state.stage++;
  return e;
 },
 tick(state,dt,canvas){
  const e=state.enemy;if(!e)return;
  const dx=state.x-e.x,dy=state.y-e.y,dist=Math.hypot(dx,dy)||1;
  if(dist>e.size+state.playerSize+7){e.x+=dx/dist*e.speed*dt;e.y+=dy/dist*e.speed*dt;}
  e.x=Math.max(e.size,Math.min(canvas.width-e.size,e.x));e.y=Math.max(e.size,Math.min(canvas.height-e.size,e.y));
  e.attackTimer-=dt;
  if(e.attackTimer<=0&&dist<e.size+state.playerSize+32){
   if(e.boss){e.windup=.55;e.attackTimer=2.1;}else{this.enemyAttack(state);e.attackTimer=1.35;}
  }
  if(e.windup>0){e.windup-=dt;if(e.windup<=0&&Math.hypot(state.x-e.x,state.y-e.y)<e.size+state.playerSize+65)this.enemyAttack(state);}
 },
 enemyAttack(state){
  const damage=Math.max(1,state.enemy.attack-state.defense);
  if(Date.now()<state.invulnerableUntil){state.log.unshift("Dodge! You avoided the attack.");return;}
  state.hp=Math.max(0,state.hp-damage);window.AetherAudio?.sfx("hit");state.log.unshift(`${state.enemy.name} hits you for ${damage}`);
  if(state.hp===0){state.hp=Math.ceil(state.maxHp*.55);state.gold=Math.max(0,state.gold-Math.floor(state.gold*.05));state.enemy=null;state.log.unshift("You fell in battle and returned to the waystone.");}
 }
};