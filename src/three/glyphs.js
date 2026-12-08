import {meshes, QUANT} from 'virtual:glyph-geometry';

// A tiny scene graph and WebGL2 renderer: just what the glyphs need, instead of shipping all of three.js.
const vertexShader = `#version 300 es
in vec3 quantised;
uniform mat4 uModel;
uniform mat4 uView;
uniform mat4 uProj;
out vec3 vView;
out vec3 vWorld;
out vec3 vObj;
void main() {
  vec3 position = quantised / ${QUANT.toFixed(1)};
  vec4 world = uModel * vec4(position, 1.0);
  vec4 mv = uView * world;
  vView = mv.xyz;
  vObj = position;
  vWorld = world.xyz;
  gl_Position = uProj * mv;
}`;

const fragmentShader = `#version 300 es
precision highp float;
uniform float uTime;
uniform float uTone;
uniform float uGlow;
uniform float uBand;
uniform float uPix;
uniform float uSeed;
uniform vec3 uRamp[5];
in vec3 vView;
in vec3 vWorld;
in vec3 vObj;
out vec4 outColor;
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
  outColor = vec4(col, 1.0);
}`;

class Vec3 {
  constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  setScalar(v) { return this.set(v, v, v); }
}

class Node {
  constructor() {
    this.position = new Vec3(); this.rotation = new Vec3(); this.scale = new Vec3(1, 1, 1);
    this.children = []; this.world = new Float32Array(16);
  }
  add(child) { this.children.push(child); return this; }
  rotateZ(a) { this.rotation.z += a; return this; }
}

class Mesh extends Node {
  constructor(geometry, material) { super(); this.geometry = geometry; this.material = material; }
}

// Column-major translate * rotate * scale, with three.js's default 'XYZ' Euler order (R = Rx * Ry * Rz).
function compose(out, p, r, s) {
  const cx = Math.cos(r.x), sx = Math.sin(r.x), cy = Math.cos(r.y), sy = Math.sin(r.y), cz = Math.cos(r.z), sz = Math.sin(r.z);
  const m00 = cy * cz, m01 = -cy * sz, m02 = sy;
  const m10 = cx * sz + sx * sy * cz, m11 = cx * cz - sx * sy * sz, m12 = -sx * cy;
  const m20 = sx * sz - cx * sy * cz, m21 = sx * cz + cx * sy * sz, m22 = cx * cy;
  out[0] = m00 * s.x; out[1] = m10 * s.x; out[2] = m20 * s.x; out[3] = 0;
  out[4] = m01 * s.y; out[5] = m11 * s.y; out[6] = m21 * s.y; out[7] = 0;
  out[8] = m02 * s.z; out[9] = m12 * s.z; out[10] = m22 * s.z; out[11] = 0;
  out[12] = p.x; out[13] = p.y; out[14] = p.z; out[15] = 1;
  return out;
}

