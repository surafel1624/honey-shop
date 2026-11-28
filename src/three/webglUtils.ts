import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let cachedSoftwareGl: boolean | null = null;

/**
 * Probes the WebGL2 renderer string once to detect software rasterizers
 * (SwiftShader, llvmpipe, WARP) and immediately frees the probe context.
 */
export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;

  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export function createManagedRenderer(options: {
  alpha?: boolean;
  shadows?: boolean;
  exposure?: number;
  isSoftwareGl: boolean;
}): THREE.WebGLRenderer {
  const { alpha = false, shadows = false, exposure = 1.12, isSoftwareGl } = options;

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha,
    powerPreference: 'high-performance',
  });

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));

  if (shadows && !isSoftwareGl) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  } else {
    renderer.shadowMap.enabled = false;
  }

  return renderer;
}

export function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const env = new RoomEnvironment();
  const target = pmremGenerator.fromScene(env, 0.04);
  env.dispose();
  pmremGenerator.dispose();
  return target.texture;
}

/**
 * Software-WebGL-safe frame pacing using WebGL2 fenceSync so the CPU rasterizer
 * finishes before scheduling the next animation tick.
 */
export function afterDrawPaced(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  timerRef: { current: number },
  pauseMs = 80
): void {
  const gl = renderer.getContext() as WebGL2RenderingContext | null;
  if (!gl || typeof gl.fenceSync !== 'function') {
    timerRef.current = window.setTimeout(cb, pauseMs);
    return;
  }

  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();

  const poll = () => {
    const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
    if (state === gl.UNSIGNALED) {
      timerRef.current = window.setTimeout(poll, 5);
    } else {
      if (sync) gl.deleteSync(sync);
      timerRef.current = window.setTimeout(cb, pauseMs);
    }
  };

  timerRef.current = window.setTimeout(poll, 5);
}
