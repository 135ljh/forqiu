import * as T from 'three';

// Luxury 3D winter environment:
// 1. Curved 3D celestial aurora velvet curtains in deep background space
// 2. Luminous frosted starlit ice-lake floor with concentric ripples & golden light bridge
// 3. Layered 3D f/1.4 golden bokeh lantern orbs with depth parallax
// 4. Chapter-7 umbrella canopy starlight snow deflection curtain
// 5. Interactive pointer stardust trail in 3D space
export function createWinterStage(scene, renderer, mobile) {
 const group = new T.Group();
 scene.add(group);

 // ---------------------------------------------------------
 // 1. 3D Curved Celestial Aurora Curtains (deep Z = -12..-16)
 // ---------------------------------------------------------
 const auroraUniforms = {
  uTime: { value: 0 },
  uColorA: { value: new T.Color('#e6a868') },
  uColorB: { value: new T.Color('#5a213a') },
  uStrength: { value: 0.45 },
 };
 const auroraMat = new T.ShaderMaterial({
  uniforms: auroraUniforms,
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  blending: T.AdditiveBlending,
  vertexShader: `
   varying vec2 vUv;
   varying float vWave;
   uniform float uTime;
   void main() {
    vUv = uv;
    vec3 p = position;
    float curve = (uv.x - 0.5) * 3.14159;
    // Gently wrap around the 3D scene like a vast celestial amphitheater
    p.z += cos(curve) * 3.4 - 3.4;
    float sway = sin(uv.x * 7.0 + uTime * 0.22) * 0.65 + cos(uv.x * 13.0 - uTime * 0.16) * 0.28;
    p.z += sway * (0.3 + uv.y * 0.7);
    p.y += sin(uv.x * 5.0 - uTime * 0.18) * 0.35;
    vWave = sway;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
   }`,
  fragmentShader: `
   varying vec2 vUv;
   varying float vWave;
   uniform float uTime, uStrength;
   uniform vec3 uColorA, uColorB;
   float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
   float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0 - 2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
   }
   void main() {
    float x = vUv.x * 5.2;
    float t = uTime * 0.11;
    // Layered silken vertical aurora folds
    float fold1 = sin(x * 3.1 + t * 1.4 + noise(vec2(x * 1.2, t)) * 2.6);
    float fold2 = sin(x * 6.4 - t * 1.1 + noise(vec2(x * 2.1, -t * 0.8)) * 2.2);
    float ribbon = smoothstep(-0.35, 0.92, fold1 * 0.58 + fold2 * 0.42);
    float rays = pow(0.5 + 0.5 * sin(vUv.x * 42.0 + vWave * 2.4 + uTime * 0.35), 2.5);
    // Soft arched vertical envelope
    float arch = sin(vUv.x * 3.14159);
    float base = 0.24 + 0.20 * arch + 0.08 * sin(vUv.x * 6.28 + uTime * 0.2);
    float vFade = smoothstep(base - 0.14, base + 0.18, vUv.y) * pow(1.0 - smoothstep(base + 0.14, 0.98, vUv.y), 1.65);
    float hFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
    float alpha = (0.34 + 0.66 * ribbon) * (0.72 + 0.28 * rays) * vFade * hFade * uStrength * 0.26;
    vec3 col = mix(uColorB, uColorA, smoothstep(base, base + 0.45, vUv.y) * 0.72 + rays * 0.28);
    gl_FragColor = vec4(col, alpha);
   }`
 });
 const aurora1 = new T.Mesh(new T.PlaneGeometry(34, 13.5, 48, 8), auroraMat);
 aurora1.position.set(0, 2.3, -13.5);
 group.add(aurora1);

 const aurora2 = new T.Mesh(new T.PlaneGeometry(38, 12, 40, 6), auroraMat);
 aurora2.position.set(1.2, 3.0, -16.2);
 aurora2.rotation.y = 0.16;
 group.add(aurora2);

 // ---------------------------------------------------------
 // 2. 3D Starlit Ice-Lake Ground Plane (y = -2.96)
 // ---------------------------------------------------------
 const floorCount = mobile ? 2400 : 4400;
 const floorPos = new Float32Array(floorCount * 3);
 const floorSeed = new Float32Array(floorCount * 4);
 // Role: 0 = broad starlit snowfield & ripples, 1 = light bridge between Qiu & sculpture, 2 = Qiu ground aura
 for (let i = 0; i < floorCount; i++) {
  const s = i / floorCount;
  if (s < 0.56) {
   // Concentric ripple rings & frost grains across the 3D ground plane
   const ring = i % 7;
   const r = (ring < 4 ? (1.1 + ring * 1.15 + (Math.random() - 0.5) * 0.28) : (0.8 + Math.pow(Math.random(), 0.7) * 7.8));
   const a = Math.random() * Math.PI * 2;
   floorPos.set([Math.cos(a) * r * 1.18, -2.96 + (Math.random() - 0.5) * 0.04, Math.sin(a) * r * 0.78], i * 3);
   floorSeed.set([Math.random(), r / 8.5, Math.random(), 0], i * 4);
  } else if (s < 0.78) {
   // Golden starlight stepping path connecting Qiu (-1.95) and the sculpture (+1.70)
   const t = Math.random();
   const x = -1.95 + t * 3.65;
   const z = Math.sin(t * Math.PI) * 0.52 + (Math.random() - 0.5) * (0.48 + Math.sin(t * Math.PI) * 0.35);
   floorPos.set([x, -2.95 + (Math.random() - 0.5) * 0.03, z], i * 3);
   floorSeed.set([t, Math.random(), Math.random(), 1], i * 4);
  } else {
   // Soft mirrored reflection shimmer directly under Qiu's boots and active sculpture
   const underQiu = (i % 2 === 0);
   const cx = underQiu ? -1.92 : 1.72;
   const a = Math.random() * Math.PI * 2;
   const r = Math.pow(Math.random(), 0.62) * (underQiu ? 1.05 : 1.65);
   floorPos.set([cx + Math.cos(a) * r, -2.97 - Math.random() * 0.04, Math.sin(a) * r * 0.65], i * 3);
   floorSeed.set([Math.random(), underQiu ? 0.0 : 1.0, Math.random(), 2], i * 4);
  }
 }
 const floorGeo = new T.BufferGeometry();
 floorGeo.setAttribute('position', new T.BufferAttribute(floorPos, 3));
 floorGeo.setAttribute('aSeed', new T.BufferAttribute(floorSeed, 4));
 const floorUniforms = {
  uTime: { value: 0 },
  uOpacity: { value: 1 },
  uCouple: { value: 0 },
  uPixel: { value: renderer.getPixelRatio() },
  uAccent: { value: new T.Color('#f0c286') },
 };
 const floorMat = new T.ShaderMaterial({
  uniforms: floorUniforms,
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  vertexShader: `
   attribute vec4 aSeed;
   uniform float uTime, uOpacity, uCouple, uPixel;
   uniform vec3 uAccent;
   varying vec3 vColor;
   varying float vAlpha;
   void main() {
    vec3 p = position;
    float role = aSeed.w;
    // In couple chapter, draw the sculpture aura and path gently into an intimate shared sanctuary around (-0.98)
    if (uCouple > 0.001) {
     if (role > 1.5 && aSeed.y > 0.5) {
      p.x = mix(p.x, -0.35 + (p.x - 1.72) * 0.65, uCouple);
     } else if (role > 0.5 && role < 1.5) {
      p.x = mix(p.x, -1.95 + aSeed.x * 1.95, uCouple);
      p.z = mix(p.z, p.z * 0.65, uCouple);
     }
    }
    float wave = sin(length(p.xz) * 1.7 - uTime * 0.85 + aSeed.x * 6.283);
    p.y += wave * 0.018;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float twinkle = 0.58 + 0.42 * sin(uTime * (1.2 + aSeed.z * 1.8) + aSeed.x * 45.0);
    float sparkle = step(0.955, aSeed.z);
    float baseAlpha = role > 1.5 ? 0.34 : role > 0.5 ? 0.28 * (0.55 + 0.45 * sin(aSeed.x * 3.14159 - uTime * 1.1)) : 0.22 * (1.0 - aSeed.y * 0.68);
    vAlpha = uOpacity * baseAlpha * twinkle * (1.0 + sparkle * 0.9);
    vColor = mix(vec3(0.76, 0.46, 0.24), uAccent, 0.45 + 0.55 * aSeed.z) * (1.15 + sparkle * 0.95);
    gl_PointSize = clamp((1.15 + aSeed.z * 1.8 + sparkle * 2.2) * uPixel * (11.5 / -mv.z), 0.7, 9.5);
    gl_Position = projectionMatrix * mv;
   }`,
  fragmentShader: `
   varying vec3 vColor;
   varying float vAlpha;
   void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv) * 4.0;
    if (d2 > 1.0) discard;
    float soft = exp(-d2 * 5.2);
    gl_FragColor = vec4(vColor, vAlpha * soft);
   }`
 });
 const floorPoints = new T.Points(floorGeo, floorMat);
 floorPoints.frustumCulled = false;
 group.add(floorPoints);

 // ---------------------------------------------------------
 // 3. 3D Floating Luxury Bokeh Orbs (foreground & deep space)
 // ---------------------------------------------------------
 const bokehCount = mobile ? 95 : 190;
 const bokehPos = new Float32Array(bokehCount * 3);
 const bokehSeed = new Float32Array(bokehCount * 4);
 for (let i = 0; i < bokehCount; i++) {
  const foreground = i < bokehCount * 0.22;
  const x = (Math.random() - 0.5) * (foreground ? 16 : 24);
  const y = (Math.random() - 0.5) * 14;
  const z = foreground ? (2.2 + Math.random() * 3.6) : (-2.5 - Math.random() * 9.5);
  bokehPos.set([x, y, z], i * 3);
  bokehSeed.set([Math.random(), Math.random(), Math.random(), foreground ? 1 : 0], i * 4);
 }
 const bokehGeo = new T.BufferGeometry();
 bokehGeo.setAttribute('position', new T.BufferAttribute(bokehPos, 3));
 bokehGeo.setAttribute('aSeed', new T.BufferAttribute(bokehSeed, 4));
 const bokehUniforms = {
  uTime: { value: 0 },
  uPixel: { value: renderer.getPixelRatio() },
  uTint: { value: new T.Color('#f4c890') },
 };
 const bokehMat = new T.ShaderMaterial({
  uniforms: bokehUniforms,
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  vertexShader: `
   attribute vec4 aSeed;
   uniform float uTime, uPixel;
   uniform vec3 uTint;
   varying vec3 vColor;
   varying float vAlpha, vRing;
   void main() {
    vec3 p = position;
    // Gentle lantern-like upward drift with slow lateral sway
    p.y = mod(p.y + 7.0 + uTime * (0.07 + aSeed.x * 0.12), 14.0) - 7.0;
    p.x += sin(uTime * (0.18 + aSeed.y * 0.14) + aSeed.z * 6.283) * 0.42;
    p.z += cos(uTime * 0.14 + aSeed.x * 6.283) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float pulse = 0.55 + 0.45 * sin(uTime * (0.65 + aSeed.y) + aSeed.z * 40.0);
    float edgeFade = smoothstep(0.0, 2.2, 7.0 - abs(p.y));
    float sizeBase = mix(9.0 + aSeed.x * 16.0, 22.0 + aSeed.x * 24.0, aSeed.w);
    gl_PointSize = clamp(sizeBase * uPixel * (10.5 / max(1.8, -mv.z)), 4.0, 56.0);
    vAlpha = mix(0.055, 0.032, aSeed.w) * pulse * edgeFade;
    vColor = mix(uTint, vec3(0.95, 0.68, 0.66), aSeed.y * 0.42);
    vRing = aSeed.w;
    gl_Position = projectionMatrix * mv;
   }`,
  fragmentShader: `
   varying vec3 vColor;
   varying float vAlpha, vRing;
   void main() {
    vec2 uv = (gl_PointCoord - 0.5) * 2.0;
    float r = length(uv);
    if (r > 1.0) discard;
    // Soft optical cinema lens bokeh disc with delicate glowing rim
    float disc = smoothstep(1.0, 0.62, r) * 0.62;
    float rim = exp(-pow((r - 0.78) * 5.2, 2.0)) * (0.34 + 0.26 * vRing);
    float core = exp(-r * r * 5.0) * 0.28;
    gl_FragColor = vec4(vColor, vAlpha * (disc + rim + core));
   }`
 });
 const bokeh = new T.Points(bokehGeo, bokehMat);
 bokeh.frustumCulled = false;
 group.add(bokeh);

 // ---------------------------------------------------------
 // 4. Chapter 07 Umbrella Canopy Starlight Rain Cascade
 // Calibrated to exact measured umbrella-v5.qp world coords:
 // centerX = -0.894, rimRadius = 1.89, peakY = 4.01, eavesY = 3.24
 // ---------------------------------------------------------
 const rainCount = mobile ? 300 : 540;
 const rainSeed = new Float32Array(rainCount * 4);
 for (let i = 0; i < rainCount; i++) {
  rainSeed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
 }
 const rainGeo = new T.BufferGeometry();
 rainGeo.setAttribute('position', new T.BufferAttribute(new Float32Array(rainCount * 3), 3));
 rainGeo.setAttribute('aSeed', new T.BufferAttribute(rainSeed, 4));
 const rainUniforms = {
  uTime: { value: 0 },
  uOpacity: { value: 0 },
  uPixel: { value: renderer.getPixelRatio() },
 };
 const rainMat = new T.ShaderMaterial({
  uniforms: rainUniforms,
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  vertexShader: `
   attribute vec4 aSeed;
   uniform float uTime, uOpacity, uPixel;
   varying vec3 vColor;
   varying float vAlpha, vStreak;
   float domeY(float rn) { return 4.01 - 0.77 * pow(clamp(rn, 0.0, 1.0), 1.85); }
   float domeZ(float rn) { return 0.10 + 0.24 * sqrt(max(0.0, 1.0 - rn * rn)); }
   void main() {
    float cx = -0.894;
    float rimR = 1.89;
    float cycle = fract(aSeed.x + uTime * (0.21 + aSeed.y * 0.11));
    // Concentrate droplets along left & right umbrella slopes/eaves so they form
    // a visible protective curtain outside both figures instead of cutting across faces.
    float side = aSeed.z < 0.5 ? -1.0 : 1.0;
    float localZ = (fract(aSeed.z * 2.0) - 0.5) * 1.15; // -0.575..+0.575 rad around left/right eaves
    float dirX = side * cos(localZ);
    float dirZ = sin(localZ) * 0.42;
    float landRn = 0.18 + sqrt(aSeed.w) * 0.78;
    vec3 p;
    float glow = 1.0;
    vStreak = 0.0;
    if (cycle < 0.26) {
     // Gently falling starlight snow descending onto the exact upper umbrella dome
     float u = cycle / 0.26;
     float r = landRn * rimR;
     float targetY = domeY(landRn);
     p = vec3(cx + dirX * r, mix(targetY + 2.1, targetY + 0.01, u), domeZ(landRn) + dirZ * r * 0.55);
     glow = smoothstep(0.0, 0.25, u) * 0.75;
    } else if (cycle < 0.58) {
     // Sliding smoothly down the curved 3D umbrella canopy ribs to the exact eaves (rn = 1.0, y = 3.24)
     float u = (cycle - 0.26) / 0.32;
     float rn = mix(landRn, 1.0, u * u);
     float r = rn * rimR;
     p = vec3(cx + dirX * r, domeY(rn) + 0.015, domeZ(rn) + dirZ * r * 0.55);
     glow = 0.92 + 0.65 * smoothstep(0.65, 1.0, u);
     vStreak = 0.25 * u;
    } else {
     // Cascading off the left & right umbrella eaves like a luminous golden curtain framing the couple
     float u = (cycle - 0.58) / 0.42;
     float outward = rimR + 0.04 + u * 0.24;
     float y = 3.24 - (0.35 * u + 5.75 * u * u);
     p = vec3(cx + dirX * outward, y, 0.10 + dirZ * outward * 0.55);
     glow = smoothstep(0.0, 0.08, u) * (1.0 - smoothstep(0.76, 1.0, u)) * 0.96;
     vStreak = 1.0;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    // Keep sheltered area under the canopy clean if angle ever grazes near center
    float eavesMask = smoothstep(0.62, 0.88, abs(dirX));
    vAlpha = uOpacity * glow * (0.55 + 0.45 * aSeed.y) * mix(1.0, eavesMask, step(0.58, cycle));
    vColor = mix(vec3(1.0, 0.83, 0.56), vec3(1.0, 0.96, 0.86), aSeed.y);
    gl_PointSize = clamp((2.4 + aSeed.y * 2.8 + vStreak * 2.2) * uPixel * (11.5 / -mv.z), 1.4, 15.0);
    gl_Position = projectionMatrix * mv;
   }`,
  fragmentShader: `
   varying vec3 vColor;
   varying float vAlpha, vStreak;
   void main() {
    vec2 uv = (gl_PointCoord - 0.5) * 2.0;
    // Sleek vertical starlight teardrop streak when cascading off the umbrella eaves
    uv.x *= mix(1.0, 2.8, vStreak);
    float d2 = dot(uv, uv);
    if (d2 > 1.0) discard;
    float core = exp(-d2 * 11.0) + exp(-d2 * 3.4) * 0.36;
    gl_FragColor = vec4(vColor, vAlpha * core);
   }`
 });
 const rainPoints = new T.Points(rainGeo, rainMat);
 rainPoints.frustumCulled = false;
 rainPoints.visible = false;
 group.add(rainPoints);

 // ---------------------------------------------------------
 // 4b. Chapter 08 Tight Embrace Warm Rose-Gold Heart-Ember Halo
 // ---------------------------------------------------------
 const embHaloCount = mobile ? 220 : 420;
 const embHaloSeed = new Float32Array(embHaloCount * 4);
 for (let i = 0; i < embHaloCount; i++) {
  embHaloSeed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
 }
 const embHaloGeo = new T.BufferGeometry();
 embHaloGeo.setAttribute('position', new T.BufferAttribute(new Float32Array(embHaloCount * 3), 3));
 embHaloGeo.setAttribute('aSeed', new T.BufferAttribute(embHaloSeed, 4));
 const embHaloUniforms = {
  uTime: { value: 0 },
  uOpacity: { value: 0 },
  uPixel: { value: renderer.getPixelRatio() },
 };
 const embHaloMat = new T.ShaderMaterial({
  uniforms: embHaloUniforms,
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  vertexShader: `
   attribute vec4 aSeed;
   uniform float uTime, uOpacity, uPixel;
   varying vec3 vColor;
   varying float vAlpha, vSpark;
   void main() {
    float cycle = fract(aSeed.x + uTime * (0.095 + aSeed.y * 0.075));
    float angle = aSeed.z * 6.283185 + cycle * 4.2 + uTime * 0.16;
    // Soft luminous sanctuary framing the embracing couple at (-0.96)
    float radius = (1.15 + aSeed.w * 0.95) * (0.85 + 0.25 * sin(cycle * 3.14159));
    float y = -2.75 + cycle * 6.35;
    vec3 p = vec3(-0.96 + cos(angle) * radius, y, 0.14 + sin(angle) * radius * 0.58);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float fade = smoothstep(0.0, 0.18, cycle) * (1.0 - smoothstep(0.80, 1.0, cycle));
    float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + aSeed.z * 70.0);
    vSpark = step(0.84, aSeed.y);
    vAlpha = uOpacity * fade * twinkle * (0.42 + 0.45 * aSeed.y);
    vColor = mix(vec3(0.98, 0.66, 0.58), vec3(1.0, 0.92, 0.74), aSeed.y);
    gl_PointSize = clamp((2.0 + aSeed.y * 2.8 + vSpark * 2.8) * uPixel * (11.5 / -mv.z), 1.3, 14.0);
    gl_Position = projectionMatrix * mv;
   }`,
  fragmentShader: `
   varying vec3 vColor;
   varying float vAlpha, vSpark;
   void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv) * 4.0;
    if (d2 > 1.0) discard;
    float core = exp(-d2 * 13.0) + exp(-d2 * 4.2) * 0.34;
    float cross = (exp(-abs(uv.x) * 52.0 - abs(uv.y) * 9.0) + exp(-abs(uv.y) * 52.0 - abs(uv.x) * 9.0)) * 0.30 * vSpark;
    gl_FragColor = vec4(vColor * (1.1 + core * 0.35), vAlpha * (core + cross));
   }`
 });
 const embHaloPoints = new T.Points(embHaloGeo, embHaloMat);
 embHaloPoints.frustumCulled = false;
 embHaloPoints.visible = false;
 group.add(embHaloPoints);

 // ---------------------------------------------------------
 // 5. Interactive Pointer Stardust Trail (3D Cursor Magic)
 // ---------------------------------------------------------
 const trailMax = mobile ? 90 : 160;
 const trailPos = new Float32Array(trailMax * 3);
 const trailVel = new Float32Array(trailMax * 3);
 const trailLife = new Float32Array(trailMax);
 const trailSize = new Float32Array(trailMax);
 const trailGeo = new T.BufferGeometry();
 trailGeo.setAttribute('position', new T.BufferAttribute(trailPos, 3));
 trailGeo.setAttribute('aLife', new T.BufferAttribute(trailLife, 1));
 trailGeo.setAttribute('aSize', new T.BufferAttribute(trailSize, 1));
 const trailUniforms = { uPixel: { value: renderer.getPixelRatio() } };
 const trailMat = new T.ShaderMaterial({
  uniforms: trailUniforms,
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  vertexShader: `
   attribute float aLife, aSize;
   uniform float uPixel;
   varying float vLife;
   void main() {
    vLife = aLife;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * aLife * uPixel * (11.0 / max(1.0, -mv.z)), 0.0, 16.0);
    gl_Position = projectionMatrix * mv;
   }`,
  fragmentShader: `
   varying float vLife;
   void main() {
    if (vLife <= 0.01) discard;
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv) * 4.0;
    if (d2 > 1.0) discard;
    float star = exp(-d2 * 14.0) + exp(-d2 * 4.0) * 0.35;
    float cross = (exp(-abs(uv.x) * 42.0 - abs(uv.y) * 8.0) + exp(-abs(uv.y) * 42.0 - abs(uv.x) * 8.0)) * 0.35;
    vec3 col = mix(vec3(0.95, 0.62, 0.42), vec3(1.0, 0.94, 0.78), vLife);
    gl_FragColor = vec4(col * 1.45, vLife * (star + cross));
   }`
 });
 const trailPoints = new T.Points(trailGeo, trailMat);
 trailPoints.frustumCulled = false;
 group.add(trailPoints);

 let trailCursor = 0;
 const rayVec = new T.Vector3();
 const targetAuroraA = new T.Color('#e6a868');
 const targetAuroraB = new T.Color('#5a213a');
 let targetAuroraStrength = 0.45;
 let floorOpacity = 1.0;
 let coupleBlend = 0.0;
 let rainOpacity = 0.0;
 let embHaloOpacity = 0.0;

 return {
  setMood({ a, b, strength }) {
   targetAuroraA.set(a);
   targetAuroraB.set(b);
   targetAuroraStrength = strength;
  },
  spawnPointerSpark(clientX, clientY, camera, canvas, burst = 2) {
   const rect = canvas.getBoundingClientRect();
   const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
   const ny = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
   rayVec.set(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize();
   // Intersect plane z = 0.4
   const t = (0.4 - camera.position.z) / Math.min(-0.001, rayVec.z);
   const wx = camera.position.x + rayVec.x * t;
   const wy = camera.position.y + rayVec.y * t;
   for (let k = 0; k < burst; k++) {
    const idx = trailCursor;
    trailCursor = (trailCursor + 1) % trailMax;
    trailPos[idx * 3] = wx + (Math.random() - 0.5) * 0.14;
    trailPos[idx * 3 + 1] = wy + (Math.random() - 0.5) * 0.14;
    trailPos[idx * 3 + 2] = 0.4 + (Math.random() - 0.5) * 0.3;
    trailVel[idx * 3] = (Math.random() - 0.5) * 0.38;
    trailVel[idx * 3 + 1] = 0.18 + Math.random() * 0.44;
    trailVel[idx * 3 + 2] = (Math.random() - 0.5) * 0.25;
    trailLife[idx] = 0.85 + Math.random() * 0.35;
    trailSize[idx] = 4.2 + Math.random() * 4.8;
   }
  },
  update(time, dt, { showFloor, isCouple, isEmbrace = false, framingRatio }) {
   const px = renderer.getPixelRatio() * framingRatio;
   auroraUniforms.uTime.value = time;
   auroraUniforms.uColorA.value.lerp(targetAuroraA, Math.min(1, dt * 1.6));
   auroraUniforms.uColorB.value.lerp(targetAuroraB, Math.min(1, dt * 1.6));
   auroraUniforms.uStrength.value = T.MathUtils.damp(auroraUniforms.uStrength.value, targetAuroraStrength, 2.0, dt);

   floorOpacity = T.MathUtils.damp(floorOpacity, showFloor ? 1.0 : 0.0, 3.0, dt);
   coupleBlend = T.MathUtils.damp(coupleBlend, (isCouple || isEmbrace) ? 1.0 : 0.0, 2.4, dt);
   floorPoints.visible = floorOpacity > 0.01;
   floorUniforms.uTime.value = time;
   floorUniforms.uOpacity.value = floorOpacity;
   floorUniforms.uCouple.value = coupleBlend;
   floorUniforms.uPixel.value = px;
   floorUniforms.uAccent.value.copy(auroraUniforms.uColorA.value);

   bokehUniforms.uTime.value = time;
   bokehUniforms.uPixel.value = px;
   bokehUniforms.uTint.value.copy(auroraUniforms.uColorA.value);

   rainOpacity = T.MathUtils.damp(rainOpacity, isCouple ? 0.92 : 0.0, 2.2, dt);
   rainPoints.visible = rainOpacity > 0.01;
   rainUniforms.uTime.value = time;
   rainUniforms.uOpacity.value = rainOpacity;
   rainUniforms.uPixel.value = px;

   embHaloOpacity = T.MathUtils.damp(embHaloOpacity, isEmbrace ? 0.94 : 0.0, 2.2, dt);
   embHaloPoints.visible = embHaloOpacity > 0.01;
   embHaloUniforms.uTime.value = time;
   embHaloUniforms.uOpacity.value = embHaloOpacity;
   embHaloUniforms.uPixel.value = px;

   let anyAlive = false;
   for (let i = 0; i < trailMax; i++) {
    if (trailLife[i] > 0) {
     anyAlive = true;
     trailLife[i] = Math.max(0, trailLife[i] - dt * 0.88);
     trailPos[i * 3] += trailVel[i * 3] * dt;
     trailPos[i * 3 + 1] += trailVel[i * 3 + 1] * dt;
     trailPos[i * 3 + 2] += trailVel[i * 3 + 2] * dt;
     trailVel[i * 3] *= 0.97;
     trailVel[i * 3 + 1] *= 0.98;
    }
   }
   trailPoints.visible = anyAlive;
   if (anyAlive) {
    trailGeo.attributes.position.needsUpdate = true;
    trailGeo.attributes.aLife.needsUpdate = true;
    trailGeo.attributes.aSize.needsUpdate = true;
    trailUniforms.uPixel.value = px;
   }
  },
 };
}