function multiply(out, a, b) {
  for (let c = 0; c < 4; c++) {
    const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
    out[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
  return out;
}

const hexColor = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };

const ramps = {
  ocean: ['#030a1f', '#0b2a6e', '#1d62d8', '#5cb6ff', '#e0f4ff'],
  moon: ['#070d24', '#2a3e7a', '#6d8cd1', '#b9d0f5', '#ffffff'],
  neptune: ['#020825', '#0a2f8f', '#1f6af0', '#4fc6ff', '#d4fbff'],
  sun: ['#0b1a4a', '#2b5bc4', '#7fb8ff', '#d9eeff', '#fffdf0'],
};
// three.js treats hex colours as sRGB and converts them to linear for its shader uniforms; match that.
const toLinear = c => c < .04045 ? c * .0773993808 : Math.pow(c * .9478672986 + .0521327014, 2.4);
const rampCache = {};
const ramp = name => rampCache[name] ??= new Float32Array(ramps[name].flatMap(h => hexColor(h).map(toLinear)));

function mat({tone = 1, glow = 0, band = 0, pix = 0, palette = 'ocean', seed = Math.random() * 6} = {}) {
  return {tone, glow, band, pix, seed, ramp: ramp(palette)};
}
const geo = name => ({name});
const mesh = (name, material, setup) => { const m = new Mesh(geo(name), material); setup?.(m); return m; };

const PI = Math.PI;
const models = {
  fish() {
    const g = new Node(), body = mat({tone: 1.05});
    g.add(mesh('fishBody', body, m => m.scale.set(1.2, .68, .42)));
    const tail = mesh('fishTail', mat({tone: .9}), m => { m.rotation.z = -PI / 2; m.scale.z = .3; m.position.x = -1.38; });
    g.add(tail);
    g.add(mesh('fishFin', mat({tone: .85}), m => { m.position.set(-.1, .68, 0); m.rotation.z = .5; m.scale.z = .25; }));
    g.add(mesh('fishEye', mat({tone: 0, glow: .9}), m => m.position.set(.72, .14, .33)));
    g.scale.setScalar(.92);
    return [g, (t, o) => { tail.rotation.y = Math.sin(t * 7) * .45; o.position.y = Math.sin(t * 1.8) * .08; }];
  },
  angler() {
    const g = new Node();
    g.add(mesh('anglerBody', mat({tone: .78}), m => m.scale.set(1, .86, .78)));
    for (let i = 0; i < 5; i++) g.add(mesh('anglerTooth', mat({tone: 1.4, glow: .2}), m => { m.position.set(.82, -.12 + (i % 2) * .08, -.36 + i * .18); m.rotation.z = i % 2 ? PI : 0; }));
    g.add(mesh('anglerTail', mat({tone: .7}), m => { m.rotation.z = -PI / 2; m.scale.z = .3; m.position.x = -1.2; }));
    g.add(mesh('anglerRod', mat({tone: .9}), m => { m.position.set(.42, 1.12, 0); m.rotation.z = -.7; }));
    const lure = mesh('anglerLure', mat({tone: .6, glow: .95, palette: 'sun'}), m => m.position.set(.86, 1.38, 0));
    g.add(lure);
    g.add(mesh('anglerEye', mat({tone: 0, glow: .75}), m => m.position.set(.55, .35, .5)));
    g.scale.setScalar(.88);
    return [g, (t, o) => { lure.position.y = 1.38 + Math.sin(t * 3) * .06; lure.material.glow = .75 + Math.sin(t * 4) * .25; o.position.y = Math.sin(t * 1.3) * .07; }];
  },
  jelly() {
    const g = new Node();
    const bell = mesh('jellyBell', mat({tone: 1.1, glow: .12}), m => m.scale.set(1, .78, 1));
    g.add(bell);
    const arms = [];
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * PI * 2, r = i === 6 ? 0 : .6;
      const arm = mesh('jellyArm', mat({tone: .9, glow: .15}), m => m.position.set(Math.cos(a) * r, -.72, Math.sin(a) * r));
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
    const g = new Node();
    g.add(mesh('star', mat({tone: 1.15, glow: .1, palette: 'sun'})));
    return [g, (t, o) => { o.scale.setScalar(.95 + Math.sin(t * 3) * .05); }];
  },
  moon() {
    const g = new Node();
    g.add(mesh('moon', mat({tone: 1.08, palette: 'moon'})));
    return [g, () => {}];
  },
  neptune() {
    const g = new Node();
    g.add(mesh('neptune', mat({tone: 1.05, band: 1, palette: 'neptune'})));
    g.add(mesh('neptuneRing', mat({tone: 1.2, glow: .15, palette: 'neptune'}), m => { m.rotation.x = PI / 2 - .35; m.rotation.y = .2; }));
    const triton = mesh('triton', mat({tone: 1.2, palette: 'moon'}));
    g.add(triton);
    return [g, t => { triton.position.set(Math.cos(t * .9) * 1.55, Math.sin(t * .9) * .5, Math.sin(t * .9) * 1.1); }];
  },
  sun() {
    const g = new Node();
    g.add(mesh('sunCore', mat({tone: 1.1, glow: .42, palette: 'sun'})));
    const rays = new Node();
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * PI * 2;
      rays.add(mesh('sunRay', mat({tone: 1, glow: .5, palette: 'sun'}), m => { m.position.set(Math.cos(a) * 1.04, Math.sin(a) * 1.04, 0); m.rotation.z = a - PI / 2; }));
    }
    g.add(rays);
    return [g, (t, o) => { rays.rotation.z = t * .5; rays.scale.setScalar(1 + Math.sin(t * 3) * .05); o.rotation.y *= .2; }];
  },
  block() {
    const g = new Node();
    g.add(mesh('block', mat({tone: 1.05, pix: 4})));
    g.add(mesh('blockTop', mat({tone: 1.35, pix: 6, palette: 'neptune'}), m => { m.position.y = .48; }));
    g.rotation.x = .45;
    return [g, (t, o) => { o.rotation.x = .45; o.position.y = Math.sin(t * 2) * .06; }];
  },
  cup() {
    const g = new Node();
    g.add(mesh('cup', mat({tone: 1.05})));
    g.add(mesh('cupCoffee', mat({tone: .25}), m => { m.position.y = .5; }));
    g.add(mesh('cupHandle', mat({tone: 1}), m => { m.position.x = .68; m.rotation.z = -PI / 2; }));
    const steam = [0, 1, 2].map(() => { const s = mesh('steam', mat({tone: 1.3, glow: .3, palette: 'moon'})); g.add(s); return s; });
    g.position.y = -.25;
    return [g, t => steam.forEach((s, i) => {
      const k = (t * .5 + i / 3) % 1;
      s.position.set(Math.sin(k * 7 + i) * .2, .7 + k * 1.1, 0);
      s.scale.setScalar(Math.max(.01, 1 - k));
    })];
  },
  flower() {
    const g = new Node();
    for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 7; i++) {
      const a = (i + ring * .5) / 7 * PI * 2;
      g.add(mesh(ring ? 'petalInner' : 'petalOuter', mat({tone: 1.15 - ring * .1, palette: 'moon'}), m => {
        m.position.set(Math.cos(a) * .35, .3, Math.sin(a) * .35);
        m.rotation.set(0, -a, 0); m.rotateZ(-(1.05 - ring * .55));
        m.scale.z = .45;
      }));
    }
    g.add(mesh('flowerHeart', mat({tone: .8, glow: .65, palette: 'sun'}), m => { m.position.y = .2; }));
    g.add(mesh('flowerPad', mat({tone: .65}), m => { m.position.y = -.15; }));
    g.rotation.x = .5;
    return [g, (t, o) => { o.rotation.x = .5; }];
  },
  pill() {
    const g = new Node();
    g.add(mesh('pillHalf', mat({tone: 1.1, palette: 'moon'}), m => { m.position.y = .46; m.scale.y = .5; }));
    g.add(mesh('pillHalf', mat({tone: .95}), m => { m.scale.y = .5; m.rotation.z = PI; m.position.y = -.02; }));
    g.rotation.z = .8;
    return [g, (t, o) => { o.rotation.z = .8; o.rotation.x = Math.sin(t) * .3; }];
  },
};
export const glyphNames = Object.keys(models);

