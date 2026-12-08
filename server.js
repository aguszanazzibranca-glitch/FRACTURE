const express = require("express");
const http = require("http");
const { WebSocketServer } = require("ws");
const app = express();
app.use(express.static("public"));
const server = http.createServer(app);
const wss = new WebSocketServer({ server });
const players = new Map();
const MAX_PLAYERS = 8;
const enemies = [{id:"sentinel-1",x:280,y:190,hp:100},{id:"sentinel-2",x:650,y:390,hp:100}];
function send(ws, data){ if(ws.readyState===1) ws.send(JSON.stringify(data)); }
function broadcast(data){ for(const ws of wss.clients) send(ws,data); }
wss.on("connection", ws=>{
  if(players.size>=MAX_PLAYERS){send(ws,{type:"full"});ws.close();return;}
  const id=Math.random().toString(36).slice(2,9);
  players.set(id,{id,name:"Riftborn",x:120+Math.random()*100,y:120+Math.random()*100,hp:100,score:0});
  send(ws,{type:"welcome",id,players:[...players.values()],enemies});
  broadcast({type:"join",player:players.get(id)});
  ws.on("message",raw=>{
    let m;try{m=JSON.parse(raw)}catch{return}
    const p=players.get(id);if(!p)return;
    if(m.type==="move"){
      // Server clamps movement input and owns the authoritative position.
      const dx=Math.max(-1,Math.min(1,Number(m.dx)||0)),dy=Math.max(-1,Math.min(1,Number(m.dy)||0));
      const n=Math.hypot(dx,dy)||1;p.x=Math.max(20,Math.min(980,p.x+dx/n*5));p.y=Math.max(20,Math.min(580,p.y+dy/n*5));
    }
    if(m.type==="attack"){
      const e=enemies.find(e=>e.id===m.enemyId);if(e&&Math.hypot(e.x-p.x,e.y-p.y)<100){e.hp=Math.max(0,e.hp-25);if(e.hp===0)p.score+=10;broadcast({type:"enemy",enemy:e,attacker:id});}
    }
    if(m.type==="gravity"){
      for(const e of enemies) if(e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<150){e.hp=Math.max(0,e.hp-20);broadcast({type:"enemy",enemy:e,attacker:id});}
    }
  });
  ws.on("close",()=>{players.delete(id);broadcast({type:"leave",id});});
});
setInterval(()=>broadcast({type:"state",players:[...players.values()],enemies}),50);
const port=process.env.PORT||3000;server.listen(port,()=>console.log("FRACTURE server on "+port));
