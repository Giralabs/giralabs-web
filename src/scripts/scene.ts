import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { registerLoader, onEnter, reducedMotion } from './state';

/* ==========================================================================
   A dreamy apricot room, flooded with still water, and the Giralabs glass
   capsule floating in it. Everything is built in code: no models, no HDRIs.
   ========================================================================== */

const PALETTE = {
  wall: '#f2d2c3',
  wallShade: '#e8bfae',
  stairs: '#f7dccd',
  rock: '#cbb6a6',
  hills: '#c7a7d8',
  hills2: '#dcb6d6',
  skyTop: '#a9b8ee',
  skyMid: '#d9c8ef',
  skyHorizon: '#fbdcc8',
  water: '#cdb6d6',
  deep: '#b49dc4',
  fog: '#efcfc2',
  ink: '#1c1815',
  bg: '#efe5df',
};

const NOISE_GLSL = /* glsl */ `
  float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
  float vnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    float a = hash(i), b = hash(i+vec2(1.,0.)), c = hash(i+vec2(0.,1.)), d = hash(i+vec2(1.,1.));
    vec2 u = f*f*(3.-2.*f);
    return mix(a,b,u.x) + (c-a)*u.y*(1.-u.x) + (d-b)*u.x*u.y;
  }
  float fbm(vec2 p){ float v = 0., a = .5; for(int i=0;i<4;i++){ v += a*vnoise(p); p *= 2.03; a *= .5; } return v; }
`;

// Deterministic JS noise for vertex displacement
function n3(x: number, y: number, z: number) {
  return (
    Math.sin(x * 1.7 + y * 2.3) * 0.5 +
    Math.sin(y * 3.1 + z * 1.3) * 0.3 +
    Math.sin(z * 2.7 + x * 3.7) * 0.2
  );
}

