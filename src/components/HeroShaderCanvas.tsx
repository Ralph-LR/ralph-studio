import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vWorldNormal;

  // Compact 3D simplex-inspired organic wave field
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float waveHeight(vec2 p, float t) {
    float n1 = snoise(vec3(p * 0.42 + uPointer * 0.18, t * 0.16));
    float n2 = snoise(vec3(p * 0.85 - vec2(t * 0.08, -t * 0.06), t * 0.11));
    float ridge = sin(p.x * 0.75 + t * 0.35) * cos(p.y * 0.6 - t * 0.25) * 0.35;
    return n1 * 0.72 + n2 * 0.34 + ridge;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float h = waveHeight(pos.xy, uTime);
    pos.z += h * 0.95;

    // Finite-difference normal for silk-like specular shading
    float eps = 0.08;
    float hx = waveHeight(pos.xy + vec2(eps, 0.0), uTime);
    float hy = waveHeight(pos.xy + vec2(0.0, eps), uTime);
    vec3 n = normalize(vec3((h - hx) / eps, (h - hy) / eps, 1.25));

    vElevation = h;
    vWorldNormal = normalize(normalMatrix * n);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vWorldNormal;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    // Palette: Deep midnight blue #070913, Electric Indigo #4F46E5, Warm Amber-Orange #F59E0B / #EA580C
    vec3 colObsidian = vec3(0.027, 0.035, 0.075);
    vec3 colDeepBlue = vec3(0.068, 0.095, 0.225);
    vec3 colIndigo   = vec3(0.310, 0.275, 0.898);
    vec3 colAmber    = vec3(0.945, 0.560, 0.085);
    vec3 colEmber    = vec3(0.915, 0.345, 0.055);

    vec2 uv = vUv;
    float elev = clamp(vElevation * 0.52 + 0.5, 0.0, 1.0);

    // Flowing organic color fields
    float indigoWave = smoothstep(0.18, 0.82, elev + sin(uv.x * 3.1 + uTime * 0.22) * 0.16);
    vec2 amberCenter = vec2(
      0.74 + sin(uTime * 0.19) * 0.11 + uPointer.x * 0.08,
      0.62 + cos(uTime * 0.15) * 0.10 + uPointer.y * 0.06
    );
    float amberField = exp(-distance(uv, amberCenter) * 2.75);
    float emberCrest = smoothstep(0.58, 0.96, elev) * (0.45 + 0.55 * amberField);

    // Secondary soft indigo aura on left flank
    vec2 indigoCenter = vec2(
      0.22 + cos(uTime * 0.14) * 0.09 - uPointer.x * 0.06,
      0.42 + sin(uTime * 0.17) * 0.08
    );
    float indigoHalo = exp(-distance(uv, indigoCenter) * 2.45);

    vec3 color = mix(colObsidian, colDeepBlue, smoothstep(0.05, 0.75, elev));
    color = mix(color, colIndigo, clamp(indigoWave * 0.58 + indigoHalo * 0.44, 0.0, 0.86));
    color = mix(color, colEmber, clamp(amberField * 0.68, 0.0, 0.72));
    color = mix(color, colAmber, clamp(emberCrest * 0.78, 0.0, 0.76));

    // Specular silk highlight from warm directional light + cool rim
    vec3 lightDirWarm = normalize(vec3(0.55, 0.45, 0.72));
    vec3 lightDirCool = normalize(vec3(-0.65, 0.25, 0.65));
    float specWarm = pow(max(dot(vWorldNormal, lightDirWarm), 0.0), 10.0);
    float specCool = pow(max(dot(vWorldNormal, lightDirCool), 0.0), 8.0);

    color += colAmber * specWarm * 0.22;
    color += colIndigo * specCool * 0.20;

    // Seamless blend into #070913 at bottom and outer edges
    float bottomFade = smoothstep(0.0, 0.32, uv.y);
    float topFade = smoothstep(1.0, 0.86, uv.y);
    float edgeVignette = smoothstep(0.95, 0.22, distance(uv, vec2(0.52, 0.54)));
    color = mix(colObsidian, color, clamp(bottomFade * (0.65 + 0.35 * topFade) * (0.55 + 0.45 * edgeVignette), 0.0, 1.0));

    // Subtle analog film grain
    float grain = (hash(gl_FragCoord.xy + fract(uTime * 0.15) * 100.0) - 0.5) * 0.036;
    color += grain;

    gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
  }
`;

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeroShaderCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x070913, 1);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, -0.35, 4.25);
    camera.lookAt(0, 0, 0);

    const geometry = new THREE.PlaneGeometry(11.5, 7.6, 84, 84);
    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 1.4 },
        uPointer: { value: pointerCurrent },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.34;
    mesh.rotation.z = 0.08;
    mesh.position.y = 0.25;
    scene.add(mesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerTarget.set(nx, ny);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let disposed = false;
    let frameId = 0;
    let timeoutId = 0;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext();
      if (gl instanceof WebGL2RenderingContext) {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            timeoutId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            timeoutId = window.setTimeout(cb, 80);
          }
        };
        timeoutId = window.setTimeout(poll, 5);
      } else {
        timeoutId = window.setTimeout(cb, 90);
      }
    }

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!prefersReducedMotion) {
        material.uniforms.uTime.value += dt * 0.62;
      }

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 3.2, dt);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 3.2, dt);

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timeoutId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#070913]"
      style={{
        backgroundImage:
          'radial-gradient(62% 54% at 24% 38%, rgba(79,70,229,0.42), transparent 72%), radial-gradient(48% 48% at 78% 42%, rgba(234,88,12,0.34), transparent 70%), linear-gradient(180deg, #070913 0%, #090D1D 55%, #070913 100%)',
      }}
    >
      <div ref={containerRef} className="h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070913] via-[#070913]/75 to-transparent" />
    </div>
  );
}
