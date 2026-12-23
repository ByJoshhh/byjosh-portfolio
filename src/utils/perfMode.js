/**
 * Automatic Performance Tier Detection (GPU vs Low-End CPU / Software Renderer / Mobile).
 * Preserves 100% of visual design, colors, pixel erosion, mountains, and animations
 * while eliminating software-rasterizer & low-end CPU bottlenecks.
 */

let cachedTier = null;

function detectSoftwareOrWeakGPU() {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (!gl) return true;

    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '').toLowerCase();
      if (
        renderer.includes('swiftshader') ||
        renderer.includes('llvmpipe') ||
        renderer.includes('softpipe') ||
        renderer.includes('software') ||
        renderer.includes('microsoft basic render') ||
        renderer.includes('gdi generic') ||
        renderer.includes('intel(r) hd graphics') ||
        renderer.includes('intel(r) uhd graphics 6')
      ) {
        return true;
      }
    }
    return false;
  } catch {
    return true;
  }
}

export function initPerfMode() {
  const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 940;
  const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
  const lowMem = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const weakOrSoftwareGpu = detectSoftwareOrWeakGPU();

  cachedTier = (weakOrSoftwareGpu || isTouch || lowCores || lowMem || saveData) ? 'lite' : 'full';
  document.documentElement.dataset.perf = cachedTier;
  return cachedTier;
}

export function isLitePerf() {
  if (!cachedTier) initPerfMode();
  return cachedTier === 'lite';
}