function plasterTexture(size = 512) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const img = g.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = 236 + Math.random() * 19;
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // soft blotches
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 20 + Math.random() * 90;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(${Math.random() > 0.35 ? '255,255,255' : '225,205,195'},0.07)`);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function archHole(cx: number, width: number, bottom: number, springLine: number) {
  const r = width / 2;
  const p = new THREE.Path();
  p.moveTo(cx - r, bottom);
  p.lineTo(cx + r, bottom);
  p.lineTo(cx + r, springLine);
  p.absarc(cx, springLine, r, 0, Math.PI, false);
  p.lineTo(cx - r, bottom);
  return p;
}

function rectHole(x0: number, y0: number, x1: number, y1: number) {
  const p = new THREE.Path();
  p.moveTo(x0, y0);
  p.lineTo(x1, y0);
  p.lineTo(x1, y1);
  p.lineTo(x0, y1);
  p.lineTo(x0, y0);
  return p;
}

function wallShape(x0: number, x1: number, y0: number, y1: number, holes: THREE.Path[]) {
  const s = new THREE.Shape();
  s.moveTo(x0, y0);
  s.lineTo(x1, y0);
  s.lineTo(x1, y1);
  s.lineTo(x0, y1);
  s.lineTo(x0, y0);
  s.holes.push(...holes);
  return s;
}

/* -------------------------------------------------------------------------- */

export interface SceneOptions {
  canvas: HTMLCanvasElement;
  line1: string;
  line2: string;
}

export function createScene({ canvas, line1, line2 }: SceneOptions) {
  let progress = 0;
  const isMobile = matchMedia('(max-width: 760px)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch {
    document.documentElement.classList.add('no-webgl');
    return null;
  }
  // Starting resolution. The loop lowers it if the machine cannot keep up.
  const maxDpr = Math.min(window.devicePixelRatio, 1.5);
  let dpr = maxDpr;
  renderer.setPixelRatio(dpr);
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.02;
  // The glass refracts a copy of the scene; half the pixels look the same in it
  renderer.transmissionResolutionScale = 0.5;
  renderer.shadowMap.enabled = true;
  // Only the capsule moves, so the loop refreshes the shadows now and then
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(PALETTE.fog, 16, 58);

  const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 200);
  const camBase = new THREE.Vector3(0.1, 1.7, 10.5);
  const camTarget = new THREE.Vector3(0.35, 1.5, 0);
  camera.position.copy(camBase);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  /* ---------------- Sky ---------------- */
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(120, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: new THREE.Color(PALETTE.skyTop) },
        mid: { value: new THREE.Color(PALETTE.skyMid) },
        horizon: { value: new THREE.Color(PALETTE.skyHorizon) },
      },
      vertexShader: /* glsl */ `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: /* glsl */ `
        uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; varying vec3 vP;
        void main(){
          float h = clamp(vP.y, -0.2, 1.0);
          vec3 c = mix(horizon, mid, smoothstep(0.0, 0.18, h));
          c = mix(c, top, smoothstep(0.15, 0.6, h));
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  );
  scene.add(sky);

  /* ---------------- Lights ---------------- */
  scene.add(new THREE.HemisphereLight('#fff3ea', '#cfa9bf', 0.95));
  const sun = new THREE.DirectionalLight('#fff1e2', 3.1);
  sun.position.set(10, 9, 3);
  sun.target.position.set(0, 0, -1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -12;
  sun.shadow.camera.right = 12;
  sun.shadow.camera.top = 12;
  sun.shadow.camera.bottom = -6;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 40;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 6;
  scene.add(sun, sun.target);

  /* ---------------- Architecture ---------------- */
  const plaster = plasterTexture();
  plaster.repeat.set(0.22, 0.22);
  const wallMat = new THREE.MeshStandardMaterial({ color: PALETTE.wall, map: plaster, roughness: 0.96, metalness: 0 });
  const wallMatShade = new THREE.MeshStandardMaterial({ color: PALETTE.wallShade, map: plaster, roughness: 0.96 });
  const stairMat = new THREE.MeshStandardMaterial({ color: PALETTE.stairs, map: plaster, roughness: 0.9 });

  // Back wall, z = -3.5 (front face), with a doorway above the stairs and windows
  const back = new THREE.Mesh(
    new THREE.ExtrudeGeometry(
      wallShape(-3.6, 16, -1, 9.5, [
        rectHole(-0.25, 1.38, 0.75, 3.3), // doorway at the top of the stairs
        rectHole(3.1, 1.7, 4.4, 6.4), // tall window
        rectHole(7.2, 2.0, 8.6, 6.0), // far window
        archHole(11.5, 1.6, 1.5, 4.0),
      ]),
      { depth: 0.55, bevelEnabled: false },
    ),
    wallMat,
  );
  back.position.z = -4.05;
  back.castShadow = back.receiveShadow = true;
  scene.add(back);

  // Left wall with two arches, running towards the camera
  const left = new THREE.Mesh(
    new THREE.ExtrudeGeometry(
      wallShape(-13, 4.1, -1, 9.5, [archHole(-2.6, 2.0, -0.7, 2.25), archHole(0.85, 1.7, -0.7, 2.0)]),
      { depth: 0.6, bevelEnabled: false },
    ),
    wallMatShade,
  );
  left.rotation.y = Math.PI / 2;
  left.position.set(-3.8, 0, 0); // inner face at x = -3.2
  left.castShadow = left.receiveShadow = true;
  scene.add(left);

  // Stairs climbing to the doorway
  const STEPS = 7;
  const stepH = 0.2;
  const stepD = 0.42;
  for (let i = 0; i < STEPS; i++) {
    const h = (i + 1) * stepH + 0.5;
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, h, stepD), stairMat);
    m.position.set(0.25, h / 2 - 0.5, -0.25 - i * stepD - stepD / 2);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  }
  const landing = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.9, 0.6), stairMat);
  landing.position.set(0.25, 1.4 - 0.95, -3.5 + 0.3 - 0.02 - 0.28);
  landing.castShadow = landing.receiveShadow = true;
  scene.add(landing);

  // Ledge on the right
  const ledge = new THREE.Mesh(new THREE.BoxGeometry(14, 1.75, 2.6), wallMat);
  ledge.position.set(1.55 + 7, 1.2 - 0.875, -3.5 + 1.3);
  ledge.castShadow = ledge.receiveShadow = true;
  scene.add(ledge);

  // Column at the far right
  const col = new THREE.Mesh(new THREE.BoxGeometry(0.9, 10, 0.9), wallMat);
  col.position.set(9.6, 4, 0.4);
  col.castShadow = col.receiveShadow = true;
  scene.add(col);

  // Rocks in the water
  const rockMat = new THREE.MeshStandardMaterial({ color: PALETTE.rock, roughness: 1 });
  const makeRock = (seed: number) => {
    const base = new THREE.IcosahedronGeometry(1, 6);
    base.deleteAttribute('normal');
    base.deleteAttribute('uv');
    const g = mergeVertices(base);
    const p = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const d = 1 + n3(v.x * 2 + seed, v.y * 2, v.z * 2 - seed) * 0.12 + n3(v.x * 6, v.y * 6 + seed, v.z * 6) * 0.03;
      v.multiplyScalar(d);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, rockMat);
    m.castShadow = m.receiveShadow = true;
    return m;
  };
  const rock1 = makeRock(1.3);
  rock1.scale.set(1.05, 0.62, 0.85);
  rock1.position.set(3.5, 0.12, 1.8);
  rock1.rotation.y = 0.6;
  const rock2 = makeRock(4.1);
  rock2.scale.set(1.6, 0.75, 1.2);
  rock2.position.set(6.9, 0.05, 3.2);
  const rock3 = makeRock(7.7);
  rock3.scale.set(0.45, 0.3, 0.4);
  rock3.position.set(-1.9, 0.02, 3.4);
  scene.add(rock1, rock2, rock3);

  // Soft lavender hills outside the arches and windows
  const hillMat = new THREE.MeshStandardMaterial({ color: PALETTE.hills, roughness: 1 });
  const hillMat2 = new THREE.MeshStandardMaterial({ color: PALETTE.hills2, roughness: 1 });
  const makeHill = (x: number, y: number, z: number, sx: number, sy: number, sz: number, mat: THREE.Material, seed: number) => {
    const g = new THREE.SphereGeometry(1, 64, 32);
    const p = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      v.multiplyScalar(1 + n3(v.x * 4 + seed, v.y * 4, v.z * 4) * 0.035 + (Math.random() - 0.5) * 0.012);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    scene.add(m);
  };
  makeHill(-11, -1.4, 0, 7, 3.2, 8, hillMat, 1);
  makeHill(-16, -1.2, 9, 8, 4.5, 7, hillMat2, 2);
  makeHill(-9, -2, -9, 6, 2.6, 6, hillMat2, 3);
  makeHill(4, -3.6, -22, 16, 6, 8, hillMat, 4);
  makeHill(-8, -3, -26, 14, 5.5, 8, hillMat2, 5);
  makeHill(16, -3, -18, 10, 5, 7, hillMat2, 6);

  /* ---------------- Water ---------------- */
  const waterShader = {
    name: 'GiraWater',
    uniforms: {
      color: { value: null },
      tDiffuse: { value: null },
      textureMatrix: { value: null },
      uTime: { value: 0 },
      uTint: { value: new THREE.Color(PALETTE.water) },
      uDeep: { value: new THREE.Color(PALETTE.deep) },
      uFog: { value: new THREE.Color(PALETTE.fog) },
    },
    vertexShader: /* glsl */ `
      uniform mat4 textureMatrix;
      varying vec4 vUv;
      varying vec3 vWorld;
      void main(){
        vUv = textureMatrix * vec4(position, 1.0);
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 color;
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform vec3 uTint;
      uniform vec3 uDeep;
      uniform vec3 uFog;
      varying vec4 vUv;
      varying vec3 vWorld;
      ${NOISE_GLSL}
      void main(){
        float t = uTime * 0.22;
        vec2 p = vWorld.xz;
        vec2 q = vec2(fbm(p * vec2(0.55, 1.9) + vec2(t, t * 0.6)), fbm(p * vec2(0.5, 1.7) - vec2(t * 0.8, -t) + 7.3));
        vec2 dist = (q - 0.5);
        float camDist = length(cameraPosition.xz - p);
        float amp = mix(0.16, 0.05, smoothstep(2.0, 18.0, camDist));
        vec4 uv = vUv;
        uv.x += dist.x * amp * 0.4 * uv.w;
        uv.y += dist.y * amp * uv.w;
        // a few taps along the ripple direction soften the mirror
        vec3 refl = texture2DProj(tDiffuse, uv).rgb * 0.4;
        refl += texture2DProj(tDiffuse, uv + vec4(0.0, 0.012 * uv.w, 0.0, 0.0)).rgb * 0.3;
        refl += texture2DProj(tDiffuse, uv - vec4(0.0, 0.012 * uv.w, 0.0, 0.0)).rgb * 0.3;
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.2);
        vec3 col = mix(uDeep, refl, 0.5 + 0.35 * fres);
        col = mix(col, uTint, 0.22);
        col = mix(col, vec3(1.0), 0.06);
        // glints
        float g = smoothstep(0.73, 0.78, fbm(p * vec2(1.2, 3.6) + vec2(t * 1.6, 0.0)));
        col += g * 0.08;
        float fogF = smoothstep(16.0, 58.0, camDist);
        col = mix(col, uFog, fogF);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  };
  const reflScale = isMobile ? 0.35 : 0.5;
  const water = new Reflector(new THREE.PlaneGeometry(140, 140), {
    clipBias: 0.003,
    textureWidth: Math.floor(innerWidth * dpr * reflScale),
    textureHeight: Math.floor(innerHeight * dpr * reflScale),
    color: 0xffffff,
    shader: waterShader,
  });
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0;
  scene.add(water);
  const waterUniforms = (water.material as THREE.ShaderMaterial).uniforms;

  /* ---------------- The capsule ---------------- */
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    metalness: 0,
    roughness: 0.02,
    transmission: 1,
    thickness: 0.45,
    ior: 1.5,
    dispersion: 3,
    iridescence: 1,
    iridescenceIOR: 1.32,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    attenuationColor: new THREE.Color('#fff0e6'),
    attenuationDistance: 6,
    envMapIntensity: 2.4,
    specularIntensity: 1,
  });
  (glass as any).iridescenceThicknessMinimum = 180;
  (glass as any).iridescenceThicknessMaximum = 820;
  if (!('iridescenceThicknessMinimum' in glass)) (glass as any).iridescenceThicknessRange = [180, 820];
  const capsule = new THREE.Group();
  const capR = 0.43;
  const capL = 0.82;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(capR, capL, 24, 64), glass);
  body.castShadow = true;
  const seam = new THREE.Mesh(new THREE.TorusGeometry(capR * 1.012, 0.018, 16, 96), glass);
  seam.rotation.x = Math.PI / 2;
  seam.position.y = 0.04;
  const seam2 = seam.clone();
  seam2.position.y = -0.03;
  capsule.add(body, seam, seam2);
  const capBase = new THREE.Vector3(1.35, 1.38, 1.55);
  capsule.position.copy(capBase);
  capsule.rotation.set(0.15, 0.4, -0.72);
  scene.add(capsule);

  /* ---------------- Dust ---------------- */
  const DUST = isMobile ? 120 : 260;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(DUST * 3);
  const dustSeed = new Float32Array(DUST);
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 16;
    dustPos[i * 3 + 1] = Math.random() * 6;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    dustSeed[i] = Math.random() * 100;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ size: 0.045, map: dotTexture(), transparent: true, depthWrite: false, opacity: 0.8, color: '#fffaf2' }),
  );
  scene.add(dust);

  /* ---------------- Headline, inside the scene ---------------- */
  const textCanvas = document.createElement('canvas');
  textCanvas.width = 2048;
  textCanvas.height = 1024;
  const textTex = new THREE.CanvasTexture(textCanvas);
  textTex.colorSpace = THREE.SRGBColorSpace;
  textTex.anisotropy = 8;
  textTex.generateMipmaps = true;
  textTex.minFilter = THREE.LinearMipmapLinearFilter;

  const drawText = () => {
    const g = textCanvas.getContext('2d')!;
    const W = textCanvas.width;
    const H = textCanvas.height;
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#000';
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    // line 1: italic serif
    let s1 = 330;
    g.font = `italic 400 ${s1}px "Instrument Serif"`;
    let w1 = g.measureText(line1).width;
    // line 2: tight grotesk
    let s2 = 360;
    g.font = `500 ${s2}px "Inter Tight Variable"`;
    let w2 = g.measureText(line2).width;
    const maxW = W * 0.94;
    const k = Math.min(maxW / Math.max(w1 * 1.04, w2), 1);
    s1 *= k * 1.0;
    s2 *= k;
    g.font = `italic 400 ${s1}px "Instrument Serif"`;
    (g as any).letterSpacing = `${-s1 * 0.03}px`;
    g.fillText(line1, W / 2, H * 0.47);
    g.font = `500 ${s2}px "Inter Tight Variable"`;
    (g as any).letterSpacing = `${-s2 * 0.06}px`;
    g.fillText(line2, W / 2, H * 0.47 + s2 * 0.88);
    textTex.needsUpdate = true;
  };

  const textMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      map: { value: textTex },
      uProgress: { value: 0 },
      uDistort: { value: 1 },
      uTime: { value: 0 },
      uInk: { value: new THREE.Color(PALETTE.ink) },
    },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D map; uniform float uProgress; uniform float uDistort; uniform float uTime; uniform vec3 uInk;
      varying vec2 vUv;
      ${NOISE_GLSL}
      void main(){
        vec2 uv = vUv;
        float d = uDistort;
        uv.x += sin(uv.y * 22.0 + uTime * 2.4) * 0.006 * d;
        uv.y += (fbm(uv * vec2(6.0, 3.0) + uTime * 0.4) - 0.5) * 0.03 * d;
        float off = 0.0016 + 0.014 * d;
        float ar = texture2D(map, uv + vec2(off, 0.0)).a;
        float ag = texture2D(map, uv).a;
        float ab = texture2D(map, uv - vec2(off, 0.0)).a;
        float a = max(ar, max(ag, ab));
        float n = fbm(vUv * vec2(9.0, 4.0) + 3.1);
        float v = vUv.x * 0.72 + (1.0 - vUv.y) * 0.28 + (n - 0.5) * 0.3;
        float edge = uProgress * 1.5 - 0.25;
        float mask = 1.0 - smoothstep(edge - 0.14, edge, v);
        float ia = 1.0 / max(a, 0.0001);
        vec3 c = vec3(mix(1.0, uInk.r, ar * ia), mix(0.95, uInk.g, ag * ia), mix(1.0, uInk.b, ab * ia));
        gl_FragColor = vec4(c, a * mask);
      }`,
  });
  const textPlane = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), textMat);
  textPlane.position.set(0.3, 1.62, 0.6);
  textPlane.renderOrder = 2;
  scene.add(textPlane);

  /* ---------------- Liquid flow under the pointer ----------------
     A low-res "flowmap": the pointer paints its velocity into a texture,
     which carries itself along a little and fades out. The final pass pushes
     the frame along that flow, so whatever the cursor crosses bends like
     thick liquid and settles back, with no waves or rings. */
  const FLOW = isMobile ? 96 : 128;
  const flowOpts = {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
  };
  let flowA = new THREE.WebGLRenderTarget(FLOW, FLOW, flowOpts);
  let flowB = new THREE.WebGLRenderTarget(FLOW, FLOW, flowOpts);
  const flowCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const flowMat = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tPrev: { value: null },
      uMouse: { value: new THREE.Vector2(-9, -9) },
      uVel: { value: new THREE.Vector2() },
      uAspect: { value: 1 },
      uFalloff: { value: 0.22 },
      uDissipation: { value: 0.955 },
    },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D tPrev; uniform vec2 uMouse; uniform vec2 uVel;
      uniform float uAspect; uniform float uFalloff; uniform float uDissipation;
      varying vec2 vUv;
      void main(){
        // the flow drifts along itself a touch, which gives it the syrupy smear
        vec2 prev = texture2D(tPrev, vUv).rg;
        vec2 f = texture2D(tPrev, vUv - prev * 0.006).rg * uDissipation;
        vec2 d = vUv - uMouse; d.x *= uAspect;
        float k = 1.0 - smoothstep(0.0, uFalloff, length(d));
        k *= k;
        f += uVel * k * 0.35;
        float l = length(f);
        if (l > 1.0) f /= l;
        gl_FragColor = vec4(f, 0.0, 1.0);
      }`,
  });
  const flowScene = new THREE.Scene();
  flowScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), flowMat));
  const clearFlow = () => {
    renderer.setClearColor(0x000000, 1);
    for (const t of [flowA, flowB]) {
      renderer.setRenderTarget(t);
      renderer.clear();
    }
    renderer.setRenderTarget(null);
  };
  /* Fine water rings on top of the flow: a two-buffer wave equation at a
     high resolution with small, soft impulses, so the pointer leaves a thin
     shimmer of ripples that dies out quickly instead of big sloshing waves. */
  const SIM = isMobile ? 170 : 300;
  let simA = new THREE.WebGLRenderTarget(SIM, SIM, flowOpts);
  let simB = new THREE.WebGLRenderTarget(SIM, SIM, flowOpts);
  const simMat = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tPrev: { value: null },
      uTexel: { value: new THREE.Vector2(1 / SIM, 1 / SIM) },
      uA: { value: new THREE.Vector2(-9, -9) },
      uB: { value: new THREE.Vector2(-9, -9) },
      uStrength: { value: 0 },
      uRadius: { value: 0.02 },
      uAspect: { value: 1 },
    },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D tPrev; uniform vec2 uTexel; uniform vec2 uA; uniform vec2 uB;
      uniform float uStrength; uniform float uRadius; uniform float uAspect;
      varying vec2 vUv;
      float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0); return length(pa - ba * h); }
      void main(){
        vec4 s = texture2D(tPrev, vUv);
        float n = texture2D(tPrev, vUv + vec2(uTexel.x, 0.0)).r + texture2D(tPrev, vUv - vec2(uTexel.x, 0.0)).r
                + texture2D(tPrev, vUv + vec2(0.0, uTexel.y)).r + texture2D(tPrev, vUv - vec2(0.0, uTexel.y)).r;
        float next = (n * 0.5 - s.g) * 0.972;
        vec2 asp = vec2(uAspect, 1.0);
        float d = seg(vUv * asp, uA * asp, uB * asp);
        float k = 1.0 - smoothstep(0.0, uRadius, d);
        next += uStrength * k * k;
        gl_FragColor = vec4(next, s.r, 0.0, 1.0);
      }`,
  });
  const simScene = new THREE.Scene();
  simScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), simMat));
  const clearSim = () => {
    renderer.setClearColor(0x000000, 1);
    for (const t of [simA, simB]) {
      renderer.setRenderTarget(t);
      renderer.clear();
    }
    renderer.setRenderTarget(null);
  };
  type Drop = { a: THREE.Vector2; b: THREE.Vector2; s: number; r: number };
  const drops: Drop[] = [];
  const stepSim = (drop: Drop | null) => {
    simMat.uniforms.tPrev.value = simA.texture;
    if (drop) {
      simMat.uniforms.uA.value.copy(drop.a);
      simMat.uniforms.uB.value.copy(drop.b);
      simMat.uniforms.uStrength.value = drop.s;
      simMat.uniforms.uRadius.value = drop.r;
    } else {
      simMat.uniforms.uStrength.value = 0;
    }
    renderer.setRenderTarget(simB);
    renderer.render(simScene, flowCam);
    renderer.setRenderTarget(null);
    [simA, simB] = [simB, simA];
  };

  const stepFlow = () => {
    flowMat.uniforms.tPrev.value = flowA.texture;
    renderer.setRenderTarget(flowB);
    renderer.render(flowScene, flowCam);
    renderer.setRenderTarget(null);
    [flowA, flowB] = [flowB, flowA];
  };

  /* ---------------- Post-processing ---------------- */
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 });
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(dpr);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new OutputPass());
  const finalPass = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(innerWidth, innerHeight) },
      uAberration: { value: 0.006 },
      uFade: { value: 1 },
      uFadeColor: { value: new THREE.Color(PALETTE.bg) },
      uBlur: { value: 0 },
      tFlow: { value: null },
      uFlow: { value: 1 },
      tRipple: { value: null },
      uSimTexel: { value: new THREE.Vector2(1 / SIM, 1 / SIM) },
    },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes; uniform float uAberration; uniform float uFade; uniform vec3 uFadeColor; uniform float uBlur;
      uniform sampler2D tFlow; uniform float uFlow;
      uniform sampler2D tRipple; uniform vec2 uSimTexel;
      varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec3 sampleRGB(vec2 uv, vec2 off){
        return vec3(texture2D(tDiffuse, uv + off).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - off).b);
      }
      void main(){
        vec2 f = texture2D(tFlow, vUv).rg * uFlow;
        vec2 c = vUv - 0.5;
        float d = dot(c, c);
        vec2 uv = 0.5 + c * (1.0 - 0.045 * d);
        // water surface normal from the ripple heights (sampled two texels apart to stay soft)
        vec2 e = uSimTexel * 2.0;
        float hx = texture2D(tRipple, vUv + vec2(e.x, 0.0)).r - texture2D(tRipple, vUv - vec2(e.x, 0.0)).r;
        float hy = texture2D(tRipple, vUv + vec2(0.0, e.y)).r - texture2D(tRipple, vUv - vec2(0.0, e.y)).r;
        vec2 g = vec2(hx, hy);
        // the liquid drags the picture, the rings bend it like a lens
        uv -= f * 0.03 + g * 0.032;
        vec2 off = c * (0.2 + d * 2.2) * uAberration + f * 0.0015 + g * 0.004;
        vec3 col = sampleRGB(uv, off);
        // a faint glint on the side of each ring that faces the light
        float lightK = clamp(hy - hx, -1.0, 1.0);
        col += vec3(1.0, 0.98, 0.95) * max(lightK, 0.0) * 0.2;
        col -= vec3(0.08, 0.07, 0.1) * max(-lightK, 0.0) * 0.28;
        if (uBlur > 0.001) {
          vec3 acc = col;
          float b = uBlur * 0.012;
          acc += sampleRGB(uv + vec2(b, 0.0), off);
          acc += sampleRGB(uv - vec2(b, 0.0), off);
          acc += sampleRGB(uv + vec2(0.0, b), off);
          acc += sampleRGB(uv - vec2(0.0, b), off);
          col = acc / 5.0;
        }
        col *= mix(1.0, 0.84, smoothstep(0.1, 0.55, d));
        float gr = h(vUv * uRes + fract(uTime * 7.0) * 91.7) - 0.5;
        col += gr * 0.05;
        col = mix(col, uFadeColor, uFade);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  composer.addPass(finalPass);

  /* ---------------- Sizing ---------------- */
  let W = innerWidth;
  let H = innerHeight;
  const fitText = () => {
    const aspect = W / H;
    const dist = camBase.z - textPlane.position.z;
    const visH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const visW = visH * aspect;
    const w = Math.min(visW * (aspect > 1 ? 0.46 : 0.92), visH * 1.1);
    textPlane.scale.set(w, w, 1);
  };
  const resize = () => {
    W = innerWidth;
    H = innerHeight;
    const aspect = W / H;
    camera.aspect = aspect;
    // Pull back on narrow screens so the room still reads
    camera.fov = aspect < 0.8 ? 50 : aspect < 1.2 ? 42 : 35;
    camBase.z = aspect < 0.8 ? 11.5 : 10.5;
    camBase.x = aspect < 0.8 ? 0.6 : 0.1;
    if (aspect < 0.8) capBase.set(1.7, 0.2, 2.2);
    else capBase.set(1.35, 1.38, 1.55);
    camera.updateProjectionMatrix();
    renderer.setSize(W, H, false);
    composer.setSize(W, H);
    finalPass.uniforms.uRes.value.set(W, H);
    flowMat.uniforms.uAspect.value = aspect;
    clearFlow();
    // the ripple grid keeps square cells whatever the screen shape
    const sw = Math.round(aspect >= 1 ? SIM * aspect : SIM);
    const sh = Math.round(aspect >= 1 ? SIM : SIM / aspect);
    simA.setSize(sw, sh);
    simB.setSize(sw, sh);
    simMat.uniforms.uTexel.value.set(1 / sw, 1 / sh);
    simMat.uniforms.uAspect.value = aspect;
    finalPass.uniforms.uSimTexel.value.set(1 / sw, 1 / sh);
    clearSim();
    water.getRenderTarget().setSize(Math.floor(W * dpr * reflScale), Math.floor(H * dpr * reflScale));
    fitText();
  };
  resize();
  window.addEventListener('resize', resize);

  const setDpr = (v: number) => {
    dpr = v;
    renderer.setPixelRatio(dpr);
    composer.setPixelRatio(dpr);
    water.getRenderTarget().setSize(Math.floor(W * dpr * reflScale), Math.floor(H * dpr * reflScale));
  };

  /* ---------------- Interaction ---------------- */
  const mouse = new THREE.Vector2();
  const mouseLerp = new THREE.Vector2();
  let mouseVel = 0;
  // pointer in screen uv (y up) and how fast it is going, for the flowmap
  const fMouse = flowMat.uniforms.uMouse.value as THREE.Vector2;
  const fVelTarget = new THREE.Vector2();
  const rMouseLast = new THREE.Vector2(-9, -9);
  let lastMove = 0;
  window.addEventListener(
    'pointerdown',
    (e) => {
      const p = new THREE.Vector2(e.clientX / W, 1 - e.clientY / H);
      drops.push({ a: p, b: p.clone(), s: 0.7, r: 0.026 });
    },
    { passive: true },
  );
  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = (e.clientX / W) * 2 - 1;
      const ny = -(e.clientY / H) * 2 + 1;
      mouseVel += Math.hypot(nx - mouse.x, ny - mouse.y) * 1.2;
      mouse.set(nx, ny);
      const now = performance.now();
      const u = e.clientX / W;
      const v = 1 - e.clientY / H;
      if (fMouse.x > -1) {
        // pixels per millisecond, so the feel is the same on any screen size
        const dms = Math.max(14, now - lastMove);
        fVelTarget.set(((u - fMouse.x) * W) / dms, ((v - fMouse.y) * H) / dms).multiplyScalar(0.9);
        if (fVelTarget.length() > 1.5) fVelTarget.setLength(1.5);
      }
      fMouse.set(u, v);
      lastMove = now;
    },
    { passive: true },
  );
  let spin = 0;
  const ray = new THREE.Raycaster();
  canvas.addEventListener('click', (e) => {
    ray.setFromCamera(new THREE.Vector2((e.clientX / W) * 2 - 1, -(e.clientY / H) * 2 + 1), camera);
    if (ray.intersectObject(body).length) spin += 6;
  });

  let scrollP = 0;
  const readScroll = () => {
    scrollP = Math.min(1.4, (window.scrollY || 0) / H);
  };
  window.addEventListener('scroll', readScroll, { passive: true });
  readScroll();

  /* ---------------- Intro reveal ---------------- */
  const state = { fade: 1, text: 0, distort: 1, aberration: 0.05, camPush: 1 };
  let started = false;
  const reveal = () => {
    if (started) return;
    started = true;
    if (reducedMotion) {
      Object.assign(state, { fade: 0, text: 1, distort: 0, aberration: 0.006, camPush: 0 });
      return;
    }
    const t0 = performance.now();
    // the headline settles onto the water with one soft ring
    setTimeout(() => {
      const c = new THREE.Vector2(0.5, 0.5);
      drops.push({ a: c, b: c.clone(), s: 0.9, r: 0.05 });
    }, 1100);
    const anim = () => {
      const t = (performance.now() - t0) / 1000;
      const e = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);
      state.fade = 1 - e(t / 1.6);
      state.camPush = 1 - e(t / 3.2);
      state.aberration = 0.006 + 0.04 * (1 - e(t / 2.4));
      state.text = e((t - 0.5) / 2.2);
      state.distort = 1 - e((t - 0.6) / 2.6);
      if (t < 4) requestAnimationFrame(anim);
    };
    anim();
  };

  /* ---------------- Loop ---------------- */
  let lastT = performance.now();
  let elapsed = 0;
  let running = true;
  let visible = true;
  let hidden = false;
  document.addEventListener('visibilitychange', () => (visible = !document.hidden));

  // Average frame time over a window of frames, ignoring the pauses of a
  // background tab. Steps down only, so the picture never flickers up and down.
  let frames = 0;
  let spent = 0;
  let frameNo = 0;
  const watchSpeed = (ms: number) => {
    if (ms > 200) return;
    frames++;
    spent += ms;
    if (frames < 40) return;
    if (spent / frames > 21 && dpr > 0.8) setDpr(Math.max(0.8, dpr * 0.8));
    frames = spent = 0;
  };

  const tmp = new THREE.Vector3();
  const loop = () => {
    requestAnimationFrame(loop);
    const now = performance.now();
    const ms = now - lastT;
    const dt = Math.min(ms / 1000, 0.05);
    lastT = now;
    elapsed += dt;
    const t = elapsed;
    if (!visible || !running) return;
    // The sheet covers the hero from one screen down: nothing to draw
    const covered = scrollP > 1.02;
    if (covered !== hidden) {
      hidden = covered;
      canvas.style.visibility = covered ? 'hidden' : '';
      frames = spent = 0;
    }
    if (covered) return;
    watchSpeed(ms);
    if (frameNo++ % 3 === 0) renderer.shadowMap.needsUpdate = true;

    mouseLerp.lerp(mouse, 0.05);
    mouseVel *= 0.9;

    // Camera: drift with the mouse, dolly in when scrolling, ease in on intro
    tmp.copy(camBase);
    tmp.x += mouseLerp.x * 0.45;
    tmp.y += mouseLerp.y * 0.22 + scrollP * 0.9 + state.camPush * 0.5;
    tmp.z += -scrollP * 3.4 + state.camPush * 2.4;
    camera.position.lerp(tmp, 0.08);
    camera.lookAt(camTarget.x + mouseLerp.x * 0.15, camTarget.y + scrollP * 0.5, camTarget.z);

    // Capsule floats and turns
    spin *= 0.95;
    capsule.position.y = capBase.y + Math.sin(t * 0.9) * 0.09;
    capsule.position.x = capBase.x + Math.sin(t * 0.5) * 0.04;
    capsule.position.z = capBase.z;
    capsule.rotation.z = -0.72 + Math.sin(t * 0.6) * 0.08 + mouseLerp.x * 0.15;
    capsule.rotation.x = 0.15 + mouseLerp.y * 0.25;
    capsule.rotation.y += dt * (0.3 + spin);

    // Dust drifts up and sways
    const pa = dustGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < DUST; i++) {
      let y = pa.getY(i) + dt * (0.05 + (dustSeed[i] % 1) * 0.08);
      if (y > 6) y = 0.05;
      pa.setY(i, y);
      pa.setX(i, pa.getX(i) + Math.sin(t * 0.3 + dustSeed[i]) * dt * 0.05);
    }
    pa.needsUpdate = true;

    // Liquid: ease the painted velocity towards the pointer's, back to rest when it stops
    if (now - lastMove > 60) fVelTarget.set(0, 0);
    const fVel = flowMat.uniforms.uVel.value as THREE.Vector2;
    fVel.lerp(fVelTarget, fVelTarget.lengthSq() > 0 ? 0.35 : 0.12);
    if (!reducedMotion) stepFlow();
    finalPass.uniforms.tFlow.value = flowA.texture;

    // Rings: the pointer draws a thin wake; clicks drop a small stone
    let drop: Drop | null = drops.shift() ?? null;
    if (!drop && fMouse.x > -1) {
      const speed = rMouseLast.x > -1 ? fMouse.distanceTo(rMouseLast) : 0;
      if (speed > 0.0004) drop = { a: rMouseLast.clone(), b: fMouse.clone(), s: Math.min(0.55, 0.05 + speed * 6), r: 0.02 };
      rMouseLast.copy(fMouse);
    }
    if (!reducedMotion) stepSim(drop);
    finalPass.uniforms.tRipple.value = simA.texture;

    textMat.uniforms.uTime.value = t;
    textMat.uniforms.uProgress.value = state.text;
    textMat.uniforms.uDistort.value = Math.min(1, state.distort + Math.min(mouseVel, 0.5) * 0.12);
    waterUniforms.uTime.value = t;
    finalPass.uniforms.uTime.value = t;
    finalPass.uniforms.uFade.value = Math.max(state.fade, Math.min(1, scrollP * 0.9));
    finalPass.uniforms.uAberration.value = state.aberration + scrollP * 0.03;
    finalPass.uniforms.uBlur.value = Math.min(1, scrollP * 1.5);

    composer.render(dt);
  };

  /* ---------------- Load: fonts → text → shader compile ---------------- */
  const ready = (async () => {
    try {
      await Promise.all([
        document.fonts.load(`italic 400 100px "Instrument Serif"`),
        document.fonts.load(`500 100px "Inter Tight Variable"`),
      ]);
    } catch {}
    progress = 0.4;
    drawText();
    progress = 0.55;
    try {
      await renderer.compileAsync(scene, camera);
    } catch {}
    progress = 0.9;
    composer.render(0);
    progress = 1;
    loop();
  })();

  registerLoader(ready, () => progress);
  onEnter(() => ready.then(() => setTimeout(reveal, 150)));

  return {
    pause: () => (running = false),
    resume: () => (running = true),
  };
}
