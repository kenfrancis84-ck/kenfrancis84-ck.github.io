const LAP_LENGTH=560,LAPS=3;
let raceOn=false,finished=false,distance=0,playerX=0,speed=0,nitro=55,previous=0;
let racers=[],input={left:false,right:false,brake:false,drift:false,boost:false};
const byId=id=>document.getElementById(id);
function resetRace(){distance=0;playerX=0;speed=0;nitro=55;finished=false;racers=Array.from({length:7},(_,i)=>({distance:28+i*9,speed:31+(i%4)*2.2}));}
function startRace(){if(!gameRenderer){showGameError('Race cannot start without WebGL graphics.');return;}resetRace();raceOn=true;byId('menu').style.display='none';byId('notice').textContent='GO!';byId('start').textContent='RESTART RACE ▶';}
function finishRace(){raceOn=false;finished=true;const place=1+racers.filter(r=>r.distance>distance).length;byId('desc').textContent=place===1?'You finished 1st! Ready for another run?':`Finish: ${place}${place===2?'nd':place===3?'rd':'th'} place. Try again and chase the lead.`;byId('start').textContent='RACE AGAIN ▶';byId('menu').style.display='flex';byId('notice').textContent=place===1?'RACE WON!':'FINISH!';}
function updateHud(){const lap=Math.min(LAPS,Math.floor(distance/LAP_LENGTH)+1),rank=1+racers.filter(r=>r.distance>distance).length;byId('position').textContent=rank+' / 8';byId('lap').textContent='LAP '+lap+' / '+LAPS;byId('prog').style.width=((distance%LAP_LENGTH)/LAP_LENGTH*100)+'%';byId('speed').textContent=Math.round(speed*5);byId('nitrobar').style.width=nitro+'%';}
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-previous)/1000||0);previous=now;
 if(raceOn){const axis=(input.right?1:0)-(input.left?1:0),turn=5.9+speed*.035,drifting=input.drift&&axis!==0;
 const max=input.boost&&nitro>0?56:43,target=input.brake?Math.max(0,speed-8):max*(Math.abs(playerX)>5.1?.72:1);speed+=(target-speed)*Math.min(1,(input.brake?4.8:1.45)*dt);
 playerX+=axis*turn*dt*(drifting?1.16:1);playerX=Math.max(-6.8,Math.min(6.8,playerX));
 if(drifting&&speed>9)nitro=Math.min(100,nitro+25*dt);if(input.boost&&nitro>0){nitro=Math.max(0,nitro-34*dt);speed=Math.min(56,speed+18*dt);}if(Math.abs(playerX)>5.7)speed=Math.max(9,speed-8*dt);
 distance+=speed*dt;for(const r of racers)r.distance+=r.speed*dt;
 for(const r of racers){const z=r.distance-distance,lane=[-4.1,-1.4,1.4,4.1][racers.indexOf(r)%4];if(Math.abs(z)<3.6&&Math.abs(lane-playerX)<1.8){speed=Math.max(8,speed-13*dt);r.distance+=5*dt;}}
 if(distance>=LAP_LENGTH*LAPS){distance=LAP_LENGTH*LAPS;finishRace();}
 updateHud();byId('notice').textContent=drifting?'DRIFT • NITRO REFILL':(input.boost&&nitro>0?'NITRO BOOST':(Math.abs(playerX)>5.7?'OFF ROAD':' '));}
 if(gameRenderer){const z=racers.map(r=>r.distance-distance);updateScene(dt,raceOn?speed:0,playerX,z);renderScene();}}
function initRace(){if(!bootScene())byId('start').disabled=true;resetRace();setupInput(input);byId('start').addEventListener('click',startRace);requestAnimationFrame(tick);}
initRace();
