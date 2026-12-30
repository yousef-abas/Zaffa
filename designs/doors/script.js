history.scrollRestoration = 'manual';
// بيانات العميل: بتيجي من المحرر في المعاينة، أو من window.ZAFFA في الدعوة النهائية
const Z = (() => { try { return window.ZAFFA || (window.parent !== window && window.parent.ZAFFA_PREVIEW) || (window.opener && window.opener.ZAFFA_PREVIEW) || {}; } catch (e) { return window.ZAFFA || {}; } })();
const zDate = fallback => { const d = Z.d ? new Date(Z.d) : null; return d && !isNaN(d) ? d : new Date(fallback); };
const zMap = q => /^https:\/\//.test(Z.m || '') ? Z.m : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const zPlan = () => String(Z.p || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => { const m = l.match(/^(\S+)\s+(.+)$/); return m ? [m[1], m[2]] : ['', l]; });
const zNames = (groom, bride) => [Z.g && Z.g.trim() || groom, Z.b && Z.b.trim() || bride];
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
