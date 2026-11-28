import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  afterDrawPaced,
  createManagedRenderer,
  detectSoftwareWebGL,
} from './webglUtils';

interface HeroPollenCanvasProps {
  mouseX: number; // normalized -1 to 1
  mouseY: number; // normalized -1 to 1
  shimmerSignal: number; // increments when language toggles for golden shimmer pulse
}

function createBokehPollenTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx);
    grad.addColorStop(0.0, 'rgba(255, 250, 224, 1.0)');
    grad.addColorStop(0.24, 'rgba(246, 198, 86, 0.92)');
    grad.addColorStop(0.55, 'rgba(229, 154, 24, 0.34)');
    grad.addColorStop(1.0, 'rgba(229, 154, 24, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function HeroPollenCanvas({
  mouseX,
  mouseY,
  shimmerSignal,
}: HeroPollenCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const shimmerPulseRef = useRef(0);

  useEffect(() => {
    pointerTargetRef.current.x = mouseX;
    pointerTargetRef.current.y = mouseY;
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (shimmerSignal > 0) {
      shimmerPulseRef.current = 1.0;
    }
  }, [shimmerSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 60);
    camera.position.set(0, 0, 12);

    const renderer = createManagedRenderer({
      alpha: true,
      shadows: false,
      exposure: 1.15,
      isSoftwareGl,
    });
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    // Build floating 3D golden pollen & luminous nectar motes
    const particleCount = 165;
    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);

    const palette = [
      new THREE.Color('#FFF4CE'),
      new THREE.Color('#F5C14E'),
      new THREE.Color('#E59A18'),
      new THREE.Color('#C97A0C'),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 12;
      const z = (Math.random() - 0.5) * 10 - 1;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;

      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.22 + Math.random() * 0.45;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const bokehTexture = createBokehPollenTexture();
    const material = new THREE.PointsMaterial({
      size: 0.34,
      map: bokehTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Secondary larger soft depth-of-field amber motes
    const dofCount = 26;
    const dofPos = new Float32Array(dofCount * 3);
    const dofBase = new Float32Array(dofCount * 3);
    const dofPhases = new Float32Array(dofCount);

    for (let i = 0; i < dofCount; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 10;
      const z = 1.5 + Math.random() * 4.5;
      dofPos[i3] = x;
      dofPos[i3 + 1] = y;
      dofPos[i3 + 2] = z;
      dofBase[i3] = x;
      dofBase[i3 + 1] = y;
      dofBase[i3 + 2] = z;
      dofPhases[i] = Math.random() * Math.PI * 2;
    }

    const dofGeometry = new THREE.BufferGeometry();
    dofGeometry.setAttribute('position', new THREE.BufferAttribute(dofPos, 3));
    const dofMaterial = new THREE.PointsMaterial({
      size: 0.92,
      map: bokehTexture,
      color: new THREE.Color('#F2B23A'),
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const dofPoints = new THREE.Points(dofGeometry, dofMaterial);
    scene.add(dofPoints);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const frameRef = { current: 0 };
    let disposed = false;

    const renderFrame = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        // Exponentially damped parallax camera drift
        const targetCamX = pointerTargetRef.current.x * 0.85;
        const targetCamY = -pointerTargetRef.current.y * 0.55;
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          targetCamX,
          3.2,
          delta
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          targetCamY,
          3.2,
          delta
        );
        camera.lookAt(0, 0, 0);

        // Decay language-switch golden shimmer burst
        shimmerPulseRef.current = THREE.MathUtils.damp(
          shimmerPulseRef.current,
          0,
          2.6,
          delta
        );

        const shimmerBoost = shimmerPulseRef.current;
        material.opacity = 0.68 + shimmerBoost * 0.3;
        material.size = 0.34 + shimmerBoost * 0.14;
        dofMaterial.opacity = 0.26 + shimmerBoost * 0.25;

        if (!prefersReduced) {
          const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            const phase = phases[i];
            const spd = speeds[i];
            arr[i3] =
              basePositions[i3] +
              Math.sin(elapsed * spd + phase) * 0.55 +
              shimmerBoost * Math.cos(phase) * 0.45;
            const rise = ((elapsed * spd * 0.38 + phase) % 12) - 6;
            arr[i3 + 1] = rise;
            arr[i3 + 2] =
              basePositions[i3 + 2] + Math.cos(elapsed * spd * 0.7 + phase) * 0.35;
          }
          posAttr.needsUpdate = true;

          const dofAttr = dofGeometry.getAttribute('position') as THREE.BufferAttribute;
          const dofArr = dofAttr.array as Float32Array;
          for (let i = 0; i < dofCount; i++) {
            const i3 = i * 3;
            const phase = dofPhases[i];
            dofArr[i3] = dofBase[i3] + Math.cos(elapsed * 0.24 + phase) * 0.7;
            dofArr[i3 + 1] = dofBase[i3 + 1] + Math.sin(elapsed * 0.3 + phase) * 0.45;
          }
          dofAttr.needsUpdate = true;
        }

        renderer.render(scene, camera);
      }

      if (prefersReduced) {
        return;
      }

      if (isSoftwareGl) {
        afterDrawPaced(renderer, renderFrame, frameRef, 90);
      } else {
        frameRef.current = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameRef.current);
      window.clearTimeout(frameRef.current);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      dofGeometry.dispose();
      dofMaterial.dispose();
      bokehTexture.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    />
  );
}