let canvas, gl, program, u = {}, buffers = {}, items = new Set(), frame = 0, failed = false, time = 0;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAX = 192;
// Every glyph due this frame is drawn into one atlas, so the GPU is read back once per frame instead of once per glyph.
const AW = 512, AH = 384;

// Camera: 30° vertical FOV, square aspect, near .1, far 20, at z = 5.4 looking down -z.
const view = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -5.4, 1]);
const proj = (() => {
  const f = 1 / Math.tan(15 * PI / 180), n = .1, fa = 20;
  return new Float32Array([f, 0, 0, 0, 0, f, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]);
})();

function compile(type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

function init() {
  if (gl || failed) return !failed;
  try {
    canvas = document.createElement('canvas');
    canvas.width = AW; canvas.height = AH;
    gl = canvas.getContext('webgl2', {alpha: true, antialias: false, depth: true, powerPreference: 'low-power', premultipliedAlpha: false});
    if (!gl) throw new Error('no webgl2');
    program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexShader));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentShader));
    gl.bindAttribLocation(program, 0, 'quantised');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    for (const k of ['uModel', 'uView', 'uProj', 'uTime', 'uTone', 'uGlow', 'uBand', 'uPix', 'uSeed', 'uRamp']) u[k] = gl.getUniformLocation(program, k);
    gl.uniformMatrix4fv(u.uView, false, view);
    gl.uniformMatrix4fv(u.uProj, false, proj);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.SCISSOR_TEST);
    gl.enable(gl.CULL_FACE);
    gl.clearColor(0, 0, 0, 0);
    return true;
  } catch { failed = true; gl = null; return false; }
}

