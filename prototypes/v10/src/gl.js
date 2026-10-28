/* The journey's 3D pool. site.js picks the pose from the scroll position; this renders it with three.js,
   adds a drag-to-spin with momentum, and drops 3D coins and bills through the scene. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
/*POOL3D*/

const cv = document.getElementById('jgl');
if (cv) {
  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }) } catch (e) { renderer = null }
  if (renderer) {
    try { await document.fonts.load('800 150px Figtree') } catch (e) {}
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; renderer.setClearColor(0, 0);
    const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd6c6ff, .9));
    const key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(-3, 5, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, .6); rim.position.set(4, 2, -3); scene.add(rim);
    const FOV = 30, cam = new THREE.PerspectiveCamera(FOV, 1, .1, 200);
    const P = makePool(THREE, { font: '800 150px Figtree, sans-serif' }); scene.add(P.group);
    const F = P.fallers(16); scene.add(F.group);

    /* drag sideways to spin the pool; it keeps turning a little after you let go */
    let spin = 0, spinV = 0, drag = false, lx = 0;
    cv.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; spinV = 0; cv.setPointerCapture(e.pointerId) });
    cv.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - lx; lx = e.clientX; spin += dx * .012; spinV = dx * .012 });
    const end = () => { drag = false }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);

    let w = 0, h = 0;
    window.POOL3D = {
      frame(pose, q, now, mob, W, H) {
        const dpr = Math.min(devicePixelRatio || 1, mob ? 1.5 : 1.75);
        if (W !== w || H !== h) { w = W; h = H; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix() }
        const dist = 14; cam.position.set(0, 0, dist); cam.lookAt(0, 0, 0);
        const vh = 2 * dist * Math.tan(THREE.MathUtils.degToRad(FOV / 2)), vw = vh * cam.aspect;
        const base = mob ? Math.min(.46 * vh / 4.4, .8 * vw / 3.2) : Math.min(.74 * vh / 4.4, .4 * vw / 3.2);
        if (!drag) { spinV *= .94; spin += spinV }
        P.group.position.set(pose.x * vw, -pose.y * vh, 0);
        P.group.scale.setScalar(pose.s * base);
        P.group.rotation.set(pose.rx, pose.ry + spin + now / 1000 * .12, pose.rz);
        P.update(now / 1000);
        const on = q > .005 && q < .995; F.group.visible = on;
        if (on) F.items.forEach(o => { const u = o.userData, yy = ((q * u.sp * 1.8 + u.ph + now / 1000 * .01 * u.sp) % 1.35) - .2;
          o.position.set(u.x * vw / 9.6, vh / 2 - yy * vh, u.z); o.rotation.set(u.rx + q * 9 * u.w + now / 1000 * u.w * .4, u.ry + q * 6, now / 1000 * .3 * u.w); o.scale.setScalar(u.s * base * (mob ? .5 : .75)) });
        renderer.render(scene, cam);
      }
    };
    document.documentElement.classList.add('has3d');
  }
}
