import {
  BoxGeometry, CapsuleGeometry, Color, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, IcosahedronGeometry,
  Mesh, PerspectiveCamera, Scene, Shape, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3, WebGLRenderer,
} from 'three';

const vertexShader = `
varying vec3 vView;
varying vec3 vWorld;
varying vec3 vObj;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vObj = position;
  vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * mv;
}`;

const fragmentShader = `
uniform float uTime;
uniform float uTone;
uniform float uGlow;
uniform float uBand;
uniform float uPix;
uniform float uSeed;
uniform vec3 uRamp[5];
varying vec3 vView;
varying vec3 vWorld;
varying vec3 vObj;
float bayer(vec2 p) {
  ivec2 i = ivec2(mod(p, 4.0));
  float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
  return (m[i.x + i.y * 4] + 0.5) / 16.0;
}
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
  vec3 L = normalize(vec3(-0.45, 0.75, 0.65));
  float d = max(dot(n, L), 0.0);
  float rim = pow(1.0 - abs(n.z), 2.0);
  float v = uTone * (0.16 + 0.78 * d) + rim * 0.32 + uGlow;
  if (uBand > 0.0) v *= 0.72 + 0.28 * sin(vObj.y * uBand * 7.0 + sin(vObj.x * 3.0) * 0.8);
  if (uPix > 0.0) v *= 0.78 + 0.4 * hash(floor(vObj * uPix));
  v += 0.34 * smoothstep(0.93, 1.0, sin((vWorld.x + vWorld.y) * 2.1 - uTime * 2.4 + uSeed));
  float level = clamp(floor(v * 4.0 + bayer(gl_FragCoord.xy)), 0.0, 4.0);
  vec3 col = uRamp[int(level)];
  float g = hash(vec3(floor(gl_FragCoord.xy), floor(uTime * 5.0 + uSeed)));
  if (g > 0.982 && v > 0.42) col = vec3(1.0);
  gl_FragColor = vec4(col, 1.0);
}`;

const ramps = {
  ocean: ['#030a1f', '#0b2a6e', '#1d62d8', '#5cb6ff', '#e0f4ff'],
  moon: ['#070d24', '#2a3e7a', '#6d8cd1', '#b9d0f5', '#ffffff'],
  neptune: ['#020825', '#0a2f8f', '#1f6af0', '#4fc6ff', '#d4fbff'],
  sun: ['#0b1a4a', '#2b5bc4', '#7fb8ff', '#d9eeff', '#fffdf0'],
};
const rampCache = {};
const ramp = name => rampCache[name] ??= ramps[name].map(hex => new Color(hex));

const time = {value: 0};
function mat({tone = 1, glow = 0, band = 0, pix = 0, palette = 'ocean', seed = Math.random() * 6} = {}) {
  return new ShaderMaterial({
    vertexShader, fragmentShader,
    uniforms: {uTime: time, uTone: {value: tone}, uGlow: {value: glow}, uBand: {value: band}, uPix: {value: pix}, uSeed: {value: seed}, uRamp: {value: ramp(palette)}},
  });
}
const mesh = (geometry, material, setup) => { const m = new Mesh(geometry, material); setup?.(m); return m; };

function crater(geometry, seed) {
  const pos = geometry.attributes.position, p = new Vector3();
  const rand = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(seed);
  const pits = Array.from({length: 7}, () => [new Vector3(rand() - .5, rand() - .5, rand() - .5).normalize(), .25 + rand() * .35]);
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i).normalize();
    let r = 1;
    for (const [c, size] of pits) { const d = p.distanceTo(c); if (d < size) r -= .11 * (1 - (d / size) ** 2); }
    p.multiplyScalar(r);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  return geometry;
}

