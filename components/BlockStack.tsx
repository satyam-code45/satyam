"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/* 3D stack of six blocks, the top one lit; spins with the pointer when hovered, fans out on scroll */
export default function BlockStack() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let R: THREE.WebGLRenderer;
    try { R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); } catch { return; } // no WebGL: the hero still reads without it
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    cam.position.set(0, 1.6, 15);
    const s = new THREE.Shape(), w = 2.6, h = 1.7, r = 0.28;
    s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 4, curveSegments: 10 });
    geo.center(); geo.rotateX(-Math.PI / 2);
    const edges = new THREE.EdgesGeometry(geo, 30), group = new THREE.Group(); scene.add(group);
    const blocks = Array.from({ length: 6 }, (_, i) => {
      const top = i === 5;
      const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: top ? 0xff8a2a : 0x2a2018, metalness: top ? 0.3 : 0.55, roughness: top ? 0.35 : 0.4, emissive: top ? 0x3a1a04 : 0x000000 }));
      mesh.add(new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: top ? 0xfff0d0 : 0xffb23e, transparent: true, opacity: top ? 0.9 : 0.55 })));
      mesh.userData = { base: i * 0.62 - 1.2, rot: (i % 2 ? 1 : -1) * 0.06 * i, ph: i * 0.7 };
      group.add(mesh); return mesh;
    });
    scene.add(new THREE.AmbientLight(0xffe2b8, 0.35 * Math.PI));
    const key = new THREE.PointLight(0xffa24a, 2.2 * Math.PI, 40, 0); key.position.set(4, 6, 6); scene.add(key);
    const rim = new THREE.PointLight(0xff5a1f, 1.6 * Math.PI, 30, 0); rim.position.set(-6, 1, -4); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xfff3df, 0.5 * Math.PI); fill.position.set(-2, 4, 8); scene.add(fill);

    /* hover and move: the stack takes the pointer's speed as spin and keeps it as momentum */
    let vy = 0, vx = 0, rotY = -0.6, rotX = 0.32, lx = NaN, ly = NaN, spread = 0, visible = true, raf = 0;
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const over = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      if (over && !isNaN(lx)) {
        vy = Math.max(-0.35, Math.min(0.35, vy + (e.clientX - lx) * 0.004));
        vx = Math.max(-0.08, Math.min(0.08, vx + (e.clientY - ly) * 0.002));
      }
      lx = over ? e.clientX : NaN; ly = e.clientY;
    };
    addEventListener("pointermove", move, { passive: true });
    const vio = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); vio.observe(cv);
    const size = () => {
      // phone: its own row under the name; tablet: beside the name; desktop: the right of the hero
      const phone = innerWidth <= 640, tablet = !phone && innerWidth <= 900, box = cv.parentElement!.getBoundingClientRect();
      const W = box.width * (phone ? 0.5 : tablet ? 0.44 : 0.62), H = phone ? 200 : tablet ? 300 : box.height;
      R.setSize(W, H, false); cv.style.width = W + "px"; cv.style.height = H + "px";
      // phone: sits on the right end of "BUILDS", like the desktop overlap
      const name = document.querySelector(".name")?.getBoundingClientRect();
      cv.style.left = box.width - W + "px";
      cv.style.top = phone && name ? name.bottom - box.top - H * 0.8 + "px" : tablet ? "32px" : "0";
      cam.aspect = W / H; cam.updateProjectionMatrix();
    };
    size(); addEventListener("resize", size); document.fonts.ready.then(size);
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      spread += (Math.min(1, scrollY / 500) - spread) * 0.08;
      rotY += vy + (reduce ? 0 : 0.005); vy *= 0.95;
      rotX += vx + (0.32 - rotX) * 0.06; vx *= 0.88;
      group.rotation.y = rotY; group.rotation.x = rotX;
      blocks.forEach((b) => {
        const u = b.userData;
        b.position.y = u.base * (1 + spread * 0.6) + (reduce ? 0 : Math.sin(t * 1.2 + u.ph) * 0.05);
        b.rotation.y = u.rot * (1 + spread * 3);
      });
      R.render(scene, cam);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); removeEventListener("resize", size); vio.disconnect(); R.dispose(); };
  }, []);
  return <canvas id="gl" ref={ref} role="img" aria-label="A 3D stack of blocks that spins when you move the mouse over it" />;
}
