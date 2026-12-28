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

  /* 3. fog demo */
  $('#projects')?.insertAdjacentHTML('afterend', `<section id="fog-demo" class="space-y-6">
    ${head('Smart LiDAR: fog braking demo', 'স্মার্ট লাইডার: কুয়াশায় অটো ব্রেক ডেমো')}
    <div class="glass-card rounded-3xl p-4 sm:p-8 space-y-4 max-w-4xl mx-auto">
      ${tx('p', 'Add fog, then place an obstacle. This is a browser simulation of the idea.', 'কুয়াশা বাড়ান, তারপর বাধা রাখুন। এটি ধারণাটির একটি সিমুলেশন।', 'text-sm text-slate-300 text-center')}
      <canvas id="fx-road" width="600" height="220" class="w-full rounded-2xl" aria-label="Car and obstacle simulation"></canvas>
      <div class="flex items-center justify-between flex-wrap gap-3 text-sm font-bold">
        <span><i class="fx-led" id="led-g" style="background:#22c55e;color:#22c55e"></i> <i class="fx-led" id="led-y" style="background:#facc15;color:#facc15"></i> <i class="fx-led" id="led-r" style="background:#ef4444;color:#ef4444"></i></span>
        <span id="fx-status" class="text-brand-gold"></span>
        <span id="fx-read" class="font-mono text-slate-100"></span>
      </div>
      <label class="block text-xs">${tx('span', 'Fog', 'কুয়াশা')}<input id="fx-fog" type="range" min="0" max="100" value="40" class="w-full accent-yellow-500"></label>
      <label class="block text-xs">${tx('span', 'Speed', 'গতি')}<input id="fx-speed" type="range" min="20" max="100" value="60" class="w-full accent-yellow-500"></label>
      <div class="flex flex-wrap gap-3 justify-center">
        <button type="button" class="fx-btn" id="fx-put">${tx('span', 'Place obstacle', 'বাধা রাখুন')}</button>
        <button type="button" class="fx-btn" id="fx-clear">${tx('span', 'Remove obstacle', 'বাধা সরান')}</button>
      </div>
      <ul id="fx-log" class="text-xs text-slate-300 space-y-1" aria-live="polite"></ul>
    </div></section>`);

  const cv = $('#fx-road');
  if (cv) {
    const c = cv.getContext('2d');
    let dist = null, road = 0, last = 0, stopped = false, seen = false;
    $('#fx-put').onclick = () => { dist = 150; stopped = false; };
    $('#fx-clear').onclick = () => { dist = null; stopped = false; };
    const box = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    const frame = t => {
      const dt = Math.min((t - last) / 1000 || 0, 0.05); last = t;
      const zone = dist === null || dist > 50 ? 0 : dist > 20 ? 1 : 2;
      const v = +$('#fx-speed').value * [1, 0.5, 0][zone];
      if (dist !== null) dist = Math.max(20, dist - v * 0.6 * dt);
      road = (road + v * 2 * dt) % 80;
      box('#111827', 0, 0, 600, 220); box('#374151', 0, 120, 600, 80);
      for (let x = -road; x < 600; x += 80) box('#e5e7eb', x, 180, 40, 4);
      box(zone === 2 ? '#ef4444' : '#D4AF37', 30, 118, 100, 34);
      box('#F3E5AB', 50, 95, 55, 25);
      c.fillStyle = '#000';
      [52, 108].forEach(x => { c.beginPath(); c.arc(x, 155, 13, 0, 7); c.fill(); });
      const ox = 130 + (dist ?? 200) * 2.2;
      if (dist !== null) box('#f97316', ox, 100, 28, 60);
      const g = c.createLinearGradient(130, 0, 600, 0), a = $('#fx-fog').value / 100;
      g.addColorStop(0, 'rgba(203,213,225,0)'); g.addColorStop(1, `rgba(203,213,225,${a})`);
      box(g, 130, 0, 470, 220);
      box(`rgba(203,213,225,${a * 0.35})`, 130, 0, 470, 220);
      c.strokeStyle = '#ff3b3b'; c.lineWidth = 2; c.setLineDash([8, 6]);
      c.beginPath(); c.moveTo(130, 132); c.lineTo(Math.min(ox, 600), 132); c.stroke(); c.setLineDash([]);
      ['g', 'y', 'r'].forEach((k, i) => $('#led-' + k).classList.toggle('on', i === zone));
      say($('#fx-status'), ...[['Road clear', 'রাস্তা নিরাপদ'], ['Warning: slowing down', 'সতর্কতা: গতি অর্ধেক'], ['Emergency brake!', 'জরুরি ব্রেক!']][zone]);
      $('#fx-read').textContent = `${dist === null ? '--' : Math.round(dist)} cm | ${Math.round(v)}%`;
      if (zone === 2 && !stopped) {
        stopped = true;
        const li = document.createElement('li');
        const time = new Date().toLocaleTimeString();
        say(li, `${time}: Car stopped near Ishwardi (demo alert)`, `${time}: ঈশ্বরদীর কাছে গাড়ি থেমেছে (ডেমো অ্যালার্ট)`);
        $('#fx-log').prepend(li);
        while ($('#fx-log').children.length > 3) $('#fx-log').lastChild.remove();
      }
      if (seen) requestAnimationFrame(frame);
    };
    new IntersectionObserver(([e]) => {
      const was = seen; seen = e.isIntersecting;
      if (seen && !was) requestAnimationFrame(frame);
    }).observe(cv);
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
