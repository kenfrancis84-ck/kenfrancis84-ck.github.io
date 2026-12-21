function drawCar(x,y,w,h,c,flames,angle,isPlayer){
 ctx.save();ctx.translate(x,y);if(angle)ctx.rotate(angle);
 if(flames)[-w*.27,w*.27].forEach(fx=>{
  let len=(shock>0&&isPlayer?150:82)+Math.random()*55;
  let g=ctx.createLinearGradient(0,h*.3,0,h*.3+len);
  g.addColorStop(0,'#fff');g.addColorStop(.25,shock>0&&isPlayer?'#c77dff':'#29c7ff');g.addColorStop(1,'transparent');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(fx-13,h*.3);ctx.lineTo(fx+13,h*.3);ctx.lineTo(fx,h*.3+len);ctx.fill()});
 let sh=ctx.createRadialGradient(0,h*.42,5,0,h*.42,w*.58);
 sh.addColorStop(0,'rgba(0,0,0,.55)');sh.addColorStop(1,'rgba(0,0,0,0)');
 ctx.fillStyle=sh;ctx.beginPath();ctx.ellipse(0,h*.42,w*.58,h*.17,0,0,7);ctx.fill();
 [-w*.5,w*.35].forEach(wx=>{
  ctx.fillStyle='#0b0b0b';ctx.beginPath();ctx.roundRect(wx,h*.02,w*.15,h*.42,7);ctx.fill();
  ctx.fillStyle='#9aa3ab';ctx.beginPath();ctx.arc(wx+w*.075,h*.30,w*.045,0,7);ctx.fill();
  ctx.fillStyle='#333';ctx.beginPath();ctx.arc(wx+w*.075,h*.30,w*.02,0,7);ctx.fill()});
 let paint=ctx.createLinearGradient(-w/2,0,w/2,0);
 paint.addColorStop(0,c.dark);paint.addColorStop(.28,c.color);paint.addColorStop(.52,c.light||c.color);paint.addColorStop(.75,c.color);paint.addColorStop(1,c.dark);
 ctx.fillStyle=paint;ctx.beginPath();ctx.roundRect(-w/2,-h*.16,w,h*.58,20);ctx.fill();
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.roundRect(-w/2,h*.24,w,h*.18,14);ctx.fill();
 let cabW=c.type==='suv'?w*.84:w*.64, cabH=c.type==='suv'?h*.66:h*.52;
 if(c.type==='mini'){
   ctx.fillStyle='#151515';ctx.beginPath();ctx.roundRect(-cabW/2,-h*.16-cabH*.72,cabW,cabH*.82,26);ctx.fill();
   ctx.fillStyle='#2b2b2b';[-cabW*.28,cabW*.28].forEach(hx=>{ctx.beginPath();ctx.roundRect(hx-17,-h*.16-cabH*.95,34,34,12);ctx.fill()});
   ctx.fillStyle='rgba(170,225,255,.85)';ctx.fillRect(-cabW/2+8,-h*.16-cabH*.78,cabW-16,7);
   ctx.fillStyle='#111';ctx.fillRect(-17,-h*.16,13,h*.58);ctx.fillRect(5,-h*.16,13,h*.58);
 }else{
   ctx.fillStyle=paint;ctx.beginPath();ctx.roundRect(-cabW/2,-h*.16-cabH,cabW,cabH+10,c.type==='suv'?9:28);ctx.fill();
   let glass=ctx.createLinearGradient(0,-h*.16-cabH,0,-h*.16);
   glass.addColorStop(0,'#cfeeff');glass.addColorStop(.45,'#5f87a0');glass.addColorStop(1,'#16222c');
   ctx.fillStyle=glass;ctx.beginPath();ctx.roundRect(-cabW/2+11,-h*.16-cabH+11,cabW-22,cabH*.55,11);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(-cabW*.28,-h*.16-cabH+12);ctx.lineTo(-cabW*.05,-h*.16-cabH+12);ctx.lineTo(-cabW*.28,-h*.16-cabH*.45);ctx.lineTo(-cabW*.42,-h*.16-cabH*.45);ctx.fill();
 }
 if(c.type==='muscle'||c.type==='sport'){ctx.fillStyle='#111';ctx.fillRect(-w*.54,-h*.4,w*1.08,9);ctx.fillRect(-w*.38,-h*.4,8,24);ctx.fillRect(w*.32,-h*.4,8,24)}
 if(c.type==='suv'){ctx.fillStyle='#202020';ctx.beginPath();ctx.arc(0,h*.08,h*.28,0,7);ctx.fill();ctx.strokeStyle='#777';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='#999';ctx.beginPath();ctx.arc(0,h*.08,h*.07,0,7);ctx.fill()}
 ctx.fillStyle=c.dark;[-w*.56,w*.5].forEach(mx=>{ctx.beginPath();ctx.roundRect(mx,-h*.34,w*.09,h*.13,5);ctx.fill()});
 [-w*.47,w*.2].forEach(lx=>{
   ctx.fillStyle='#d7dde2';ctx.beginPath();ctx.roundRect(lx-2,-h*.05,w*.29,17,7);ctx.fill();
   ctx.fillStyle='#e8112d';ctx.shadowColor='#f00';ctx.shadowBlur=isPlayer&&keys.brake?26:12;
   ctx.beginPath();ctx.roundRect(lx,-h*.05+2,w*.27,13,6);ctx.fill();ctx.shadowBlur=0});
 [-w*.3,w*.23].forEach(ex=>{ctx.fillStyle='#cfd6db';ctx.beginPath();ctx.roundRect(ex,h*.33,19,10,5);ctx.fill();ctx.fillStyle='#222';ctx.beginPath();ctx.ellipse(ex+9.5,h*.33+5,6,3.4,0,0,7);ctx.fill()});
 ctx.fillStyle='#f4f6f8';ctx.beginPath();ctx.roundRect(-34,h*.13,68,21,3);ctx.fill();ctx.strokeStyle='#8a94a0';ctx.strokeRect(-34,h*.13,68,21);
 ctx.fillStyle='#123a7a';ctx.font='bold 12px Arial';ctx.textAlign='center';ctx.fillText(c.plate||'ASPHALT',0,h*.13+15);ctx.restore();
}
let last=performance.now();
function loop(now){
 let dt=Math.min(.05,(now-last)/1000);last=now;
 let drifting=started&&keys.drift&&(keys.left||keys.right)&&speed>90&&air===0;
 let usingNitro=started&&keys.nitro&&nitro>0;
 if(shock>0){shock-=dt;usingNitro=true}
 if(started){
   raceTime+=dt;let target=car.top+(shock>0?85:usingNitro?45:0);
   speed+=car.accel*dt*(1-speed/(target*1.3))*(drifting?.45:1);
   if(keys.brake)speed-=115*dt;
   if(drifting){nitro=Math.min(100,nitro+22*dt);score+=3*dt}
 }else speed=Math.max(0,speed-30*dt);
 speed=Math.max(0,Math.min(car.top+90,speed));
 if(usingNitro&&shock<=0)nitro=Math.max(0,nitro-30*dt);
 curveTimer-=dt;if(curveTimer<0){curveTarget=(Math.random()-.5)*1.6;curveTimer=3+Math.random()*4}curve+=(curveTarget-curve)*dt*.5;
 if(started&&air===0){let steer=car.handling*(drifting?1.65:1)*dt*(speed/140+.3);if(keys.left)playerX-=steer;if(keys.right)playerX+=steer;playerX-=curve*dt*(speed/car.top)*.5}
 if(Math.abs(playerX)>1.12){if(air===0)speed-=60*dt;shake=4;playerX=Math.max(-1.28,Math.min(1.28,playerX))}
 roadOff=(roadOff+speed*dt*.014)%1;worldZ+=speed*dt*.0017;
 if(air>0||airV>0){air+=airV*dt;airV-=620*dt;if(air<=0){air=0;airV=0;shake=8;nitro=Math.min(100,nitro+15);combo("🛬 LANDING +NITRO");beep(120,.15)}}
 traffic.forEach(t=>{
   let oldZ=t.z;t.z-=(speed-t.speed)*dt*.0017;
   if(oldZ>.93&&t.z<=.93&&!t.passed){t.passed=true;
     if(Math.abs(playerX-t.lane)>.42&&Math.abs(playerX-t.lane)<.85&&air===0){score+=100;nitro=Math.min(100,nitro+12);combo("💨 NEAR MISS +100");beep(700,.1)}
     if(position>1)position--;}
   if(t.z<.02)Object.assign(t,newTraffic(1));
   if(t.z>.87&&t.z<1.02&&Math.abs(playerX-t.lane)<.42&&air<55&&speed>t.speed){
     if(shock>0){score+=250;combo("💥 TAKEDOWN +250");t.z=1.2;shake=10}
     else{speed=t.speed*.5;shake=15;combo("💥 CRASH!");beep(65,.3);t.z=1.15}}
 });
 bottles.forEach(b=>{b.z-=speed*dt*.0017;if(b.z<.02){b.z=1;b.lane=[-.55,0,.55][Math.floor(Math.random()*3)]}if(b.z>.88&&b.z<1&&Math.abs(playerX-b.lane)<.4){nitro=Math.min(100,nitro+35);score+=50;combo("🔵 NITRO +35");beep(1000,.12);b.z=1}});
 ramps.forEach(r=>{r.z-=speed*dt*.0017;if(r.z<.02){r.z=1.15;r.lane=[-.45,.45][Math.floor(Math.random()*2)]}if(r.z>.9&&r.z<.99&&Math.abs(playerX-r.lane)<.45&&air===0&&speed>110){airV=330;air=1;score+=150;combo("🚀 AIR TIME +150");beep(500,.2);r.z=1.2}});
 rocks.forEach(r=>{r.z-=speed*dt*.0017;if(r.z<0)r.z+=1});
 draw(usingNitro,drifting);
 document.getElementById('speed').innerHTML=Math.round(speed)+' <small>km/h</small>';
 document.getElementById('pos').innerHTML=position+'<small>/5 POS.</small>';
 document.getElementById('nitroFill').style.width=nitro+'%';
 let m=Math.floor(raceTime/60),s=Math.floor(raceTime%60),ms=Math.floor((raceTime%1)*1000);
 document.getElementById('time').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+'.'+String(ms).padStart(3,'0');
 if(osc){osc.frequency.value=55+speed*.85+(usingNitro?70:0);gain.gain.value=started?.025+speed*.00008:0}
 requestAnimationFrame(loop);
}
