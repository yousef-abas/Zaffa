// عدّل هنا: الميعاد والمكان (بيانات تجريبية)
const WEDDING = new Date('2027-02-15T19:00:00');
const VENUE = 'اسم القاعة، القاهرة';
const MAP_QUERY = 'Cairo, Egypt';

const $ = id => document.getElementById(id);
const ar = n => n.toLocaleString('ar-EG', { useGrouping: false });

$('date').textContent = WEDDING.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
$('venue').textContent = VENUE;
$('map').src = 'https://www.google.com/maps?output=embed&hl=ar&q=' + encodeURIComponent(MAP_QUERY);
$('mapLink').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_QUERY);

$('cover').onclick = () => {
  $('cover').classList.add('open');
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

// الردود لسه مش بتتحفظ: اربط هنا بخدمة استقبال الردود
$('form').onsubmit = e => {
  e.preventDefault();
  $('thanks').textContent = 'شكراً يا ' + $('guest').value + '. (نسخة تجريبية: الرد لسه مش بيتحفظ)';
};
