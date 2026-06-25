// 3D floating geometry scene using Three.js
// Original abstract scene: a metallic icosahedron + orbiting torus rings + particles

(function() {
  const mount = document.getElementById('hero-scene');
  if (!mount || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0a0a, 8, 20);

  const camera = new THREE.PerspectiveCamera(
    50,
    mount.clientWidth / mount.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 7);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(mount.clientWidth, mount.clientHeight);
  renderer.setClearColor(0x000000, 0);
  mount.appendChild(renderer.domElement);

  // Lights
  const ambient = new THREE.AmbientLight(0x303030, 1);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 6, 5);
  scene.add(key);

  const lime = new THREE.PointLight(0x38bdf8, 4, 15);
  lime.position.set(-4, -2, 3);
  scene.add(lime);

  const rim = new THREE.PointLight(0x4080ff, 2, 12);
  rim.position.set(5, -3, -4);
  scene.add(rim);

  // Main central icosahedron — wireframe overlay + solid base
  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  const geo = new THREE.IcosahedronGeometry(1.4, 1);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    metalness: 0.9,
    roughness: 0.25,
    flatShading: true,
  });
  const core = new THREE.Mesh(geo, mat);
  mainGroup.add(core);

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.35,
  });
  const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.42, 1), wireMat);
  mainGroup.add(wire);

  // Orbiting torus rings
  const ringGroup = new THREE.Group();
  scene.add(ringGroup);

  const ringMat1 = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.7,
    roughness: 0.3,
    emissive: 0x0c2a40,
  });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.02, 16, 200), ringMat1);
  ring1.rotation.x = Math.PI / 2.3;
  ringGroup.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.9, 0.015, 16, 200),
    new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 })
  );
  ring2.rotation.x = Math.PI / 3;
  ring2.rotation.y = Math.PI / 4;
  ringGroup.add(ring2);

  const ring3 = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.01, 16, 200),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2 })
  );
  ring3.rotation.x = Math.PI / 1.8;
  ring3.rotation.z = Math.PI / 5;
  ringGroup.add(ring3);

  // Floating particles (initials-like dots)
  const particlesGeo = new THREE.BufferGeometry();
  const count = 200;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 4 + Math.random() * 3;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    positions[i*3]   = r * Math.sin(p) * Math.cos(t);
    positions[i*3+1] = r * Math.sin(p) * Math.sin(t) * 0.5;
    positions[i*3+2] = r * Math.cos(p);
  }
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particlesGeo,
    new THREE.PointsMaterial({
      color: 0xf4f4f0,
      size: 0.018,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    })
  );
  scene.add(particles);

  // Small floating shape (cube) — accent decoration
  const cube = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.35, 0.35),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.5,
      roughness: 0.2,
      emissive: 0x0c2a40,
    })
  );
  cube.position.set(2.8, 1.5, 1);
  scene.add(cube);

  const torusKnot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.28, 0.08, 80, 16),
    new THREE.MeshStandardMaterial({
      color: 0xf4f4f0,
      metalness: 0.85,
      roughness: 0.2,
    })
  );
  torusKnot.position.set(-3.2, -1.2, 1.5);
  scene.add(torusKnot);

  // Mouse parallax
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  window.addEventListener('mousemove', (e) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
    target.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
  });

  // Resize
  function onResize() {
    if (!mount.clientWidth) return;
    camera.aspect = mount.clientWidth / mount.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(mount.clientWidth, mount.clientHeight);
  }
  window.addEventListener('resize', onResize);

  // Animation loop
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    current.x += (target.x - current.x) * 0.05;
    current.y += (target.y - current.y) * 0.05;

    mainGroup.rotation.y = t * 0.25 + current.x;
    mainGroup.rotation.x = Math.sin(t * 0.4) * 0.15 + current.y;
    wire.rotation.y = -t * 0.4;
    wire.rotation.x = t * 0.3;

    ringGroup.rotation.y = t * 0.15;
    ringGroup.rotation.z = Math.sin(t * 0.2) * 0.2;
    ring1.rotation.z = t * 0.5;
    ring2.rotation.x = Math.PI / 3 + t * 0.3;

    particles.rotation.y = t * 0.04;

    cube.rotation.x = t * 0.7;
    cube.rotation.y = t * 0.5;
    cube.position.y = 1.5 + Math.sin(t * 0.8) * 0.2;

    torusKnot.rotation.x = t * 0.5;
    torusKnot.rotation.y = t * 0.4;
    torusKnot.position.y = -1.2 + Math.cos(t * 0.7) * 0.25;

    camera.position.x = current.x * 0.5;
    camera.position.y = -current.y * 0.5;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();
})();