const decode = (b64, Type) => { const bin = atob(b64), bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); return new Type(bytes.buffer); };
function buffer(name) {
  if (buffers[name]) return buffers[name];
  const [pos, idx] = meshes[name];
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, decode(pos, Int16Array), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.SHORT, false, 0, 0);
  const indices = decode(idx, Uint16Array);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  return buffers[name] = {vao, count: indices.length};
}

const local = new Float32Array(16);
function render(node, parent) {
  compose(local, node.position, node.rotation, node.scale);
  if (parent) multiply(node.world, parent, local); else node.world.set(local);
  if (node.geometry) {
    const m = node.material, b = buffer(node.geometry.name);
    gl.uniformMatrix4fv(u.uModel, false, node.world);
    gl.uniform1f(u.uTone, m.tone); gl.uniform1f(u.uGlow, m.glow); gl.uniform1f(u.uBand, m.band);
    gl.uniform1f(u.uPix, m.pix); gl.uniform1f(u.uSeed, m.seed);
    gl.uniform3fv(u.uRamp, m.ramp);
    gl.bindVertexArray(b.vao);
    gl.drawElements(gl.TRIANGLES, b.count, gl.UNSIGNED_SHORT, 0);
  }
  for (const c of node.children) render(c, node.world);
}

let pixels;
function pose(item, t) {
  const {root, tick, hover} = item;
  item.angle += item.spin * (1 + hover.amt * 3) * item.dt;
  root.rotation.y = item.angle + hover.x * .5;
  tick(t + item.offset, root);
  root.rotation.x += hover.y * .35;
}

function flush(batch, used) {
  if (!batch.length) return;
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
  gl.uniform1f(u.uTime, time);
  list.sort((a, b) => b.res - a.res);
  let x = 0, y = 0, row = 0, batch = [];
  for (const item of list) {
    const r = item.res;
    if (x + r > AW) { x = 0; y += row; row = 0; }
    if (y + r > AH) { flush(batch, AH); batch = []; x = y = row = 0; }
    pose(item, t);
    gl.viewport(x, AH - y - r, r, r);
    gl.scissor(x, AH - y - r, r, r);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    render(item.root);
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
  time = now / 1000;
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

export function mountGlyph(canvasEl, name, {res = 48, spin = .6} = {}) {
  if (!models[name] || !init()) return null;
  res = Math.min(MAX, Math.round(res));
  canvasEl.width = canvasEl.height = res;
  const [root, tick] = models[name]();
  const item = {canvas: canvasEl, res, ctx: canvasEl.getContext('2d'), root, tick, spin, angle: Math.random() * 6, offset: Math.random() * 10, dt: 0, visible: true, hover: {on: false, amt: 0, x: 0, y: 0}};
  canvasEl.__glyph = item;
  const host = canvasEl.parentElement;
  const enter = () => { item.hover.on = true; };
  const leave = () => { item.hover.on = false; item.hover.x = item.hover.y = 0; };
  const move = e => { const r = host.getBoundingClientRect(); item.hover.x = (e.clientX - r.left) / r.width - .5; item.hover.y = (e.clientY - r.top) / r.height - .5; };
  host.addEventListener('pointerenter', enter); host.addEventListener('pointerleave', leave); host.addEventListener('pointermove', move);
  if (reduced()) {
    time = 2; item.dt = 0; item.angle = .6; draw(item, 2);
  } else {
    items.add(item); observer?.observe(canvasEl);
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
  }
  return () => {
    items.delete(item); observer?.unobserve(canvasEl);
    host.removeEventListener('pointerenter', enter); host.removeEventListener('pointerleave', leave); host.removeEventListener('pointermove', move);
  };
}
