/* Coastal low-poly race world; lightweight geometry, no shadows or external assets. */
let gameScene, gameCamera, gameRenderer, playerCar, rivalCars=[], roadBits=[], scenery=[];
const sceneMaterials={};
const sceneGeometries={};
function showGameError(text){const e=document.getElementById('error');if(e)e.textContent=text;}
function sceneMat(color,flat=false){const key=color+':'+flat;if(!sceneMaterials[key])sceneMaterials[key]=new THREE.MeshStandardMaterial({color,roughness:1,flatShading:flat});return sceneMaterials[key];}
function sceneBoxGeo(w,h,d){const key=w+','+h+','+d;if(!sceneGeometries[key])sceneGeometries[key]=new THREE.BoxGeometry(w,h,d);return sceneGeometries[key];}
function box(w,h,d,color,x,y,z,parent){const m=new THREE.Mesh(sceneBoxGeo(w,h,d),sceneMat(color));m.position.set(x,y,z);parent.add(m);return m;}
function plane(w,h,color,x,y,z,parent){const key='p'+w+','+h;if(!sceneGeometries[key])sceneGeometries[key]=new THREE.PlaneGeometry(w,h);const m=new THREE.Mesh(sceneGeometries[key],sceneMat(color));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);parent.add(m);return m;}
function addRoadPaint(g){
 const pos=[],cols=[],idx=[];
 function rect(x1,x2,z1,z2,color){const c=new THREE.Color(color),n=pos.length/3;pos.push(x1,.022,z1,x2,.022,z1,x2,.022,z2,x1,.022,z2);for(let i=0;i<4;i++)cols.push(c.r,c.g,c.b);idx.push(n,n+1,n+2,n,n+2,n+3);}
 // Solid edge guides and short broken lane dividers, all in one low-cost draw call.
 rect(-6.62,-6.48,-20,20,0xf1dca2);rect(6.48,6.62,-20,20,0xf1dca2);
 for(const x of [-2.34,2.34])for(let k=-3;k<=3;k++){const z=k*6;rect(x-.055,x+.055,z-1.8,z+1.8,0xf2eee0);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));geo.setIndex(idx);geo.computeVertexNormals();
 g.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));
}
function makeTree(x,z,scale,kind='pine'){
 const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);
 if(kind==='palm'){
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.28,3.4,5),sceneMat(0x89623b,true));trunk.position.y=1.7;g.add(trunk);
  const crown=new THREE.Group();crown.position.y=3.32;
  for(let i=0;i<5;i++){const leaf=new THREE.Mesh(new THREE.ConeGeometry(.26,2.25,4),sceneMat(i%2?0x3b8050:0x4c9258,true));leaf.position.y=-.53;leaf.rotation.z=Math.PI/2;leaf.rotation.y=i*Math.PI*2/5;crown.add(leaf);}
  const fruit=new THREE.Mesh(new THREE.SphereGeometry(.28,5,4),sceneMat(0x8f6a2e,true));fruit.position.y=-.16;crown.add(fruit);g.add(crown);
 }else if(kind==='broadleaf'){
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.2,.32,2.1,5),sceneMat(0x79543a,true));trunk.position.y=1.05;g.add(trunk);
  const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.35,0),sceneMat(0x397a49,true));crown.position.y=2.7;g.add(crown);
 }else{
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.26,2.4,5),sceneMat(0x765138,true));trunk.position.y=1.2;g.add(trunk);
  const dark=sceneMat(0x286447,true),light=sceneMat(0x367a50,true);
  const lower=new THREE.Mesh(new THREE.ConeGeometry(1.28,2.1,5),dark);lower.position.y=2.35;g.add(lower);
  const upper=new THREE.Mesh(new THREE.ConeGeometry(.94,1.8,5),light);upper.position.y=3.35;g.add(upper);
 }
 gameScene.add(g);scenery.push(g);return g;
}
function makeHouse(x,z,scale=1){
 const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);
 const wall=new THREE.Mesh(sceneBoxGeo(3.4,2.6,3.8),sceneMat(0xf0d6a5));wall.position.y=1.3;g.add(wall);
 const roof=new THREE.Mesh(new THREE.ConeGeometry(2.65,1.55,4),sceneMat(0x9b5943,true));roof.position.y=3.32;roof.rotation.y=Math.PI/4;g.add(roof);
 const winmat=sceneMat(0x8dc9cf),doorMat=sceneMat(0x79543b);
 for(const zz of [-.95,.95]){const w=new THREE.Mesh(sceneBoxGeo(.055,.72,.68),winmat);w.position.set(-1.73,1.55,zz);g.add(w);}
 const door=new THREE.Mesh(sceneBoxGeo(.08,1.45,.7),doorMat);door.position.set(-1.76,.73,0);g.add(door);
 gameScene.add(g);scenery.push(g);return g;
}
function makeRock(x,z,scale){const g=new THREE.Group();g.position.set(x,.2,z);g.scale.setScalar(scale);const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.8,0),sceneMat(0x9b9b82,true));m.scale.set(1,.72,1.2);g.add(m);gameScene.add(g);scenery.push(g);return g;}
function makeSign(x,z,side){const g=new THREE.Group();g.position.set(x,0,z);const pole=new THREE.Mesh(sceneBoxGeo(.12,1.55,.12),sceneMat(0x706d61));pole.position.y=.78;g.add(pole);const board=new THREE.Mesh(sceneBoxGeo(.16,.82,1.5),sceneMat(0x167d79));board.position.set(side>0?-.12:.12,1.82,0);g.add(board);const stripe=new THREE.Mesh(sceneBoxGeo(.18,.09,1.22),sceneMat(0xf5df9b));stripe.position.set(side>0?-.22:.22,1.82,0);g.add(stripe);gameScene.add(g);scenery.push(g);return g;}
function buildSegment(z){
 const g=new THREE.Group();g.position.z=z;
 // Dark driving surface, broad paved shoulders, and a single merged road-marking mesh.
 box(15.2,.18,40,0x4b5151,0,-.08,0,g);box(13.8,.19,40,0x30383c,0,-.075,0,g);addRoadPaint(g);
 // Seamless repeating coastal verge: sea and sand on the left, sunlit grass on the right.
 plane(48,40,0x238e9b,-32,.005,0,g);plane(2.25,40,0xe3c88e,-7.95,.008,0,g);plane(62,40,0x66854d,39,.005,0,g);
 // A thin pale surf line follows the coast; one mesh per segment.
 plane(.16,40,0xf1dfad,-9.14,.013,0,g);
 gameScene.add(g);roadBits.push(g);
}
function addDistantIsland(x,z,scale){
 const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);
 const hill=new THREE.Mesh(new THREE.ConeGeometry(10,13,5),sceneMat(0x668d80,true));hill.position.y=6.1;hill.rotation.z=.16;g.add(hill);
 const foothill=new THREE.Mesh(new THREE.ConeGeometry(14,5,6),sceneMat(0x8bb09a,true));foothill.position.set(7,2.2,3);foothill.rotation.z=-.2;g.add(foothill);
 gameScene.add(g);scenery.push(g);
}
function bootScene(){
 const host=document.getElementById('view');
 try{
  gameScene=new THREE.Scene();gameScene.background=new THREE.Color(0x9acbd4);gameScene.fog=new THREE.Fog(0x9acbd4,115,290);
  gameCamera=new THREE.PerspectiveCamera(62,1,.1,330);gameCamera.position.set(0,5,-10);
  gameRenderer=new THREE.WebGLRenderer({antialias:false,alpha:false,powerPreference:'low-power'});gameRenderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));host.appendChild(gameRenderer.domElement);
  gameScene.add(new THREE.HemisphereLight(0xeaf7ff,0x53684b,1.75));const sun=new THREE.DirectionalLight(0xffedcf,1.35);sun.position.set(-10,18,-8);gameScene.add(sun);
  for(let i=0;i<12;i++)buildSegment(i*40-20);
  // Evenly spaced scenery repeats on the exact same 480-unit cycle as the road.
  const count=28,period=480;
  for(let i=0;i<count;i++){
   const z=-24+i*(period/count),side=i%2?1:-1;
   if(i%7===3&&side>0)makeHouse(13+(i%3)*1.6,z,.82+(i%2)*.12);
   else if(i%6===2&&side<0)makeTree(side*(10.4+(i%3)*1.4),z,.86,'palm');
   else if(i%9===5)makeRock(side*(9.3+(i%4)*.8),z,.7+(i%3)*.13);
   else makeTree(side*(10.8+(i%4)*1.3),z,.72+(i%3)*.14,i%5===0?'broadleaf':'pine');
  }
  for(let i=0;i<4;i++)makeSign(i%2?8.2:-8.2,-5+i*120,i%2?1:-1);
  // Distant, low-poly headlands add a coastal horizon without textures or shadow maps.
  for(let i=0;i<4;i++)addDistantIsland(-48+(i%2)*12,-40+i*120,.85+(i%3)*.12);
  playerCar=createSportsCar(0x14a9e0);playerCar.position.set(0,0,0);gameScene.add(playerCar);
  const colors=[0xf44336,0xffb300,0x8e44ad,0x38a86b,0xf06292,0xeeeeee,0x3155dc];rivalCars=colors.map(c=>{const car=createSportsCar(c);gameScene.add(car);return car;});
  const resize=()=>{const w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight;gameCamera.aspect=w/h;gameCamera.updateProjectionMatrix();gameRenderer.setSize(w,h,false);};window.addEventListener('resize',resize,{passive:true});resize();window.addEventListener('webglcontextlost',e=>{e.preventDefault();showGameError('Graphics stopped. Reload the page to try again.');});return true;
 }catch(err){showGameError('3D graphics could not start on this browser/device. '+(err&&err.message?err.message:'WebGL is unavailable.'));return false;}
}
function updateScene(dt,speed,playerX,opponentZ){const shift=speed*dt;for(const g of roadBits){g.position.z-=shift;if(g.position.z< -60)g.position.z+=480;}for(const g of scenery){g.position.z-=shift;if(g.position.z< -50)g.position.z+=480;}
 playerCar.position.x=playerX;playerCar.rotation.y=0;
 for(let i=0;i<rivalCars.length;i++){const z=opponentZ[i];rivalCars[i].visible=Math.abs(z)<205;rivalCars[i].position.z=z;rivalCars[i].position.x=[-4.1,-1.4,1.4,4.1][i%4];}
 gameCamera.position.x=playerX*.72;gameCamera.position.y=5.2;gameCamera.position.z=-10;gameCamera.lookAt(playerX*.35,.55,15);
}
function renderScene(){if(gameRenderer)gameRenderer.render(gameScene,gameCamera);}
