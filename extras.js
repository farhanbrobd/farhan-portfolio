/* Farhan portfolio extras: fixes, light mode, flip cards, fog demo, confetti */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lang = () => (typeof currentLang !== 'undefined' ? currentLang : 'en');
  const tx = (tag, en, bn, cls = '') =>
    `<${tag} class="${cls}" data-en="${en}" data-bn="${bn}">${lang() === 'bn' ? bn : en}</${tag}>`;
  const say = (el, en, bn) => {
    el.dataset.en = en; el.dataset.bn = bn;
    const s = lang() === 'bn' ? bn : en;
    if (el.textContent !== s) el.textContent = s;
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.head.insertAdjacentHTML('beforeend', `<style>
  /* bug fixes */
  #hero-profile-tilt.hero-enter{opacity:1;animation:heroFadeUp .8s .3s backwards,fxFloat 6s ease-in-out 1.1s infinite}
  @keyframes fxFloat{50%{translate:0 -10px}}
  .glass-card.reveal.is-visible:hover{transform:translateY(-4px)}
  /* flip */
  #interests .glass-card{cursor:pointer}
  #interests .fx-back{position:absolute;inset:0;z-index:5;padding:24px;display:flex;align-items:center;text-align:center;justify-content:center;background:linear-gradient(135deg,#D4AF37,#B8860B);color:#07080A;font-weight:600;font-size:14px;line-height:1.7;transform:rotateY(90deg);opacity:0;transition:.45s;pointer-events:none}
  #interests .fx-on .fx-back{transform:none;opacity:1}
  .fx-btn{padding:10px 16px;border-radius:12px;border:1px solid #D4AF37;color:#D4AF37;font-weight:700;font-size:13px}
  .fx-btn:hover,.fx-btn:focus-visible{background:#D4AF37;color:#07080A}
  .fx-led{width:16px;height:16px;border-radius:50%;display:inline-block;opacity:.18}
  .fx-led.on{opacity:1;box-shadow:0 0 14px currentColor}
  /* light mode */
  html.light body{background:#FAF6EC;color:#1f2330}
  html.light :is(header,main,footer) :is(.text-white,.text-slate-100,.text-slate-200){color:#171a26}
  html.light :is(header,main,footer) :is(.text-slate-300,.text-slate-400,.text-brand-gray){color:#4b5066}
  html.light :is(header,main,footer) :is(.text-brand-gold,.fx-btn){color:#80620a}
  html.light :is(.glass-card,.glass-nav,.beam-inner,footer,.filter-pill:not(.is-active),.marquee-wrap,[class*="bg-brand-card"],[class*="bg-brand-dark"],input,textarea){background:#fffdf8!important;border-color:#e6d9b0}
  html.light :is(input,textarea){color:#171a26}
  html.light .gold-gradient-text{background-image:linear-gradient(110deg,#7a5c08,#b8860b,#7a5c08)}
  html.light #ambient-canvas,html.light .ambient-orb{opacity:.3}
  </style>`);

  /* 1. light / dark */
  const theme = document.createElement('button');
  theme.className = 'px-3 py-1.5 rounded-lg border border-brand-gold/30 text-brand-gold';
  theme.setAttribute('aria-label', 'Light or dark mode');
  const setTheme = light => {
    document.documentElement.classList.toggle('light', light);
    theme.textContent = light ? '🌙' : '☀️';
    try { localStorage.setItem('fm-theme', light ? 'light' : 'dark'); } catch (e) {}
  };
  let saved; try { saved = localStorage.getItem('fm-theme'); } catch (e) {}
  setTheme(saved === 'light');
  theme.onclick = () => setTheme(!document.documentElement.classList.contains('light'));
  $('#lang-toggle')?.before(theme);

  /* 2. flip cards */
  const backs = [
    ['Upazila champion in preset speech (2024) and 1st in Rajshahi Division (2023).', 'নির্ধারিত বক্তৃতায় উপজেলা চ্যাম্পিয়ন (২০২৪) ও রাজশাহী বিভাগে ১ম (২০২৩)।'],
    ['Bishad Bhromon appeared in Prothom Alo on 27 September 2025.', 'প্রথম আলোতে ‘বিষাদ ভ্রমণ’ প্রকাশিত হয় ২৭ সেপ্টেম্বর ২০২৫।'],
    ['Built a result sheet and admit card generator for school use.', 'স্কুলের জন্য ফলাফল ও প্রবেশপত্র তৈরির সিস্টেম বানিয়েছি।'],
    ['2nd place in Nazrul Sangeet at Upazila level.', 'উপজেলা পর্যায়ে নজরুলসঙ্গীতে ২য় স্থান।'],
    ['3rd place in the Precise Energy Olympiad.', 'প্রিসাইজ এনার্জি অলিম্পিয়াডে ৩য় স্থান।']
  ];
  $$('#interests .glass-card').forEach((card, i) => {
    if (!backs[i]) return;
    card.insertAdjacentHTML('beforeend', tx('div', ...backs[i], 'fx-back'));
    const back = card.lastElementChild;
    back.style.position = 'absolute';
    card.tabIndex = 0;
    const flip = () => card.classList.toggle('fx-on');
    card.onclick = flip;
    card.onkeydown = e => { if (e.key === 'Enter') flip(); };
  });

  const head = (en, bn) => `<div class="text-center space-y-3">${tx('h3', en, bn, 'text-3xl font-extrabold text-slate-100')}<div class="h-1 w-20 gold-gradient-bg mx-auto rounded-full"></div></div>`;

  /* 3. fog demo (3D) */
  $('#projects')?.insertAdjacentHTML('afterend', `<section id="fog-demo" class="space-y-6">
    ${head('Smart LiDAR: fog braking simulation', 'স্মার্ট লাইডার: কুয়াশায় অটো ব্রেক সিমুলেশন')}
    <div class="glass-card rounded-3xl p-3 sm:p-6 space-y-4 max-w-5xl mx-auto">
      <div style="position:relative;border-radius:18px;overflow:hidden;background:#0b0f14;color:#fff">
        <div id="fx-road" style="height:min(70vh,500px);min-height:340px"></div>
        <div style="position:absolute;left:10px;right:10px;top:10px;display:flex;justify-content:space-between;gap:8px;font:600 12px/1.4 sans-serif;text-shadow:0 1px 4px #000">
          <span id="fx-status"></span><span id="fx-read" style="font-family:monospace"></span></div>
        <div style="position:absolute;left:10px;bottom:10px"><i class="fx-led" id="led-g" style="color:#22c55e;background:#22c55e"></i> <i class="fx-led" id="led-y" style="color:#facc15;background:#facc15"></i> <i class="fx-led" id="led-r" style="color:#ef4444;background:#ef4444"></i></div>
      </div>
      <label class="block text-xs">${tx('span', 'Fog', 'কুয়াশা')}<input id="fx-fog" type="range" min="0" max="100" value="45" class="w-full accent-yellow-500"></label>
      <label class="block text-xs">${tx('span', 'Speed', 'গতি')}<input id="fx-speed" type="range" min="20" max="100" value="55" class="w-full accent-yellow-500"></label>
      <div class="flex flex-wrap gap-3 justify-center">
        <button type="button" class="fx-btn" id="fx-put">${tx('span', 'Cow on the road', 'রাস্তায় গরু')}</button>
        <button type="button" class="fx-btn" id="fx-clear">${tx('span', 'Clear road', 'রাস্তা ফাঁকা')}</button>
        <button type="button" class="fx-btn" id="fx-cam">${tx('span', 'Change view', 'ভিউ বদলান')}</button>
      </div>
      <ul id="fx-log" class="text-xs text-slate-300 space-y-1" aria-live="polite"></ul>
      <details class="text-xs text-slate-300"><summary>3D model credits</summary><p><a href="https://sketchfab.com/3d-models/generic-sedan-car-58c33766470d46e7b2aed542650494e5" target="_blank" rel="noopener">Generic Sedan Car</a> by Márcio Meireles; <a href="https://sketchfab.com/3d-models/zebu-bull-8de29dda35fb4b4296a60908c9ff97c4" target="_blank" rel="noopener">Zebu Bull</a> by Mily; <a href="https://sketchfab.com/3d-models/mango-tree-4b186052228d43d8b3fbb63213677de8" target="_blank" rel="noopener">Mango Tree</a> by stealth86; <a href="https://sketchfab.com/3d-models/bamboo-asset-pack-fdaa56cdca54492495de029b89d83ff7" target="_blank" rel="noopener">Bamboo Asset Pack</a> by InverseNormal; <a href="https://sketchfab.com/3d-models/low-poly-grass-clump-3d-model-c3b062200f134a3f81e30064c3c3de00" target="_blank" rel="noopener">Low Poly Grass Clump 3D Model</a> by TatangSutari; <a href="https://sketchfab.com/3d-models/coconut-tree-low-poly-8c5d6b661b2f4c37834d87cd187eb907" target="_blank" rel="noopener">Coconut Tree Low poly</a> by Pixel_Monster; <a href="https://sketchfab.com/3d-models/banana-tree-low-poly-97a50ee6d93d4d8cb2c455a64a6d17c2" target="_blank" rel="noopener">Banana Tree (Low Poly)</a> by EmiyaSyahriel; <a href="https://sketchfab.com/3d-models/village-hut-house-4d3ba38407ab4825b7b25bd69896f9a7" target="_blank" rel="noopener">Village Hut house</a> by nayan pachori; <a href="https://sketchfab.com/3d-models/wooden-boat-77ac6ee9b69e49179279da0fb2560efa" target="_blank" rel="noopener">Wooden Boat</a> by lpfeffer; <a href="https://sketchfab.com/3d-models/auto-rickshaw-44776bcb34e04c1a8b9c18a70376304e" target="_blank" rel="noopener">Auto Rickshaw</a> by rSquare. CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), resized and simplified. Textures and sky: Poly Haven.</p></details>
    </div></section>`);

  const host = $('#fx-road');
  const cdn = 'https://cdn.jsdelivr.net/npm/three@0.128.0/';
  const load = f => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = cdn + f; s.onload = ok; s.onerror = no; document.head.append(s);
  });
  const files = ['build/three.min.js', ...['shaders/CopyShader', 'shaders/LuminosityHighPassShader', 'postprocessing/EffectComposer', 'postprocessing/RenderPass', 'postprocessing/ShaderPass', 'postprocessing/UnrealBloomPass', 'objects/Reflector', 'loaders/GLTFLoader', 'loaders/RGBELoader'].map(f => `examples/js/${f}.js`)];
  const fail = () => say(host, '3D could not load on this device.', 'এই ডিভাইসে 3D লোড হয়নি।');
  if (host) {
    const near = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      try { for (const f of files) await load(f); await build(); } catch (err) { console.error(err); fail(); }
    }, { rootMargin: '400px' });
    near.observe(host);
  }

  async function build() {
    const T = THREE, V = T.Vector3, A = './assets/';
    const ren = new T.WebGLRenderer({ antialias: true });
    ren.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    host.append(ren.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(52, 1, 0.1, 300);
    scene.fog = new T.FogExp2(new T.Color(0.55, 0.6, 0.62), 0.03);
    scene.background = scene.fog.color;
    const note = document.createElement('div');
    note.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center';
    say(note, 'Loading the scene…', 'দৃশ্য লোড হচ্ছে…'); host.style.position = 'relative'; host.append(note);
    const gl = new T.GLTFLoader(), tl = new T.TextureLoader();
    const names = ['car', 'zebu', 'mango', 'bamboo', 'grass', 'coconut', 'banana', 'hut', 'boat', 'cng'];
    const M = {};
    await Promise.all(names.map(async n => { try { M[n] = await gl.loadAsync(A + n + '.glb'); } catch (e) { console.warn(n, e); } }));
    if (!Object.keys(M).length) throw new Error('No models loaded');
    new T.RGBELoader().setDataType(T.UnsignedByteType).load(A + 'sky.hdr', h => {
      scene.environment = new T.PMREMGenerator(ren).fromEquirectangular(h).texture; h.dispose();
    });
    scene.add(new T.HemisphereLight(0xdde8f0, 0x4a4530, 0.6));
    const sun = new T.DirectionalLight(0xffd2a0, 1.6); sun.position.set(-20, 14, -30); scene.add(sun);

    /* scale a model to a real size and stand it on the ground */
    const fit3 = (gltf, size, byLength) => {
      const o = gltf.scene, box = new T.Box3(), p = new V();
      o.updateMatrixWorld(true);
      o.traverse(m => {
        if (!m.isMesh) return;
        m.material.side = T.DoubleSide;
        if (m.material.transparent || m.material.alphaTest) { m.material.transparent = false; m.material.alphaTest = 0.45; }
        if (m.isSkinnedMesh) { m.skeleton.update(); m.frustumCulled = false; }
        const a = m.geometry.attributes.position;
        for (let i = 0; i < a.count; i++) {
          if (m.isSkinnedMesh) m.boneTransform(i, p); else p.fromBufferAttribute(a, i);
          box.expandByPoint(p.applyMatrix4(m.matrixWorld));
        }
      });
      const d = box.getSize(new V()), c = box.getCenter(new V());
      const s = size / (byLength ? Math.max(d.x, d.z) : d.y);
      o.position.set(-c.x * s, -box.min.y * s, -c.z * s); o.scale.multiplyScalar(s);
      const g = new T.Group(); g.add(o); return g;
    };
    const rnd = (a, b) => a + Math.random() * (b - a);
    const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

    /* instanced scenery, repeats every 120 units */
    const world = new T.Group(); scene.add(world);
    const plant = (name, size, list, byLength) => {
      if (!M[name]) return;
      const g = fit3(M[name], size, byLength); g.updateMatrixWorld(true);
      const d = new T.Object3D(), mx = new T.Matrix4();
      g.traverse(m => {
        if (!m.isMesh) return;
        const n = new T.InstancedMesh(m.geometry, m.material, list.length * 2);
        list.forEach(([x, z, s = 1, r = rnd(0, 6.28)], i) => [0, -120].forEach((dz, k) => {
          d.position.set(x, 0, z + dz); d.rotation.y = r; d.scale.setScalar(s); d.updateMatrix();
          n.setMatrixAt(i * 2 + k, mx.multiplyMatrices(d.matrix, m.matrixWorld));
        }));
        n.frustumCulled = false; world.add(n);
      });
    };
    plant('mango', 8, many(7, i => [i % 2 ? rnd(8, 11) : rnd(-9, -8), -i * 17, rnd(0.8, 1.15)]));
    plant('coconut', 9, many(14, i => [i % 2 ? rnd(12, 24) : rnd(-9.5, -6.5), -i * 8.5, rnd(0.8, 1.2)]));
    plant('banana', 3, many(18, i => [rnd(8, 15), -i * 6.6, rnd(0.7, 1.2)]));
    plant('bamboo', 7, many(6, i => [rnd(20, 30), -i * 20, rnd(0.8, 1.2)]));
    plant('grass', 0.55, many(90, i => [i % 3 ? rnd(5.6, 8) : rnd(-8, -5.4), rnd(-120, 0), rnd(0.6, 1.3)]));
    plant('hut', 3.4, many(4, i => [rnd(15, 19), -i * 30 - 12, 1, -1.57]));

    /* ground, road, river */
    const map = (f, rx, ry, color) => {
      const t = tl.load(A + f + '.jpg'); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
      if (color) t.encoding = T.sRGBEncoding; return t;
    };
    const ground = [];
    const strip = (name, w, x, y, ry, rough) => {
      const rx = Math.max(1, Math.round(w / 4));
      const m = new T.MeshStandardMaterial({ map: map(name + '_diff', rx, ry, true), normalMap: map(name + '_nor_gl', rx, ry), roughness: rough });
      const o = new T.Mesh(new T.PlaneGeometry(w, 240), m); o.rotation.x = -Math.PI / 2; o.position.set(x, y, -60); scene.add(o);
      ground.push([m, ry / 240]);
    };
    strip('asphalt_02', 7.6, 0, 0.02, 60, 0.6);
    [-4.7, 4.7].forEach(x => strip('brown_mud_02', 1.8, x, 0.01, 90, 0.95));
    strip('leafy_grass', 60, 35.6, 0, 60, 1); strip('leafy_grass', 4, -7.5, 0, 60, 1); strip('leafy_grass', 30, -40, 0, 60, 1);
    const mirror = new T.Reflector(new T.PlaneGeometry(15.6, 240), { textureWidth: 512, textureHeight: 512, color: 0x506466 });
    mirror.rotation.x = -Math.PI / 2; mirror.position.set(-17.3, -0.01, -60); scene.add(mirror);
    const dashes = new T.InstancedMesh(new T.BoxGeometry(0.12, 0.02, 2), new T.MeshStandardMaterial({ color: 0xbbb7a4 }), 60);
    many(60, i => dashes.setMatrixAt(i, new T.Matrix4().makeTranslation(0, 0.04, -i * 4))); dashes.frustumCulled = false; world.add(dashes);

    /* vehicles, zebu, boat */
    const put = (name, size, byLength, x, y, z, ry, parent = scene) => {
      const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
      if (M[name]) g.add(fit3(M[name], size, byLength)); return g;
    };
    const car = new T.Group(); car.position.x = -1.8; scene.add(car);
    put('car', 4.5, true, 0, 0.03, 0, Math.PI, car);
    const cng = put('cng', 2.7, true, 1.8, 0.03, -60, 0);
    const boat = put('boat', 5, true, -15, -0.15, -20, 0);
    const cow = put('zebu', 1.9, false, 7, 0, -14, -0.6);
    const mixer = M.zebu && M.zebu.animations[0] ? new T.AnimationMixer(M.zebu.scene) : null;
    if (mixer) mixer.clipAction(M.zebu.animations[0]).play();
    const blob = new T.Mesh(new T.PlaneGeometry(2.2, 4.6), new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.35, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.035; car.add(blob);

    /* volumetric headlight beams and LiDAR ray */
    const vs = 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
    const beam = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
      uniforms: { k: { value: 0.1 } }, vertexShader: vs,
      fragmentShader: 'uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(1.,.85,.6,pow(u.y,3.)*k);}'
    });
    [-0.6, 0.6].forEach(x => {
      const c = new T.Mesh(new T.ConeGeometry(1.2, 9, 32, 1, true).translate(0, -4.5, 0).rotateX(Math.PI / 2), beam);
      c.position.set(x, 0.7, -2.2); car.add(c);
    });
    const laser = new T.Mesh(new T.BoxGeometry(0.02, 0.02, 1), new T.MeshBasicMaterial({ color: new T.Color(4, 0.1, 0.1) }));
    laser.position.y = 0.6; car.add(laser);

    /* bloom, tone mapping, colour grading */
    const comp = new T.EffectComposer(ren, new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType }));
    comp.addPass(new T.RenderPass(scene, cam));
    comp.addPass(new T.UnrealBloomPass(new T.Vector2(512, 512), 0.45, 0.4, 0.9));
    comp.addPass(new T.ShaderPass({
      uniforms: { tDiffuse: { value: null } }, vertexShader: vs,
      fragmentShader: 'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec3 c=texture2D(tDiffuse,u).rgb;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.05);c*=mix(vec3(.94,.99,1.06),vec3(1.06,1.01,.93),l);c*=1.-.45*pow(distance(u,vec2(.5)),2.);gl_FragColor=vec4(c,1.);}'
    }));
    const fit = () => {
      const w = host.clientWidth, h = host.clientHeight;
      ren.setSize(w, h); comp.setSize(w, h); cam.aspect = w / h; cam.fov = w < h * 1.2 ? 68 : 48; cam.updateProjectionMatrix();
    };
    new ResizeObserver(fit).observe(host); fit(); note.remove();

    let dist = null, last = 0, off = 0, stopped = false, seen = false, view = 0;
    const views = [[[2.6, 3, 8], [-2, 1, -7]], [[-1.8, 1.5, -2.4], [-1.8, 1.1, -14]], [[9, 2.8, -3], [-4, 1, -5]]];
    const eye = new V(...views[0][0]), aim = new V(...views[0][1]), goal = new V();
    $('#fx-put').onclick = () => { dist = 150; stopped = false; };
    $('#fx-clear').onclick = () => { dist = null; stopped = false; };
    $('#fx-cam').onclick = () => { view = (view + 1) % 3; };
    const frame = ms => {
      const t = ms / 1000, dt = Math.min(t - last || 0, 0.05); last = t;
      const zone = dist === null || dist > 50 ? 0 : dist > 20 ? 1 : 2;
      const v = +$('#fx-speed').value * [1, 0.5, 0][zone], fog = $('#fx-fog').value / 100;
      if (dist !== null) dist = Math.max(20, dist - v * 0.6 * dt);
      const move = v * 0.16 * dt; off = (off + move) % 120;
      world.position.z = off;
      ground.forEach(([m, k]) => { m.map.offset.y = m.normalMap.offset.y = (off * k) % 1; });
      scene.fog.density = 0.006 + fog * 0.07;
      beam.uniforms.k.value = 0.03 + fog * 0.2;
      const z = -(3.6 + (dist ?? 150) * 0.12);
      if (dist === null) { cow.position.set(7, 0, -14); cow.rotation.y = -0.6; }
      else { cow.position.set(-1.7, 0, z - 0.8); cow.rotation.y = Math.PI / 2; }
      if (mixer && !calm) mixer.update(dt);
      laser.scale.z = dist === null ? 18 : -z - 2.2; laser.position.z = -2.2 - laser.scale.z / 2;
      cng.position.z += (6 * dt) + move; if (cng.position.z > 15) cng.position.z = -90;
      cng.visible = dist === null || cng.position.z > z + 4;
      boat.position.z = -20 + Math.sin(t * 0.08) * 12; boat.position.y = -0.15 + Math.sin(t) * 0.03;
      eye.lerp(goal.set(...views[view][0]), 0.06); aim.lerp(goal.set(...views[view][1]), 0.06);
      cam.position.copy(eye); cam.lookAt(aim);
      car.visible = view !== 1;
      ['g', 'y', 'r'].forEach((k, i) => $('#led-' + k).classList.toggle('on', i === zone));
      say($('#fx-status'), ...[['Road clear', 'রাস্তা নিরাপদ'], ['Warning: slowing down', 'সতর্কতা: গতি অর্ধেক'], ['Emergency brake!', 'জরুরি ব্রেক!']][zone]);
      $('#fx-read').textContent = `LiDAR ${dist === null ? '--' : Math.round(dist)} cm | ${Math.round(v)}%`;
      if (zone === 2 && !stopped) {
        stopped = true;
        const li = document.createElement('li'), time = new Date().toLocaleTimeString();
        say(li, `${time}: Car stopped near Ishwardi (demo alert)`, `${time}: ঈশ্বরদীর কাছে গাড়ি থেমেছে (ডেমো অ্যালার্ট)`);
        $('#fx-log').prepend(li);
        while ($('#fx-log').children.length > 3) $('#fx-log').lastChild.remove();
      }
      comp.render();
      if (seen) requestAnimationFrame(frame);
    };
    new IntersectionObserver(([e]) => {
      const was = seen; seen = e.isIntersecting;
      if (seen && !was) requestAnimationFrame(frame);
    }).observe(host);
  }

  /* 4. confetti on certificates */
  $$('#certificates button').forEach(b => b.addEventListener('click', () => {
    if (calm) return;
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('i');
      p.style.cssText = `position:fixed;top:-12px;left:${Math.random() * 100}vw;width:7px;height:12px;z-index:80;pointer-events:none;background:${['#D4AF37', '#FFF5C0', '#10b981'][i % 3]}`;
      document.body.append(p);
      p.animate([{ transform: 'none' }, { transform: `translate(${Math.random() * 80 - 40}px,105vh) rotate(${Math.random() * 720}deg)` }],
        { duration: 1500 + Math.random() * 1500, easing: 'ease-in' }).onfinish = () => p.remove();
    }
  }));

  /* menu link to the demo */
  $('#mobile-menu')?.insertAdjacentHTML('afterbegin', `<a href="#fog-demo" onclick="toggleMobileMenu()" class="px-3 py-2 text-sm font-bold text-brand-gold">${tx('span', 'Fog braking demo', 'কুয়াশা ডেমো')}</a>`);
});
