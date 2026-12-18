let cachedSupport = null;

export function detectWebGL() {
  if (cachedSupport) return cachedSupport;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, version: 0, renderer: '', isSoftwareRenderer: false };
  }

  const canvas = document.createElement('canvas');
  let gl = null;
  let version = 0;

  try {
    gl = canvas.getContext('webgl2', { powerPreference: 'high-performance' });
    if (gl) {
      version = 2;
    } else {
      gl =
        canvas.getContext('webgl', { powerPreference: 'high-performance' }) ||
        canvas.getContext('experimental-webgl');
      if (gl) version = 1;
    }
  } catch {
    gl = null;
  }

  if (!gl) {
    cachedSupport = {
      supported: false,
      version: 0,
      renderer: '',
      isSoftwareRenderer: false,
    };
    return cachedSupport;
  }

  let renderer = '';
  try {
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
    }
  } catch {
    renderer = '';
  }

  const isSoftwareRenderer = /swiftshader|llvmpipe|software|microsoft basic render/i.test(renderer);

  // Release temporary context cleanly
  try {
    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) loseExt.loseContext();
  } catch {
    // ignore
  }

  cachedSupport = {
    supported: true,
    version,
    renderer,
    isSoftwareRenderer,
  };
  return cachedSupport;
}
