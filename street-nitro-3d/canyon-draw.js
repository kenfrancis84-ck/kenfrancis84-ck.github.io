function draw(nitroOn,drifting){
 ctx.clearRect(0,0,W,H);
 let horizon=H*.40,cx=W/2,roadW=Math.min(W*.96,820);
 let sky=ctx.createLinearGradient(0,0,0,horizon);
 sky.addColorStop(0,'#4aa8dd');sky.addColorStop(.7,'#a8dcf5');sky.addColorStop(1,'#e8f7ff');
 ctx.fillStyle=sky;ctx.fillRect(0,0,W,horizon);
 let sun=ctx.createRadialGradient(W*.72,H*.1,5,W*.72,H*.1,190);
 sun.addColorStop(0,'rgba(255,255,230,.95)');sun.addColorStop(1,'rgba(255,255,230,0)');
 ctx.fillStyle=sun;ctx.fillRect(0,0,W,horizon);
 ctx.fillStyle='rgba(255,255,255,.85)';
 [[.18,.1,70],[.45,.06,52],[.86,.16,60]].forEach(([fx,fy,r])=>{ctx.beginPath();ctx.ellipse(W*fx,H*fy,r,r*.32,0,0,7);ctx.ellipse(W*fx+r*.5,H*fy+6,r*.7,r*.26,0,0,7);ctx.fill()});
 ctx.fillStyle='#b07a52';ctx.beginPath();ctx.moveTo(0,horizon);ctx.lineTo(W*.3,horizon-46);ctx.lineTo(W*.46,horizon-46);ctx.lineTo(W*.58,horizon-14);ctx.lineTo(W*.72,horizon-58);ctx.lineTo(W*.88,horizon-58);ctx.lineTo(W,horizon);ctx.fill();
 ctx.fillStyle='#c98d5f';ctx.fillRect(0,horizon,W,H-horizon);
 let shX=shake?(Math.random()-.5)*shake:0;shake*=.85;
 const project=(lane,z)=>{let s=1-z,y=horizon+(H-horizon)*Math.pow(s,2.2);let x=cx+((lane-playerX)*roadW*.5)*s+curve*Math.pow(z,2)*W*.35;return{x,y,s}};
 [...rocks].sort((a,b)=>b.z-a.z).forEach(r=>{
   let p=project(r.side*r.off*2.1,r.z);if(p.s<.02)return;
   let bw=(46+p.s*330),bh=(50+p.s*430)*r.h,baseY=p.y+8;
   let sunSide=r.side>0;
   let cols=sunSide?['#8a4f2c','#b06a38','#d18a4e','#e8ac72']:['#4e2c1c','#6e3f27','#8f5636','#a97148'];
   for(let layer=0;layer<4;layer++){
     let inset=layer*bw*.13,topY=baseY-bh*(1-layer*.16);
     ctx.fillStyle=cols[layer];ctx.beginPath();ctx.moveTo(p.x-bw/2+inset,baseY);
     for(let i=0;i<7;i++){let px=p.x-bw/2+inset+(bw-inset*2)*(i/6);let py=topY+r.pts[i]*bh*.22+layer*7;ctx.lineTo(px,py)}
     ctx.lineTo(p.x+bw/2-inset,baseY);ctx.closePath();ctx.fill();
     ctx.strokeStyle='rgba(60,30,15,.35)';ctx.lineWidth=Math.max(1,p.s*3);ctx.beginPath();
     for(let i=0;i<7;i++){let px=p.x-bw/2+inset+(bw-inset*2)*(i/6);let py=topY+bh*.3+r.pts[(i+2)%7]*bh*.12;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();
   }
   if(r.side<0&&p.s>.25){ctx.strokeStyle='#5a3d22';ctx.lineWidth=4+p.s*7;ctx.beginPath();ctx.moveTo(p.x+bw*.18,baseY);ctx.lineTo(p.x+bw*.42,baseY-bh*.72);ctx.moveTo(p.x+bw*.42,baseY);ctx.lineTo(p.x+bw*.42,baseY-bh*.72);ctx.moveTo(p.x+bw*.18,baseY-bh*.4);ctx.lineTo(p.x+bw*.42,baseY-bh*.4);ctx.stroke()}
 });
 for(let i=26;i>=0;i--){
   let z1=i/26,z2=(i+1)/26;
   let y1=horizon+(H-horizon)*Math.pow(1-z1,2.2),y2=horizon+(H-horizon)*Math.pow(1-z2,2.2);
   let w1=roadW*(1-z1*.94),w2=roadW*(1-z2*.94);
   let x1=cx-playerX*w1*.5+curve*Math.pow(z1,2)*W*.35+shX;
   let x2=cx-playerX*w2*.5+curve*Math.pow(z2,2)*W*.35+shX;
   let stripe=Math.floor(z1*16+roadOff*16)%2;
   ctx.fillStyle='#d9a066';ctx.beginPath();ctx.moveTo(x1-w1*.6,y1);ctx.lineTo(x1+w1*.6,y1);ctx.lineTo(x2+w2*.6,y2);ctx.lineTo(x2-w2*.6,y2);ctx.fill();
   let asph=ctx.createLinearGradient(x1-w1/2,0,x1+w1/2,0);asph.addColorStop(0,'#262b33');asph.addColorStop(.5,stripe?'#39414d':'#353d48');asph.addColorStop(1,'#20242c');
   ctx.fillStyle=asph;ctx.beginPath();ctx.moveTo(x1-w1/2,y1);ctx.lineTo(x1+w1/2,y1);ctx.lineTo(x2+w2/2,y2);ctx.lineTo(x2-w2/2,y2);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.9)';[-.485,.465].forEach(l=>ctx.fillRect(x1+l*w1,y1,Math.max(1,w1*.02),Math.max(1,y2-y1)));
   ctx.fillStyle='#f2c200';[.055,.095].forEach(l=>ctx.fillRect(x1+l*w1,y1,Math.max(1,w1*.022),Math.max(1,y2-y1)));
   if(stripe){ctx.fillStyle='rgba(255,255,255,.92)';[-.28].forEach(l=>ctx.fillRect(x1+l*w1,y1,Math.max(1,w1*.025),Math.max(1,y2-y1)))}
   [-.58,.56].forEach(l=>{let gx=x1+l*w1,gh=Math.max(2,(1-z1)*30);ctx.fillStyle='#6b7280';ctx.fillRect(gx,y1-gh,Math.max(1.5,w1*.014),gh);ctx.fillStyle='#c8cfd6';ctx.fillRect(gx-w1*.035,y1-gh,Math.max(2,w1*.085),Math.max(1.5,gh*.3));ctx.fillStyle=stripe?'#f2c200':'#151515';ctx.fillRect(gx-w1*.035,y1-gh*.62,Math.max(2,w1*.085),Math.max(1,gh*.16))});
 }
 ramps.forEach(r=>{let p=project(r.lane,r.z);if(p.s<.04)return;let w=190*p.s,h=54*p.s;ctx.fillStyle='#ffcc00';ctx.beginPath();ctx.moveTo(p.x-w/2,p.y);ctx.lineTo(p.x+w/2,p.y);ctx.lineTo(p.x+w/2,p.y-h);ctx.lineTo(p.x-w/2,p.y);ctx.fill();ctx.fillStyle='#000';ctx.font=`bold ${Math.max(9,22*p.s)}px Arial`;ctx.textAlign='center';ctx.fillText('▲▲▲',p.x,p.y-h*.18)});
 bottles.forEach(b=>{let p=project(b.lane,b.z);if(p.s<.04)return;let s=14+p.s*44;ctx.save();ctx.translate(p.x,p.y-s-Math.sin(Date.now()/200+b.z*9)*5);ctx.rotate(.5);ctx.fillStyle='#00b6e8';ctx.shadowColor='#00cfff';ctx.shadowBlur=18;ctx.beginPath();ctx.roundRect(-s*.32,-s,s*.64,s*1.5,8);ctx.fill();ctx.fillStyle='#fff';ctx.font=`bold ${s*.7}px Arial`;ctx.textAlign='center';ctx.fillText('N',0,s*.15);ctx.restore()});
 [...traffic].sort((a,b)=>b.z-a.z).forEach(t=>{let p=project(t.lane,t.z);if(p.s<=.03)return;let tc={color:t.color,dark:t.dark,light:'#ffffff',type:'sport',plate:'ASPHALT'};drawCar(p.x,p.y,158*p.s+8,76*p.s+5,tc,false,0,false);if(p.s>.16){ctx.fillStyle='#ffcc00';ctx.font=`italic bold ${13+p.s*22}px Arial`;ctx.textAlign='center';ctx.shadowColor='#000';ctx.shadowBlur=4;ctx.fillText(t.num,p.x,p.y-92*p.s-12);ctx.shadowBlur=0}});
 if(drifting)for(let i=0;i<6;i++){ctx.fillStyle='rgba(240,240,240,.4)';ctx.beginPath();ctx.arc(cx+(Math.random()-.5)*180,H-70+Math.random()*24,15+Math.random()*24,0,7);ctx.fill()}
 let driftAngle=drifting?(keys.left?-.28:.28):(keys.left?-.04:keys.right?.04:0);
 drawCar(cx+shX,H-122-air,car.w,car.h,car,nitroOn,driftAngle,true);
 if(shock>0){ctx.strokeStyle='rgba(199,125,255,.8)';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(cx,H-108,175+Math.sin(Date.now()/60)*22,64,0,0,7);ctx.stroke()}
 if(nitroOn){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3;for(let i=0;i<14;i++){let x=Math.random()*W,y=Math.random()*H;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+45+speed*.25);ctx.stroke()}ctx.fillStyle=shock>0?'rgba(140,0,255,.13)':'rgba(0,170,255,.09)';ctx.fillRect(0,0,W,H)}
 drawMinimap();
}
function drawMinimap(){
 mmx.clearRect(0,0,74,150);mmx.strokeStyle='rgba(255,255,255,.85)';mmx.lineWidth=7;mmx.lineCap='round';
 mmx.beginPath();mmx.moveTo(24,140);mmx.bezierCurveTo(10,95,58,80,44,45);mmx.bezierCurveTo(36,24,50,12,58,8);mmx.stroke();
 mmx.strokeStyle='rgba(53,182,232,.9)';mmx.lineWidth=3;mmx.beginPath();mmx.moveTo(24,140);mmx.bezierCurveTo(10,95,58,80,44,45);mmx.stroke();
 let t=(worldZ%1),y=140-t*118,x=24+Math.sin(t*9)*15;mmx.fillStyle='#ffcc00';mmx.beginPath();mmx.arc(x,y,7,0,7);mmx.fill();mmx.fillStyle='#35b6e8';mmx.font='13px Arial';mmx.fillText('▲',x-6,y-10);
}
requestAnimationFrame(loop);
