import * as T from 'three';

export const HANDWRITTEN_CARDS = [
 { id: 1, title: '期待有你的冬天', subtitle: '2026.12.19 · 冬日寄语', src: './assets/cards/card-01.jpg', thumb: './assets/cards/thumb-01.jpg', h: 0.77, angle: -0.34, tilt: -0.05 },
 { id: 2, title: '岁至立冬，围炉相拥', subtitle: '2026.12.19 · 立冬手札', src: './assets/cards/card-02.jpg', thumb: './assets/cards/thumb-02.jpg', h: 0.71, angle: 0.48, tilt: 0.06 },
 { id: 3, title: '大地藏在雪里，你藏在我心里', subtitle: '2026.12.19 · 冬雪情诗', src: './assets/cards/card-03.jpg', thumb: './assets/cards/thumb-03.jpg', h: 0.58, angle: -0.78, tilt: -0.06 },
 { id: 4, title: '忙完以后，终于可以好好想你', subtitle: '2026.12.19 · to 秋 · 佳鸿', src: './assets/cards/card-04.jpg', thumb: './assets/cards/thumb-04.jpg', h: 0.54, angle: 0.04, tilt: 0.03 },
 { id: 5, title: '见面一定要狠狠抱住你', subtitle: '12.20 · 小狗简笔画 · 李', src: './assets/cards/card-05.jpg', thumb: './assets/cards/thumb-05.jpg', h: 0.49, angle: 0.80, tilt: 0.05 },
 { id: 6, title: '压不住上扬的嘴角', subtitle: '隔着屏幕也想与你转圈', src: './assets/cards/card-06.jpg', thumb: './assets/cards/thumb-06.jpg', h: 0.36, angle: -0.46, tilt: -0.04 },
 { id: 7, title: '我喜欢你，秋 ♡', subtitle: '12.20 · 捧花小狐狸', src: './assets/cards/card-07.jpg', thumb: './assets/cards/thumb-07.jpg', h: 0.32, angle: 0.42, tilt: 0.04 },
 { id: 8, title: '圣诞快乐，我的秋', subtitle: '26年冬 · I love you · 佳鸿', src: './assets/cards/card-08.jpg', thumb: './assets/cards/thumb-08.jpg', h: 0.27, angle: -1.04, tilt: -0.07 },
 { id: 9, title: '满脑子都是你，你得负责', subtitle: '早中晚都在想你 · @秋', src: './assets/cards/card-09.jpg', thumb: './assets/cards/thumb-09.jpg', h: 0.17, angle: 0.94, tilt: 0.06 },
 { id: 10, title: '我的选择里，只有你', subtitle: '亲爱的秋 · 李佳鸿 ♡', src: './assets/cards/card-10.jpg', thumb: './assets/cards/thumb-10.jpg', h: 0.14, angle: -0.18, tilt: -0.03 },
 { id: 11, title: '爱一个人，就该始终爱一个人', subtitle: '认真且长久的偏爱', src: './assets/cards/card-11.jpg', thumb: './assets/cards/thumb-11.jpg', h: 0.10, angle: 0.34, tilt: 0.04, tall: true },
];

