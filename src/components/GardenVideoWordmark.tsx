import React, { useEffect, useRef, useState } from 'react';

interface GardenVideoWordmarkProps {
  text: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

/**
 * Tightly crops the 1080x1080 Type Garden scatter loops to the active "NUR AFIFAH" floral
 * artwork and blooming/scattering corridor, removing each theme's solid background per pixel
 * in WebGL with exact color unmixing and adaptive edge sharpening:
 * - Light mode: /garden-nur-afifah-scatter-light.mp4 (charcoal ink, crimson roses, cobalt vines)
 * - Dark mode:  /garden-nur-afifah-scatter-dark.mp4  (warm ivory ink, blush-pink roses, mint-sage vines)
 * Zero box, zero buttons, zero duplicate name text, and zero frame flicker.
 */
const CROP_U_MIN = 0.032;
const CROP_U_MAX = 0.952;
const CROP_V_MIN = 0.305;
const CROP_V_MAX = 0.695;
const CROP_ASPECT = (CROP_U_MAX - CROP_U_MIN) / (CROP_V_MAX - CROP_V_MIN);

const VERTEX_SHADER_SRC = `
attribute vec2 a_pos;
attribute vec2 a_uv;
varying vec2 v_uv;

void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
  v_uv = a_uv;
}
`;

const FRAGMENT_SHADER_SRC = `
precision highp float;

uniform sampler2D u_tex;
uniform vec2 u_texel;
uniform float u_darkVideo;
varying vec2 v_uv;

void main() {
  // Sample exact solid background color dynamically from the top-left corner of the current frame
  vec3 bg = texture2D(u_tex, vec2(0.02, 0.02)).rgb;

  // 8-neighbor micro-unsharp mask removes H.264 4:2:0 softness on thin serif stems & rose spirals
  vec3 c0 = texture2D(u_tex, v_uv).rgb;
  vec3 cN = texture2D(u_tex, v_uv + vec2(0.0, -u_texel.y)).rgb;
  vec3 cS = texture2D(u_tex, v_uv + vec2(0.0,  u_texel.y)).rgb;
  vec3 cE = texture2D(u_tex, v_uv + vec2( u_texel.x, 0.0)).rgb;
  vec3 cW = texture2D(u_tex, v_uv + vec2(-u_texel.x, 0.0)).rgb;
  vec3 cNE = texture2D(u_tex, v_uv + vec2( u_texel.x, -u_texel.y)).rgb;
  vec3 cNW = texture2D(u_tex, v_uv + vec2(-u_texel.x, -u_texel.y)).rgb;
  vec3 cSE = texture2D(u_tex, v_uv + vec2( u_texel.x,  u_texel.y)).rgb;
  vec3 cSW = texture2D(u_tex, v_uv + vec2(-u_texel.x,  u_texel.y)).rgb;

  vec3 blur = (cN + cS + cE + cW) * 0.16 + (cNE + cNW + cSE + cSW) * 0.09;
  vec3 sharp = clamp(c0 + (c0 - blur) * 0.85, 0.0, 1.0);

  if (u_darkVideo < 0.5) {
    // LIGHT MODE VIDEO: blush-pink bg (#FADDE0) -> foreground drops below bg
    vec3 drop = max(bg - sharp, vec3(0.0));
    float maxDrop = max(drop.r, max(drop.g, drop.b));

    float cov = clamp((maxDrop - 0.05) / 0.66, 0.0, 1.0);
    if (cov <= 0.002) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float unmixA = max(cov, 0.08);
    vec3 fg = clamp((sharp - (1.0 - cov) * bg) / unmixA, 0.0, 1.0);
    float alpha = smoothstep(0.035, 0.88, cov);

    float maxC = max(fg.r, max(fg.g, fg.b));
    float minC = min(fg.r, min(fg.g, fg.b));
    float chroma = maxC - minC;
    float luma = dot(fg, vec3(0.299, 0.587, 0.114));

    float isNeutralInk = (1.0 - smoothstep(0.11, 0.26, chroma)) * (1.0 - smoothstep(0.24, 0.48, luma));
    float isRedBloom = smoothstep(0.2, 0.42, fg.r - max(fg.g, fg.b));
    float isBlueVine = smoothstep(0.1, 0.28, fg.b - fg.r);

    vec3 outColor = fg;
    outColor = mix(outColor, vec3(0.09, 0.11, 0.10), isNeutralInk * 0.78);
    outColor = mix(outColor, clamp(fg * vec3(1.06, 0.92, 0.94), 0.0, 1.0), isRedBloom * 0.45);
    outColor = mix(outColor, clamp(fg * vec3(0.92, 0.96, 1.08), 0.0, 1.0), isBlueVine * 0.45);

    gl_FragColor = vec4(outColor * alpha, alpha);
  } else {
    // DARK MODE VIDEO: deep forest-green bg (#183E2A) -> foreground rises brightly above bg
    // (pure ivory letters & butterfly, pastel blush-pink roses, fresh mint-sage vines)
    vec3 rise = max(sharp - bg, vec3(0.0));
    float maxRise = max(rise.r, max(rise.g, rise.b));

    // Mint-sage leaves peak around +0.52 above forest-green bg; blush roses & white ink peak around +0.85
    float isLeafHue = smoothstep(0.02, 0.14, rise.g - rise.r);
    float refSpan = mix(0.75, 0.49, isLeafHue);

    float cov = clamp((maxRise - 0.045) / refSpan, 0.0, 1.0);
    if (cov <= 0.002) {
      gl_FragColor = vec4(0.0);
      return;
    }

    // Exact un-premultiply of forest-green edge spill -> ZERO green halo around white text & pink roses
    float unmixA = max(cov, 0.08);
    vec3 fg = clamp((sharp - (1.0 - cov) * bg) / unmixA, 0.0, 1.0);
    float alpha = smoothstep(0.035, 0.88, cov);

    // Subtle crisp tonal polish keeping the user's authentic pastel-pink + mint + warm-ivory palette intact
    float maxC = max(fg.r, max(fg.g, fg.b));
    float minC = min(fg.r, min(fg.g, fg.b));
    float chroma = maxC - minC;
    float luma = dot(fg, vec3(0.299, 0.587, 0.114));
    float isIvoryInk = (1.0 - smoothstep(0.10, 0.24, chroma)) * smoothstep(0.65, 0.88, luma);

    vec3 outColor = mix(fg, vec3(0.965, 0.955, 0.935), isIvoryInk * 0.55);
    gl_FragColor = vec4(outColor * alpha, alpha);
  }
}
`;

function getEffectiveDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content') ?? 'light dark';
  if (content === 'dark') return true;
  if (content === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const GardenVideoWordmark: React.FC<GardenVideoWordmarkProps> = ({ text, headingRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lightVideoRef = useRef<HTMLVideoElement | null>(null);
  const darkVideoRef = useRef<HTMLVideoElement | null>(null);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => getEffectiveDarkMode());

  // Track effective theme state so inactive video pauses and active video streams cleanly
  useEffect(() => {
    const syncTheme = () => setIsDark(getEffectiveDarkMode());
    const observer = new MutationObserver(syncTheme);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) observer.observe(meta, { attributes: true, attributeFilter: ['content'] });

    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    mql.addEventListener('change', syncTheme);

    return () => {
      observer.disconnect();
      mql.removeEventListener('change', syncTheme);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const lightVideo = lightVideoRef.current;
    const darkVideo = darkVideoRef.current;
    if (!canvas || !lightVideo || !darkVideo) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let rafId = 0;
    let drawnOnce = false;
    let lastRenderedTime = -1;
    let lastRenderedDark: boolean | null = null;
    let lastRenderedWidth = 0;

    // preserveDrawingBuffer: true eliminates blank frames between 30fps video updates on 60/120Hz displays
    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });

    let glProgram: WebGLProgram | null = null;
    let glTexture: WebGLTexture | null = null;
    let uTexelLoc: WebGLUniformLocation | null = null;
    let uDarkVideoLoc: WebGLUniformLocation | null = null;

    let ctx2d: CanvasRenderingContext2D | null = null;
    let offscreenCanvas: HTMLCanvasElement | null = null;
    let offscreenCtx: CanvasRenderingContext2D | null = null;

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
      if (vs && fs) {
        glProgram = gl.createProgram();
        if (glProgram) {
          gl.attachShader(glProgram, vs);
          gl.attachShader(glProgram, fs);
          gl.linkProgram(glProgram);
          if (!gl.getProgramParameter(glProgram, gl.LINK_STATUS)) {
            gl.deleteProgram(glProgram);
            glProgram = null;
          }
        }
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }

      if (glProgram) {
        gl.useProgram(glProgram);

        const vertices = new Float32Array([
          -1, -1, CROP_U_MIN, CROP_V_MAX,
           1, -1, CROP_U_MAX, CROP_V_MAX,
          -1,  1, CROP_U_MIN, CROP_V_MIN,
           1,  1, CROP_U_MAX, CROP_V_MIN,
        ]);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

        const posLoc = gl.getAttribLocation(glProgram, 'a_pos');
        const uvLoc = gl.getAttribLocation(glProgram, 'a_uv');
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 16, 0);
        gl.enableVertexAttribArray(uvLoc);
        gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 16, 8);

        glTexture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, glTexture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        uTexelLoc = gl.getUniformLocation(glProgram, 'u_texel');
        uDarkVideoLoc = gl.getUniformLocation(glProgram, 'u_darkVideo');
        gl.clearColor(0, 0, 0, 0);
      }
    }

    if (!glProgram) {
      ctx2d = canvas.getContext('2d', { willReadFrequently: true });
      offscreenCanvas = document.createElement('canvas');
      offscreenCtx = offscreenCanvas.getContext('2d', { willReadFrequently: true });
    }

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const targetW = Math.max(1280, Math.round(rect.width * dpr));
      const targetH = Math.max(520, Math.round(targetW / CROP_ASPECT));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      return { targetW, targetH };
    };

    const ensureActiveVideoPlaying = (darkMode: boolean) => {
      const active = darkMode ? darkVideo : lightVideo;
      const inactive = darkMode ? lightVideo : darkVideo;

      if (!inactive.paused) {
        inactive.pause();
      }
      if (prefersReduced) {
        if (active.readyState >= 2 && Math.abs(active.currentTime - 2.6) > 0.25) {
          active.currentTime = 2.6;
        }
        active.pause();
        return;
      }
      if (active.paused) {
        const p = active.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    };

    const renderCurrentVideoFrame = (force = false) => {
      if (disposed) return;

      const darkMode = getEffectiveDarkMode();
      ensureActiveVideoPlaying(darkMode);

      const video = darkMode ? darkVideo : lightVideo;
      if (video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) {
        return;
      }

      const { targetW, targetH } = syncCanvasSize();
      const curTime = video.currentTime;

      if (
        !force &&
        drawnOnce &&
        curTime === lastRenderedTime &&
        darkMode === lastRenderedDark &&
        targetW === lastRenderedWidth
      ) {
        return;
      }

      lastRenderedTime = curTime;
      lastRenderedDark = darkMode;
      lastRenderedWidth = targetW;

      if (gl && glProgram && glTexture) {
        gl.viewport(0, 0, targetW, targetH);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(glProgram);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, glTexture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);

        if (uTexelLoc) {
          gl.uniform2f(uTexelLoc, 1 / video.videoWidth, 1 / video.videoHeight);
        }
        if (uDarkVideoLoc) {
          gl.uniform1f(uDarkVideoLoc, darkMode ? 1.0 : 0.0);
        }

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (ctx2d && offscreenCanvas && offscreenCtx) {
        const vw = video.videoWidth;
        const vh = video.videoHeight;
        const sx = Math.round(vw * CROP_U_MIN);
        const sy = Math.round(vh * CROP_V_MIN);
        const sw = Math.round(vw * (CROP_U_MAX - CROP_U_MIN));
        const sh = Math.round(vh * (CROP_V_MAX - CROP_V_MIN));

        const workW = Math.min(targetW, sw);
        const workH = Math.min(targetH, sh);
        if (offscreenCanvas.width !== workW || offscreenCanvas.height !== workH) {
          offscreenCanvas.width = workW;
          offscreenCanvas.height = workH;
        }
        offscreenCtx.drawImage(video, sx, sy, sw, sh, 0, 0, workW, workH);
        const imgData = offscreenCtx.getImageData(0, 0, workW, workH);
        const d = imgData.data;
        const bgR = d[0];
        const bgG = d[1];
        const bgB = d[2];

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          let cov = 0;
          if (!darkMode) {
            const maxDrop = Math.max(bgR - r, bgG - g, bgB - b) / 255;
            cov = Math.max(0, Math.min(1, (maxDrop - 0.05) / 0.66));
          } else {
            const rr = (r - bgR) / 255;
            const rg = (g - bgG) / 255;
            const rb = (b - bgB) / 255;
            const maxRise = Math.max(rr, rg, rb);
            const span = rg > rr + 0.06 ? 0.5 : 0.75;
            cov = Math.max(0, Math.min(1, (maxRise - 0.045) / span));
          }
          if (cov <= 0.005) {
            d[i + 3] = 0;
            continue;
          }
          const unmixA = Math.max(cov, 0.12);
          d[i] = Math.max(0, Math.min(255, (r - (1 - cov) * bgR) / unmixA));
          d[i + 1] = Math.max(0, Math.min(255, (g - (1 - cov) * bgG) / unmixA));
          d[i + 2] = Math.max(0, Math.min(255, (b - (1 - cov) * bgB) / unmixA));
          d[i + 3] = Math.round(Math.min(1, cov * 1.08) * 255);
        }
        offscreenCtx.putImageData(imgData, 0, 0);
        ctx2d.clearRect(0, 0, targetW, targetH);
        ctx2d.imageSmoothingEnabled = true;
        ctx2d.imageSmoothingQuality = 'high';
        ctx2d.drawImage(offscreenCanvas, 0, 0, targetW, targetH);
      }

      if (!drawnOnce) {
        drawnOnce = true;
        setHasFirstFrame(true);
      }
    };

    const tickLoop = () => {
      if (disposed || prefersReduced) return;
      renderCurrentVideoFrame(false);
      rafId = window.requestAnimationFrame(tickLoop);
    };

    const onForceRedraw = () => renderCurrentVideoFrame(true);

    for (const v of [lightVideo, darkVideo]) {
      v.addEventListener('loadeddata', onForceRedraw);
      v.addEventListener('canplay', onForceRedraw);
      v.addEventListener('playing', onForceRedraw);
      v.addEventListener('seeked', onForceRedraw);
    }

    renderCurrentVideoFrame(true);
    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(tickLoop);
    }

    const observer = new MutationObserver(() => {
      renderCurrentVideoFrame(true);
    });
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) observer.observe(meta, { attributes: true, attributeFilter: ['content'] });

    const onResize = () => renderCurrentVideoFrame(true);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      for (const v of [lightVideo, darkVideo]) {
        v.removeEventListener('loadeddata', onForceRedraw);
        v.removeEventListener('canplay', onForceRedraw);
        v.removeEventListener('playing', onForceRedraw);
        v.removeEventListener('seeked', onForceRedraw);
      }
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      if (gl && glTexture) gl.deleteTexture(glTexture);
      if (gl && glProgram) gl.deleteProgram(glProgram);
    };
  }, []);

  return (
    <div className="garden-wordmark-stage">
      {/* Real accessible semantic heading + View Transition anchor */}
      <h1
        ref={headingRef}
        tabIndex={-1}
        className={`welcome-title wordmark-transition garden-wordmark-fallback ${
          hasFirstFrame ? 'is-visually-replaced' : ''
        }`}
      >
        {text}
      </h1>

      {/* Light-mode source video (active in Light mode: crimson roses, cobalt vines, black ink) */}
      <video
        ref={lightVideoRef}
        src="/garden-nur-afifah-scatter-light.mp4"
        className="garden-wordmark-source"
        autoPlay={!isDark}
        loop
        muted
        playsInline
        preload={isDark ? 'metadata' : 'auto'}
        aria-hidden="true"
      />

      {/* Dark-mode source video (active in Dark mode: pastel blush roses, mint vines, ivory ink) */}
      <video
        ref={darkVideoRef}
        src="/garden-nur-afifah-scatter-dark.mp4"
        className="garden-wordmark-source"
        autoPlay={isDark}
        loop
        muted
        playsInline
        preload={isDark ? 'auto' : 'metadata'}
        aria-hidden="true"
      />

      {/* Transparent, box-free, WebGL-sharpened animated botanical name */}
      <canvas
        ref={canvasRef}
        className={`garden-wordmark-canvas ${hasFirstFrame ? 'is-ready' : ''}`}
        aria-hidden="true"
      />
    </div>
  );
};
