import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { COPY, Language, Product, PRODUCTS } from '../data/content';
import {
  afterDrawPaced,
  createManagedRenderer,
  createStudioEnvironment,
  detectSoftwareWebGL,
} from './webglUtils';

interface HoneyInspectorCanvasProps {
  lang: Language;
  activeProductId: string;
  onSelectProduct: (productId: string) => void;
  scrollRotation?: number;
}

type CameraPreset = 'atelier' | 'comb' | 'nectar';

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  atelier: { pos: [0.35, 2.35, 6.2], target: [0.1, 1.35, 0] },
  comb: { pos: [3.2, 2.25, 3.3], target: [1.35, 1.25, 0.3] },
  nectar: { pos: [-2.1, 1.8, 3.8], target: [-0.25, 1.25, 0] },
};

// Pre-allocated math helpers outside animation loop (Zero GC)
const _targetColor = new THREE.Color();
const _targetEmissive = new THREE.Color();
const _targetAttenuation = new THREE.Color();
const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();

function createTravertineTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  ctx.fillStyle = '#EAE2D2';
  ctx.fillRect(0, 0, size, size);

  // Subtle horizontal limestone sedimentary bands
  for (let y = 0; y < size; y += 3) {
    const alpha = 0.03 + Math.sin(y * 0.08) * 0.025;
    ctx.fillStyle = y % 6 === 0 ? `rgba(176,156,125,${alpha})` : `rgba(255,252,245,${alpha})`;
    ctx.fillRect(0, y, size, 3);
  }

  // Organic mineral flecks
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const w = 2 + Math.random() * 14;
    const h = 1 + Math.random() * 2.5;
    ctx.fillStyle =
      i % 3 === 0 ? 'rgba(138, 120, 92, 0.14)' : 'rgba(255, 252, 244, 0.22)';
    ctx.fillRect(x, y, w, h);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(colorCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 12, half, half, half);
  grad.addColorStop(0, 'rgba(18, 22, 16, 0.44)');
  grad.addColorStop(0.55, 'rgba(18, 22, 16, 0.16)');
  grad.addColorStop(1, 'rgba(18, 22, 16, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createJarLabelTexture(
  product: Product,
  lang: Language,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Warm cotton paper base
  ctx.fillStyle = '#F7F2E7';
  ctx.fillRect(0, 0, width, height);

  // Subtle paper fibers
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = 'rgba(155, 138, 108, 0.06)';
    ctx.fillRect(Math.random() * width, Math.random() * height, 18, 1);
  }

  // Gold foil double hairline border
  ctx.strokeStyle = '#C98A1A';
  ctx.lineWidth = 5;
  ctx.strokeRect(32, 28, width - 64, height - 56);
  ctx.strokeStyle = 'rgba(201, 138, 26, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 42, width - 92, height - 84);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#18241B';
  ctx.font = '600 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ETHIOPIAN HIGHLAND RESERVE', width / 2, 105);

  ctx.fillStyle = '#0B1F12';
  ctx.font = '700 84px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(lang === 'am' ? 'ጣዝማ  ·  TAZMA' : 'TAZMA  ·  ጣዝማ', width / 2, 210);

  // Thin gold rule
  ctx.fillStyle = '#D4921A';
  ctx.fillRect(width / 2 - 120, 240, 240, 3);

  ctx.fillStyle = '#2B2823';
  ctx.font = '500 38px "Plus Jakarta Sans", "Noto Sans Ethiopic", sans-serif';
  const labelTitle = product.nectarPreset.shortLabel[lang].toUpperCase();
  ctx.fillText(labelTitle, width / 2, 312);

  ctx.fillStyle = '#6A6254';
  ctx.font = '500 24px "IBM Plex Mono", monospace';
  ctx.fillText(
    `${product.elevation}  ·  RAW UNFILTERED  ·  ${product.weight.en.toUpperCase()}`,
    width / 2,
    385
  );

  ctx.fillStyle = '#B56E08';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('COLD-HARVESTED IN THE ETHIOPIAN HIGHLANDS', width / 2, 434);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createHexPrismGeometry(outerRadius: number, innerRadius: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 + Math.PI / 6;
    const x = Math.cos(angle) * outerRadius;
    const y = Math.sin(angle) * outerRadius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 + Math.PI / 6;
    const x = Math.cos(angle) * innerRadius;
    const y = Math.sin(angle) * innerRadius;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  shape.holes.push(hole);

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.024,
    bevelThickness: 0.024,
  });
}

