history.scrollRestoration = 'manual';
const WEDDING = new Date('2027-04-23T20:00:00+02:00');
const VENUE = 'اسم القاعة';
const ADDRESS = 'القاهرة، مصر';
const MAP_QUERY = 'Cairo, Egypt';
const RSVP = '201019564616'; // رقم اللي هيستقبل الردود

const $ = s => document.querySelector(s);
const ar = n => n.toLocaleString('ar-EG', { useGrouping: false });
$('#date').textContent = WEDDING.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
$('#time').textContent = 'في تمام الساعة ' + WEDDING.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
$('#venue').textContent = VENUE;
$('#address').textContent = ADDRESS;
$('#map').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_QUERY);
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