function starShape(outer = 1, inner = .44, points = 5) {
  const s = new Shape();
  for (let i = 0; i <= points * 2; i++) {
    const r = i % 2 ? inner : outer, a = Math.PI / 2 + i * Math.PI / points;
    i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return s;
}

const models = {
  fish() {
    const g = new Group(), body = mat({tone: 1.05});
    g.add(mesh(new SphereGeometry(1, 7, 5), body, m => m.scale.set(1.2, .68, .42)));
    const tail = mesh(new ConeGeometry(.6, .85, 4), mat({tone: .9}), m => { m.rotation.z = -Math.PI / 2; m.scale.z = .3; m.position.x = -1.38; });
    g.add(tail);
    g.add(mesh(new ConeGeometry(.32, .6, 3), mat({tone: .85}), m => { m.position.set(-.1, .68, 0); m.rotation.z = .5; m.scale.z = .25; }));
    g.add(mesh(new SphereGeometry(.12, 5, 4), mat({tone: 0, glow: .9}), m => m.position.set(.72, .14, .33)));
    g.scale.setScalar(.92);
    return [g, (t, o) => { tail.rotation.y = Math.sin(t * 7) * .45; o.position.y = Math.sin(t * 1.8) * .08; }];
  },
  angler() {
    const g = new Group();
    g.add(mesh(new SphereGeometry(1, 6, 5), mat({tone: .78}), m => m.scale.set(1, .86, .78)));
    for (let i = 0; i < 5; i++) g.add(mesh(new ConeGeometry(.07, .26, 3), mat({tone: 1.4, glow: .2}), m => { m.position.set(.82, -.12 + (i % 2) * .08, -.36 + i * .18); m.rotation.z = i % 2 ? Math.PI : 0; }));
    g.add(mesh(new ConeGeometry(.5, .7, 4), mat({tone: .7}), m => { m.rotation.z = -Math.PI / 2; m.scale.z = .3; m.position.x = -1.2; }));
    g.add(mesh(new CylinderGeometry(.03, .04, .9, 3), mat({tone: .9}), m => { m.position.set(.42, 1.12, 0); m.rotation.z = -.7; }));
    const lure = mesh(new IcosahedronGeometry(.2, 0), mat({tone: .6, glow: .95, palette: 'sun'}), m => m.position.set(.86, 1.38, 0));
    g.add(lure);
    g.add(mesh(new SphereGeometry(.13, 5, 4), mat({tone: 0, glow: .75}), m => m.position.set(.55, .35, .5)));
    g.scale.setScalar(.88);
    return [g, (t, o) => { lure.position.y = 1.38 + Math.sin(t * 3) * .06; lure.material.uniforms.uGlow.value = .75 + Math.sin(t * 4) * .25; o.position.y = Math.sin(t * 1.3) * .07; }];
  },
  jelly() {
    const g = new Group();
    const bell = mesh(new SphereGeometry(1, 9, 4, 0, Math.PI * 2, 0, Math.PI / 2), mat({tone: 1.1, glow: .12}), m => m.scale.set(1, .78, 1));
    g.add(bell);
    const arms = [];
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2, r = i === 6 ? 0 : .6;
      const arm = mesh(new CylinderGeometry(.05, .015, 1.5, 3), mat({tone: .9, glow: .15}), m => m.position.set(Math.cos(a) * r, -.72, Math.sin(a) * r));
      arms.push(arm); g.add(arm);
    }
    g.position.y = .25;
    return [g, (t, o) => {
      const pulse = 1 + Math.sin(t * 2.6) * .08;
      bell.scale.set(pulse, .78 / pulse, pulse);
      arms.forEach((arm, i) => { arm.rotation.z = Math.sin(t * 2.6 + i) * .2; arm.rotation.x = Math.cos(t * 2 + i) * .15; });
      o.position.y = .25 + Math.sin(t * 1.3) * .12;
    }];
  },
  star() {
    const geo = new ExtrudeGeometry(starShape(), {depth: .3, bevelEnabled: true, bevelThickness: .14, bevelSize: .1, bevelSegments: 1});
    geo.center();
    const g = new Group();
    g.add(mesh(geo, mat({tone: 1.15, glow: .1, palette: 'sun'})));
    return [g, (t, o) => { o.scale.setScalar(.95 + Math.sin(t * 3) * .05); }];
  },
  moon() {
    const g = new Group();
    g.add(mesh(crater(new IcosahedronGeometry(1.05, 2), 7), mat({tone: 1.08, palette: 'moon'})));
    return [g, () => {}];
  },
  neptune() {
    const g = new Group();
    g.add(mesh(new IcosahedronGeometry(.88, 2), mat({tone: 1.05, band: 1, palette: 'neptune'})));
    g.add(mesh(new TorusGeometry(1.38, .045, 3, 28), mat({tone: 1.2, glow: .15, palette: 'neptune'}), m => { m.rotation.x = Math.PI / 2 - .35; m.rotation.y = .2; }));
    const triton = mesh(new IcosahedronGeometry(.14, 0), mat({tone: 1.2, palette: 'moon'}));
    g.add(triton);
    return [g, t => { triton.position.set(Math.cos(t * .9) * 1.55, Math.sin(t * .9) * .5, Math.sin(t * .9) * 1.1); }];
  },
  sun() {
    const g = new Group();
    g.add(mesh(new IcosahedronGeometry(.72, 1), mat({tone: 1.1, glow: .42, palette: 'sun'})));
    const rays = new Group();
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      rays.add(mesh(new ConeGeometry(.16, .42, 4), mat({tone: 1, glow: .5, palette: 'sun'}), m => { m.position.set(Math.cos(a) * 1.04, Math.sin(a) * 1.04, 0); m.rotation.z = a - Math.PI / 2; }));
    }
    g.add(rays);
    return [g, (t, o) => { rays.rotation.z = t * .5; rays.scale.setScalar(1 + Math.sin(t * 3) * .05); o.rotation.y *= .2; }];
  },
  block() {
    const g = new Group();
    g.add(mesh(new BoxGeometry(1.25, 1.25, 1.25), mat({tone: 1.05, pix: 4})));
    g.add(mesh(new BoxGeometry(1.29, .34, 1.29), mat({tone: 1.35, pix: 6, palette: 'neptune'}), m => { m.position.y = .48; }));
    g.rotation.x = .45;
    return [g, (t, o) => { o.rotation.x = .45; o.position.y = Math.sin(t * 2) * .06; }];
  },
  cup() {
    const g = new Group();
    g.add(mesh(new CylinderGeometry(.68, .52, 1.15, 8), mat({tone: 1.05})));
    g.add(mesh(new CylinderGeometry(.6, .6, .02, 8), mat({tone: .25}), m => { m.position.y = .5; }));
    g.add(mesh(new TorusGeometry(.32, .09, 4, 8, Math.PI), mat({tone: 1}), m => { m.position.x = .68; m.rotation.z = -Math.PI / 2; }));
    const steam = [0, 1, 2].map(i => { const s = mesh(new BoxGeometry(.14, .14, .14), mat({tone: 1.3, glow: .3, palette: 'moon'})); g.add(s); return s; });
    g.position.y = -.25;
    return [g, t => steam.forEach((s, i) => {
      const k = (t * .5 + i / 3) % 1;
      s.position.set(Math.sin(k * 7 + i) * .2, .7 + k * 1.1, 0);
      s.scale.setScalar(Math.max(.01, 1 - k));
    })];
  },
  flower() {
    const g = new Group();
    for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 7; i++) {
      const a = (i + ring * .5) / 7 * Math.PI * 2;
      g.add(mesh(new ConeGeometry(.3, 1.05 - ring * .3, 4), mat({tone: 1.15 - ring * .1, palette: 'moon'}), m => {
        m.position.set(Math.cos(a) * .35, .3, Math.sin(a) * .35);
        m.rotation.set(0, -a, 0); m.rotateZ(-(1.05 - ring * .55));
        m.scale.z = .45;
      }));
    }
    g.add(mesh(new IcosahedronGeometry(.25, 0), mat({tone: .8, glow: .65, palette: 'sun'}), m => { m.position.y = .2; }));
    g.add(mesh(new CylinderGeometry(1.1, 1.1, .08, 9), mat({tone: .65}), m => { m.position.y = -.15; }));
    g.rotation.x = .5;
    return [g, (t, o) => { o.rotation.x = .5; }];
  },
  pill() {
    const g = new Group();
    g.add(mesh(new CapsuleGeometry(.42, .95, 2, 7), mat({tone: 1.1, palette: 'moon'}), m => { m.position.y = .46; m.scale.y = .5; }));
    g.add(mesh(new CapsuleGeometry(.42, .95, 2, 7), mat({tone: .95}), m => { m.position.y = -.0; m.scale.y = .5; m.rotation.z = Math.PI; m.position.y = -.02; }));
    g.rotation.z = .8;
    return [g, (t, o) => { o.rotation.z = .8; o.rotation.x = Math.sin(t) * .3; }];
  },
};
export const glyphNames = Object.keys(models);

