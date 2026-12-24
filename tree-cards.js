import * as T from 'three';

export const HANDWRITTEN_CARDS = [
 { id: 1, title: '期待有你的冬天', subtitle: '2026.12.19 · 冬日寄语', src: './assets/cards/card-01.webp', thumb: './assets/cards/thumb-01.webp', h: 0.80, angle: -0.34, tilt: -0.05 },
 { id: 2, title: '岁至立冬，围炉相拥', subtitle: '2026.12.19 · 立冬手札', src: './assets/cards/card-02.webp', thumb: './assets/cards/thumb-02.webp', h: 0.75, angle: 0.44, tilt: 0.06 },
 { id: 3, title: '大地藏在雪里，你藏在我心里', subtitle: '2026.12.19 · 冬雪情诗', src: './assets/cards/card-03.webp', thumb: './assets/cards/thumb-03.webp', h: 0.64, angle: -0.82, tilt: -0.06 },
 { id: 4, title: '恰好什么都恰好', subtitle: '两个真诚的人互相陪伴', src: './assets/cards/card-04.webp', thumb: './assets/cards/thumb-04.webp', h: 0.60, angle: -0.02, tilt: 0.03 },
 { id: 5, title: '余下所有温柔，全都留给你', subtitle: '秋 · 今日风很软，阳光很暖', src: './assets/cards/card-05.webp', thumb: './assets/cards/thumb-05.webp', h: 0.56, angle: 0.78, tilt: 0.05 },
 { id: 6, title: '忙完以后，终于可以好好想你', subtitle: '2026.12.19 · to 秋 · 佳鸿', src: './assets/cards/card-06.webp', thumb: './assets/cards/thumb-06.webp', h: 0.45, angle: -0.46, tilt: -0.04 },
 { id: 7, title: '压不住上扬的嘴角', subtitle: '隔着屏幕也想与你转圈', src: './assets/cards/card-07.webp', thumb: './assets/cards/thumb-07.webp', h: 0.41, angle: 0.40, tilt: 0.04 },
 { id: 8, title: '满脑子都是你，你得负责', subtitle: '早中晚都在想你 · @秋', src: './assets/cards/card-08.webp', thumb: './assets/cards/thumb-08.webp', h: 0.37, angle: -1.08, tilt: -0.07 },
 { id: 9, title: '见面一定要狠狠抱住你', subtitle: '12.20 · 小狗简笔画 · 李', src: './assets/cards/card-09.webp', thumb: './assets/cards/thumb-09.webp', h: 0.28, angle: 0.96, tilt: 0.06 },
 { id: 10, title: '我喜欢你，秋 ♡', subtitle: '12.20 · 捧花小狐狸', src: './assets/cards/card-10.webp', thumb: './assets/cards/thumb-10.webp', h: 0.25, angle: -0.14, tilt: -0.03 },
 { id: 11, title: '爱一个人，就该始终爱一个人', subtitle: '认真且长久的偏爱', src: './assets/cards/card-11.webp', thumb: './assets/cards/thumb-11.webp', h: 0.22, angle: -0.78, tilt: -0.05, tall: true },
 { id: 12, title: '我的选择里，只有你', subtitle: '亲爱的秋 · 李佳鸿 ♡', src: './assets/cards/card-12.webp', thumb: './assets/cards/thumb-12.webp', h: 0.14, angle: 0.52, tilt: 0.05 },
 { id: 13, title: '圣诞快乐，我的秋', subtitle: '26年冬 · I love you · 佳鸿', src: './assets/cards/card-13.webp', thumb: './assets/cards/thumb-13.webp', h: 0.11, angle: -0.34, tilt: -0.04 },
 { id: 14, title: 'Always, Honestly, Completely', subtitle: 'No matter where you are · Love you', src: './assets/cards/card-14.webp', thumb: './assets/cards/thumb-14.webp', h: 0.08, angle: 0.16, tilt: 0.03 },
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

 // Placeholder 1x1 warm parchment texture while the single 57KB thumbnail bundle unpacks
 const placeholderTex = new T.DataTexture(new Uint8Array([240, 224, 198, 255]), 1, 1);
 placeholderTex.colorSpace = T.SRGBColorSpace;
 placeholderTex.needsUpdate = true;

 const thumbUrls = new Array(HANDWRITTEN_CARDS.length).fill(null);
 const fullUrls = new Array(HANDWRITTEN_CARDS.length).fill(null);
 const inFlight = new Map();
 let bgAbort = null;
 let bgRunning = false;
 let priorityActive = false;

 HANDWRITTEN_CARDS.forEach((card, i) => {
  const y = -2.10 + card.h * 4.42;
  const r = (1 - card.h) * 1.80 + 0.095;
  const x = Math.sin(card.angle) * r;
  const z = Math.cos(card.angle) * r;

  const anchor = new T.Group();
  anchor.position.set(x, y, z);
  anchor.rotation.y = card.angle * 0.72;
  anchor.rotation.z = card.tilt;
  group.add(anchor);

  const threadPts = [new T.Vector3(0, 0.15, 0), new T.Vector3(0, 0.0, 0)];
  const thread = new T.Line(new T.BufferGeometry().setFromPoints(threadPts), threadMat);
  anchor.add(thread);

  claspPositions.set([x, y + 0.15, z], i * 3);
  claspSeeds.set([i * 0.618, (i * 0.37) % 1], i * 2);

  const swing = new T.Group();
  swing.position.set(0, -0.14, 0);
  anchor.add(swing);

  const uniforms = {
   uTex: { value: placeholderTex },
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

     // Sample miniature handwritten note & blend into luminous champagne-amber keepsake charm
     // Harmonious with the golden particle tree yet clearly noticeable as hanging letters on phones!
     vec2 innerUv = clamp((uv - 0.095) / 0.81, 0.0, 1.0);
     vec3 src = texture2D(uTex, innerUv).rgb;
     float lum = dot(src, vec3(0.299, 0.587, 0.114));
     float ink = smoothstep(0.75, 0.34, lum);
     float pulse = 0.5 + 0.5 * sin(uTime * 2.2 + uSeed * 3.1);
     float lift = uHover * 0.85 + (1.0 - uOpened) * pulse * 0.14;
     vec3 parchment = mix(vec3(0.32, 0.21, 0.12), vec3(0.74, 0.56, 0.34), lift);
     vec3 inkCol = mix(vec3(0.08, 0.04, 0.03), vec3(0.16, 0.08, 0.05), uHover);
     vec3 paper = mix(parchment, inkCol, ink * 0.76);

     // Soft warm lantern glow from card center
     float centerGlow = exp(-dot(uv - 0.5, uv - 0.5) * 2.6);
     paper += vec3(0.28, 0.18, 0.08) * centerGlow * (0.42 + 0.55 * lift);

     // Crisp double filigree gold-leaf border + 4 corner star studs + top clasp gem + tiny wax-seal heart dot
     float outerRim = smoothstep(0.062, 0.015, edge);
     float innerRule = exp(-pow((edge - 0.10) / 0.0095, 2.0));
     vec2 cd = abs(uv - 0.5) - vec2(0.402, 0.402);
     float cornerStar = exp(-dot(cd, cd) * 260.0);
     float topGem = exp(-dot(uv - vec2(0.5, 0.95), uv - vec2(0.5, 0.95)) * 220.0);
     float sealDot = exp(-dot(uv - vec2(0.5, 0.13), uv - vec2(0.5, 0.13)) * 320.0);

     float shimmer = 0.72 + 0.28 * sin(uTime * 2.1 + uSeed * 4.0 + uv.x * 5.0 + uv.y * 4.0);
     vec3 goldFrame = mix(vec3(0.88, 0.65, 0.35), vec3(1.0, 0.94, 0.74), shimmer * 0.50 + uHover * 0.50);
     if (uOpened > 0.5) goldFrame = mix(goldFrame, vec3(0.98, 0.76, 0.70), 0.32);

     vec3 col = paper;
     col = mix(col, goldFrame * (1.06 + uHover * 0.55), clamp(outerRim * 0.92 + innerRule * 0.78, 0.0, 1.0));
     col += vec3(1.0, 0.92, 0.72) * (cornerStar * 0.88 + topGem * 1.25) * (0.85 + 0.55 * uHover);
     col = mix(col, vec3(0.96, 0.52, 0.48), sealDot * 0.55 * (1.0 - uOpened * 0.5));

     vec2 rc = max(abs(uv - 0.5) - vec2(0.465, 0.465), 0.0);
     if (length(rc) > 0.035) discard;

     float baseAlpha = mix(0.60, 0.92, uHover);
     float alpha = clamp(baseAlpha + outerRim * 0.38 + innerRule * 0.24 + cornerStar * 0.28, 0.0, 0.97) * uOpacity;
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
 const loadingPill = document.querySelector('#card-loading-pill');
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

 function applyThumbTexture(idx, url) {
  thumbUrls[idx] = url;
  loader.load(url, tex => {
   tex.colorSpace = T.SRGBColorSpace;
   tex.anisotropy = 4;
   items[idx].uniforms.uTex.value = tex;
  });
  if (isOpen && activeIndex === idx && !fullUrls[idx]) {
   modalImg.src = url;
  }
 }

 function acceptFullCard(idx, url) {
  if (fullUrls[idx]) return;
  fullUrls[idx] = url;
  if (isOpen && activeIndex === idx) {
   modalImg.src = url;
   modalImg.classList.remove('preview');
   if (loadingPill) loadingPill.hidden = true;
  }
 }

 // Single-connection streaming unpacker for bundled WebP packs (thumbs 57KB, full 899KB)
 async function streamPack(pack, onItem) {
  const res = await fetch(pack.url);
  if (!res.ok) throw Error('HTTP ' + res.status);
  const bytes = new Uint8Array(pack.total);
  let offset = 0, idx = 0, itemStart = 0;
  function flush() {
   while (idx < pack.sizes.length && itemStart + pack.sizes[idx] <= offset) {
    const len = pack.sizes[idx];
    const slice = bytes.subarray(itemStart, itemStart + len);
    const url = URL.createObjectURL(new Blob([slice], { type: 'image/webp' }));
    onItem(idx, url);
    itemStart += len;
    idx++;
   }
  }
  if (res.body?.getReader) {
   const reader = res.body.getReader();
   while (offset < pack.total) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes.set(value, offset);
    offset += value.length;
    flush();
   }
  } else {
   bytes.set(new Uint8Array(await res.arrayBuffer()), 0);
   offset = pack.total;
   flush();
  }
 }

 // Fetch one tiny WebP card (~19-68 KB) with hard 7s stall timeout + clean retry.
 async function fetchCard(idx, isPriority = false) {
  if (fullUrls[idx]) return fullUrls[idx];
  if (inFlight.has(idx)) return inFlight.get(idx);
  const src = HANDWRITTEN_CARDS[idx].src;
  const run = (async () => {
   for (let attempt = 0; attempt < 2; attempt++) {
    const ctrl = new AbortController();
    if (!isPriority) bgAbort = ctrl;
    const timer = setTimeout(() => ctrl.abort(), isPriority ? 7000 : 12000);
    try {
     const res = await fetch(src, { signal: ctrl.signal, priority: isPriority ? 'high' : 'low', cache: attempt ? 'reload' : 'default' });
     if (!res.ok) throw Error('HTTP ' + res.status);
     const blob = await res.blob();
     clearTimeout(timer);
     const url = URL.createObjectURL(blob);
     acceptFullCard(idx, url);
     return url;
    } catch (e) {
     clearTimeout(timer);
     if (!isPriority && ctrl.signal.aborted) return null; // Preempted cleanly by a user click!
     if (attempt) console.warn('Card fetch failed', idx, e);
    } finally {
     if (bgAbort === ctrl) bgAbort = null;
    }
   }
   // Final resilient fallback directly via browser <img> pipeline
   if (isPriority && isOpen && activeIndex === idx && !fullUrls[idx]) {
    modalImg.onload = () => { modalImg.classList.remove('preview'); if (loadingPill) loadingPill.hidden = true; };
    modalImg.src = src;
   }
   return null;
  })();
  inFlight.set(idx, run);
  try { return await run; }
  finally { inFlight.delete(idx); }
 }

 // Polite 1-at-a-time background preloader: yields IMMEDIATELY whenever user opens an uncached card,
 // and always prioritizes neighboring cards (active+1, active-1) first so swiping is 0ms instant!
 async function runBgQueue() {
  if (bgRunning) return;
  bgRunning = true;
  try {
   while (true) {
    if (priorityActive) { await new Promise(r => setTimeout(r, 200)); continue; }
    const n = HANDWRITTEN_CARDS.length;
    let nextIdx = -1;
    if (isOpen && activeIndex >= 0) {
     for (const off of [1, -1, 2, -2]) {
      const cand = ((activeIndex + off) % n + n) % n;
      if (!fullUrls[cand]) { nextIdx = cand; break; }
     }
    }
    if (nextIdx < 0) {
     for (let i = 0; i < n; i++) {
      if (!fullUrls[i]) { nextIdx = i; break; }
     }
    }
    if (nextIdx < 0) break; // All 14 cached in RAM!
    await fetchCard(nextIdx, false);
   }
  } finally {
   bgRunning = false;
  }
 }

 // Load all 14 tiny thumbnails immediately in ONE 37KB request, then gently warm full cards in background.
 if (typeof CARD_PACKS !== 'undefined') {
  streamPack(CARD_PACKS.thumbs, applyThumbTexture).catch(() => {
   HANDWRITTEN_CARDS.forEach((c, i) => applyThumbTexture(i, c.thumb));
  });
 } else {
  HANDWRITTEN_CARDS.forEach((c, i) => applyThumbTexture(i, c.thumb));
 }
 setTimeout(() => { void runBgQueue(); }, 2200);

 const dotButtons = HANDWRITTEN_CARDS.map((card, idx) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'card-dot';
  b.title = String(idx + 1).padStart(2, '0');
  b.setAttribute('aria-label', `第 ${idx + 1} 封`);
  b.addEventListener('click', () => showCard(idx));
  modalDots?.appendChild(b);
  return b;
 });

 function updateBadge() {
  if (!treeBadgeCount) return;
  treeBadgeCount.textContent = openedSet.size ? `${openedSet.size}/${HANDWRITTEN_CARDS.length}` : '';
 }

 function showCard(index) {
  const n = HANDWRITTEN_CARDS.length;
  activeIndex = ((index % n) + n) % n;
  const card = HANDWRITTEN_CARDS[activeIndex];
  openedSet.add(activeIndex);
  items[activeIndex].uniforms.uOpened.value = 1;
  updateBadge();

  modalFrame.classList.toggle('is-tall', Boolean(card.tall));
  modalImg.alt = `${card.title} — 手写圣诞信`;
  modalImg.onload = null;
  if (modalPaper) modalPaper.scrollTop = 0;

  if (fullUrls[activeIndex]) {
   // 0ms instant RAM display!
   priorityActive = false;
   modalImg.src = fullUrls[activeIndex];
   modalImg.classList.remove('preview');
   if (loadingPill) loadingPill.hidden = true;
   void runBgQueue();
  } else {
   // Preempt any background card download immediately so 100% bandwidth serves THIS card (~19-68KB)!
   if (bgAbort) bgAbort.abort();
   priorityActive = true;
   modalImg.src = thumbUrls[activeIndex] || card.thumb;
   modalImg.classList.add('preview');
   if (loadingPill) loadingPill.hidden = false;
   const target = activeIndex;
   fetchCard(target, true).finally(() => {
    if (activeIndex === target) priorityActive = false;
    void runBgQueue();
   });
  }

  modalIndex.textContent = `LETTER ${String(activeIndex + 1).padStart(2, '0')} / ${n}`;
  modalTitle.textContent = card.title;
  modalSub.textContent = card.subtitle;

  dotButtons.forEach((b, i) => {
   b.classList.toggle('active', i === activeIndex);
   b.classList.toggle('read', openedSet.has(i));
  });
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
  priorityActive = false;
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

 const projPos = new T.Vector3();

 // Exact screen-space projected picking (automatically matches mobile camera.setViewOffset!)
 // Guarantees generous fingertip tap accuracy on phones without ever missing into a chapter skip.
 function pick(clientX, clientY, camera, canvas, generous = false) {
  if (visibleOpacity < 0.35 || isOpen) return -1;
  group.updateMatrixWorld(true);
  const rect = canvas.getBoundingClientRect();
  const small = innerWidth <= 600;
  // On tap inside/around the tree, allow a generous fingertip hit radius (46px mobile / 34px desktop)
  const maxDist = generous ? (small ? 56 : 38) : (small ? 36 : 26);
  let bestIdx = -1;
  let bestScore = Infinity;

  for (let i = 0; i < items.length; i++) {
   items[i].mesh.getWorldPosition(projPos);
   projPos.project(camera);
   if (projPos.z < -1 || projPos.z > 1) continue;
   const sx = rect.left + (projPos.x * 0.5 + 0.5) * rect.width;
   const sy = rect.top + (-projPos.y * 0.5 + 0.5) * rect.height;
   const dist = Math.hypot(clientX - sx, clientY - sy);
   if (dist <= maxDist) {
    // Prefer closest in pixels, with slight tie-break toward front-facing cards
    const score = dist + projPos.z * 6;
    if (score < bestScore) {
     bestScore = score;
     bestIdx = i;
    }
   }
  }
  return bestIdx;
 }

 // Also detect if a mobile tap landed anywhere on the Christmas tree body,
 // so tapping the tree opens the nearest hanging letter instead of accidentally jumping to Chapter 2!
 function pickTreeNearest(clientX, clientY, camera, canvas) {
  if (visibleOpacity < 0.35 || isOpen) return -1;
  group.updateMatrixWorld(true);
  const rect = canvas.getBoundingClientRect();
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const pts = [];
  for (let i = 0; i < items.length; i++) {
   items[i].mesh.getWorldPosition(projPos);
   projPos.project(camera);
   const sx = rect.left + (projPos.x * 0.5 + 0.5) * rect.width;
   const sy = rect.top + (-projPos.y * 0.5 + 0.5) * rect.height;
   minX = Math.min(minX, sx); maxX = Math.max(maxX, sx);
   minY = Math.min(minY, sy); maxY = Math.max(maxY, sy);
   pts.push({ i, sx, sy, z: projPos.z });
  }
  const pad = innerWidth <= 600 ? 34 : 24;
  if (clientX < minX - pad || clientX > maxX + pad || clientY < minY - pad || clientY > maxY + pad) return -1;
  let best = -1, bestDist = Infinity;
  for (const p of pts) {
   const d = Math.hypot(clientX - p.sx, clientY - p.sy);
   if (d < bestDist) { bestDist = d; best = p.i; }
  }
  return best;
 }

 return {
  get isOpen() { return isOpen; },
  open,
  close,
  getProjectedCards(camera, canvas) {
   group.updateMatrixWorld(true);
   const rect = canvas.getBoundingClientRect();
   return items.map((it, i) => {
    it.mesh.getWorldPosition(projPos);
    projPos.project(camera);
    return {
     index: i,
     x: rect.left + (projPos.x * 0.5 + 0.5) * rect.width,
     y: rect.top + (-projPos.y * 0.5 + 0.5) * rect.height,
    };
   });
  },
  handleMove(clientX, clientY, camera, canvas) {
   const idx = pick(clientX, clientY, camera, canvas, false);
   hoveredIndex = idx;
   canvas.style.cursor = idx >= 0 ? 'pointer' : '';
   if (hoverTip) {
    if (idx >= 0 && innerWidth > 600) {
     hoverTip.textContent = `✦ ${String(idx + 1).padStart(2, '0')}`;
     hoverTip.style.left = `${clientX}px`;
     hoverTip.style.top = `${clientY - 18}px`;
     hoverTip.hidden = false;
    } else {
     hoverTip.hidden = true;
    }
   }
  },
  handleTap(clientX, clientY, camera, canvas) {
   let idx = pick(clientX, clientY, camera, canvas, true);
   if (idx < 0) idx = pickTreeNearest(clientX, clientY, camera, canvas);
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

   const mobileBoost = innerWidth <= 600 ? 1.38 : 1.08;
   threadMat.opacity = 0.50 * visibleOpacity;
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
    it.swing.rotation.z = Math.sin(time * (0.95 + (i % 3) * 0.18) + it.seed) * 0.055;
    it.swing.rotation.x = Math.cos(time * 0.72 + it.seed) * 0.035;
    const s = (0.76 + 0.24 * visibleOpacity) * mobileBoost * (1 + it.hover * 0.24);
    it.swing.scale.setScalar(s);
   }
  },
 };
}
