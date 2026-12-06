"use client";

import { useEffect, useRef, useState } from "react";

/* The K monogram as a real 3D object.
   Loads /brand/k-mark.glb (built by scripts/k-model) into a small three.js
   scene: glossy black lacquer over metal, studio reflections from a room
   environment, transparent background. It leans gently toward the pointer
   and brightens a little on hover. Its faces carry a Pixel Wave surface:
   a faint pixel grid that lights up in Aqua around the pointer.

   Performance: three.js is imported only when the hero mounts, frames are
   drawn on demand (only while the tilt is settling), the pixel ratio is
   capped at 2, and everything is disposed on unmount. Reduced motion gets
   one still frame. The flat render is shown until the model is ready, and
   stays if WebGL is unavailable. */

const SRC = "/brand/k-mark.glb";
const POSTER = "/brand/k-mark.webp";
const BASE_Y = -0.38, BASE_X = 0.06;   // resting three-quarter view (radians)
const TILT_Y = 0.26, TILT_X = 0.14;    // gentle pointer range

export default function KModel3D({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return;   // no WebGL: the poster stays
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 20);
      camera.position.set(0, 0, 3.1);

      // a soft key from upper left so the bevels read as a highlight line
      const key = new THREE.DirectionalLight(0xffffff, 1.2);
      key.position.set(-2, 3, 4);
      scene.add(key);
      // a cool rim from the right picks out the far edges
      const rim = new THREE.DirectionalLight(0xdff7f2, 0.9);
      rim.position.set(3, -1, -2);
      scene.add(rim);

      const material = new THREE.MeshPhysicalMaterial({
        /* Chrome + frosted glass: pale aqua-silver metal, a clear coat,
           and a whisper of iridescence for the liquid-glass sheen. */
        color: 0xc8d5da, metalness: 0.92, roughness: 0.16,
        clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.1,
        iridescence: 0.28, iridescenceIOR: 1.3,
      });

      /* Pixel Wave surface: the faces carry a faint grid of square pixels;
         near the pointer, cells light up in Aqua and flicker, then settle,
         the same behaviour as the Pixel Wave type. Object-space grid, so
         the pixels stay fixed to the K as it turns. */
      const uniforms = {
        uPtr: { value: new THREE.Vector3(9, 9, 0) },
        uAmp: { value: 0 },
        uTime: { value: 0 },
        uCell: { value: 0.024 },
        uRadius: { value: 0.24 },
      };
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms);
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vObjPos;\nvarying vec3 vObjN;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvObjPos = position;\nvObjN = normal;");
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", `#include <common>
            varying vec3 vObjPos; varying vec3 vObjN;
            uniform vec3 uPtr; uniform float uAmp; uniform float uTime; uniform float uCell; uniform float uRadius;
            float pxHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`)
          .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
            {
              float face = smoothstep(0.55, 0.9, abs(vObjN.z));
              vec2 g = vObjPos.xy / uCell;
              vec2 cell = floor(g);
              vec2 f = fract(g);
              float sq = step(0.16, f.x) * step(f.x, 0.84) * step(0.16, f.y) * step(f.y, 0.84);
              float d = distance((cell + 0.5) * uCell, uPtr.xy);
              float wave = uAmp * smoothstep(uRadius, uRadius * 0.15, d);
              float lit = step(pxHash(cell + floor(uTime * 9.0)), wave * 0.9);
              float edge = uAmp * smoothstep(uRadius * 1.25, uRadius, d) * smoothstep(uRadius * 0.7, uRadius, d);
              vec3 aqua = vec3(0.486, 0.890, 0.824);
              totalEmissiveRadiance += face * sq * (aqua * (lit * 1.5 + edge * 0.25) + vec3(0.03));
            }`);
      };

      const pivot = new THREE.Group();
      scene.add(pivot);

      const gltf = await new GLTFLoader().loadAsync(SRC);
      if (disposed) { renderer.dispose(); pmrem.dispose(); envTex.dispose(); return; }
      gltf.scene.traverse((o) => {
        const m = o as import("three").Mesh;
        if (m.isMesh) m.material = material;
      });
      pivot.add(gltf.scene);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cur = { x: BASE_X, y: BASE_Y, env: 1.1, amp: 0 };
      const tgt = { x: BASE_X, y: BASE_Y, env: 1.1, amp: 0 };
      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const meshes: import("three").Mesh[] = [];
      gltf.scene.traverse((o) => { const m = o as import("three").Mesh; if (m.isMesh) meshes.push(m); });
      let raf = 0;

      const size = () => {
        const r = wrap.getBoundingClientRect();
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / Math.max(1, r.height);
        camera.updateProjectionMatrix();
      };
      const draw = () => {
        pivot.rotation.set(cur.x, cur.y, 0);
        material.envMapIntensity = cur.env;
        uniforms.uAmp.value = cur.amp;
        uniforms.uTime.value = performance.now() / 1000;
        renderer.render(scene, camera);
      };
      const tick = () => {
        raf = 0;
        const k = 0.09;   // eases toward the target, close to the shared curve
        cur.x += (tgt.x - cur.x) * k;
        cur.y += (tgt.y - cur.y) * k;
        cur.env += (tgt.env - cur.env) * k;
        cur.amp += (tgt.amp - cur.amp) * (tgt.amp > cur.amp ? 0.18 : 0.06);
        draw();
        if (cur.amp > 0.003 || Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) + Math.abs(tgt.env - cur.env) > 0.0005) {
          raf = requestAnimationFrame(tick);
        }
      };
      const kick = () => { if (!raf && !reduced) raf = requestAnimationFrame(tick); };

      const onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.5)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.5)));
        tgt.y = BASE_Y + nx * TILT_Y;
        tgt.x = BASE_X + ny * TILT_X;

        // where on the K is the pointer? (only worth asking over the canvas)
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        let hit = false;
        if (inside) {
          ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
          ray.setFromCamera(ndc, camera);
          const h = ray.intersectObjects(meshes, false)[0];
          if (h) {
            uniforms.uPtr.value.copy((h.object as import("three").Mesh).worldToLocal(h.point.clone()));
            hit = true;
          }
        }
        tgt.amp = hit ? 1 : 0;
        kick();
      };
      const onEnter = () => { tgt.env = 1.5; kick(); };
      const onLeave = () => { tgt.env = 1.1; tgt.amp = 0; kick(); };

      size();
      draw();
      setReady(true);

      const ro = new ResizeObserver(() => { size(); draw(); });
      ro.observe(wrap);
      if (!reduced) {
        window.addEventListener("pointermove", onMove, { passive: true });
        wrap.addEventListener("pointerenter", onEnter);
        wrap.addEventListener("pointerleave", onLeave);
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerenter", onEnter);
        wrap.removeEventListener("pointerleave", onLeave);
        gltf.scene.traverse((o) => { const m = o as import("three").Mesh; if (m.isMesh) m.geometry.dispose(); });
        material.dispose(); envTex.dispose(); pmrem.dispose(); renderer.dispose();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div ref={wrapRef} className={`kmodel ${className}`} data-ready={ready ? "" : undefined}
      role="img" aria-label="Kartikey Panchal's K monogram, a chrome 3D object">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={POSTER} alt="" className="kmodel__poster" draggable={false} />
      <canvas ref={canvasRef} className="kmodel__canvas" aria-hidden="true" />
      <span className="kmodel__shadow" aria-hidden="true" />
    </div>
  );
}
