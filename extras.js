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
    </div></section>`);

  const host = $('#fx-road');
  const cdn = 'https://cdn.jsdelivr.net/npm/three@0.128.0/';
  const load = f => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = cdn + f; s.onload = ok; s.onerror = no; document.head.append(s);
  });
  const files = ['build/three.min.js', ...['shaders/CopyShader', 'shaders/LuminosityHighPassShader', 'postprocessing/EffectComposer', 'postprocessing/RenderPass', 'postprocessing/ShaderPass', 'postprocessing/UnrealBloomPass', 'objects/Reflector'].map(f => `examples/js/${f}.js`)];
  const fail = () => say(host, '3D could not load on this device.', 'এই ডিভাইসে 3D লোড হয়নি।');
  if (host) {
    const near = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      try { for (const f of files) await load(f); build(); } catch (err) { console.error(err); fail(); }
    }, { rootMargin: '400px' });
    near.observe(host);
  }

  function build() {
    const T = THREE, V = T.Vector3;
    const ren = new T.WebGLRenderer({ antialias: true });
    ren.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    host.append(ren.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, 0.1, 300);
    scene.fog = new T.FogExp2(0xaeb9bd, 0.03);
    scene.background = scene.fog.color;

    const paint = (w, h, fn, rx = 1, ry = 1) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'));
      const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
    };
    const noise = (base, dots, rx, ry) => paint(256, 256, g => {
      g.fillStyle = base; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 5000; i++) { g.fillStyle = dots[i % dots.length]; g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
    }, rx, ry);
    /* sky environment for PBR reflections */
    const sky = paint(256, 128, g => {
      const l = g.createLinearGradient(0, 0, 0, 128);
      ['#53708c', '#e8c6a0', '#3a4232'].forEach((c, i) => l.addColorStop(i / 2, c));
      g.fillStyle = l; g.fillRect(0, 0, 256, 128);
    });
    sky.mapping = T.EquirectangularReflectionMapping;
    scene.environment = new T.PMREMGenerator(ren).fromEquirectangular(sky).texture;
    scene.add(new T.HemisphereLight(0xcfe0ee, 0x3b3a25, 0.7));
    const sun = new T.DirectionalLight(0xffd3a1, 0.9); sun.position.set(-20, 14, -30); scene.add(sun);

    const mat = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.85, ...o });
    const add = (geo, m, x = 0, y = 0, z = 0, p = scene) => {
      const o = new T.Mesh(geo, m); o.position.set(x, y, z); p.add(o); return o;
    };
    const box = (w, h, d) => new T.BoxGeometry(w, h, d);
    const cyl = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n);
    const ball = r => new T.SphereGeometry(r, 16, 12);
    const flat = (w, h, m, x, y, z = -60) => { const o = add(new T.PlaneGeometry(w, h), m, x, y, z); o.rotation.x = -Math.PI / 2; return o; };

    /* ground, road, river */
    const asphalt = noise('#34363a', ['#24262a', '#46484c', '#55565a'], 3, 80);
    flat(7.6, 240, mat(0xffffff, { map: asphalt, bumpMap: asphalt, bumpScale: 0.02, roughness: 0.55 }), 0, 0.02);
    const soil = noise('#76634a', ['#5f4f38', '#8d7a5c'], 2, 90);
    [-4.7, 4.7].forEach(x => flat(1.8, 240, mat(0xffffff, { map: soil }), x, 0.01));
    const paddy = noise('#5d6f30', ['#7d8c3a', '#44561f', '#b3a24c'], 8, 60);
    flat(60, 240, mat(0xffffff, { map: paddy }), 35.5, 0);
    flat(4, 240, mat(0xffffff, { map: paddy }), -7.5, 0);
    flat(30, 240, mat(0xffffff, { map: paddy }), -40, 0);
    const mirror = new T.Reflector(new T.PlaneGeometry(16, 240), { textureWidth: 512, textureHeight: 512, color: 0x6f7f80 });
    mirror.rotation.x = -Math.PI / 2; mirror.position.set(-17.5, -0.02, -60); scene.add(mirror);
    const ripple = noise('#808080', ['#999999', '#666666'], 3, 40);
    const water = mat(0x2d4a48, { transparent: true, opacity: 0.45, roughness: 0.15, bumpMap: ripple, bumpScale: 0.08 });
    flat(16, 240, water, -17.5, 0.01);

    /* instanced scenery, repeats every 120 units */
    const world = new T.Group(); scene.add(world);
    const dummy = new T.Object3D();
    const scatter = (geo, m, list) => {
      const n = new T.InstancedMesh(geo, m, list.length * 2);
      list.forEach((a, i) => [0, -120].forEach((dz, k) => {
        const [x, y, z, s = 1, ry = 0, rz = 0] = a;
        dummy.position.set(x, y, z + dz); dummy.rotation.set(0, ry, rz, 'YXZ'); dummy.scale.setScalar(s);
        dummy.updateMatrix(); n.setMatrixAt(i * 2 + k, dummy.matrix);
      }));
      n.frustumCulled = false; world.add(n);
    };
    const rnd = (a, b) => a + Math.random() * (b - a);
    const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
    const bark = mat(0x5a4632), leaf = mat(0x2f5a2a, { side: T.DoubleSide });
    /* coconut and date palms */
    const palms = many(22, i => [i % 2 ? rnd(5.8, 9) : rnd(-9, -6), 0, -i * 5.4, rnd(0.8, 1.25)]);
    scatter(cyl(0.11, 0.2, 5).translate(0, 2.5, 0), bark, palms);
    const frond = new T.PlaneGeometry(0.6, 2.4, 1, 6).rotateX(-Math.PI / 2).translate(0, 0, -1.2);
    const pos = frond.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const d = -pos.getZ(i) / 2.4;
      pos.setY(i, Math.sin(d * 2.6) * 0.7 - d * 0.5); pos.setX(i, pos.getX(i) * (1 - d * 0.85));
    }
    frond.computeVertexNormals();
    scatter(frond, leaf, palms.flatMap(([x, , z, s]) => many(9, k => [x, 5 * s, z, s, k * 0.7])));
    /* mango and jackfruit canopies */
    const trees = many(30, i => [i % 2 ? rnd(8, 22) : rnd(-9, -7), 0, -i * 4, rnd(0.7, 1.3)]);
    scatter(cyl(0.18, 0.26, 2).translate(0, 1, 0), bark, trees);
    scatter(new T.IcosahedronGeometry(0.85, 1), mat(0x355e2b, { flatShading: true }),
      trees.flatMap(([x, , z, s]) => many(6, () => [x + rnd(-1, 1) * s, (2.4 + rnd(-0.4, 0.8)) * s, z + rnd(-1, 1), s * rnd(0.6, 1)])));
    /* paddy blades and roadside grass */
    scatter(new T.ConeGeometry(0.05, 0.6, 3).translate(0, 0.3, 0), mat(0x8a9a3c),
      many(2600, () => [Math.random() < 0.75 ? rnd(5.7, 24) : rnd(-9.4, -4.8), 0, rnd(-120, 0), rnd(0.5, 1.2), 0, rnd(-0.3, 0.3)]));
    /* tin roof homes, poles, milestones */
    const homes = many(4, i => [rnd(13, 18), 0, -i * 30 - 12]);
    scatter(box(3, 1.8, 2.4).translate(0, 0.9, 0), mat(0xb59a76), homes);
    scatter(new T.ConeGeometry(2.5, 1.3, 4).rotateY(Math.PI / 4).translate(0, 2.4, 0), mat(0x8c969c, { metalness: 0.7, roughness: 0.4 }), homes);
    const poles = many(6, i => [5.2, 0, -i * 20]);
    scatter(cyl(0.07, 0.1, 6).translate(0, 3, 0), mat(0x777770), poles);
    scatter(box(1.3, 0.08, 0.08).translate(0, 5.7, 0), bark, poles);
    scatter(box(0.35, 0.6, 0.18).translate(0, 0.3, 0), mat(0xe8e2cf), many(4, i => [-4.3, 0, -i * 30]));
    scatter(box(0.12, 0.02, 2), mat(0xe8e4d4), many(30, i => [0, 0.04, -i * 4]));

    /* zebu cow */
    const cow = color => {
      const g = new T.Group(), m = mat(color);
      add(ball(0.6), m, 0, 1.05, 0, g).scale.set(1.5, 0.85, 0.8);
      add(ball(0.27), m, -0.4, 1.55, 0, g);
      add(cyl(0.17, 0.27, 0.7), m, -0.95, 1.35, 0, g).rotation.z = 0.8;
      add(box(0.55, 0.3, 0.3), m, -1.3, 1.6, 0, g);
      [-0.13, 0.13].forEach(z => add(new T.ConeGeometry(0.05, 0.3, 6), mat(0x2a241c), -1.15, 1.88, z, g));
      [-0.55, 0.55].forEach(x => [-0.28, 0.28].forEach(z => add(cyl(0.11, 0.07, 0.8), m, x, 0.4, z, g)));
      scene.add(g); return g;
    };
    const hazard = cow(0x9a5a35); hazard.visible = false;
    const grazing = [cow(0xd8d0c0), cow(0x4a332a)];
    grazing.forEach((c, i) => c.position.set(i ? 11 : 7.5, 0, i ? -30 : -14));

    /* boat, birds, cranes */
    const boat = new T.Group(); scene.add(boat); boat.position.set(-15, 0.1, -20);
    add(ball(1), mat(0x5b3a22), 0, 0, 0, boat).scale.set(0.8, 0.35, 2.8);
    add(new T.CylinderGeometry(0.65, 0.65, 1.7, 16, 1, true, -Math.PI / 2, Math.PI), mat(0xa48a55, { side: T.DoubleSide }), 0, 0.2, 0, boat).rotation.x = -Math.PI / 2;
    const bird = (s, color) => {
      const g = new T.Group(); add(ball(0.12), mat(color), 0, 0, 0, g).scale.z = 2;
      g.wings = [-1, 1].map(d => { const w = new T.Group(); g.add(w); add(box(0.6, 0.02, 0.18), mat(color), d * 0.3, 0, 0, w); w.d = d; return w; });
      g.scale.setScalar(s); scene.add(g); return g;
    };
    const birds = many(7, i => bird(0.8, 0x1d2024));
    many(5, () => bird(1, 0xf4f4ee)).forEach(b => { b.position.set(rnd(6, 14), 0.5, rnd(-35, -5)); add(cyl(0.02, 0.02, 0.5), mat(0x222222), 0, -0.3, 0, b); });

    /* car */
    const car = new T.Group(); car.position.x = -1.8; scene.add(car);
    const shell = (pts, width, m) => {
      const s = new T.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
      const g = new T.ExtrudeGeometry(s, { depth: width, bevelThickness: 0.09, bevelSize: 0.09, bevelSegments: 4 });
      g.translate(0, 0, -width / 2).rotateY(Math.PI / 2); add(g, m, 0, 0, 0, car);
    };
    shell([[-2, 0.4], [2.05, 0.4], [2.15, 0.75], [1.9, 0.95], [0.9, 1.05], [-1.5, 1.08], [-2.05, 0.95]], 1.65, mat(0x7a0f1a, { metalness: 0.65, roughness: 0.22 }));
    shell([[-1.3, 1.1], [0.95, 1.08], [0.3, 1.6], [-0.7, 1.62]], 1.45, mat(0x0d1822, { metalness: 0.9, roughness: 0.06 }));
    const glow = (c, i) => mat(0x111111, { emissive: c, emissiveIntensity: i });
    const tail = glow(0xff1020, 0.8);
    [-0.6, 0.6].forEach(x => { add(box(0.4, 0.12, 0.08), tail, x, 0.85, 2.14, car); add(box(0.35, 0.14, 0.08), glow(0xfff1cf, 2), x, 0.75, -2.22, car); });
    const wheels = [];
    [-0.86, 0.86].forEach(x => [-1.35, 1.35].forEach(z => {
      const w = new T.Group(); w.position.set(x, 0.38, z); car.add(w); wheels.push(w);
      add(cyl(0.38, 0.38, 0.28, 28).rotateZ(Math.PI / 2), mat(0x101010), 0, 0, 0, w);
      add(box(0.3, 0.44, 0.08), mat(0xc9ced3, { metalness: 1, roughness: 0.25 }), 0, 0, 0, w);
      add(box(0.3, 0.08, 0.44), mat(0xc9ced3, { metalness: 1, roughness: 0.25 }), 0, 0, 0, w);
    }));
    flat(2.3, 4.8, new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.35 }), -1.8, 0.05, 0);
    /* volumetric headlight beams */
    const beam = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
      uniforms: { k: { value: 0.2 } },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(1.,.9,.7,pow(u.y,2.)*k);}'
    });
    [-0.6, 0.6].forEach(x => add(new T.ConeGeometry(1.4, 10, 32, 1, true).translate(0, -5, 0).rotateX(Math.PI / 2), beam, x, 0.75, -2.2, car));
    const laser = add(box(0.03, 0.03, 1), new T.MeshBasicMaterial({ color: 0xff2233 }), 0, 0.95, 0, car);

    /* bloom and colour grading */
    const comp = new T.EffectComposer(ren);
    comp.addPass(new T.RenderPass(scene, cam));
    comp.addPass(new T.UnrealBloomPass(new T.Vector2(512, 512), 0.7, 0.5, 0.82));
    comp.addPass(new T.ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);c=(c-.5)*1.08+.51;c*=mix(vec3(.92,.99,1.08),vec3(1.08,1.01,.92),l);c*=1.-.55*pow(distance(u,vec2(.5)),2.);c+=(fract(sin(dot(u,vec2(12.9,78.2)))*43758.5)-.5)*.025;gl_FragColor=vec4(c,1.);}'
    }));
    const fit = () => {
      const w = host.clientWidth, h = host.clientHeight;
      ren.setSize(w, h); comp.setSize(w, h); cam.aspect = w / h; cam.fov = w < h * 1.2 ? 68 : 52; cam.updateProjectionMatrix();
    };
    new ResizeObserver(fit).observe(host); fit();

    let dist = null, last = 0, off = 0, stopped = false, seen = false, view = 0;
    const views = [[[2.6, 3.6, 7.5], [-2, 1, -7]], [[-1.8, 1.9, -0.6], [-1.8, 1.2, -12]], [[9, 3, -3], [-4, 1, -5]]];
    const eye = new V(...views[0][0]), aim = new V(...views[0][1]);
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
      asphalt.offset.y = soil.offset.y = paddy.offset.y = 0;
      asphalt.offset.y = (off / 3) % 1;
      wheels.forEach(w => w.rotation.x -= move / 0.38);
      scene.fog.density = 0.008 + fog * 0.075;
      water.opacity = 0.4 + fog * 0.5;
      beam.uniforms.k.value = 0.05 + fog * 0.28;
      tail.emissiveIntensity = zone ? 3 : 0.8;
      hazard.visible = dist !== null;
      const z = -(3.6 + (dist ?? 150) * 0.12);
      hazard.position.set(-1.5, 0, z);
      laser.scale.z = dist === null ? 18 : -z - 2.6; laser.position.z = -2.2 - laser.scale.z / 2;
      boat.position.z = -20 + Math.sin(t * 0.08) * 12; boat.position.y = 0.1 + Math.sin(t) * 0.03;
      birds.forEach((b, i) => {
        b.position.set(((t * 2 + i * 1.3) % 40) - 20, 8 + Math.sin(t + i) * 0.4 + (i % 3) * 0.4, -28 - (i % 4));
        b.rotation.y = -Math.PI / 2;
        b.wings.forEach(w => w.rotation.z = Math.sin(t * 7 + i) * 0.6 * w.d);
      });
      eye.lerp(new V(...views[view][0]), 0.06); aim.lerp(new V(...views[view][1]), 0.06);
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
