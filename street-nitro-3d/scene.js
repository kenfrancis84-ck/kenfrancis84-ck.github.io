/* Lightweight low-poly race world; no shadow maps or external assets. */
let gameScene, gameCamera, gameRenderer, playerCar, rivalCars=[], roadBits=[], scenery=[];
function showGameError(text){const e=document.getElementById('error');if(e)e.textContent=text;}
function box(w,h,d,color,x,y,z,parent){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.92}));m.position.set(x,y,z);parent.add(m);return m;}
function makeTree(x,z,scale){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);box(.34,2,.34,0x654528,0,1,0,g);const top=new THREE.Mesh(new THREE.ConeGeometry(1.25,3.2,5),new THREE.MeshStandardMaterial({color:0x28623d,roughness:1}));top.position.y=3.15;g.add(top);gameScene.add(g);scenery.push(g);}
function buildSegment(z){const g=new THREE.Group();g.position.z=z;box(14,.18,40,0x333940,0,-.08,0,g);box(.46,.2,40,0xd7c88a,-6.72,.04,0,g);box(.46,.2,40,0xd7c88a,6.72,.04,0,g);for(const x of [-2.35,2.35])for(let k=-2;k<=2;k++)box(.12,.025,4,0xe1e2d9,x,.025,k*7.5,g);gameScene.add(g);roadBits.push(g);}
function bootScene(){
 const host=document.getElementById('view');
 try{gameScene=new THREE.Scene();gameScene.background=new THREE.Color(0x91c9df);gameScene.fog=new THREE.Fog(0x91c9df,95,260);
 gameCamera=new THREE.PerspectiveCamera(62,1,.1,330);gameCamera.position.set(0,5,-10);
 gameRenderer=new THREE.WebGLRenderer({antialias:false,alpha:false,powerPreference:'low-power'});gameRenderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));gameRenderer.setClearColor(0x91c9df);host.appendChild(gameRenderer.domElement);
 gameScene.add(new THREE.HemisphereLight(0xe8f5ff,0x526045,2));const sun=new THREE.DirectionalLight(0xffefcf,1.65);sun.position.set(-8,15,-5);gameScene.add(sun);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(260,680),new THREE.MeshStandardMaterial({color:0x547448,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.set(0,-.23,180);gameScene.add(ground);
 for(let i=0;i<12;i++)buildSegment(i*40-20);
 for(let i=0;i<28;i++){const side=i%2?1:-1;makeTree(side*(10+(i%4)*3),-18+i*19,.72+(i%3)*.16);}
 playerCar=createSportsCar(0x14a9e0);playerCar.position.set(0,0,0);gameScene.add(playerCar);
 const colors=[0xf44336,0xffb300,0x8e44ad,0x38a86b,0xf06292,0xeeeeee,0x3155dc];rivalCars=colors.map(c=>{const car=createSportsCar(c);gameScene.add(car);return car;});
 const resize=()=>{const w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight;gameCamera.aspect=w/h;gameCamera.updateProjectionMatrix();gameRenderer.setSize(w,h,false);};window.addEventListener('resize',resize,{passive:true});resize();window.addEventListener('webglcontextlost',e=>{e.preventDefault();showGameError('Graphics stopped. Reload the page to try again.');});return true;
 }catch(err){showGameError('3D graphics could not start on this browser/device. '+(err&&err.message?err.message:'WebGL is unavailable.'));return false;}
}
function updateScene(dt,speed,playerX,opponentZ){const shift=speed*dt;for(const g of roadBits){g.position.z-=shift;if(g.position.z< -60)g.position.z+=480;}for(const g of scenery){g.position.z-=shift;if(g.position.z< -35)g.position.z+=532;}
 playerCar.position.x=playerX;playerCar.rotation.y=0;
 for(let i=0;i<rivalCars.length;i++){const z=opponentZ[i];rivalCars[i].visible=Math.abs(z)<205;rivalCars[i].position.z=z;rivalCars[i].position.x=[-4.1,-1.4,1.4,4.1][i%4];}
 gameCamera.position.x=playerX*.72;gameCamera.position.y=5.2;gameCamera.position.z=-10;gameCamera.lookAt(playerX*.35,.55,15);
}
function renderScene(){if(gameRenderer)gameRenderer.render(gameScene,gameCamera);}
