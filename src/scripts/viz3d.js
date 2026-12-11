/* Mô hình 3D (Three.js) cho câu hỏi hình học, hóa học. viz: cube | box | pyramid | cylinder | cone | sphere | atom | h2o | co2
   Phong cách poster: khối màu + viền navy. Chỉ tải ở trang Thi thử. */
import {
  Scene, PerspectiveCamera, WebGLRenderer, Group, Mesh, LineSegments, EdgesGeometry, LineBasicMaterial,
  MeshStandardMaterial, AmbientLight, DirectionalLight, BoxGeometry, ConeGeometry, CylinderGeometry,
  SphereGeometry, TorusGeometry, Vector3, Quaternion,
} from 'three';

const NAVY = 0x151c36, BLUE = 0x2454c3, RED = 0xe1272c, YELLOW = 0xffc21f, WHITE = 0xf2f4f8, DARK = 0x2b2f3a;
import { LABEL } from './viz-html.js';

const solid = (geo, color, opacity) => {
  const g = new Group();
  g.add(new Mesh(geo, new MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.65, flatShading: true })));
  g.add(new LineSegments(new EdgesGeometry(geo, 25), new LineBasicMaterial({ color: NAVY })));
  return g;
};
const ball = (r, color, pos) => { const m = new Mesh(new SphereGeometry(r, 32, 16), new MeshStandardMaterial({ color, roughness: 0.4 })); m.position.copy(pos); return m; };
const bond = (a, b, r = 0.09) => {
  const m = new Mesh(new CylinderGeometry(r, r, a.distanceTo(b), 12), new MeshStandardMaterial({ color: 0xc9ced8 }));
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.copy(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize()));
  return m;
};

function build(type, label) {
  const g = new Group(), V = (x, y, z) => new Vector3(x, y, z);
  if (type === 'cube') g.add(solid(new BoxGeometry(1.7, 1.7, 1.7), BLUE, 0.35));
  if (type === 'box') { // nhãn "dài × rộng × cao" thì dựng đúng tỉ lệ, không có số thì 4 : 3 : 2
    const d = (String(label || '').match(/(\d+(?:[.,]\d+)?)\D+(\d+(?:[.,]\d+)?)\D+(\d+(?:[.,]\d+)?)/) || [0, 4, 3, 2]).slice(1, 4).map((x) => parseFloat(String(x).replace(',', '.')));
    const k = 2.4 / Math.max(...d);
    g.add(solid(new BoxGeometry(d[0] * k, d[2] * k, d[1] * k), BLUE, 0.35));
  }
  if (type === 'pyramid') { const p = solid(new ConeGeometry(1.45, 1.9, 4, 1), BLUE, 0.4); p.rotation.y = Math.PI / 4; g.add(p); }
  if (type === 'cylinder') g.add(solid(new CylinderGeometry(1, 1, 2, 48), BLUE, 0.4));
  if (type === 'cone') g.add(solid(new ConeGeometry(1.1, 2.1, 48), RED, 0.45));
  if (type === 'sphere') {
    g.add(new Mesh(new SphereGeometry(1.25, 48, 24), new MeshStandardMaterial({ color: BLUE, transparent: true, opacity: 0.35, roughness: 0.6 })));
    const ring = (rx, ry, color) => { const t = new Mesh(new TorusGeometry(1.25, 0.012, 6, 96), new MeshStandardMaterial({ color })); t.rotation.set(rx, ry, 0); g.add(t); };
    ring(Math.PI / 2, 0, RED); ring(0, 0, NAVY); ring(0, Math.PI / 2, NAVY); // xích đạo + 2 kinh tuyến
  }
  if (type === 'atom') {
    g.add(ball(0.32, RED, V(0, 0, 0)));
    [[0, 0], [Math.PI / 3, 0.4], [-Math.PI / 3, -0.4]].forEach(([rz, rx], k) => {
      const orbit = new Group(); orbit.rotation.set(Math.PI / 2 + rx, 0, rz);
      orbit.add(new Mesh(new TorusGeometry(1.35, 0.022, 8, 96), new MeshStandardMaterial({ color: BLUE })));
      const e = ball(0.12, YELLOW, V(1.35, 0, 0)); e.userData.orbit = k; orbit.add(e);
      g.add(orbit);
    });
  }
  if (type === 'h2o') {
    const O = V(0, 0.25, 0), a = (104.5 / 2) * (Math.PI / 180), d = 1.1; // góc liên kết H–O–H ≈ 104,5°
    const H1 = V(Math.sin(a) * d, 0.25 - Math.cos(a) * d, 0), H2 = V(-Math.sin(a) * d, 0.25 - Math.cos(a) * d, 0);
    g.add(ball(0.5, RED, O), ball(0.32, WHITE, H1), ball(0.32, WHITE, H2), bond(O, H1), bond(O, H2));
  }
  if (type === 'co2') {
    const C = V(0, 0, 0), O1 = V(-1.25, 0, 0), O2 = V(1.25, 0, 0);
    g.add(ball(0.42, DARK, C), ball(0.48, RED, O1), ball(0.48, RED, O2));
    [-0.1, 0.1].forEach((o) => { const b1 = bond(C, O1, 0.06), b2 = bond(C, O2, 0.06); b1.position.y += o; b2.position.y += o; g.add(b1, b2); }); // liên kết đôi O=C=O
  }
  return g;
}

