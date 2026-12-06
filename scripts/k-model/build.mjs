/* Build the K monogram as a real 3D model.
   Reads outline.json (from trace.py), extrudes each piece with a rounded
   bevel using three.js, smooths the normals so the bevels catch light,
   and writes a binary glTF (GLB) with a glossy black material.
   Run: node scripts/k-model/build.mjs  →  public/brand/k-mark.glb */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, "../../public/brand/k-mark.glb");
const { shapes } = JSON.parse(readFileSync(resolve(here, "outline.json"), "utf8"));

const DEPTH = 0.05;
const parts = shapes.map((pts) => {
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.017,
    bevelOffset: -0.012,
    bevelSegments: 12,
    curveSegments: 1,
  });
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  return g;
});

let geo = mergeGeometries(parts);
geo = mergeVertices(geo, 1e-5);
geo.computeVertexNormals();
geo.computeBoundingBox();
const c = new THREE.Vector3();
geo.boundingBox.getCenter(c);
geo.translate(-c.x, -c.y, -c.z);
// Unit height so the viewer can frame it predictably.
const size = new THREE.Vector3();
geo.computeBoundingBox();
geo.boundingBox.getSize(size);
const s = 1 / size.y;
geo.scale(s, s, s);
geo.computeBoundingBox();

const pos = geo.getAttribute("position").array;
const nor = geo.getAttribute("normal").array;
const idx = Uint32Array.from(geo.getIndex().array);

/* GLB: JSON chunk + BIN chunk, every buffer view 4-byte aligned */
const pad4 = (n) => (n + 3) & ~3;
const bufs = [new Float32Array(pos), new Float32Array(nor), idx];
const views = [];
let off = 0;
for (const b of bufs) { views.push({ off, len: b.byteLength }); off = pad4(off + b.byteLength); }
const bin = Buffer.alloc(off);
bufs.forEach((b, i) => Buffer.from(b.buffer, b.byteOffset, b.byteLength).copy(bin, views[i].off));

const bb = geo.boundingBox;
const gltf = {
  asset: { version: "2.0", generator: "kkeyxxvii k-model/build.mjs" },
  scene: 0,
  scenes: [{ nodes: [0] }],
  nodes: [{ mesh: 0, name: "K" }],
  meshes: [{ name: "K", primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: 0 }] }],
  materials: [{
    name: "Glossy black",
    pbrMetallicRoughness: { baseColorFactor: [0.035, 0.038, 0.043, 1], metallicFactor: 1, roughnessFactor: 0.16 },
  }],
  buffers: [{ byteLength: bin.length }],
  bufferViews: [
    { buffer: 0, byteOffset: views[0].off, byteLength: views[0].len, target: 34962 },
    { buffer: 0, byteOffset: views[1].off, byteLength: views[1].len, target: 34962 },
    { buffer: 0, byteOffset: views[2].off, byteLength: views[2].len, target: 34963 },
  ],
  accessors: [
    { bufferView: 0, componentType: 5126, count: pos.length / 3, type: "VEC3", min: bb.min.toArray(), max: bb.max.toArray() },
    { bufferView: 1, componentType: 5126, count: nor.length / 3, type: "VEC3" },
    { bufferView: 2, componentType: 5125, count: idx.length, type: "SCALAR" },
  ],
};
let json = Buffer.from(JSON.stringify(gltf));
json = Buffer.concat([json, Buffer.alloc(pad4(json.length) - json.length, 0x20)]);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0); header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
const chunk = (type, data) => { const h = Buffer.alloc(8); h.writeUInt32LE(data.length, 0); h.writeUInt32LE(type, 4); return Buffer.concat([h, data]); };
writeFileSync(out, Buffer.concat([header, chunk(0x4e4f534a, json), chunk(0x004e4942, bin)]));
console.log(`k-mark.glb: ${pos.length / 3} vertices, ${idx.length / 3} triangles, ${(12 + 16 + json.length + bin.length) / 1024 | 0} KB`);