let renderer, scene, camera, items = new Set(), frame = 0, failed = false;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAX = 192;
// Every glyph due this frame is drawn into one atlas, so the GPU is read back once per frame instead of once per glyph.
const AW = 512, AH = 384;

function init() {
  if (renderer || failed) return !failed;
  try {
    renderer = new WebGLRenderer({alpha: true, antialias: false, powerPreference: 'low-power', premultipliedAlpha: false});
    renderer.setPixelRatio(1);
    renderer.setSize(AW, AH, false);
    renderer.setClearColor(0x000000, 0);
    renderer.setScissorTest(true);
    scene = new Scene();
    camera = new PerspectiveCamera(30, 1, .1, 20);
    camera.position.set(0, 0, 5.4);
    return true;
  } catch { failed = true; return false; }
}

let pixels, gl;
function pose(item, t) {
  const {root, tick, hover} = item;
  item.angle += item.spin * (1 + hover.amt * 3) * item.dt;
  root.rotation.y = item.angle + hover.x * .5;
  tick(t + item.offset, root);
  root.rotation.x += hover.y * .35;
}

function flush(batch, used) {
  if (!batch.length) return;
  gl ??= renderer.getContext();
  pixels ??= new Uint8Array(AW * AH * 4);
  // WebGL rows run bottom-up, so the used strip sits at the top of the drawing buffer.
  gl.readPixels(0, AH - used, AW, used, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  for (const [item, x, y] of batch) {
    const r = item.res, img = item.img ??= item.ctx.createImageData(r, r), out = img.data;
    for (let row = 0; row < r; row++) {
      const src = ((used - 1 - y - row) * AW + x) * 4;
      out.set(pixels.subarray(src, src + r * 4), row * r * 4);
    }
    item.ctx.putImageData(img, 0, 0);
  }
}

function drawAll(list, t) {
  list.sort((a, b) => b.res - a.res);
  let x = 0, y = 0, row = 0, batch = [];
  for (const item of list) {
    const r = item.res;
    if (x + r > AW) { x = 0; y += row; row = 0; }
    if (y + r > AH) { flush(batch, AH); batch = []; x = y = row = 0; }
    pose(item, t);
    scene.add(item.root);
    renderer.setViewport(x, AH - y - r, r, r);
    renderer.setScissor(x, AH - y - r, r, r);
    renderer.render(scene, camera);
    scene.remove(item.root);
    batch.push([item, x, y]);
    x += r; row = Math.max(row, r);
  }
  flush(batch, Math.min(AH, y + row));
}
const draw = (item, t) => drawAll([item], t);

let last = 0, step = 33;
export function setGlyphRate(lite) { step = lite ? 66 : 33; }
function loop(now) {
  frame = requestAnimationFrame(loop);
  if (now - last < step) return;
  const dt = Math.min(.15, (now - last) / 1000); last = now;
  time.value = now / 1000;
  const due = [];
  for (const item of items) {
    item.hover.amt += ((item.hover.on ? 1 : 0) - item.hover.amt) * .12;
    if (item.visible) { item.dt = dt; due.push(item); }
  }
  if (due.length) drawAll(due, now / 1000);
  if (!items.size) { cancelAnimationFrame(frame); frame = 0; }
}

const observer = typeof IntersectionObserver !== 'undefined' && new IntersectionObserver(entries => {
  for (const e of entries) { const item = e.target.__glyph; if (item) item.visible = e.isIntersecting; }
});

export function mountGlyph(canvas, name, {res = 48, spin = .6} = {}) {
  if (!models[name] || !init()) return null;
  res = Math.min(MAX, Math.round(res));
  canvas.width = canvas.height = res;
  const [root, tick] = models[name]();
  const item = {canvas, res, ctx: canvas.getContext('2d'), root, tick, spin, angle: Math.random() * 6, offset: Math.random() * 10, dt: 0, visible: true, hover: {on: false, amt: 0, x: 0, y: 0}};
  canvas.__glyph = item;
  const host = canvas.parentElement;
  const enter = () => { item.hover.on = true; };
  const leave = () => { item.hover.on = false; item.hover.x = item.hover.y = 0; };
  const move = e => { const r = host.getBoundingClientRect(); item.hover.x = (e.clientX - r.left) / r.width - .5; item.hover.y = (e.clientY - r.top) / r.height - .5; };
  host.addEventListener('pointerenter', enter); host.addEventListener('pointerleave', leave); host.addEventListener('pointermove', move);
  if (reduced()) {
    time.value = 2; item.dt = 0; item.angle = .6; draw(item, 2);
  } else {
    items.add(item); observer?.observe(canvas);
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
  }
  return () => {
    items.delete(item); observer?.unobserve(canvas);
    host.removeEventListener('pointerenter', enter); host.removeEventListener('pointerleave', leave); host.removeEventListener('pointermove', move);
    root.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
  };
}
