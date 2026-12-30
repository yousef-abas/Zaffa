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
// عدّل هنا: الميعاد والمكان (بيانات تجريبية)
const WEDDING = zDate('2027-02-15T19:00:00');
const VENUE = Z.v || 'اسم القاعة، القاهرة';
const MAP_QUERY = Z.v || 'Cairo, Egypt';
const [GROOM, BRIDE] = zNames('محمد', 'سلمى');
const RSVP = String(Z.w || '').replace(/\D/g, '') || '201019564616'; // رقم اللي هيستقبل الردود

const $ = id => document.getElementById(id);
document.title = 'دعوة فرح ' + GROOM + ' و' + BRIDE;
document.querySelectorAll('.frame h1').forEach((h, i) => h.textContent = i ? BRIDE : GROOM);
document.querySelector('.seal em').innerHTML = '';
document.querySelector('.seal em').append(GROOM[0] + ' و ' + BRIDE[0]);
const ar = n => n.toLocaleString('ar-EG', { useGrouping: false });

$('date').textContent = WEDDING.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
$('venue').textContent = VENUE;
$('map').src = 'https://www.google.com/maps?output=embed&hl=ar&q=' + encodeURIComponent(MAP_QUERY);
$('mapLink').href = zMap(MAP_QUERY);
if (zPlan().length) document.querySelector('.zigzag').replaceChildren(...zPlan().map(([t, n]) => { const li = document.createElement('li'), b = document.createElement('b'), ic = document.createElement('span'); b.textContent = t; ic.className = 'ic'; ic.textContent = '✨'; li.append(b, n, ic); return li; }));
if (Z.dr) document.querySelector('.colors').previousElementSibling.textContent = Z.dr;
zGallery(document.querySelector('.hero'), { cls: 'reveal', color: '#c2a26a', title: 'لحظاتنا', before: '' });
{ const zs = document.querySelector('.zg-sec h2'); if (zs) zs.insertAdjacentHTML('afterend', '<img class="divider" src="assets/divider.svg" alt="">'); }

$('cover').onclick = () => {
  scrollTo(0, 0);
  $('cover').classList.add('open');
  setTimeout(() => document.querySelector('.hero').classList.add('live'), 700);
  burst();
  setTimeout(() => { $('cover').classList.add('gone'); document.body.classList.remove('locked'); }, 2200);
};

function tick() {
  const t = Math.max(0, Math.floor((WEDDING - Date.now()) / 1000));
  $('d').textContent = ar(Math.floor(t / 86400));
  $('h').textContent = ar(Math.floor(t / 3600) % 24);
  $('m').textContent = ar(Math.floor(t / 60) % 60);
  $('s').textContent = ar(t % 60);
}
tick(); setInterval(tick, 1000);

const seen = new IntersectionObserver(list => list.forEach(e => e.isIntersecting && e.target.classList.add('show')), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => seen.observe(el));

// الرد بيتبعت على الواتساب
$('form').onsubmit = e => {
  e.preventDefault();
  const [count, note] = [e.target.querySelector('input[type=number]').value, e.target.querySelector('textarea').value];
  const text = 'أنا ' + $('guest').value + ($('attend').value === 'yes' ? '، جاي وعددنا ' + count : '، للأسف مش هقدر أحضر') + (note ? '\n' + note : '');
  open('https://wa.me/' + RSVP + '?text=' + encodeURIComponent(text));
  $('thanks').textContent = 'كمّل الإرسال من الواتساب';
};

document.querySelectorAll('.zigzag li').forEach(el => seen.observe(el));

// Falling petals and gold dust
const cv = $('petals'), cx = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W, H, bits = [];
function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
size(); addEventListener('resize', size);
function bit(y, gold) {
  return { x: Math.random() * W, y, r: gold ? 1 + Math.random() * 2 : 5 + Math.random() * 7,
    vy: .4 + Math.random() * .9, a: Math.random() * 6, va: (Math.random() - .5) * .04, gold,
    c: ['#a8324f', '#d9828f', '#f1c9c4'][Math.random() * 3 | 0] };
}
function burst() { if (!calm) for (let i = 0; i < 70; i++) bits.push({ ...bit(-Math.random() * H, i % 3 === 0), once: true }); }
if (!calm) for (let i = 0; i < 34; i++) bits.push(bit(Math.random() * H, i % 2 === 0));
(function draw() {
  cx.clearRect(0, 0, W, H);
  bits = bits.filter(p => !(p.once && p.y > H + 20));
  for (const p of bits) {
    p.y += p.vy * (p.once ? 2.4 : 1); p.a += p.va; p.x += Math.sin(p.a * 2) * .6;
    if (p.y > H + 20 && !p.once) { p.y = -20; p.x = Math.random() * W; }
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a);
    cx.globalAlpha = p.gold ? .5 + .5 * Math.sin(p.a * 9) : .8;
    cx.fillStyle = p.gold ? '#e7c77a' : p.c;
    cx.beginPath();
    if (p.gold) cx.arc(0, 0, p.r, 0, 7);
    else { cx.ellipse(0, 0, p.r * .55, p.r, 0, 0, 7); }
    cx.fill(); cx.restore();
  }
  requestAnimationFrame(draw);
})();
