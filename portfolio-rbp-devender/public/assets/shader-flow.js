// Reverse-engineered ShaderFlow WebGL background component
export function initShaderFlow(container) {
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.position = 'absolute';
  canvas.style.inset = '0';
  canvas.style.pointerEvents = 'none';
  container.appendChild(canvas);

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance'
  });

  if (!gl) return;

  const vertexShaderSrc = `
    attribute vec2 position;
    void main() {
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  const fragmentShaderSrc = `
    precision highp float;
    uniform vec2 uR;
    uniform float uT;
    uniform vec2 uV;
    uniform float uS;
    uniform float uTw;
    uniform float uDe;
    uniform float uMs;
    uniform float uB;
    uniform int uIt;
    uniform vec3 uColorLow;
    uniform vec3 uColorHigh;
    uniform vec3 uBgColor;
    uniform vec4 uFadeShape;

    float h(vec2 p){
      return sin(p.x + sin(p.y + uT * uV.x)) * sin(p.y * p.x * 0.1 + uT * uV.y);
    }

    float fadeAlpha(float d){
      float t = clamp(1.0 - d, 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }

    void main(){
      vec2 frag = gl_FragCoord.xy / uR;
      vec2 p = frag - 0.5;
      p.x *= uR.x / uR.y;
      p *= uS;

      float ms = uT * uMs * 0.1;
      vec2 d = vec2(sin(ms), cos(ms)) * 0.1;
      float kt = uTw * 0.01;
      float kd = 1.0 / uDe;

      vec2 e = vec2(0.05, 0.0);
      vec2 r = vec2(0.0);
      for(int i = 0; i < 24; i++){
        if(i >= uIt) break;
        float a = h(p);
        float b = h(p + e.xy);
        float c = h(p + e.yx);
        vec2 q = vec2(b - a, c - a) * 20.0;
        p += vec2(-q.y, q.x) * kt + q * kd + d;
        r = q;
      }

      float t = clamp(length(r) * 0.5, 0.0, 1.0);
      vec3 col = mix(uColorLow, uColorHigh, t) * uB;

      vec2 ndc = vec2(frag.x, 1.0 - frag.y);
      float aspect = uR.x / uR.y;
      float dx = ((ndc.x - uFadeShape.x) * aspect) / uFadeShape.z;
      float dy = (ndc.y - uFadeShape.y) / uFadeShape.w;
      float fa = fadeAlpha(sqrt(dx * dx + dy * dy));

      vec3 outColor = mix(uBgColor, col, fa);
      gl_FragColor = vec4(outColor, 1.0);
    }
  `;

  function createShader(gl, type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn('Shader compile failed:', gl.getShaderInfoLog(s));
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  const vs = createShader(gl, gl.VERTEX_SHADER, vertexShaderSrc);
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn('Program link failed:', gl.getProgramInfoLog(prog));
    return;
  }

  gl.useProgram(prog);

  // Full-screen triangle buffer
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(prog, 'position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  // Uniform locations
  const uR = gl.getUniformLocation(prog, 'uR');
  const uT = gl.getUniformLocation(prog, 'uT');
  const uV = gl.getUniformLocation(prog, 'uV');
  const uS = gl.getUniformLocation(prog, 'uS');
  const uTw = gl.getUniformLocation(prog, 'uTw');
  const uDe = gl.getUniformLocation(prog, 'uDe');
  const uMs = gl.getUniformLocation(prog, 'uMs');
  const uB = gl.getUniformLocation(prog, 'uB');
  const uIt = gl.getUniformLocation(prog, 'uIt');
  const uColorLow = gl.getUniformLocation(prog, 'uColorLow');
  const uColorHigh = gl.getUniformLocation(prog, 'uColorHigh');
  const uBgColor = gl.getUniformLocation(prog, 'uBgColor');
  const uFadeShape = gl.getUniformLocation(prog, 'uFadeShape');

  function parseColor(hex) {
    hex = hex.trim();
    if (hex.startsWith('#')) {
      let h = hex.slice(1);
      if (h.length === 3) h = h.split('').map(c => c + c).join('');
      if (h.length === 6) {
        const num = parseInt(h, 16);
        return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
      }
    }
    const m = hex.match(/(\d+(?:\.\d+)?)/g);
    if (m && m.length >= 3) {
      return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
    }
    return [0.04, 0.04, 0.04];
  }

  function getBgColor() {
    const isDark = document.documentElement.classList.contains('dark');
    return isDark ? [0.039, 0.039, 0.039] : [1.0, 1.0, 1.0];
  }

  let width = 0, height = 0;
  function resize() {
    width = container.clientWidth || window.innerWidth;
    height = container.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uR, canvas.width, canvas.height);
  }

  resize();
  window.addEventListener('resize', resize);

  const startTime = performance.now();
  let animId = null;

  function render() {
    const now = performance.now();
    const elapsed = (now - startTime) / 1000;

    gl.useProgram(prog);
    gl.uniform1f(uT, elapsed);
    gl.uniform2f(uV, 0.1, 0.2);
    gl.uniform1f(uS, 6.0);
    gl.uniform1f(uTw, 50.0);
    gl.uniform1f(uDe, 200.0);
    gl.uniform1f(uMs, 2.5);
    gl.uniform1f(uB, 1.0);
    gl.uniform1i(uIt, 14);

    const isDark = document.documentElement.classList.contains('dark');
    if (isDark) {
      gl.uniform3f(uColorLow, 0.18, 0.20, 0.30);
      gl.uniform3f(uColorHigh, 0.55, 0.38, 0.32);
    } else {
      gl.uniform3f(uColorLow, 0.70, 0.75, 0.85);
      gl.uniform3f(uColorHigh, 0.85, 0.70, 0.65);
    }

    const bg = getBgColor();
    gl.uniform3f(uBgColor, bg[0], bg[1], bg[2]);
    gl.uniform4f(uFadeShape, 0.5, 0.0, 1.4, 0.6);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
    animId = requestAnimationFrame(render);
  }

  animId = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', resize);
  };
}
