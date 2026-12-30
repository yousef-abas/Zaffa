history.scrollRestoration = 'manual';
// عدّل هنا: الميعاد والمكان (بيانات تجريبية)
const WEDDING = new Date('2027-02-15T19:00:00');
const VENUE = 'اسم القاعة، القاهرة';
const MAP_QUERY = 'Cairo, Egypt';
const GROOM = 'محمد', BRIDE = 'سلمى';
const RSVP = '201019564616'; // رقم اللي هيستقبل الردود

const $ = id => document.getElementById(id);
document.title = 'دعوة فرح ' + GROOM + ' و' + BRIDE;
document.querySelectorAll('.frame h1').forEach((h, i) => h.textContent = i ? BRIDE : GROOM);
document.querySelector('.seal em').innerHTML = '';
document.querySelector('.seal em').append(GROOM[0] + ' و ' + BRIDE[0]);
const ar = n => n.toLocaleString('ar-EG', { useGrouping: false });

$('date').textContent = WEDDING.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
$('venue').textContent = VENUE;
$('map').src = 'https://www.google.com/maps?output=embed&hl=ar&q=' + encodeURIComponent(MAP_QUERY);
$('mapLink').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_QUERY);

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
