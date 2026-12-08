// Build-time only: runs three.js in Node and emits the glyph meshes as quantised vertex + index data.
import * as THREE from 'three';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {shapes} from '../src/three/shapes.js';

export const QUANT = 8192;

function crater(geometry, seed) {
  const pos = geometry.attributes.position, p = new THREE.Vector3();
  const rand = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(seed);
  const pits = Array.from({length: 7}, () => [new THREE.Vector3(rand() - .5, rand() - .5, rand() - .5).normalize(), .25 + rand() * .35]);
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i).normalize();
    let r = 1;
    for (const [c, size] of pits) { const d = p.distanceTo(c); if (d < size) r -= .11 * (1 - (d / size) ** 2); }
    p.multiplyScalar(r);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  return geometry;
}

function star(outer = 1, inner = .44, points = 5) {
  const s = new THREE.Shape();
  for (let i = 0; i <= points * 2; i++) {
    const r = i % 2 ? inner : outer, a = Math.PI / 2 + i * Math.PI / points;
    i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const geo = new THREE.ExtrudeGeometry(s, {depth: .3, bevelEnabled: true, bevelThickness: .14, bevelSize: .1, bevelSegments: 1});
  geo.center();
  return geo;
}

function build([type, ...args]) {
  if (type === 'Star') return star();
  if (type === 'Crater') return crater(new THREE.IcosahedronGeometry(args[0], args[1]), args[2]);
  return new THREE[`${type}Geometry`](...args);
}

export function glyphGeometryModule() {
  const out = {};
  for (const [name, spec] of Object.entries(shapes)) {
    let g = build(spec);
    for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
    g = mergeVertices(g, 1e-5);
    const p = g.attributes.position.array, idx = g.index.array;
    const q = new Int16Array(p.length);
    for (let i = 0; i < p.length; i++) q[i] = Math.round(p[i] * QUANT);
    out[name] = [Buffer.from(q.buffer).toString('base64'), Buffer.from(new Uint16Array(idx).buffer).toString('base64')];
  }
  return `export const QUANT = ${QUANT};\nexport const meshes = ${JSON.stringify(out)};\n`;
}
