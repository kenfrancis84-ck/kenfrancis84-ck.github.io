
const canvas=document.getElementById('c'),ctx=canvas.getContext('2d');
const mm=document.getElementById('minimap'),mmx=mm.getContext('2d');
let W,H;function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}
resize();addEventListener('resize',resize);
const CARS=[
 {name:"HELLCAT",color:"#c40000",dark:"#4d0000",light:"#ff5a5a",top:335,accel:66,handling:3.5,w:200,h:98,type:"muscle",plate:"HELLCAT"},
 {name:"BMW M4",color:"#0057d9",dark:"#00265e",light:"#6db3ff",top:315,accel:60,handling:4.5,w:188,h:88,type:"sport",plate:"BMW M4"},
 {name:"G-WAGON",color:"#1a1a1a",dark:"#000",light:"#666",top:255,accel:44,handling:2.8,w:206,h:126,type:"suv",plate:"G-WAGON"},
 {name:"MINI",color:"#0a9b8a",dark:"#04584e",light:"#5fe8d2",top:240,accel:48,handling:4.8,w:182,h:96,type:"mini",plate:"ASPHALT"}
];
let car=CARS[0],started=false,speed=0,playerX=0,curve=0,curveTarget=0,curveTimer=0;
let nitro=60,shock=0,score=0,position=5,raceTime=0,air=0,airV=0,shake=0,roadOff=0,worldZ=0;
let keys={},traffic=[],bottles=[],ramps=[];
let rocks=[];let seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
for(let i=0;i<90;i++)rocks.push({z:rnd(),side:i%2?1:-1,off:.78+rnd()*.55,h:.55+rnd()*1.15,shade:rnd(),pts:Array.from({length:7},()=>rnd())});
for(let i=0;i<6;i++)traffic.push(newTraffic(.28+i*.13));
for(let i=0;i<7;i++)bottles.push({z:Math.random(),lane:[-.55,0,.55][i%3]});
for(let i=0;i<2;i++)ramps.push({z:.45+i*.45,lane:[-.45,.45][i]});
function newTraffic(z){return{z:z||1,lane:[-.55,0,.55][Math.floor(Math.random()*3)],color:["#f2c200","#d92323","#eeeeee","#2266cc","#ff7700"][Math.floor(Math.random()*5)],dark:"#333",speed:85+Math.random()*55,passed:false,num:1+Math.floor(Math.random()*24)}}
function selectCar(i,btn){car=CARS[i];document.querySelectorAll('#garage button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');combo(car.name+" 🔥")}
function startGame(){started=true;document.getElementById('start').style.display='none';initAudio();combo("GO! 🏁")}
let comboTimer;
function combo(t){const e=document.getElementById('combo');e.textContent=t;e.style.transform='translateX(-50%) skewX(-8deg) scale(1.25)';setTimeout(()=>e.style.transform='translateX(-50%) skewX(-8deg) scale(1)',120);clearTimeout(comboTimer);comboTimer=setTimeout(()=>e.textContent="",1500)}
let lastNitroTap=0;
function hold(id,key){const el=document.getElementById(id);
 const on=e=>{e.preventDefault();if(key==='nitro'){let now=Date.now();if(now-lastNitroTap<320&&nitro>=45){shock=3.2;nitro-=45;combo("⚡ SHOCKWAVE!");beep(900,.2)}lastNitroTap=now}keys[key]=true};
 const off=e=>{e.preventDefault();keys[key]=false};
 el.addEventListener('touchstart',on);el.addEventListener('touchend',off);el.addEventListener('touchcancel',off);el.addEventListener('mousedown',on);el.addEventListener('mouseup',off);el.addEventListener('mouseleave',off)}
hold('leftBtn','left');hold('rightBtn','right');hold('nitroBtn','nitro');hold('driftBtn','drift');hold('brakeBtn','brake');
addEventListener('keydown',e=>keys[{ArrowLeft:'left',ArrowRight:'right',ArrowDown:'brake',Shift:'nitro',a:'left',d:'right',s:'brake',' ':'drift'}[e.key]]=true);
addEventListener('keyup',e=>keys[{ArrowLeft:'left',ArrowRight:'right',ArrowDown:'brake',Shift:'nitro',a:'left',d:'right',s:'brake',' ':'drift'}[e.key]]=false);
let audio,osc,gain;
function initAudio(){if(audio)return;audio=new(window.AudioContext||webkitAudioContext)();osc=audio.createOscillator();gain=audio.createGain();osc.type='sawtooth';let f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=750;osc.connect(f);f.connect(gain);gain.connect(audio.destination);gain.gain.value=.03;osc.start()}
function beep(fr,t){if(!audio)return;let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=fr;g.gain.value=.07;o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+t)}
// Rear-view shaded cars
