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
const WEDDING = zDate('2027-04-23T20:00:00+02:00');
const VENUE = Z.v || 'اسم القاعة';
const ADDRESS = Z.v ? '' : 'القاهرة، مصر';
const MAP_QUERY = Z.v || 'Cairo, Egypt';
const RSVP = String(Z.w || '').replace(/\D/g, '') || '201019564616'; // رقم اللي هيستقبل الردود

const $ = s => document.querySelector(s);
const ar = n => n.toLocaleString('ar-EG', { useGrouping: false });
$('#date').textContent = WEDDING.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
$('#time').textContent = 'في تمام الساعة ' + WEDDING.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
$('#venue').textContent = VENUE;
$('#address').textContent = ADDRESS;
$('#map').href = zMap(MAP_QUERY);
const [GROOM, BRIDE] = zNames('آدم', 'نور');
document.querySelectorAll('.hero h1 span').forEach((s, i) => s.textContent = i ? BRIDE : GROOM);
$('.sign').textContent = GROOM + ' و ' + BRIDE;
document.title = 'دعوة زفاف ' + GROOM + ' و' + BRIDE;
zGallery(document.querySelector('.hero'), { cls: 'rv', color: '#d8b45a', h2cls: 'gold', title: 'لحظاتنا', before: '<img class="crest" src="assets/crest.png" alt="">' });
function tick() {
  const t = Math.max(0, Math.floor((WEDDING - Date.now()) / 1000));
  $('#d').textContent = ar(Math.floor(t / 86400));
  $('#h').textContent = ar(Math.floor(t / 3600) % 24);
  $('#m').textContent = ar(Math.floor(t / 60) % 60);
  $('#s').textContent = ar(t % 60);
}
tick(); setInterval(tick, 1000);

const seen = new IntersectionObserver(l => l.forEach(e => e.isIntersecting && e.target.classList.add('show')), { threshold: .2 });
$('#doors').onclick = () => {
  scrollTo(0, 0);
  $('#doors').classList.add('open');
  setTimeout(() => {
    document.body.classList.remove('locked');
    document.querySelectorAll('.rv').forEach(s => seen.observe(s));
  }, 3000);
};
$('#rsvp').onsubmit = e => {
  e.preventDefault();
  const name = new FormData(e.target).get('name').trim();
  if (!name) return;
  open('https://wa.me/' + RSVP + '?text=' + encodeURIComponent('أنا ' + name + ' وبأكد حضوري'));
  $('#thanks').textContent = 'كمّل الإرسال من الواتساب';
};

const cv = $('#glow'), c = cv.getContext('2d');
let W, H;
const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
size(); addEventListener('resize', size);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const dots = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.4, v: .0002 + Math.random() * .0006, k: Math.random() * 7 }));
  (function draw(t) {
    c.clearRect(0, 0, W, H);
    const w = Math.min(W, 480), x0 = (W - w) / 2;
    for (const d of dots) {
      d.y -= d.v; if (d.y < 0) d.y = 1;
      const x = x0 + d.x * w + Math.sin(t / 1500 + d.k) * 10, y = d.y * H;
      const g = c.createRadialGradient(x, y, 0, x, y, d.r * 4);
      g.addColorStop(0, 'rgba(255,236,170,.95)'); g.addColorStop(1, 'rgba(255,200,90,0)');
      c.globalAlpha = .35 + .65 * Math.abs(Math.sin(t / 900 + d.k));
      c.fillStyle = g; c.fillRect(x - d.r * 4, y - d.r * 4, d.r * 8, d.r * 8);
    }
    requestAnimationFrame(draw);
  })(0);
}
