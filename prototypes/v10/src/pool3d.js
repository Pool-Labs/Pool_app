/* The Pool logo as a real 3D object: three glossy inflatable rings (blue, yellow, pink) holding a heap of
   coins and bills, a candy-coloured splash rising out of it, and money flying around the top.
   Built in three.js so it can turn to any angle as the page scrolls, like the Hungry Tiger jar. */
export function makePool(THREE, { font = '800 150px Figtree, sans-serif' } = {}) {
  let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647, (sd - 1) / 2147483646);
  const C = { blue: 0x08a8f5, yellow: 0xffcc00, pink: 0xff3aa8, green: 0x2fb64d, gold: 0xffb800, navy: '#1c3a5c' };
  const plastic = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .26, clearcoat: 1, clearcoatRoughness: .1, metalness: 0, envMapIntensity: .55 });

  /* coin face and bill art, drawn once on canvases */
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t };
  const coinTex = tex(256, 256, (g, w) => {
    g.fillStyle = '#ffc928'; g.fillRect(0, 0, w, w);
    g.strokeStyle = '#e8a200'; g.lineWidth = 22; g.beginPath(); g.arc(128, 128, 116, 0, 7); g.stroke();
    g.strokeStyle = C.navy; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 90, 0, 7); g.stroke();
    g.fillStyle = C.navy; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 128, 136);
  });
  const billTex = tex(512, 256, (g, w, h) => {
    g.fillStyle = '#5cc76d'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#3fa455'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18);
    g.strokeStyle = C.navy; g.lineWidth = 7; g.beginPath(); g.roundRect(34, 30, w - 68, h - 60, 14); g.stroke();
    g.beginPath(); g.arc(w / 2, h / 2, 62, 0, 7); g.stroke();
    g.fillStyle = C.navy; g.font = font.replace(/\d+px/, '96px'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', w / 2, h / 2 + 6);
    for (const [x, y] of [[62, 58], [w - 62, 58], [62, h - 58], [w - 62, h - 58]]) { g.beginPath(); g.arc(x, y, 12, 0, 7); g.stroke() }
  });
  const coinFace = new THREE.MeshPhysicalMaterial({ map: coinTex, roughness: .32, clearcoat: .7, clearcoatRoughness: .2, envMapIntensity: .5 });
  const coinSide = new THREE.MeshPhysicalMaterial({ color: 0xe39a00, roughness: .35, clearcoat: .6, envMapIntensity: .5 });
  const coinMats = [coinSide, coinFace, coinFace];
  const billFace = new THREE.MeshStandardMaterial({ map: billTex, roughness: .55 });
  const billEdge = new THREE.MeshStandardMaterial({ color: 0x3fa455, roughness: .6 });
  const billMats = [billEdge, billEdge, billFace, billFace, billEdge, billEdge];
  const coinGeo = new THREE.CylinderGeometry(.2, .2, .065, 40);
  const billGeo = new THREE.BoxGeometry(.52, .016, .25, 8, 1, 4);
  { // bills curl a little, like the logo's
    const p = billGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) + .06 * Math.cos(x * 6.8) - .03) } billGeo.computeVertexNormals();
  }

  const pool = new THREE.Group();
  /* the three rings, stacked */
  const ringGeo = new THREE.TorusGeometry(1.12, .27, 48, 140);
  [[C.blue, 0], [C.yellow, -.45], [C.pink, -.9]].forEach(([c, y]) => { const r = new THREE.Mesh(ringGeo, plastic(c)); r.rotation.x = Math.PI / 2; r.position.y = y; pool.add(r) });
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, .16, 64), plastic(C.blue)); floor.position.y = -1.1; pool.add(floor);
  /* the heap: a low golden dome covered in coins and bills */
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe9a90f, roughness: .5 }));
  dome.scale.set(1.0, .46, 1.0); dome.position.y = -.02; pool.add(dome);
  const heapY = r => -.02 + .46 * Math.sqrt(Math.max(0, 1 - (r / 1.0) ** 2));
  const NC = 58, NB = 16;
  const coins = new THREE.InstancedMesh(coinGeo, coinMats, NC), bills = new THREE.InstancedMesh(billGeo, billMats, NB);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < NC; i++) { const r = Math.sqrt(rnd()) * .95, a = rnd() * 6.283; v.set(Math.cos(a) * r, heapY(r) + .03, Math.sin(a) * r); e.set((rnd() - .5) * 1.1, rnd() * 6.3, (rnd() - .5) * 1.1); m.compose(v, q.setFromEuler(e), one); coins.setMatrixAt(i, m) }
  for (let i = 0; i < NB; i++) { const r = Math.sqrt(rnd()) * .85, a = rnd() * 6.283; v.set(Math.cos(a) * r, heapY(r) + .05, Math.sin(a) * r); e.set((rnd() - .5) * .8, rnd() * 6.3, (rnd() - .5) * .8); m.compose(v, q.setFromEuler(e), one); bills.setMatrixAt(i, m) }
  pool.add(coins, bills);

  /* the splash: tapered glossy tubes that curl out of the heap, each ending in a round drop */
  function splash(pts, r0, r1, color) {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
    const seg = 80, rad = 20, fr = curve.computeFrenetFrames(seg, false), pos = [], idx = [];
    for (let i = 0; i <= seg; i++) {
      const t = i / seg, P = curve.getPointAt(t), N = fr.normals[i], B = fr.binormals[i], r = r0 + (r1 - r0) * Math.pow(t, .8);
      for (let j = 0; j <= rad; j++) { const a = j / rad * 6.283; pos.push(P.x + r * (Math.cos(a) * N.x + Math.sin(a) * B.x), P.y + r * (Math.cos(a) * N.y + Math.sin(a) * B.y), P.z + r * (Math.cos(a) * N.z + Math.sin(a) * B.z)) }
    }
    for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, b = a + rad + 1; idx.push(a, b, a + 1, b, b + 1, a + 1) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mat = plastic(color), mesh = new THREE.Mesh(g, mat);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(r1 * 1.35, 24, 16), mat); tip.position.copy(curve.getPointAt(1)); mesh.add(tip);
    return mesh;
  }
  const sp = new THREE.Group();
  sp.add(splash([[0, -.1, 0], [.03, .55, .03], [-.04, 1.1, 0], [-.2, 1.6, .02], [-.4, 1.85, 0]], .26, .09, C.yellow));
  sp.add(splash([[.06, .6, 0], [.3, 1.05, 0], [.58, 1.33, .02], [.84, 1.42, 0]], .16, .08, C.yellow));
  sp.add(splash([[-.16, -.1, .1], [-.34, .45, .12], [-.6, .9, .1], [-.78, 1.12, .05]], .19, .075, C.pink));
  sp.add(splash([[.2, -.1, -.1], [.36, .35, -.1], [.52, .66, -.08], [.6, .84, -.05]], .14, .07, C.blue));
  pool.add(sp);
  /* loose drops around the splash */
  const dropGeo = new THREE.SphereGeometry(.095, 24, 16); dropGeo.scale(1, 1.45, 1);
  const drops = [[-.75, 1.5, .1, C.green], [.95, 1.05, .05, C.yellow], [-.95, .72, .1, C.green], [.25, 1.78, -.05, C.yellow], [-.4, 1.95, 0, C.green], [.78, 1.6, 0, C.yellow], [-.62, 1.28, .2, C.pink]].map(([x, y, z, c]) => { const d = new THREE.Mesh(dropGeo, plastic(c)); d.position.set(x, y, z); d.rotation.z = Math.atan2(x, 1) * .8; pool.add(d); return d });
  /* money flying above, which keeps moving on its own */
  const fly = [];
  const addFly = (geo, mats, x, y, z, s) => { const o = new THREE.Mesh(geo, mats); o.position.set(x, y, z); o.scale.setScalar(s); o.userData = { x, y, z, ph: rnd() * 6.3, sp: .6 + rnd() * .6 }; pool.add(o); fly.push(o) };
  addFly(coinGeo, coinMats, -1.25, 1.15, .1, 1.6); addFly(coinGeo, coinMats, 1.3, 1.85, -.1, 1.5); addFly(coinGeo, coinMats, .2, 2.25, .1, 1.1);
  addFly(billGeo, billMats, -.75, 2.05, 0, 1.45); addFly(billGeo, billMats, .55, 2.35, -.1, 1.4); addFly(billGeo, billMats, 1.25, 1.0, .1, 1.35);

  const group = new THREE.Group(); group.add(pool); pool.position.y = -.3;
  const update = t => {
    fly.forEach(o => { const u = o.userData; o.position.y = u.y + Math.sin(t * u.sp + u.ph) * .07; o.rotation.set(Math.sin(t * .7 + u.ph) * .6 + .9, t * u.sp * .8 + u.ph, Math.cos(t * .5 + u.ph) * .4) });
    drops.forEach((d, i) => { d.position.y += Math.sin(t * 1.3 + i) * .0008 });
    sp.children.forEach((s, i) => { s.rotation.y = Math.sin(t * .9 + i * 1.7) * .05; s.scale.y = 1 + Math.sin(t * 1.6 + i) * .025 });
  };
  /* separate falling money for the page scene */
  const fallers = (n, spread = 6) => {
    const g = new THREE.Group(), items = [];
    for (let i = 0; i < n; i++) { const isBill = i % 3 === 0, o = new THREE.Mesh(isBill ? billGeo : coinGeo, isBill ? billMats : coinMats); const sc = (isBill ? 1.6 : 1.7) * (.7 + rnd() * .7); o.userData = { s: sc, x: (rnd() - .5) * spread * 1.6, z: -2.5 + rnd() * 3.2, sp: .6 + rnd() * .9, ph: rnd(), rx: rnd() * 6, ry: rnd() * 6, w: .8 + rnd() * 1.6 }; g.add(o); items.push(o) }
    return { group: g, items };
  };
  return { group, pool, update, fallers };
}
