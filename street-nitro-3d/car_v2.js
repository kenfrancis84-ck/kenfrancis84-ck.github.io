function createSportsCar(bodyColor = 0xe53935) {
  const car = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.31, metalness: 0.32, side: THREE.DoubleSide });
  const glass = new THREE.MeshStandardMaterial({ color: 0x10232d, roughness: 0.19, metalness: 0.22, side: THREE.DoubleSide });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.88 });
  const alloy = new THREE.MeshStandardMaterial({ color: 0xaeb9bf, roughness: 0.29, metalness: 0.78 });
  const lamp = new THREE.MeshStandardMaterial({ color: 0xdff5ff, emissive: 0x426b80, roughness: 0.2 });
  const tail = new THREE.MeshStandardMaterial({ color: 0xff2525, emissive: 0x990909, roughness: 0.23 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x20252a, roughness: 0.62 });

  function addMesh(geometry, material, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    car.add(mesh);
    return mesh;
  }
  function box(w, h, d, material, x, y, z) {
    return addMesh(new THREE.BoxGeometry(w, h, d), material, x, y, z);
  }
  function panel(points, material) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.computeVertexNormals();
    return addMesh(geometry, material);
  }

  // One sculpted, low-poly shell: tapered nose, broad wheel shoulders and a raised centerline.
  // Each station is [z, half-width, top-height, shoulder-height]. Front is +Z.
  const stations = [
    [-2.13, 0.72, 0.76, 0.66], [-1.88, 0.91, 0.89, 0.73],
    [-1.35, 1.00, 0.96, 0.77], [-0.82, 0.91, 0.91, 0.75],
    [ 0.12, 0.90, 0.94, 0.76], [ 0.93, 0.98, 0.91, 0.76],
    [ 1.52, 0.91, 0.86, 0.73], [ 1.98, 0.73, 0.79, 0.68],
    [ 2.16, 0.46, 0.70, 0.61]
  ];
  const ringSize = 9;
  const vertices = [];
  const indices = [];
  for (const [z, w, top, shoulder] of stations) {
    const section = [
      [-0.70 * w, 0.45], [-w, 0.55], [-w, shoulder],
      [-0.78 * w, top - 0.035], [0, top + 0.035],
      [0.78 * w, top - 0.035], [w, shoulder], [w, 0.55],
      [0.70 * w, 0.45]
    ];
    for (const [x, y] of section) vertices.push(x, y, z);
  }
  for (let s = 0; s < stations.length - 1; s++) {
    for (let p = 0; p < ringSize; p++) {
      const a = s * ringSize + p;
      const b = s * ringSize + (p + 1) % ringSize;
      const c = (s + 1) * ringSize + p;
      const d = (s + 1) * ringSize + (p + 1) % ringSize;
      indices.push(a, b, c, b, d, c);
    }
  }
  const rearCenter = vertices.length / 3;
  vertices.push(0, 0.59, stations[0][0]);
  const frontCenter = vertices.length / 3;
  vertices.push(0, 0.59, stations[stations.length - 1][0]);
  for (let p = 0; p < ringSize; p++) {
    indices.push(rearCenter, (p + 1) % ringSize, p);
    const base = (stations.length - 1) * ringSize;
    indices.push(frontCenter, base + p, base + (p + 1) % ringSize);
  }
  const bodyGeometry = new THREE.BufferGeometry();
  bodyGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  bodyGeometry.setIndex(indices);
  bodyGeometry.computeVertexNormals();
  addMesh(bodyGeometry, paint);

  // Sloped two-seat canopy, sitting low into the body for a coupe silhouette.
  const cabin = [
    [-0.78, 0.88, -1.26], [0.78, 0.88, -1.26],
    [-0.78, 0.88, 0.58], [0.78, 0.88, 0.58],
    [-0.52, 1.57, -0.91], [0.52, 1.57, -0.91],
    [-0.50, 1.57, 0.20], [0.50, 1.57, 0.20]
  ];
  const cabinFaces = [
    [0, 2, 6, 4], [3, 1, 5, 7], [4, 6, 7, 5],
    [2, 3, 7, 6], [1, 0, 4, 5]
  ];
  const cabinVerts = [];
  const cabinIndices = [];
  for (const face of cabinFaces) {
    const start = cabinVerts.length / 3;
    for (const i of face) cabinVerts.push(...cabin[i]);
    cabinIndices.push(start, start + 1, start + 2, start, start + 2, start + 3);
  }
  const cabinGeometry = new THREE.BufferGeometry();
  cabinGeometry.setAttribute('position', new THREE.Float32BufferAttribute(cabinVerts, 3));
  cabinGeometry.setIndex(cabinIndices);
  cabinGeometry.computeVertexNormals();
  addMesh(cabinGeometry, paint);

  // Dark panoramic glazing; small inset panels keep the side windows readable.
  panel([[-0.67, 1.00, 0.57], [0.67, 1.00, 0.57], [0.48, 1.52, 0.20], [-0.48, 1.52, 0.20]], glass);
  panel([[-0.67, 1.00, -1.25], [0.67, 1.00, -1.25], [0.48, 1.52, -0.91], [-0.48, 1.52, -0.91]], glass);
  for (const side of [-1, 1]) {
    const lowerX = side * 0.785;
    const upperX = side * 0.535;
    panel([[lowerX, 1.00, 0.46], [lowerX, 1.00, -0.03], [upperX, 1.53, -0.03], [upperX, 1.53, 0.17]], glass);
    panel([[lowerX, 1.00, -0.12], [lowerX, 1.00, -0.98], [upperX, 1.53, -0.87], [upperX, 1.53, -0.03]], glass);
    // Compact mirrors, tucked close to the body for mobile-scale readability.
    box(0.16, 0.09, 0.20, paint, side * 0.94, 1.02, 0.40);
  }

  // Four low-profile tires and single-piece metallic hubs (12-sided for light geometry).
  for (const x of [-0.99, 0.99]) {
    for (const z of [-1.30, 1.30]) {
      const tire = addMesh(new THREE.CylinderGeometry(0.38, 0.38, 0.27, 12), rubber, x, 0.43, z);
      tire.rotation.z = Math.PI / 2;
      const hub = addMesh(new THREE.CylinderGeometry(0.235, 0.235, 0.285, 10), alloy, x * 1.015, 0.43, z);
      hub.rotation.z = Math.PI / 2;
    }
  }

  // Slim modern lamps, a wide front intake, rear diffuser and an understated raised wing.
  for (const x of [-0.63, 0.63]) {
    box(0.43, 0.085, 0.055, lamp, x, 0.83, 2.075);
    box(0.48, 0.10, 0.06, tail, x, 0.83, -2.075);
  }
  box(0.78, 0.17, 0.055, dark, 0, 0.65, 2.105);
  box(1.55, 0.075, 0.18, dark, 0, 0.53, -2.04);
  box(1.34, 0.055, 0.20, paint, 0, 0.84, -2.08);
  box(0.075, 0.20, 0.075, paint, -0.53, 0.73, -2.00);
  box(0.075, 0.20, 0.075, paint, 0.53, 0.73, -2.00);

  return car;
}

if (typeof module !== 'undefined') module.exports = createSportsCar;
