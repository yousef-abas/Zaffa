history.scrollRestoration = 'manual';
const WEDDING = new Date('2027-04-23T19:30:00+02:00');
const VENUE = 'اسم القاعة';
const ADDRESS = 'القاهرة، مصر';
const MAP_QUERY = 'Cairo, Egypt';
const PROGRAM = [['٧:٣٠', 'استقبال الضيوف'], ['٨:٠٠', 'عقد القران'], ['٩:٠٠', 'زفة العروسين'], ['١٠:٠٠', 'العشاء'], ['١١:٠٠', 'تقطيع التورتة والسهرة']];

const $ = s => document.querySelector(s);
const ar = n => n.toLocaleString('ar-EG', { useGrouping: false });
$('#date').textContent = $('#heroDate').textContent = WEDDING.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Cairo' });
$('#time').textContent = 'من الساعة ' + WEDDING.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Cairo' });
$('#venue').textContent = VENUE;
$('#address').textContent = ADDRESS;
$('#map').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_QUERY);
$('#program').innerHTML = PROGRAM.map(([t, n]) => `<li><time>${t}</time><i></i><span>${n}</span></li>`).join('');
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
  $('#thanks').textContent = (f.get('go') === 'yes' ? 'في انتظاركم يا ' : 'هنفتقدكم يا ') + f.get('name').trim() + ' (نسخة تجريبية: الرد لسه مش بيتحفظ)';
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
