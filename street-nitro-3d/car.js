function createSportsCar(bodyColor = 0xe53935) {
  const car = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.34, metalness: 0.28 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x13232d, roughness: 0.2, metalness: 0.18, side: THREE.DoubleSide });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.88 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x87939a, roughness: 0.35, metalness: 0.72 });
  const lamp = new THREE.MeshStandardMaterial({ color: 0xfff1c4, emissive: 0x665122, roughness: 0.22 });
  const tail = new THREE.MeshStandardMaterial({ color: 0xff2525, emissive: 0x9d0808, roughness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x20252a, roughness: 0.65 });
  function box(w, h, d, mat, x, y, z) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; car.add(m); return m;
  }
  function panel(points, mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.castShadow = true; car.add(m); return m;
  }
  // Low, gently stepped body and hood/deck
  box(1.92, 0.48, 4.05, paint, 0, 0.68, 0);
  box(1.82, 0.20, 1.24, paint, 0, 0.99, 1.27);
  box(1.80, 0.22, 0.92, paint, 0, 0.99, -1.48);
  box(1.72, 0.12, 0.10, dark, 0, 0.62, 2.08);
  box(1.62, 0.10, 0.12, dark, 0, 0.61, -2.08);
  // Tapered cabin shell (front of car points toward +Z)
  const shape = new THREE.Shape();
  shape.moveTo(-0.78, 0); shape.lineTo(0.78, 0); shape.lineTo(0.58, 0.64); shape.lineTo(-0.58, 0.64); shape.closePath();
  const shell = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 1.43, bevelEnabled: false }), paint);
  shell.position.set(0, 1.01, -0.88); shell.castShadow = true; shell.receiveShadow = true; car.add(shell);
  // Windscreens and side glazing as simple flat low-poly panels
  panel([[-0.64,1.12,0.55],[0.64,1.12,0.55],[0.49,1.59,0.12],[-0.49,1.59,0.12]], glass);
  panel([[-0.49,1.59,-1.35],[0.49,1.59,-1.35],[0.64,1.12,-0.94],[-0.64,1.12,-0.94]], glass);
  for (const s of [-1, 1]) {
    const x0=s*0.79, x1=s*0.59;
    panel([[x0,1.12,0.43],[x0,1.12,-0.02],[x1,1.59,-0.02],[x1,1.59,0.12]],glass);
    panel([[x0,1.12,-0.10],[x0,1.12,-0.83],[x1,1.59,-0.83],[x1,1.59,-0.02]],glass);
    box(0.20,0.10,0.20,paint,s*0.98,1.00,0.38); // side mirrors
  }
  // Four chunky tires, silver hubs and small center caps
  for (const x of [-0.99, 0.99]) for (const z of [-1.28, 1.28]) {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.39,0.39,0.24,12), rubber);
    tire.rotation.z = Math.PI/2; tire.position.set(x,0.43,z); tire.castShadow = true; car.add(tire);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.235,0.235,0.255,8), metal);
    hub.rotation.z = Math.PI/2; hub.position.set(x*1.015,0.43,z); car.add(hub);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.075,0.265,8), dark);
    cap.rotation.z = Math.PI/2; cap.position.set(x*1.02,0.43,z); car.add(cap);
  }
  // Headlights, rear lamps, grille, and subtle rear wing
  for (const x of [-0.64,0.64]) {
    box(0.42,0.13,0.055,lamp,x,0.91,2.055);
    box(0.37,0.15,0.06,tail,x,0.91,-2.055);
  }
  box(0.72,0.18,0.045,dark,0,0.78,2.06);
  box(1.30,0.07,0.12,paint,0,1.22,-1.91);
  box(0.10,0.20,0.10,paint,-0.55,1.12,-1.91);
  box(0.10,0.20,0.10,paint,0.55,1.12,-1.91);
  return car;
}

if (typeof module !== 'undefined') module.exports = createSportsCar;
