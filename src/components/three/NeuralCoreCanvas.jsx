import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function NeuralCoreCanvas() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    // Custom Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 4.5, 18);
    violetLight.position.set(3.2, 2.5, 3.5);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 3.5, 18);
    cyanLight.position.set(-3.2, -2.2, 2.8);
    scene.add(cyanLight);

    // Main 3D Core Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner Crystalline Core (translucent metallic faceted icosahedron)
    const innerGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x16122b,
      emissive: 0x3b1d7a,
      emissiveIntensity: 0.45,
      metalness: 0.78,
      roughness: 0.22,
      transparent: true,
      opacity: 0.88,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // 2. Outer Wireframe Icosahedron Lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.48, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // 3. Positioned Violet & Cyan Data Nodes at outer icosahedron vertices
    const nodeGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const violetNodeMat = new THREE.MeshBasicMaterial({ color: 0xa78bfa });
    const cyanNodeMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

    const posAttr = wireGeo.getAttribute('position');
    const seenKeys = new Set();
    const nodes = [];
    let idx = 0;

    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      const isCyan = idx % 3 === 0;
      const nodeMesh = new THREE.Mesh(nodeGeo, isCyan ? cyanNodeMat : violetNodeMat);
      nodeMesh.position.set(vx, vy, vz);
      coreGroup.add(nodeMesh);
      nodes.push(nodeMesh);
      idx++;
    }

    // 4. Subtle Orbital Geometry (2 thin tilted rings)
    const orbitRingGeo1 = new THREE.TorusGeometry(1.98, 0.008, 8, 96);
    const orbitRingMat1 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.32,
    });
    const orbitRing1 = new THREE.Mesh(orbitRingGeo1, orbitRingMat1);
    orbitRing1.rotation.x = Math.PI * 0.36;
    orbitRing1.rotation.y = Math.PI * 0.14;
    coreGroup.add(orbitRing1);

    const orbitRingGeo2 = new THREE.TorusGeometry(2.22, 0.006, 8, 96);
    const orbitRingMat2 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.24,
    });
    const orbitRing2 = new THREE.Mesh(orbitRingGeo2, orbitRingMat2);
    orbitRing2.rotation.x = -Math.PI * 0.28;
    orbitRing2.rotation.y = Math.PI * 0.42;
    coreGroup.add(orbitRing2);

    // Pointer-responsive parallax target (clamped & damped)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = Math.max(-0.85, Math.min(0.85, nx));
      pointer.targetY = Math.max(-0.85, Math.min(0.85, ny));
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 420;
      const newH = container.clientHeight || 420;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(newW, newH);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Pause rendering when offscreen
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Render single crisp frame if reduced motion is enabled
    if (prefersReducedMotion) {
      coreGroup.rotation.set(0.35, 0.55, 0);
      renderer.render(scene, camera);
    }

    let animationFrameId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      if (prefersReducedMotion) return;
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      // Smooth pointer lerping with gentle damping
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      // Slow continuous idle rotation + damped pointer parallax
      coreGroup.rotation.y = elapsed * 0.14 + pointer.x * 0.3;
      coreGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.11 - pointer.y * 0.22;

      innerMesh.rotation.y = -elapsed * 0.09;
      orbitRing1.rotation.z = elapsed * 0.16;
      orbitRing1.rotation.y = Math.PI * 0.14 + Math.sin(elapsed * 0.3) * 0.06;
      orbitRing2.rotation.z = -elapsed * 0.11;

      // Subtle controlled lighting variation
      violetLight.intensity = 4.3 + Math.sin(elapsed * 0.7) * 0.45;
      cyanLight.intensity = 3.3 + Math.cos(elapsed * 0.6) * 0.4;

      renderer.render(scene, camera);
    };

    if (!prefersReducedMotion) {
      animate();
    }

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      // Dispose geometries & materials
      innerGeo.dispose();
      innerMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      violetNodeMat.dispose();
      cyanNodeMat.dispose();
      orbitRingGeo1.dispose();
      orbitRingMat1.dispose();
      orbitRingGeo2.dispose();
      orbitRingMat2.dispose();
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center rounded-3xl border border-[#8B5CF6]/20 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.18),rgba(34,211,238,0.06)_55%,transparent_75%)]"
      >
        <div className="h-44 w-44 rounded-full border border-[#8B5CF6]/35 bg-[#11131C]/80 shadow-[0_0_60px_rgba(139,92,246,0.22)]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-full w-full min-h-[320px] sm:min-h-[380px] lg:min-h-[460px]"
    />
  );
}