// Harmonious 3D champagne-gold keepsake cards hanging along the particle Christmas tree boughs
// plus an ornate museum-framed handwritten letter viewer modal.
export function createTreeCards(root, renderer, onOpenChange) {
 const group = new T.Group();
 root.add(group);

 const loader = new T.TextureLoader();
 const cardGeo = new T.PlaneGeometry(0.205, 0.275);
 const hitGeo = new T.PlaneGeometry(0.36, 0.45);
 const hitMat = new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide });
 const threadMat = new T.LineBasicMaterial({ color: 0xf4cc8d, transparent: true, opacity: 0.44, blending: T.AdditiveBlending, depthWrite: false });

 const items = [];
 const hitMeshes = [];
 const claspPositions = new Float32Array(HANDWRITTEN_CARDS.length * 3);
 const claspSeeds = new Float32Array(HANDWRITTEN_CARDS.length * 2);

 HANDWRITTEN_CARDS.forEach((card, i) => {
  const y = -2.10 + card.h * 4.42;
  const r = (1 - card.h) * 1.80 + 0.095;
  const x = Math.sin(card.angle) * r;
  const z = Math.cos(card.angle) * r;

  const anchor = new T.Group();
  anchor.position.set(x, y, z);
  // Orient outward along the tree cone while keeping cards gracefully readable from the front
  anchor.rotation.y = card.angle * 0.72;
  anchor.rotation.z = card.tilt;
  group.add(anchor);

  // Delicate golden thread hanging from branch to top of keepsake card
  const threadPts = [new T.Vector3(0, 0.15, 0), new T.Vector3(0, 0.0, 0)];
  const thread = new T.Line(new T.BufferGeometry().setFromPoints(threadPts), threadMat);
  anchor.add(thread);

  claspPositions.set([x, y + 0.15, z], i * 3);
  claspSeeds.set([i * 0.618, (i * 0.37) % 1], i * 2);

  const swing = new T.Group();
  swing.position.set(0, -0.14, 0);
  anchor.add(swing);

  const tex = loader.load(card.thumb);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;

  const uniforms = {
   uTex: { value: tex },
   uTime: { value: 0 },
   uOpacity: { value: 1 },
   uHover: { value: 0 },
   uOpened: { value: 0 },
   uSeed: { value: i * 1.37 + 0.5 },
  };

  // Translucent champagne-gold keepsake charm shader:
  // Blends seamlessly with the golden particle tree (no stark white boxes!)
  // while revealing warm sepia-gold handwriting texture & sparkling filigree borders.
  const mat = new T.ShaderMaterial({
   uniforms,
   transparent: true,
   depthWrite: false,
   side: T.DoubleSide,
   vertexShader: `
    varying vec2 vUv;
    void main() {
     vUv = uv;
     gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
   fragmentShader: `
    uniform sampler2D uTex;
    uniform float uTime, uOpacity, uHover, uOpened, uSeed;
    varying vec2 vUv;
    void main() {
     if (uOpacity <= 0.005) discard;
     vec2 uv = vUv;
     vec2 d = min(uv, 1.0 - uv);
     float edge = min(d.x, d.y);

     // Sample miniature handwritten note & blend into translucent smoked champagne-amber glass
     // so ornaments melt harmoniously into the golden particle tree without stark bright blocks!
     vec2 innerUv = clamp((uv - 0.095) / 0.81, 0.0, 1.0);
     vec3 src = texture2D(uTex, innerUv).rgb;
     float lum = dot(src, vec3(0.299, 0.587, 0.114));
     float ink = smoothstep(0.74, 0.34, lum);
     // Rest state: delicate translucent smoked-amber parchment; Hover: warm illuminated letter
     vec3 parchment = mix(vec3(0.22, 0.135, 0.075), vec3(0.64, 0.46, 0.27), uHover * 0.85);
     vec3 inkCol = mix(vec3(0.06, 0.03, 0.025), vec3(0.14, 0.07, 0.045), uHover);
     vec3 paper = mix(parchment, inkCol, ink * 0.72);

     // Gentle golden inner sheen
     float centerGlow = exp(-dot(uv - 0.5, uv - 0.5) * 3.0);
     paper += vec3(0.20, 0.12, 0.05) * centerGlow * (0.35 + 0.55 * uHover);

     // Delicate double filigree gold-leaf frame + 4 micro corner star studs + top gem
     float outerRim = smoothstep(0.052, 0.014, edge);
     float innerRule = exp(-pow((edge - 0.092) / 0.0085, 2.0));
     vec2 cd = abs(uv - 0.5) - vec2(0.408, 0.408);
     float cornerStar = exp(-dot(cd, cd) * 300.0);
     float topGem = exp(-dot(uv - vec2(0.5, 0.955), uv - vec2(0.5, 0.955)) * 260.0);

     float shimmer = 0.74 + 0.26 * sin(uTime * 2.0 + uSeed * 4.0 + uv.x * 5.0 + uv.y * 4.0);
     vec3 goldFrame = mix(vec3(0.78, 0.55, 0.28), vec3(1.0, 0.90, 0.68), shimmer * 0.45 + uHover * 0.55);
     if (uOpened > 0.5) goldFrame = mix(goldFrame, vec3(0.98, 0.74, 0.68), 0.30);

     vec3 col = paper;
     col = mix(col, goldFrame * (0.94 + uHover * 0.58), clamp(outerRim * 0.88 + innerRule * 0.72, 0.0, 1.0));
     col += vec3(1.0, 0.90, 0.68) * (cornerStar * 0.78 + topGem * 1.05) * (0.78 + 0.62 * uHover);

     vec2 rc = max(abs(uv - 0.5) - vec2(0.465, 0.465), 0.0);
     if (length(rc) > 0.035) discard;

     // Translucent interior lets golden tree particles breathe through; crisp glowing frame outlines each charm
     float baseAlpha = mix(0.46, 0.88, uHover);
     float alpha = clamp(baseAlpha + outerRim * 0.44 + innerRule * 0.26 + cornerStar * 0.30, 0.0, 0.96) * uOpacity;
     gl_FragColor = vec4(col, alpha);
    }`
  });

  const mesh = new T.Mesh(cardGeo, mat);
  mesh.renderOrder = 4;
  swing.add(mesh);

  const hit = new T.Mesh(hitGeo, hitMat);
  hit.userData.cardIndex = i;
  swing.add(hit);
  hitMeshes.push(hit);

  items.push({ card, anchor, swing, mesh, mat, uniforms, hover: 0, baseTilt: card.tilt, seed: i * 1.7 + 0.4 });
 });

 // Sparkling star clasps at the top of each hanging golden thread
 const claspGeo = new T.BufferGeometry();
 claspGeo.setAttribute('position', new T.BufferAttribute(claspPositions, 3));
 claspGeo.setAttribute('aSeed', new T.BufferAttribute(claspSeeds, 2));
 const claspUniforms = { uTime: { value: 0 }, uOpacity: { value: 1 }, uPixel: { value: renderer.getPixelRatio() } };
 const claspMat = new T.ShaderMaterial({
  uniforms: claspUniforms,
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  vertexShader: `
   attribute vec2 aSeed;
   uniform float uTime, uOpacity, uPixel;
   varying float vAlpha;
   void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = 0.65 + 0.35 * sin(uTime * 2.4 + aSeed.x * 18.0);
    vAlpha = uOpacity * tw;
    gl_PointSize = clamp((7.5 + 3.5 * tw) * uPixel * (11.5 / -mv.z), 3.0, 18.0);
    gl_Position = projectionMatrix * mv;
   }`,
  fragmentShader: `
   varying float vAlpha;
   void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv) * 4.0;
    if (d2 > 1.0) discard;
    float core = exp(-d2 * 18.0) + exp(-d2 * 4.2) * 0.35;
    float cross = (exp(-abs(uv.x) * 48.0 - abs(uv.y) * 8.0) + exp(-abs(uv.y) * 48.0 - abs(uv.x) * 8.0)) * 0.55;
    gl_FragColor = vec4(1.0, 0.90, 0.68, vAlpha * (core + cross));
   }`
 });
 const clasps = new T.Points(claspGeo, claspMat);
 clasps.frustumCulled = false;
 group.add(clasps);

 // ---------------------------------------------------------
 // Ornate Framed Handwritten Letter Modal Controller
 // ---------------------------------------------------------
 const modal = document.querySelector('#card-modal');
 const modalImg = document.querySelector('#card-modal-img');
 const modalFrame = document.querySelector('#card-modal-frame');
 const modalPaper = document.querySelector('#card-modal-paper');
 const modalIndex = document.querySelector('#card-modal-index');
 const modalTitle = document.querySelector('#card-modal-title');
 const modalSub = document.querySelector('#card-modal-sub');
 const modalDots = document.querySelector('#card-modal-dots');
 const btnPrev = document.querySelector('#card-prev');
 const btnNext = document.querySelector('#card-next');
 const btnClose = document.querySelector('#card-close');
 const hoverTip = document.querySelector('#card-hover-tip');
 const treeBadge = document.querySelector('#tree-cards-badge');
 const treeBadgeCount = document.querySelector('#tree-cards-count');

 const openedSet = new Set();
 let activeIndex = -1;
 let isOpen = false;
 let visibleOpacity = 1;
 let hoveredIndex = -1;

 const dotButtons = HANDWRITTEN_CARDS.map((card, idx) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'card-dot';
  b.title = `${String(idx + 1).padStart(2, '0')} · ${card.title}`;
  b.setAttribute('aria-label', b.title);
  b.addEventListener('click', () => showCard(idx));
  modalDots?.appendChild(b);
  return b;
 });

 function updateBadge() {
  if (!treeBadgeCount) return;
  treeBadgeCount.textContent = openedSet.size ? `已拆 ${openedSet.size} / 11 封` : '树上的 11 封手写信';
 }

 function showCard(index) {
  const n = HANDWRITTEN_CARDS.length;
  activeIndex = ((index % n) + n) % n;
  const card = HANDWRITTEN_CARDS[activeIndex];
  openedSet.add(activeIndex);
  items[activeIndex].uniforms.uOpened.value = 1;
  updateBadge();

  modalFrame.classList.toggle('is-tall', Boolean(card.tall));
  modalImg.classList.remove('loaded');
  modalImg.alt = `${card.title} — 手写圣诞信`;
  modalImg.onload = () => modalImg.classList.add('loaded');
  modalImg.src = card.src;
  if (modalImg.complete) modalImg.classList.add('loaded');
  if (modalPaper) modalPaper.scrollTop = 0;

  modalIndex.textContent = `LETTER ${String(activeIndex + 1).padStart(2, '0')} / 11`;
  modalTitle.textContent = card.title;
  modalSub.textContent = card.subtitle;

  dotButtons.forEach((b, i) => {
   b.classList.toggle('active', i === activeIndex);
   b.classList.toggle('read', openedSet.has(i));
  });

  // Preload adjacent card smoothly for instant flipping
  const nextCard = HANDWRITTEN_CARDS[(activeIndex + 1) % n];
  const pre = new Image();
  pre.src = nextCard.src;
 }

 function open(index = 0) {
  showCard(index);
  if (!isOpen) {
   isOpen = true;
   modal.hidden = false;
   requestAnimationFrame(() => modal.classList.add('open'));
   if (hoverTip) hoverTip.hidden = true;
   onOpenChange?.(true);
  }
 }

 function close() {
  if (!isOpen) return;
  isOpen = false;
  modal.classList.remove('open');
  onOpenChange?.(false);
  setTimeout(() => { if (!isOpen) modal.hidden = true; }, 320);
 }

 btnPrev?.addEventListener('click', e => { e.stopPropagation(); showCard(activeIndex - 1); });
 btnNext?.addEventListener('click', e => { e.stopPropagation(); showCard(activeIndex + 1); });
 btnClose?.addEventListener('click', e => { e.stopPropagation(); close(); });
 modal?.addEventListener('click', e => { if (e.target === modal) close(); });
 treeBadge?.addEventListener('click', e => { e.stopPropagation(); open(activeIndex >= 0 ? activeIndex : 0); });

 // Touch swipe inside modal for effortless mobile browsing
 let swipeStart = null;
 modalFrame?.addEventListener('touchstart', e => {
  if (e.touches.length === 1) swipeStart = [e.touches[0].clientX, e.touches[0].clientY];
 }, { passive: true });
 modalFrame?.addEventListener('touchend', e => {
  if (!swipeStart || e.changedTouches.length !== 1) return;
  const dx = e.changedTouches[0].clientX - swipeStart[0];
  const dy = e.changedTouches[0].clientY - swipeStart[1];
  swipeStart = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
   showCard(activeIndex + (dx < 0 ? 1 : -1));
  }
 }, { passive: true });

 window.addEventListener('keydown', e => {
  if (!isOpen) return;
  if (e.code === 'Escape') { e.preventDefault(); close(); }
  else if (e.code === 'ArrowRight') { e.preventDefault(); showCard(activeIndex + 1); }
  else if (e.code === 'ArrowLeft') { e.preventDefault(); showCard(activeIndex - 1); }
 });

 const raycaster = new T.Raycaster();
 const pointer = new T.Vector2();

 function pick(clientX, clientY, camera, canvas) {
  if (visibleOpacity < 0.35 || isOpen) return -1;
  const rect = canvas.getBoundingClientRect();
  pointer.set(((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(hitMeshes, false);
  return hits.length ? hits[0].object.userData.cardIndex : -1;
 }

 return {
  get isOpen() { return isOpen; },
  open,
  close,
  handleMove(clientX, clientY, camera, canvas) {
   const idx = pick(clientX, clientY, camera, canvas);
   hoveredIndex = idx;
   canvas.style.cursor = idx >= 0 ? 'pointer' : '';
   if (hoverTip) {
    if (idx >= 0 && innerWidth > 600) {
     const c = HANDWRITTEN_CARDS[idx];
     hoverTip.textContent = `✉ 第 ${String(idx + 1).padStart(2, '0')} 封 · ${c.title}`;
     hoverTip.style.left = `${clientX}px`;
     hoverTip.style.top = `${clientY - 18}px`;
     hoverTip.hidden = false;
    } else {
     hoverTip.hidden = true;
    }
   }
  },
  handleTap(clientX, clientY, camera, canvas) {
   const idx = pick(clientX, clientY, camera, canvas);
   if (idx >= 0) {
    open(idx);
    return true;
   }
   return false;
  },
  update(time, dt, active, framingRatio) {
   visibleOpacity = T.MathUtils.damp(visibleOpacity, active ? 1 : 0, active ? 2.8 : 6.0, dt);
   group.visible = visibleOpacity > 0.008;
   if (treeBadge) treeBadge.hidden = !active;
   if (!active && hoverTip) hoverTip.hidden = true;
   if (!group.visible) return;

   threadMat.opacity = 0.48 * visibleOpacity;
   claspUniforms.uTime.value = time;
   claspUniforms.uOpacity.value = visibleOpacity;
   claspUniforms.uPixel.value = renderer.getPixelRatio() * framingRatio;

   for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const isHov = i === hoveredIndex ? 1 : 0;
    it.hover = T.MathUtils.damp(it.hover, isHov, 9, dt);
    it.uniforms.uTime.value = time;
    it.uniforms.uOpacity.value = visibleOpacity;
    it.uniforms.uHover.value = it.hover;
    // Gentle breeze pendulum sway
    it.swing.rotation.z = Math.sin(time * (0.95 + (i % 3) * 0.18) + it.seed) * 0.055;
    it.swing.rotation.x = Math.cos(time * 0.72 + it.seed) * 0.035;
    const s = (0.76 + 0.24 * visibleOpacity) * (1 + it.hover * 0.24);
    it.swing.scale.setScalar(s);
   }
  },
 };
}
