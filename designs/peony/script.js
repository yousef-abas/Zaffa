history.scrollRestoration = 'manual';
// بيانات العميل: بتيجي من المحرر في المعاينة، أو من window.ZAFFA في الدعوة النهائية
const Z = (() => { try { return window.ZAFFA || (window.parent !== window && window.parent.ZAFFA_PREVIEW) || (window.opener && window.opener.ZAFFA_PREVIEW) || {}; } catch (e) { return window.ZAFFA || {}; } })();
const zDate = fallback => { const d = Z.d ? new Date(Z.d) : null; return d && !isNaN(d) ? d : new Date(fallback); };
const zMap = q => /^https:\/\//.test(Z.m || '') ? Z.m : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const zPlan = () => String(Z.p || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => { const m = l.match(/^(\S+)\s+(.+)$/); return m ? [m[1], m[2]] : ['', l]; });
const zNames = (groom, bride) => [Z.g && Z.g.trim() || groom, Z.b && Z.b.trim() || bride];

/* معرض صور العروسين (بيظهر بس لما العميل يرفع صور) */
function zGallery(after, o) {
  const ph = (Array.isArray(Z.photos) ? Z.photos : []).filter(Boolean).slice(0, 6);
  if (!ph.length || !after) return;
  if (!document.getElementById('zg-css')) {
    const st = document.createElement('style'); st.id = 'zg-css';
    st.textContent = '.zg-sec{position:relative;text-align:center}.zg{position:relative;width:min(320px,82vw);aspect-ratio:4/5;margin:18px auto 0;border-radius:180px 180px 18px 18px;overflow:hidden;border:3px solid var(--zg,#c9a35a);outline:1px solid var(--zg,#c9a35a);outline-offset:7px;box-shadow:0 18px 40px #0005;background:#0002;touch-action:pan-y}.zg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity 1.1s ease,transform 5s ease}.zg img.on{opacity:1;transform:none}.zg-dots{display:flex;justify-content:center;gap:8px;margin-top:20px}.zg-dots button{width:9px;height:9px;padding:0;border:0;border-radius:50%;background:var(--zg,#c9a35a);opacity:.35;cursor:pointer;transition:opacity .3s,transform .3s}.zg-dots button.on{opacity:1;transform:scale(1.35)}@media(prefers-reduced-motion:reduce){.zg img{transition:none;transform:none}}';
    document.head.append(st);
  }
  const sec = document.createElement('section');
  sec.className = 'zg-sec ' + (o.cls || '');
  sec.style.setProperty('--zg', o.color || '#c9a35a');
  sec.innerHTML = (o.before || '') + '<h2' + (o.h2cls ? ' class="' + o.h2cls + '"' : '') + '>' + (o.title || 'لحظاتنا') + '</h2><div class="zg" role="img" aria-label="صور العروسين"></div><div class="zg-dots"></div>';
  const box = sec.querySelector('.zg'), dots = sec.querySelector('.zg-dots');
  ph.forEach((src, i) => {
    const im = new Image(); im.src = src; im.alt = ''; box.append(im);
    if (ph.length > 1) { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'صورة ' + (i + 1)); b.onclick = () => go(i, true); dots.append(b); }
  });
  let n = 0, timer = 0;
  const go = (i, user) => {
    n = (i + ph.length) % ph.length;
    box.querySelectorAll('img').forEach((im, k) => im.classList.toggle('on', k === n));
    dots.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === n));
    if (user) { clearInterval(timer); timer = setInterval(() => go(n + 1), 3800); }
  };
  let x0 = null;
  box.addEventListener('pointerdown', e => x0 = e.clientX);
  box.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; go(n + (Math.abs(dx) > 30 ? (dx < 0 ? 1 : -1) : 1), true); });
  go(0); if (ph.length > 1) timer = setInterval(() => go(n + 1), 3800);
  after.after(sec);
  return sec;
}
const WEDDING = zDate('2027-04-23T19:30:00+02:00');
const VENUE = Z.v || 'اسم القاعة';
const ADDRESS = Z.v ? '' : 'القاهرة، مصر';
const MAP_QUERY = Z.v || 'Cairo, Egypt';
const PROGRAM = zPlan().length ? zPlan() : [['٧:٣٠', 'استقبال الضيوف'], ['٨:٠٠', 'عقد القران'], ['٩:٠٠', 'زفة العروسين'], ['١٠:٠٠', 'العشاء'], ['١١:٠٠', 'تقطيع التورتة والسهرة']];

