'use client';
/**
 * CinematicLayer.jsx
 * Three.js bokeh particle canvas — warm orange + white glowing particles,
 * additive blending, sine-wave oscillations, mouse parallax.
 * Renders as a transparent overlay above the video but below content.
 */

import { useEffect, useRef } from 'react';
import styles from './CinematicLayer.module.css';

// Particle config
const PARTICLE_COUNT = 220;

// Warm orange + white-leaning palette
const PALETTE = [
  [1.0, 0.55, 0.22],   // orange
  [1.0, 0.72, 0.35],   // gold
  [1.0, 0.92, 0.78],   // warm white
  [0.96, 0.85, 1.00],  // soft lavender
  [0.70, 0.85, 1.00],  // monitor blue
  [1.0,  1.0,  1.0 ],  // pure white
];

export default function CinematicLayer() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let THREE, renderer, scene, camera, particles, geo, rafId;
    let alive = true;
    let mx = 0, my = 0, tmx = 0, tmy = 0;
    let clock = 0;

    async function init() {
      // Dynamic import so Three.js doesn't bloat SSR
      THREE = (await import('three')).default || await import('three');
      if (!alive) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setClearColor(0x000000, 0);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 28;

      // ── Build particle buffers ──
      const positions = new Float32Array(PARTICLE_COUNT * 3);
      const sizes     = new Float32Array(PARTICLE_COUNT);
      const colors    = new Float32Array(PARTICLE_COUNT * 3);
      const phases    = new Float32Array(PARTICLE_COUNT);
      const speeds    = new Float32Array(PARTICLE_COUNT);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        positions[i*3]   = (Math.random() - 0.5) * 64;
        positions[i*3+1] = (Math.random() - 0.5) * 42;
        positions[i*3+2] = (Math.random() - 0.5) * 24 - 4;
        sizes[i]  = Math.random() * 28 + 6;
        phases[i] = Math.random() * Math.PI * 2;
        speeds[i] = 0.15 + Math.random() * 0.25;
        const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        colors[i*3]   = c[0];
        colors[i*3+1] = c[1];
        colors[i*3+2] = c[2];
      }

      geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('size',     new THREE.BufferAttribute(sizes,     1));
      geo.setAttribute('color',    new THREE.BufferAttribute(colors,    3));

      const mat = new THREE.PointsMaterial({
        size: 1.0,
        vertexColors: true,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });

      particles = new THREE.Points(geo, mat);
      scene.add(particles);

      // ── Resize handler ──
      function onResize() {
        const w = window.innerWidth, h = window.innerHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      onResize();
      window.addEventListener('resize', onResize);

      // ── Mouse parallax ──
      function onMouseMove(e) {
        mx = (e.clientX / window.innerWidth  - 0.5) * 2;
        my = (e.clientY / window.innerHeight - 0.5) * 2;
      }
      window.addEventListener('mousemove', onMouseMove);

      // ── RAF loop ──
      const pos = geo.attributes.position;

      function tick() {
        if (!alive) return;
        rafId = requestAnimationFrame(tick);

        clock += 0.006;
        tmx += (mx - tmx) * 0.032;
        tmy += (my - tmy) * 0.032;
        camera.position.x = tmx * 2.5;
        camera.position.y = -tmy * 1.5;
        camera.lookAt(0, 0, 0);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          pos.array[i*3+1] += Math.sin(clock * speeds[i] + phases[i]) * 0.012;
          pos.array[i*3]   += Math.cos(clock * speeds[i] * 0.7 + phases[i]) * 0.006;
        }
        pos.needsUpdate = true;

        renderer.render(scene, camera);
      }
      tick();

      // Cleanup ref
      return function cleanup() {
        alive = false;
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', onMouseMove);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
      };
    }

    let cleanupFn;
    init().then(fn => { cleanupFn = fn; });

    return () => {
      alive = false;
      cleanupFn?.();
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}