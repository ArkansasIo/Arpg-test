const World={
 width:3200,height:2400,
 background:(()=>{const i=new Image();i.src="assets/realm-background.svg";return i;})(),
 regions:[
  {name:"Whispering Meadow",x:0,y:0,w:1100,h:900,color:"#385b43",level:"1–10"},
  {name:"Elderwood",x:1100,y:0,w:1050,h:900,color:"#254a3a",level:"8–18"},
  {name:"Ashen Highlands",x:2150,y:0,w:1050,h:900,color:"#665044",level:"16–28"},
  {name:"Frostglass Reach",x:0,y:900,w:1100,h:900,color:"#456477",level:"24–36"},
  {name:"Drowned March",x:1100,y:900,w:1050,h:900,color:"#345c59",level:"32–44"},
  {name:"Astral Crown",x:2150,y:900,w:1050,h:900,color:"#51416d",level:"40–55"},
  {name:"Umbral Frontier",x:0,y:1800,w:1600,h:600,color:"#343044",level:"50+"},
  {name:"Sunken Kingdom",x:1600,y:1800,w:1600,h:600,color:"#344d58",level:"50+"}
 ],
 landmarks:[
  ["Wayfarer’s Rest",420,340,"settlement"],["Oldwatch Keep",880,610,"fort"],["Elderheart Grove",1550,310,"grove"],["Moonwell Shrine",1870,690,"shrine"],["Cinderwatch",2620,340,"settlement"],["The Ember Gate",2920,690,"dungeon"],["Frosthaven",420,1230,"settlement"],["Glacier Vault",820,1570,"dungeon"],["Mirecross",1480,1190,"settlement"],["Drowned Basilica",1900,1570,"dungeon"],["Starfall Observatory",2550,1200,"shrine"],["Astral Spire",2920,1580,"tower"],["Blackfen Camp",530,2050,"settlement"],["The Hollow Rift",1220,2200,"rift"],["Sunken Throne",2310,2130,"dungeon"]
 ],
 points:[],
 init(){if(this.points.length)return;let seed=91731;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};for(let i=0;i<780;i++){const x=50+rnd()*(this.width-100),y=50+rnd()*(this.height-100);this.points.push({x,y,r:5+rnd()*17,type:rnd()});}},
 regionAt(x,y){return this.regions.find(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)||this.regions[0];},
 draw(ctx,w,h,state,camera={x:0,y:0}){
  this.init();const left=camera.x,top=camera.y;
  ctx.save();ctx.translate(-left,-top);
  ctx.fillStyle="#263f35";ctx.fillRect(left,top,w,h);
  for(const r of this.regions){ctx.fillStyle=r.color;ctx.globalAlpha=.88;ctx.fillRect(r.x,r.y,r.w,r.h);ctx.globalAlpha=1;ctx.strokeStyle="#b8a477";ctx.globalAlpha=.16;ctx.lineWidth=7;ctx.strokeRect(r.x+4,r.y+4,r.w-8,r.h-8);ctx.globalAlpha=1;}
  // Rivers and connected travel roads
  ctx.lineCap="round";ctx.strokeStyle="#426f78";ctx.lineWidth=74;ctx.beginPath();ctx.moveTo(650,0);ctx.bezierCurveTo(850,430,480,650,900,1000);ctx.bezierCurveTo(1250,1350,930,1750,1400,2400);ctx.stroke();
  ctx.strokeStyle="#82a6a0";ctx.globalAlpha=.22;ctx.lineWidth=5;ctx.stroke();ctx.globalAlpha=1;
  ctx.strokeStyle="#c0a77b";ctx.lineWidth=38;ctx.beginPath();ctx.moveTo(250,500);ctx.bezierCurveTo(800,720,1000,470,1500,500);ctx.bezierCurveTo(2000,530,2250,700,2850,500);ctx.moveTo(500,500);ctx.bezierCurveTo(400,900,550,1100,650,1450);ctx.bezierCurveTo(800,1800,1300,1900,1500,2200);ctx.moveTo(1500,500);ctx.bezierCurveTo(1700,900,1800,1100,2050,1300);ctx.bezierCurveTo(2300,1550,2500,1800,2750,2150);ctx.stroke();
  ctx.strokeStyle="#ead6a8";ctx.globalAlpha=.28;ctx.lineWidth=3;ctx.stroke();ctx.globalAlpha=1;
  for(const p of this.points){if(p.x<left-35||p.x>left+w+35||p.y<top-35||p.y>top+h+35)continue;ctx.fillStyle=p.type<.67?"#173d2b":p.type<.84?"#6b6040":"#69747a";ctx.globalAlpha=.68;ctx.beginPath();if(p.type<.67){ctx.moveTo(p.x,p.y-p.r);ctx.lineTo(p.x-p.r*.8,p.y+p.r*.7);ctx.lineTo(p.x+p.r*.8,p.y+p.r*.7);}else ctx.arc(p.x,p.y,p.r*.65,0,Math.PI*2);ctx.closePath();ctx.fill();ctx.globalAlpha=1;}
  for(const [name,x,y,type] of this.landmarks){if(x<left-100||x>left+w+100||y<top-100||y>top+h+100)continue;ctx.save();ctx.translate(x,y);ctx.fillStyle=type==="settlement"?"#b68b54":type==="dungeon"||type==="rift"?"#6d426e":type==="tower"?"#d1bd82":"#6d9b9a";ctx.strokeStyle="#211e25";ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,type==="settlement"?26:21,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle="#fff0c7";ctx.font="bold 22px Georgia";ctx.textAlign="center";ctx.fillText(type==="settlement"?"⌂":type==="dungeon"?"⚑":type==="tower"?"♜":type==="rift"?"✧":"✦",0,8);ctx.fillStyle="#fff1d1";ctx.font="14px system-ui";ctx.fillText(name,0,-34);ctx.restore();}
  for(const r of this.regions){ctx.fillStyle="#f4ddb0";ctx.font="bold 25px Georgia";ctx.globalAlpha=.65;ctx.fillText(r.name,r.x+45,r.y+65);ctx.font="12px system-ui";ctx.fillText("LEVEL "+r.level,r.x+47,r.y+88);ctx.globalAlpha=1;}
  ctx.restore();
 },
 entity(ctx,e,hero=false){if(!e)return;ctx.save();ctx.translate(e.x,e.y);ctx.fillStyle="rgba(0,0,0,.35)";ctx.beginPath();ctx.ellipse(0,12,e.size*.9,e.size*.42,0,0,Math.PI*2);ctx.fill();ctx.fillStyle=hero?"#d7c18d":e.color||"#a45b55";ctx.strokeStyle=hero?"#fff0bd":"#291e20";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,e.size,0,Math.PI*2);ctx.fill();ctx.stroke();if(hero){ctx.fillStyle="#28334a";ctx.fillRect(-6,-e.size-8,12,14);ctx.strokeStyle="#e6d5a2";ctx.beginPath();ctx.moveTo(8,-5);ctx.lineTo(25,-20);ctx.stroke();}else{ctx.fillStyle="#f5d8bc";ctx.fillRect(-7,-4,4,4);ctx.fillRect(4,-4,4,4);}ctx.restore();},
 bar(ctx,e){if(!e)return;const width=e.boss?100:54;ctx.fillStyle="#201b20";ctx.fillRect(e.x-width/2,e.y-e.size-17,width,6);ctx.fillStyle="#b9424a";ctx.fillRect(e.x-width/2,e.y-e.size-17,width*(e.hp/e.maxHp),6);ctx.fillStyle="#fff";ctx.font="12px system-ui";ctx.textAlign="center";ctx.fillText(e.name,e.x,e.y-e.size-23);}
};