/** Dựng và xoay mô hình trong mọi .stage[data-viz] bên trong root. Trả về hàm dọn dẹp. */
export function mountViz(root) {
  const stops = [];
  root.querySelectorAll('.stage[data-viz]').forEach((stage) => {
    let renderer;
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true }); } catch { stage.classList.add('no-3d'); return; } // không có WebGL: chỉ hiện chú thích
    const w = stage.clientWidth || 220, h = stage.clientHeight || 190;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h); renderer.domElement.setAttribute('aria-hidden', 'true'); stage.appendChild(renderer.domElement);
    const scene = new Scene(), cam = new PerspectiveCamera(35, w / h, 0.1, 50);
    cam.position.set(0, 1.4, 6.4); cam.lookAt(0, 0, 0);
    scene.add(new AmbientLight(0xffffff, 1.6));
    const sun = new DirectionalLight(0xffffff, 2.2); sun.position.set(3, 5, 4); scene.add(sun);
    const model = build(stage.dataset.viz, stage.dataset.dim); model.rotation.x = 0.18; scene.add(model);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, drag = null, turn = 0; const t0 = performance.now();
    const frame = (t) => {
      const s = (t - t0) / 1000;
      model.rotation.y = (still ? 0.6 : s * 0.7) + turn;
      model.traverse((o) => { if (o.userData.orbit !== undefined) { const ang = s * 2.2 + o.userData.orbit * 2.1; o.position.set(Math.cos(ang) * 1.35, Math.sin(ang) * 1.35, 0); } });
      renderer.render(scene, cam);
      if (!still && stage.isConnected) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    // kéo để xoay (cả khi giảm chuyển động)
    const cv = renderer.domElement; cv.style.cursor = 'grab'; cv.style.touchAction = 'pan-y';
    cv.addEventListener('pointerdown', (e) => { drag = e.clientX; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { if (drag === null) return; turn += (e.clientX - drag) / 80; drag = e.clientX; if (still) renderer.render(scene, cam); });
    cv.addEventListener('pointerup', () => { drag = null; });
    const ro = new ResizeObserver(() => {
      const nw = stage.clientWidth, nh = stage.clientHeight;
      if (!nw || !nh) return;
      renderer.setSize(nw, nh); cam.aspect = nw / nh; cam.updateProjectionMatrix(); renderer.render(scene, cam);
    });
    ro.observe(stage);
    stops.push(() => { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); renderer.forceContextLoss(); cv.remove(); });
  });
  return () => stops.forEach((f) => f());
}
