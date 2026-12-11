(()=>{
const $=id=>document.getElementById(id),canvas=$("game"),ctx=canvas.getContext("2d");
const safeLoad=()=>{try{return JSON.parse(localStorage.getItem("aelmoor-save"))||{};}catch{return{};}};
const saved=safeLoad(),cls=GameData.classes[saved.className]||GameData.classes.Vanguard;
const defaults={version:2,className:"Vanguard",x:canvas.width*.3,y:canvas.height*.5,hp:cls.hp,maxHp:cls.hp,attack:cls.attack,defense:cls.defense,crit:cls.crit,level:1,xp:0,xpNext:50,gold:0,kills:0,stage:1,inventory:[],equipment:{},log:["Your journey begins in the Whispering Meadow."],enemy:null,potions:3,started:false,keys:{},lastAttack:0,invulnerableUntil:0,playerSize:15,skillPoints:0,bossesDefeated:[],quests:{slimes:{progress:0,goal:5,reward:35},elite:{progress:0,goal:1,reward:75},dungeon:{progress:0,goal:1,reward:100}},dungeon:null};
const state={...defaults,...saved,quests:{...defaults.quests,...(saved.quests||{})},equipment:saved.equipment||{},inventory:saved.inventory||[],bossesDefeated:saved.bossesDefeated||[],keys:{}};
let last=0,activeTab="loot",attackFlash=0;
function save(){try{localStorage.setItem("aelmoor-save",JSON.stringify({...state,keys:{}}));}catch(e){state.log.unshift("Save storage is full. Remove items or export your save.");}}
function stats(){let atk=state.attack,def=state.defense,crit=state.crit;Object.values(state.equipment).forEach(i=>{if(i){atk+=i.attack||0;def+=i.defense||0;crit+=i.crit||0;}});return{atk,def,crit};}
function renderTab(){
 const el=$("tabContent");
 if(activeTab==="quests"){el.innerHTML=Object.values(state.quests).map(q=>'<div class="quest"><b>'+q.name+'</b>'+q.description+'<div class="quest-progress">'+Math.min(q.progress,q.goal)+' / '+q.goal+' · Reward '+q.reward+' gold</div>'+(q.progress>=q.goal&&!q.claimed?'<button class="claim" data-quest="'+q.id+'">Claim reward</button>':q.claimed?'<small>Reward claimed</small>':"")+'</div>').join("");el.querySelectorAll(".claim").forEach(b=>b.onclick=()=>{const q=state.quests[b.dataset.quest];if(q.progress>=q.goal&&!q.claimed){q.claimed=true;state.gold+=q.reward;state.log.unshift("Quest reward: "+q.reward+" gold.");ui();save();}});}
 else if(activeTab==="journal")el.innerHTML='<div class="feed"><p>Stage '+state.stage+' · '+state.kills+' foes defeated.</p><p>Guardians defeated: '+state.bossesDefeated.length+'</p><p>Hero level: '+state.level+'</p>'+state.log.slice(0,12).map(x=>'<p>'+x.replaceAll("<","&lt;")+'</p>').join("")+'</div>';
 else el.innerHTML='<div class="feed">'+state.log.slice(0,12).map(x=>'<p>'+x.replaceAll("<","&lt;")+'</p>').join("")+'</div>';
}
function ui(){
 const st=stats();$("level").textContent=state.level;$("gold").textContent=state.gold;$("stage").textContent=state.stage;
 $("hpText").textContent=state.hp+" / "+state.maxHp;$("hpBar").style.width=100*state.hp/state.maxHp+"%";
 $("xpText").textContent=state.xp+" / "+state.xpNext;$("xpBar").style.width=100*state.xp/state.xpNext+"%";
 $("atk").textContent=st.atk;$("def").textContent=st.def;$("crit").textContent=st.crit+"%";
 $("enemyStatus").textContent=state.enemy?state.enemy.name+" · "+state.enemy.hp+"/"+state.enemy.maxHp:"No target";
 $("zoneName").textContent=state.dungeon?"Forgotten Cellar · Wave "+state.dungeon.wave+"/5":GameData.zones[Math.min(GameData.zones.length-1,Math.floor((state.stage-1)/2))];
 $("bagCount").textContent=state.inventory.length+" / 30";
 $("equipment").innerHTML=["Weapon","Offhand","Head","Chest","Feet","Charm"].map(k=>'<div class="equip-slot"><b>'+k+'</b>'+(state.equipment[k]?.name||"Empty")+'</div>').join("");
 $("skills").innerHTML='<div class="skill">✧ '+GameData.classes[state.className].skill+'<br><b>Q · 5s cooldown</b></div><div class="skill">♥ Healing Draught<br><b>1 · '+state.potions+'</b></div><div class="skill">Skill points <b>'+state.skillPoints+'</b><br><button id="powerUp" '+(state.skillPoints?'':'disabled')+'>Improve ATK (+2)</button></div>';
 $("inventory").innerHTML=Array.from({length:30},(_,i)=>{const it=state.inventory[i];return '<div class="item '+(it?it.rarity:"empty")+'" title="'+(it?it.name:"Empty")+'" data-index="'+i+'">'+(it?it.icon:"·")+'</div>';}).join("");
 $("inventory").querySelectorAll(".item").forEach(el=>el.onclick=()=>equip(+el.dataset.index));
 const power=$("powerUp");if(power)power.onclick=()=>{if(state.skillPoints>0){state.skillPoints--;state.attack+=2;state.log.unshift("You trained your attack power.");ui();save();}};
 renderTab();
 $("dungeonBtn").textContent=state.dungeon?"Leave Dungeon":"Enter Dungeon";
}
function equip(i){const it=state.inventory[i];if(!it)return;const old=state.equipment[it.slot];state.equipment[it.slot]=it;state.inventory.splice(i,1);if(old)state.inventory.push(old);state.log.unshift("Equipped "+it.name);ui();save();}
function spawn(){if(state.dungeon){if(state.dungeon.wave>5){finishDungeon();return;}Combat.spawnEnemy(state,canvas,state.dungeon.wave===5);}else Combat.spawnEnemy(state,canvas);}
function attack(power=1){if(!state.started||!state.enemy||Date.now()-state.lastAttack<350)return;state.lastAttack=Date.now();attackFlash=.16;const st=stats(),crit=Math.random()*100<st.crit,dmg=Math.floor(st.atk*power*(crit?1.8:1));const defeated=Combat.hit(state,dmg);if(crit)state.log.unshift("Critical hit! "+dmg+" damage");if(defeated&&state.dungeon){state.dungeon.wave++;if(state.dungeon.wave>5)finishDungeon();else{state.log.unshift("Dungeon wave "+state.dungeon.wave+" approaches.");spawn();}}else if(defeated)spawn();ui();save();}
function skill(){if(!state.enemy||Date.now()<(state.skillReadyAt||0))return;state.skillReadyAt=Date.now()+5000;const power=state.className==="Arcanist"?2.8:state.className==="Ranger"?2.5:2.4;attack(power);state.log.unshift(GameData.classes[state.className].skill+" unleashed!");ui();}
function potion(){if(state.potions>0&&state.hp<state.maxHp){state.potions--;state.hp=Math.min(state.maxHp,state.hp+Math.ceil(state.maxHp*.4));state.log.unshift("Healing draught restored your vitality.");ui();save();}}
function dodge(){if(!state.started)return;state.invulnerableUntil=Date.now()+650;const dx=state.enemy?state.x-state.enemy.x:1,dy=state.enemy?state.y-state.enemy.y:0,len=Math.hypot(dx,dy)||1;state.x=Math.max(24,Math.min(canvas.width-24,state.x+dx/len*85));state.y=Math.max(24,Math.min(canvas.height-24,state.y+dy/len*85));state.log.unshift("You dodge out of danger.");}
function enterDungeon(){if(state.dungeon){state.dungeon=null;state.enemy=null;state.log.unshift("You left the Forgotten Cellar.");}else{state.dungeon={wave:1};state.enemy=null;state.log.unshift("You entered the Forgotten Cellar. Survive five waves.");spawn();}ui();save();}
function finishDungeon(){state.dungeon=null;state.enemy=null;state.gold+=150;state.xp+=120;state.potions++;state.quests.dungeon.progress=1;state.log.unshift("Dungeon cleared! +150 gold, +120 XP and a potion.");while(state.xp>=state.xpNext){state.xp-=state.xpNext;state.level++;state.xpNext=Math.floor(state.xpNext*1.32);state.maxHp+=10;state.hp=state.maxHp;state.attack+=2;state.skillPoints++;}ui();save();}
function frame(t){const dt=Math.min(.04,(t-last)/1000||0);last=t;if(state.started){let dx=0,dy=0;if(state.keys.w||state.keys.ArrowUp)dy--;if(state.keys.s||state.keys.ArrowDown)dy++;if(state.keys.a||state.keys.ArrowLeft)dx--;if(state.keys.d||state.keys.ArrowRight)dx++;if(dx||dy){const len=Math.hypot(dx,dy);state.x+=dx/len*190*dt;state.y+=dy/len*190*dt;state.x=Math.max(20,Math.min(canvas.width-20,state.x));state.y=Math.max(30,Math.min(canvas.height-20,state.y));}Combat.tick(state,dt,canvas);if(state.hp<=0){state.hp=Math.ceil(state.maxHp*.55);state.enemy=null;} }
 World.draw(ctx,canvas.width,canvas.height,state);if(state.enemy){if(state.enemy.windup>0){ctx.fillStyle="rgba(190,55,55,.22)";ctx.beginPath();ctx.arc(state.enemy.x,state.enemy.y,state.enemy.size+65,0,Math.PI*2);ctx.fill();}World.entity(ctx,state.enemy);World.bar(ctx,state.enemy);}World.entity(ctx,{x:state.x,y:state.y,size:15},true);if(attackFlash>0){attackFlash-=dt;ctx.strokeStyle="#ffe3a0";ctx.lineWidth=5;ctx.beginPath();ctx.arc(state.x,state.y,34,0,Math.PI*2);ctx.stroke();}requestAnimationFrame(frame);}
function start(){state.started=true;$("startOverlay").classList.add("hidden");if(!state.enemy)spawn();ui();save();}
document.addEventListener("keydown",e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();state.keys[k]=true;if(k===" ")attack();if(k==="q")skill();if(k==="1")potion();if(k==="Shift")dodge();});
document.addEventListener("keyup",e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;state.keys[k]=false;});
canvas.addEventListener("click",()=>attack());$("startBtn").onclick=start;$("attackBtn").onclick=()=>attack();$("skillBtn").onclick=skill;$("potionBtn").onclick=potion;$("dodgeBtn").onclick=dodge;$("dungeonBtn").onclick=enterDungeon;
$("classSelect").value=state.className;$("classSelect").onchange=e=>{if(state.started)return;const name=e.target.value,c=GameData.classes[name];state.className=name;state.maxHp=c.hp;state.hp=c.hp;state.attack=c.attack;state.defense=c.defense;state.crit=c.crit;$("className").textContent=name;ui();save();};
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeTab=b.dataset.tab;renderTab();});
if(state.started)$("startOverlay").classList.add("hidden");$("className").textContent=state.className;ui();World.draw(ctx,canvas.width,canvas.height,state);requestAnimationFrame(frame);window.addEventListener("beforeunload",save);setInterval(save,10000);
})();