const $ = s => document.querySelector(s);
const ar = n => n.toLocaleString('ar-EG', { useGrouping: false });
$('#date').textContent = $('#heroDate').textContent = WEDDING.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Cairo' });
$('#time').textContent = 'من الساعة ' + WEDDING.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Cairo' });
$('#venue').textContent = VENUE;
$('#address').textContent = ADDRESS;
$('#map').href = zMap(MAP_QUERY);
const [GROOM, BRIDE] = zNames('آدم', 'نور');
document.querySelectorAll('.hero h1 span').forEach((s, i) => s.textContent = i ? BRIDE : GROOM);
$('.sign').textContent = GROOM + ' و ' + BRIDE;
document.title = 'دعوة زفاف ' + GROOM + ' و' + BRIDE;
if (Z.dr) $('.colors').previousElementSibling.textContent = Z.dr;
zGallery(document.querySelector('.lace'), { cls: 'rv', color: '#c9a77a', title: 'لحظاتنا' });
$('#program').replaceChildren(...PROGRAM.map(([t, n]) => { const li = document.createElement('li'), tm = document.createElement('time'), sp = document.createElement('span'); tm.textContent = t; sp.textContent = n; li.append(tm, document.createElement('i'), sp); return li; }));
function tick() {
  const t = Math.max(0, Math.floor((WEDDING - Date.now()) / 1000));
  $('#d').textContent = ar(Math.floor(t / 86400));
  $('#h').textContent = ar(Math.floor(t / 3600) % 24);
  $('#m').textContent = ar(Math.floor(t / 60) % 60);
  $('#s').textContent = ar(t % 60);
}
tick(); setInterval(tick, 1000);

document.querySelectorAll('.pearls').forEach(svg => {
  const strands = [[0, 46, 60], [30, 100, 42], [55, 100, 78], [0, 70, 108]];
  let out = '<defs><radialGradient id="p' + svg.dataset.drop + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#ece4d6"/><stop offset="1" stop-color="#a8987f"/></radialGradient></defs>';
  for (const [a, b, sag] of strands) {
    const n = Math.round((b - a) * .6);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      out += `<circle cx="${a + (b - a) * t}%" cy="${sag * 4 * t * (1 - t) - 4}" r="${i % 6 === 3 ? 5.5 : 3.6}" fill="url(#p${svg.dataset.drop})"/>`;
    }
  }
  svg.innerHTML = out;
});

const music = $('#music'), mute = $('#mute');
if (Z.song) music.src = Z.song;
const play = () => music.play().then(() => mute.classList.remove('off'), () => mute.classList.add('off'));
mute.onclick = () => music.paused ? play() : (music.pause(), mute.classList.add('off'));

const seen = new IntersectionObserver(l => l.forEach(e => e.isIntersecting && e.target.classList.add('show')), { threshold: .15 });
$('#env').onclick = () => {
  if ($('#env').classList.contains('open')) return;
  scrollTo(0, 0);
  music.volume = .6;
  play();
  mute.hidden = false;
  $('#env').classList.add('open');
  setTimeout(() => {
    document.body.classList.remove('locked');
    document.querySelector('main').inert = false;
    document.querySelectorAll('.rv').forEach(s => seen.observe(s));
  }, 2600);
};
$('#rsvp').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = f.get('name').trim(), yes = f.get('go') === 'yes', wa = String(Z.w || '').replace(/\D/g, '');
  if (wa) {
    open('https://wa.me/' + wa + '?text=' + encodeURIComponent('أنا ' + name + (yes ? ' وهحضر الفرح، عددنا ' + f.get('n') : ' وبعتذر عن الحضور، ألف مبروك')));
    $('#thanks').textContent = 'كمّل الإرسال من الواتساب';
    return;
  }
  $('#thanks').textContent = (yes ? 'في انتظاركم يا ' : 'هنفتقدكم يا ') + name + ' (نسخة تجريبية: الرد لسه مش بيتحفظ)';
};

const cv = $('#petals'), c = cv.getContext('2d');
let W, H;
const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
size(); addEventListener('resize', size);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const img = new Image();
  img.src = 'assets/blossom.png';
  const fl = Array.from({ length: 22 }, () => ({ x: Math.random(), y: Math.random(), s: 12 + Math.random() * 18, v: .3 + Math.random() * .6, k: Math.random() * 7 }));
  img.onload = () => (function draw(t) {
    c.clearRect(0, 0, W, H);
    const w = Math.min(W, 480), x0 = (W - w) / 2;
    for (const f of fl) {
      f.y += f.v / H;
      if (f.y > 1.05) { f.y = -.05; f.x = Math.random(); }
      c.save();
      c.translate(x0 + f.x * w + Math.sin(t / 1400 + f.k) * 22, f.y * H);
      c.rotate(t / 2600 * (f.k > 3.5 ? 1 : -1) + f.k);
      c.scale(1, .55 + .45 * Math.abs(Math.sin(t / 1100 + f.k)));
      c.drawImage(img, -f.s / 2, -f.s / 2, f.s, f.s);
      c.restore();
    }
    requestAnimationFrame(draw);
  })(0);
}