function createHexCoreGeometry(radius: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 + Math.PI / 6;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015,
  });
}

export function HoneyInspectorCanvas({
  lang,
  activeProductId,
  onSelectProduct,
  scrollRotation = 0,
}: HoneyInspectorCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [exploded, setExploded] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('atelier');
  const [dockOpen, setDockOpen] = useState(true);

  const activeProduct =
    PRODUCTS.find((p) => p.id === activeProductId) ?? PRODUCTS[1];
  const t = COPY[lang].inspector;

  // Refs synced into the live Three.js loop without re-mounting the WebGL canvas
  const stateRef = useRef({
    exploded: 0,
    product: activeProduct,
    lang,
    scrollRotation: 0,
    transitionActive: false,
    presetKey: 'atelier' as CameraPreset,
  });

  const labelUpdateRef = useRef<((product: Product, lang: Language) => void) | null>(
    null
  );

  useEffect(() => {
    stateRef.current.exploded = exploded;
  }, [exploded]);

  useEffect(() => {
    stateRef.current.scrollRotation = scrollRotation;
  }, [scrollRotation]);

  useEffect(() => {
    stateRef.current.product = activeProduct;
    stateRef.current.lang = lang;
    labelUpdateRef.current?.(activeProduct, lang);
  }, [activeProduct, lang]);

  const handlePresetClick = (preset: CameraPreset) => {
    setCameraPreset(preset);
    stateRef.current.presetKey = preset;
    stateRef.current.transitionActive = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F3EDE0');
    scene.fog = new THREE.Fog('#F3EDE0', 11, 24);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.atelier.pos);

    const renderer = createManagedRenderer({
      alpha: false,
      shadows: true,
      exposure: 1.12,
      isSoftwareGl,
    });
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Studio environment reflection (PMREM RoomEnvironment)
    const envTexture = createStudioEnvironment(renderer);
    scene.environment = envTexture;

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#FFFBF0', '#C9D2C8', 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF1D6', 2.4);
    keyLight.position.set(4.5, 7.2, 5.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // Warm golden backlight to illuminate translucent honey refraction
    const rimLight = new THREE.DirectionalLight('#F6B83B', 1.85);
    rimLight.position.set(-4.0, 3.8, -4.5);
    scene.add(rimLight);

    // Studio softbox highlights on GPU
    let softboxLeft: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      softboxLeft = new THREE.RectAreaLight('#FFF7E6', 3.0, 3.2, 5.0);
      softboxLeft.position.set(-4.2, 3.0, 3.2);
      softboxLeft.lookAt(0, 1.4, 0);
      scene.add(softboxLeft);
    }

    // OrbitControls (zoom disabled so wheel scrolling smoothly glides down the page)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.atelier.target);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.49;

    const onControlsStart = () => {
      stateRef.current.transitionActive = false;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onControlsEnd = () => {
      renderer.domElement.style.cursor = 'grab';
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);

    // Track disposable geometries/materials/textures
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [envTexture];

    // === MASTER STUDIO GROUP (Bottom-Center Pivot at y = 0) ===
    const showcaseGroup = new THREE.Group();
    scene.add(showcaseGroup);

    // 1. Pale Travertine Stone Plinth Pedestal
    const travertine = createTravertineTexture(maxAnisotropy);
    textures.push(travertine.map, travertine.bumpMap);

    const plinthMat = new THREE.MeshStandardMaterial({
      map: travertine.map,
      bumpMap: travertine.bumpMap,
      bumpScale: 0.015,
      roughness: 0.82,
      metalness: 0.02,
    });
    materials.push(plinthMat);

    const plinthGeo = new THREE.CylinderGeometry(2.55, 2.68, 0.34, 48);
    geometries.push(plinthGeo);
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = 0.17;
    plinthMesh.receiveShadow = true;
    showcaseGroup.add(plinthMesh);

    // Brass inlay ring around plinth edge
    const plinthRingGeo = new THREE.TorusGeometry(2.56, 0.014, 12, 72);
    geometries.push(plinthRingGeo);
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: '#C79438',
      metalness: 0.92,
      roughness: 0.2,
      anisotropy: 0.8,
      clearcoat: 0.3,
    });
    materials.push(brassMat);
    const plinthRing = new THREE.Mesh(plinthRingGeo, brassMat);
    plinthRing.rotation.x = Math.PI / 2;
    plinthRing.position.y = 0.345;
    showcaseGroup.add(plinthRing);

    // 2. Contact Shadow Grounding Plane
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    });
    materials.push(contactMat);
    const contactGeo = new THREE.PlaneGeometry(4.4, 4.4);
    geometries.push(contactGeo);
    const contactPlane = new THREE.Mesh(contactGeo, contactMat);
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.352;
    showcaseGroup.add(contactPlane);

    // === HERO ARTISANAL HONEY JAR ASSEMBLY (Composite Group) ===
    const jarGroup = new THREE.Group();
    jarGroup.position.set(-0.35, 0.35, 0.05);
    showcaseGroup.add(jarGroup);

    // 3. Inner Liquid Honey Core (LatheGeometry with concave meniscus)
    const honeyProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.08),
      new THREE.Vector2(0.76, 0.08),
      new THREE.Vector2(0.84, 0.22),
      new THREE.Vector2(0.86, 1.32),
      new THREE.Vector2(0.76, 1.56),
      new THREE.Vector2(0.55, 1.65),
      new THREE.Vector2(0.0, 1.61),
    ];
    const honeyGeo = new THREE.LatheGeometry(honeyProfile, 48);
    geometries.push(honeyGeo);

    const initialPreset = stateRef.current.product.nectarPreset;
    const honeyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initialPreset.colorHex),
      emissive: new THREE.Color(initialPreset.emissiveHex),
      emissiveIntensity: 0.32,
      roughness: initialPreset.roughness,
      metalness: 0.02,
      transmission: isSoftwareGl ? 0 : 0.42,
      thickness: 1.4,
      ior: 1.49,
      attenuationColor: new THREE.Color(initialPreset.attenuationHex),
      attenuationDistance: 1.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    materials.push(honeyMat);

    const honeyMesh = new THREE.Mesh(honeyGeo, honeyMat);
    honeyMesh.castShadow = true;
    honeyMesh.renderOrder = 1;
    jarGroup.add(honeyMesh);

    // 4. Outer Blown-Glass Apothecary Vessel
    const glassProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.84, 0.0),
      new THREE.Vector2(0.94, 0.16),
      new THREE.Vector2(0.95, 1.38),
      new THREE.Vector2(0.86, 1.68),
      new THREE.Vector2(0.64, 1.84),
      new THREE.Vector2(0.64, 2.08),
      new THREE.Vector2(0.7, 2.13),
      new THREE.Vector2(0.62, 2.15),
    ];
    const glassGeo = new THREE.LatheGeometry(glassProfile, 56);
    geometries.push(glassGeo);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#FFFFFF',
      roughness: 0.04,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.94,
      transparent: true,
      opacity: isSoftwareGl ? 0.28 : 1.0,
      ior: 1.52,
      thickness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      depthWrite: false,
      envMapIntensity: 1.45,
    });
    materials.push(glassMat);

    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.renderOrder = 3;
    jarGroup.add(glassMesh);

    // 5. Embossed Cotton Paper Label (curved cylinder arc on front)
    let activeLabelTex = createJarLabelTexture(
      stateRef.current.product,
      stateRef.current.lang,
      maxAnisotropy
    );
    textures.push(activeLabelTex);

    const labelGeo = new THREE.CylinderGeometry(
      0.962,
      0.962,
      0.86,
      40,
      1,
      true,
      -Math.PI * 0.38,
      Math.PI * 0.76
    );
    geometries.push(labelGeo);

    const labelMat = new THREE.MeshStandardMaterial({
      map: activeLabelTex,
      roughness: 0.78,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    materials.push(labelMat);

    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = 0.84;
    labelMesh.renderOrder = 4;
    jarGroup.add(labelMesh);

    labelUpdateRef.current = (prod, lng) => {
      const nextTex = createJarLabelTexture(prod, lng, maxAnisotropy);
      const oldTex = labelMat.map;
      labelMat.map = nextTex;
      labelMat.needsUpdate = true;
      if (oldTex) oldTex.dispose();
      activeLabelTex = nextTex;
    };

    // 6. Brushed Brass Cap Assembly (Lid + Knurled Neck Ring)
    const capGroup = new THREE.Group();
    capGroup.position.y = 2.02;
    jarGroup.add(capGroup);

    const capProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.71, 0.0),
      new THREE.Vector2(0.73, 0.06),
      new THREE.Vector2(0.73, 0.28),
      new THREE.Vector2(0.66, 0.34),
      new THREE.Vector2(0.0, 0.34),
    ];
    const capGeo = new THREE.LatheGeometry(capProfile, 48);
    geometries.push(capGeo);
    const capMesh = new THREE.Mesh(capGeo, brassMat);
    capMesh.castShadow = true;
    capGroup.add(capMesh);

    const sealRingGeo = new THREE.TorusGeometry(0.72, 0.025, 12, 48);
    geometries.push(sealRingGeo);
    const sealRingMat = new THREE.MeshStandardMaterial({
      color: '#0B1F12',
      roughness: 0.52,
      metalness: 0.15,
    });
    materials.push(sealRingMat);
    const sealRing = new THREE.Mesh(sealRingGeo, sealRingMat);
    sealRing.rotation.x = Math.PI / 2;
    sealRing.position.y = 0.02;
    capGroup.add(sealRing);

    // === 7. SCULPTED 3D TRANSLUCENT HONEYCOMB CELL CLUSTER ===
    const combGroup = new THREE.Group();
    combGroup.position.set(1.28, 1.15, 0.22);
    combGroup.rotation.set(0.18, -0.45, 0.12);
    showcaseGroup.add(combGroup);

    const waxMat = new THREE.MeshPhysicalMaterial({
      color: '#F2B83C',
      emissive: '#A55E06',
      emissiveIntensity: 0.25,
      roughness: 0.26,
      metalness: 0.02,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      transmission: isSoftwareGl ? 0 : 0.28,
      thickness: 0.45,
      ior: 1.44,
    });
    materials.push(waxMat);

    const cellGeo = createHexPrismGeometry(0.28, 0.21, 0.26);
    const coreGeo = createHexCoreGeometry(0.205, 0.18);
    geometries.push(cellGeo, coreGeo);

    const hexRadius = 0.49;
    const hexOffsets: [number, number, number][] = [
      [0, 0, 0],
      [hexRadius, 0, 0.04],
      [-hexRadius, 0, -0.02],
      [hexRadius * 0.5, hexRadius * 0.866, 0.02],
      [-hexRadius * 0.5, hexRadius * 0.866, -0.04],
      [hexRadius * 0.5, -hexRadius * 0.866, 0.03],
      [-hexRadius * 0.5, -hexRadius * 0.866, -0.02],
    ];

    const combCells: THREE.Group[] = [];
    hexOffsets.forEach(([ox, oy, oz], idx) => {
      const cellUnit = new THREE.Group();
      cellUnit.position.set(ox, oy, oz);
      const wall = new THREE.Mesh(cellGeo, waxMat);
      wall.castShadow = true;
      cellUnit.add(wall);

      // Fill alternating cells with glossy translucent liquid nectar
      if (idx !== 2 && idx !== 4) {
        const core = new THREE.Mesh(coreGeo, honeyMat);
        core.position.z = 0.04;
        cellUnit.add(core);
      }

      combGroup.add(cellUnit);
      combCells.push(cellUnit);
    });

    // === 8. HAND-TURNED ETHIOPIAN OLIVE WOOD HONEY DIPPER ===
    const dipperGroup = new THREE.Group();
    dipperGroup.position.set(1.05, 0.54, 0.85);
    dipperGroup.rotation.set(0.2, 0.55, -1.24);
    showcaseGroup.add(dipperGroup);

    const oliveWoodMat = new THREE.MeshStandardMaterial({
      color: '#5B3A1E',
      roughness: 0.58,
      metalness: 0.04,
    });
    materials.push(oliveWoodMat);

    // Grooved honey dipper head + tapered handle via LatheGeometry
    const dipperProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.09, 0.03),
      new THREE.Vector2(0.18, 0.1),
      new THREE.Vector2(0.11, 0.14),
      new THREE.Vector2(0.22, 0.2),
      new THREE.Vector2(0.12, 0.25),
      new THREE.Vector2(0.23, 0.31),
      new THREE.Vector2(0.12, 0.36),
      new THREE.Vector2(0.21, 0.42),
      new THREE.Vector2(0.1, 0.48),
      new THREE.Vector2(0.055, 0.58),
      new THREE.Vector2(0.048, 1.55),
      new THREE.Vector2(0.075, 1.66),
      new THREE.Vector2(0.0, 1.72),
    ];
    const dipperGeo = new THREE.LatheGeometry(dipperProfile, 32);
    geometries.push(dipperGeo);
    const dipperMesh = new THREE.Mesh(dipperGeo, oliveWoodMat);
    dipperMesh.castShadow = true;
    dipperGroup.add(dipperMesh);

    // Glossy honey glaze bead clinging to dipper tip
    const dipperGlazeGeo = new THREE.SphereGeometry(0.115, 24, 24);
    geometries.push(dipperGlazeGeo);
    const dipperGlaze = new THREE.Mesh(dipperGlazeGeo, honeyMat);
    dipperGlaze.scale.set(1.0, 1.32, 1.0);
    dipperGlaze.position.y = -0.02;
    dipperGroup.add(dipperGlaze);

    // === 9. FLOATING LIQUID AMBER NECTAR DROPLETS ===
    const dropProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.12, 0.07),
      new THREE.Vector2(0.14, 0.17),
      new THREE.Vector2(0.08, 0.28),
      new THREE.Vector2(0.02, 0.39),
      new THREE.Vector2(0.0, 0.44),
    ];
    const dropGeo = new THREE.LatheGeometry(dropProfile, 28);
    geometries.push(dropGeo);

    const droplets: { mesh: THREE.Mesh; base: THREE.Vector3; phase: number }[] = [
      { mesh: new THREE.Mesh(dropGeo, honeyMat), base: new THREE.Vector3(1.15, 0.52, 0.42), phase: 0.0 },
      { mesh: new THREE.Mesh(dropGeo, honeyMat), base: new THREE.Vector3(1.75, 1.72, 0.12), phase: 2.1 },
      { mesh: new THREE.Mesh(dropGeo, honeyMat), base: new THREE.Vector3(-1.38, 1.65, 0.35), phase: 4.2 },
    ];
    droplets.forEach((d, idx) => {
      const s = idx === 0 ? 0.95 : 0.72;
      d.mesh.scale.setScalar(s);
      d.mesh.position.copy(d.base);
      d.mesh.castShadow = true;
      showcaseGroup.add(d.mesh);
    });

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
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const frameRef = { current: 0 };
    let disposed = false;
    let currentExplode = 0;

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.06);
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        const st = stateRef.current;

        // Smooth exponential damping for Exploded View
        currentExplode = THREE.MathUtils.damp(currentExplode, st.exploded, 5.5, delta);

        // Apply exploded separations
        capGroup.position.y = 2.02 + currentExplode * 0.95;
        honeyMesh.position.y = currentExplode * 0.32;
        combGroup.position.x = 1.28 + currentExplode * 0.55;
        combGroup.position.y =
          1.15 +
          currentExplode * 0.42 +
          (prefersReduced ? 0 : Math.sin(elapsed * 1.15) * 0.06);
        dipperGroup.position.y = 0.54 + currentExplode * 0.65;
        dipperGroup.position.z = 0.85 + currentExplode * 0.35;

        // Subtle honeycomb cell breathing in exploded mode
        combCells.forEach((cell, i) => {
          const [ox, oy, oz] = hexOffsets[i];
          const spread = 1 + currentExplode * 0.24;
          cell.position.set(ox * spread, oy * spread, oz * spread);
        });

        // Subtle continuous ambient showcase rotation + scroll influence
        if (!prefersReduced) {
          showcaseGroup.rotation.y = THREE.MathUtils.damp(
            showcaseGroup.rotation.y,
            Math.sin(elapsed * 0.28) * 0.16 + st.scrollRotation * 0.75,
            3.5,
            delta
          );

          droplets.forEach((d) => {
            d.mesh.position.y =
              d.base.y +
              currentExplode * 0.28 +
              Math.sin(elapsed * 1.65 + d.phase) * 0.075;
            d.mesh.rotation.y = elapsed * 0.6 + d.phase;
          });
        }

        // Smooth optical color transition when user switches honey varietals
        const preset = st.product.nectarPreset;
        _targetColor.set(preset.colorHex);
        _targetEmissive.set(preset.emissiveHex);
        _targetAttenuation.set(preset.attenuationHex);
        honeyMat.color.lerp(_targetColor, Math.min(1, delta * 5.2));
        honeyMat.emissive.lerp(_targetEmissive, Math.min(1, delta * 5.2));
        honeyMat.attenuationColor.lerp(_targetAttenuation, Math.min(1, delta * 5.2));
        honeyMat.roughness = THREE.MathUtils.damp(
          honeyMat.roughness,
          preset.roughness,
          4.5,
          delta
        );

        // Camera preset transition with smooth damping (cancels on arrival or drag)
        if (st.transitionActive) {
          const goal = CAMERA_PRESETS[st.presetKey];
          _camGoal.set(...goal.pos);
          _lookGoal.set(...goal.target);
          camera.position.lerp(_camGoal, 1 - Math.exp(-5.0 * delta));
          controls.target.lerp(_lookGoal, 1 - Math.exp(-5.0 * delta));
          if (
            camera.position.distanceTo(_camGoal) < 0.03 &&
            controls.target.distanceTo(_lookGoal) < 0.03
          ) {
            st.transitionActive = false;
          }
        }

        controls.update();
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDrawPaced(renderer, tick, frameRef, 85);
      } else {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameRef.current);
      window.clearTimeout(frameRef.current);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      controls.dispose();
      observer.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((tx) => tx.dispose());
      activeLabelTex.dispose();
      if (softboxLeft) scene.remove(softboxLeft);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-[#1A1A17]/10 bg-[#F3EDE0]">
      {/* Dedicated WebGL Mount Container (100% unobstructed center viewport) */}
      <div
        ref={mountRef}
        className="h-[440px] w-full sm:h-[520px] lg:h-[560px]"
        aria-label={t.title}
      />

      {/* Top-Left Minimal Static Specimen Header (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-start justify-between gap-4">
        <div className="rounded-lg bg-[#FAF8F3]/95 px-4 py-2.5 border border-[#1A1A17]/8">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A5A0A]">
            {activeProduct.elevation} · {activeProduct.origin[lang]}
          </p>
          <p className="font-editorial text-lg font-semibold text-[#0B1F12] sm:text-xl">
            {activeProduct.name[lang]}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setExploded(0);
            handlePresetClick('atelier');
          }}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg bg-[#FAF8F3]/95 px-3 py-2 text-xs font-medium text-[#1A1A17] border border-[#1A1A17]/10 transition-colors hover:bg-[#0B1F12] hover:text-[#FAF8F3] whitespace-nowrap shrink-0 cursor-pointer"
          title="Reset 3D View"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{t.views.atelier}</span>
        </button>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion, no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex flex-col items-center px-4">
        <button
          type="button"
          onClick={() => setDockOpen((prev) => !prev)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#0B1F12] px-3.5 py-1.5 text-xs font-medium text-[#FAF8F3] transition-colors hover:bg-[#183823] whitespace-nowrap cursor-pointer"
        >
          {dockOpen ? (
            <>
              <ChevronDown className="h-3.5 w-3.5 text-[#E59A18]" />
              <span>{t.controlsHide}</span>
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5 text-[#E59A18]" />
              <span>{t.controlsShow}</span>
            </>
          )}
        </button>

        <div
          className={`pointer-events-auto w-full max-w-[900px] rounded-xl border border-[#1A1A17]/12 bg-[#FAF8F3]/95 px-4 py-3 shadow-lg transition-all duration-300 ${
            dockOpen
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-6 opacity-0 h-0 overflow-hidden py-0 border-0'
          }`}
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Harvest Nectar Finish Swatches */}
            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 md:pb-0">
              <span className="text-[11px] font-medium tracking-wider uppercase text-[#57534A] whitespace-nowrap shrink-0">
                {t.varietalLabel}
              </span>
              <div className="flex items-center gap-1.5">
                {PRODUCTS.map((p) => {
                  const selected = p.id === activeProduct.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelectProduct(p.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-[#0B1F12] text-[#FAF8F3]'
                          : 'bg-[#EDE6D6] text-[#1A1A17] hover:bg-[#E2D8C2]'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: p.nectarPreset.swatchHex }}
                      />
                      <span>{p.nectarPreset.shortLabel[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Exploded View Slider */}
            <div className="flex items-center gap-2.5 shrink-0">
              <label
                htmlFor="tazma-explode-slider"
                className="text-[11px] font-medium tracking-wider uppercase text-[#57534A] whitespace-nowrap"
              >
                {t.explodedLabel}
              </label>
              <input
                id="tazma-explode-slider"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={exploded}
                onChange={(e) => setExploded(parseFloat(e.target.value))}
                className="h-1.5 w-24 accent-[#C47B0A] cursor-pointer"
              />
            </div>

            {/* Camera Angle Presets */}
            <div className="flex items-center gap-1 rounded-lg bg-[#EDE6D6] p-1 shrink-0">
              {(['atelier', 'comb', 'nectar'] as CameraPreset[]).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    cameraPreset === preset
                      ? 'bg-[#FAF8F3] text-[#0B1F12] shadow-xs'
                      : 'text-[#57534A] hover:text-[#0B1F12]'
                  }`}
                >
                  {t.views[preset]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
