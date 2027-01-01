import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { setCursorState } from '../../utils/animations';

function createBrushedMetalTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  // Subtle horizontal CNC-milled titanium grain streaks
  for (let y = 0; y < size; y += 1) {
    const shade = 114 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, size, 1);
  }
  for (let i = 0; i < 420; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const len = 18 + Math.random() * 72;
    const alpha = 0.04 + Math.random() * 0.08;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.fillRect(x, y, len, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Interactive Physically-Based 3D V-Monolith (Three.js + Procedural Studio Softbox HDRI).
 * CNC-machined dark-titanium faceted V with recessed champagne-steel spine,
 * micro-brushed metal roughness map, dual precision orbital gimbals,
 * Swiss Vermilion calibration node, and buttery 360° pointer-drag inertia.
 */
export default function HeroSculpture3D({ className = '' }) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.05, 8.4);

    // Procedural Dark Architectural Studio Softbox Environment (Cinema4D-style reflections)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#090908');

    const makeLightPanel = (color, intensity, size, pos, lookAt = [0, 0, 0]) => {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), mat);
      mesh.position.set(...pos);
      mesh.lookAt(...lookAt);
      envScene.add(mesh);
    };

    // High-contrast architectural softbox strips for crisp metallic bevel reflections
    makeLightPanel('#FFF9F0', 5.2, [10, 2.4], [-5.5, 5.4, 5.5]);
    makeLightPanel('#E6D7C2', 4.2, [2.6, 11], [6.8, 1.4, 4.2]);
    makeLightPanel('#F2EFE9', 3.0, [11, 1.4], [0, -6.2, 3.8]);
    makeLightPanel('#E0522D', 2.2, [3.6, 1.1], [-4.8, -3.5, -3.8]);
    makeLightPanel('#F2EFE9', 3.8, [7.2, 2.4], [1.8, 6.6, -4.5]);
    makeLightPanel('#D6C7B2', 2.4, [4.5, 8.5], [-7.0, 0.5, 1.5]);

    const envRT = pmrem.fromScene(envScene, 0.02);
    scene.environment = envRT.texture;

    // Sculptural directional key & warm rim lighting
    const keyLight = new THREE.DirectionalLight('#FFF6EA', 2.8);
    keyLight.position.set(-4, 5.2, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#E6D7C2', 2.4);
    rimLight.position.set(5, -1.5, -4);
    scene.add(rimLight);

    const warmSpot = new THREE.PointLight('#E0522D', 2.4, 16, 1.6);
    warmSpot.position.set(-2.6, -1.8, 2.4);
    scene.add(warmSpot);

    const brushedTex = createBrushedMetalTexture();

    // Master sculptural pivot group
    const monolithGroup = new THREE.Group();
    scene.add(monolithGroup);

    // 1. Primary Faceted Architectural V-Monolith Geometry
    const outerV = new THREE.Shape();
    outerV.moveTo(-1.38, 1.38);
    outerV.lineTo(-0.68, 1.38);
    outerV.lineTo(0.0, -0.32);
    outerV.lineTo(0.68, 1.38);
    outerV.lineTo(1.38, 1.38);
    outerV.lineTo(0.32, -1.36);
    outerV.lineTo(-0.32, -1.36);
    outerV.closePath();

    const outerGeo = new THREE.ExtrudeGeometry(outerV, {
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.145,
      bevelSize: 0.095,
      bevelOffset: 0,
      bevelSegments: 5,
      curveSegments: 8,
    });
    outerGeo.center();

    // CNC Brushed Gunmetal-Titanium PBR Material (accurate metallic F0 reflectance)
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#66615A'),
      metalness: 0.92,
      roughness: 0.24,
      roughnessMap: brushedTex || undefined,
      bumpMap: brushedTex || undefined,
      bumpScale: 0.01,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      reflectivity: 1.0,
      envMapIntensity: 1.8,
    });

    const outerMesh = new THREE.Mesh(outerGeo, titaniumMat);
    monolithGroup.add(outerMesh);

    // Crisp hairline chamfer wireframe accent
    const outerEdges = new THREE.EdgesGeometry(outerGeo, 24);
    const edgeMat = new THREE.LineBasicMaterial({
      color: '#D6C7B2',
      transparent: true,
      opacity: 0.22,
    });
    const edgeLines = new THREE.LineSegments(outerEdges, edgeMat);
    monolithGroup.add(edgeLines);

    // 2. Recessed Precision Champagne-Titanium Inner Ridge Core
    const innerV = new THREE.Shape();
    innerV.moveTo(-1.08, 1.24);
    innerV.lineTo(-0.84, 1.24);
    innerV.lineTo(0.0, -0.78);
    innerV.lineTo(0.84, 1.24);
    innerV.lineTo(1.08, 1.24);
    innerV.lineTo(0.14, -1.16);
    innerV.lineTo(-0.14, -1.16);
    innerV.closePath();

    const innerGeo = new THREE.ExtrudeGeometry(innerV, {
      depth: 0.66,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.04,
      bevelSegments: 4,
    });
    innerGeo.center();

    const champagneMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E6D7C2'),
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.95,
    });

    const innerMesh = new THREE.Mesh(innerGeo, champagneMat);
    monolithGroup.add(innerMesh);

    // 3. Lower Geometric Apex Prism Accent (Machined Bone-Chrome Crystal)
    const apexGeo = new THREE.OctahedronGeometry(0.16, 0);
    const apexMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F2EFE9'),
      metalness: 0.92,
      roughness: 0.08,
      clearcoat: 1.0,
      envMapIntensity: 2.0,
    });
    const apexMesh = new THREE.Mesh(apexGeo, apexMat);
    apexMesh.position.set(0, -1.8, 0);
    apexMesh.scale.set(0.75, 1.38, 0.75);
    monolithGroup.add(apexMesh);

    // 4. Precision Primary Orbital Machined Ring + Swiss Vermilion Calibration Jewel
    const ringPivot = new THREE.Group();
    ringPivot.rotation.set(0.42, -0.25, 0.28);
    scene.add(ringPivot);

    const ringGeo = new THREE.TorusGeometry(2.08, 0.013, 20, 128);
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#A79B8A'),
      metalness: 0.95,
      roughness: 0.2,
      envMapIntensity: 1.45,
    });
    const mainRing = new THREE.Mesh(ringGeo, ringMat);
    ringPivot.add(mainRing);

    // Secondary ultra-fine counter-tilted architectural gimbal arc
    const gimbalPivot = new THREE.Group();
    gimbalPivot.rotation.set(-0.55, 0.35, -0.4);
    scene.add(gimbalPivot);

    const outerArcGeo = new THREE.TorusGeometry(2.3, 0.006, 12, 128, Math.PI * 1.25);
    const outerArcMat = new THREE.MeshBasicMaterial({
      color: '#D6C7B2',
      transparent: true,
      opacity: 0.28,
    });
    const outerArc = new THREE.Mesh(outerArcGeo, outerArcMat);
    gimbalPivot.add(outerArc);

    // Single disciplined Swiss Vermilion calibration node (Dieter Rams signature accent)
    const nodeGeo = new THREE.SphereGeometry(0.056, 24, 24);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#E0522D',
      emissive: '#E0522D',
      emissiveIntensity: 0.72,
      roughness: 0.18,
      metalness: 0.2,
    });
    const signalNode = new THREE.Mesh(nodeGeo, nodeMat);
    signalNode.position.set(2.08, 0, 0);
    ringPivot.add(signalNode);

    // Subtle secondary counter-weight titanium bead
    const silverNodeGeo = new THREE.SphereGeometry(0.036, 16, 16);
    const silverNode = new THREE.Mesh(silverNodeGeo, champagneMat);
    silverNode.position.set(-2.08, 0, 0);
    ringPivot.add(silverNode);

    // Sizing via ResizeObserver — keeps orbital rings comfortably inside frame
    const updateSize = () => {
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.position.z = w < 420 ? 8.9 : 8.35;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    // Pointer interaction state (hover tilt + drag-to-spin with momentum)
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let pointerX = 0;
    let pointerY = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let spinOffsetY = -0.34;
    let spinOffsetX = 0.12;
    let velY = 0;
    let velX = 0;

    const onPointerDown = (e) => {
      dragging = true;
      setIsDragging(true);
      setCursorState('SPIN', true);
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        velY = dx * 0.011;
        velX = dy * 0.008;
        spinOffsetY += velY;
        spinOffsetX = Math.max(-0.85, Math.min(0.85, spinOffsetX + velX));
      }
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      setIsDragging(false);
      setCursorState('DRAG 3D', true);
      container.releasePointerCapture?.(e.pointerId);
    };

    const onPointerEnter = () => {
      if (!dragging) setCursorState('DRAG 3D', true);
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
      if (!dragging) setCursorState('', false);
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerenter', onPointerEnter);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);

    // Pause rendering when scrolled off-screen or tab hidden
    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();

      if (!dragging) {
        spinOffsetY += velY;
        spinOffsetX = Math.max(-0.85, Math.min(0.85, spinOffsetX + velX));
        velY *= 0.94;
        velX *= 0.92;
        if (!reducedMotion) {
          spinOffsetY += 0.0032;
        }
      }

      const targetRotY = spinOffsetY + pointerX * 0.28;
      const targetRotX = spinOffsetX + pointerY * 0.2;

      monolithGroup.rotation.y += (targetRotY - monolithGroup.rotation.y) * 0.08;
      monolithGroup.rotation.x += (targetRotX - monolithGroup.rotation.x) * 0.08;

      if (!reducedMotion) {
        monolithGroup.position.y = Math.sin(t * 1.15) * 0.09;
        apexMesh.rotation.y = t * 0.72;
        ringPivot.rotation.z = 0.28 + t * 0.24;
        ringPivot.rotation.x = 0.42 + Math.sin(t * 0.5) * 0.08;
        gimbalPivot.rotation.z = -0.4 - t * 0.14;
        gimbalPivot.rotation.y = 0.35 + Math.cos(t * 0.4) * 0.1;
        warmSpot.position.x = -2.4 + Math.cos(t * 0.6) * 0.85;
      }

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerenter', onPointerEnter);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);

      brushedTex?.dispose();
      outerGeo.dispose();
      outerEdges.dispose();
      innerGeo.dispose();
      apexGeo.dispose();
      ringGeo.dispose();
      outerArcGeo.dispose();
      nodeGeo.dispose();
      silverNodeGeo.dispose();
      titaniumMat.dispose();
      edgeMat.dispose();
      champagneMat.dispose();
      apexMat.dispose();
      ringMat.dispose();
      outerArcMat.dispose();
      nodeMat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 120 120" className="w-48 h-48" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="fallbackTitanium" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2EFE9" />
              <stop offset="50%" stopColor="#D6C7B2" />
              <stop offset="100%" stopColor="#4A4742" />
            </linearGradient>
          </defs>
          <path d="M16 24H40L60 76L80 24H104L69 102H51L16 24Z" fill="url(#fallbackTitanium)" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D machined titanium V monolith sculpture for Veltrix House"
      className={`relative w-full h-full touch-none select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${className}`}
    />
  );
}
