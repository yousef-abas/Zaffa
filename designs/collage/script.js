// بيانات العميل: بتيجي من المحرر في المعاينة، أو من window.ZAFFA في الدعوة النهائية
const Z = (() => { try { return window.ZAFFA || (window.parent !== window && window.parent.ZAFFA_PREVIEW) || (window.opener && window.opener.ZAFFA_PREVIEW) || {}; } catch (e) { return window.ZAFFA || {}; } })();
const zDate = fallback => { const d = Z.d ? new Date(Z.d) : null; return d && !isNaN(d) ? d : new Date(fallback); };
const zMap = q => /^https:\/\//.test(Z.m || '') ? Z.m : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const zPlan = () => String(Z.p || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => { const m = l.match(/^(\S+)\s+(.+)$/); return m ? [m[1], m[2]] : ['', l]; });
const zNames = (groom, bride) => [Z.g && Z.g.trim() || groom, Z.b && Z.b.trim() || bride];
const CONFIG = {
  bride: zNames('', 'ليلى')[1],
  groom: zNames('آدم', '')[0],
  venue: Z.v || 'اسم القاعة، القاهرة',
  mapQuery: Z.v || 'Cairo, Egypt',
  // Cairo is UTC+2 on this day; summer time starts a week later, on 30 April 2027.
  date: zDate('2027-04-23T19:00:00+02:00').toISOString(),
  photos: { main: (Z.photos || [])[0] || '', second: (Z.photos || [])[1] || '' },
};

const $ = id => document.getElementById(id);
const root = document.documentElement;
const wedding = new Date(CONFIG.date);
const arabic = n => n.toLocaleString('ar-EG', { useGrouping: false });
const inCairo = options => new Intl.DateTimeFormat('ar-EG', { timeZone: 'Africa/Cairo', ...options });

document.body.insertAdjacentHTML('afterbegin', ART.DEFS);
document.querySelectorAll('[data-art]').forEach(el => {
  const photo = CONFIG.photos[el.dataset.photo];
  if (photo) {
    const img = new Image();
    img.src = photo;
    img.alt = `${CONFIG.bride} و${CONFIG.groom}`;
    el.removeAttribute('role');
    el.removeAttribute('aria-label');
    el.append(img);
  } else {
    el.innerHTML = ART[el.dataset.art](el.dataset.color);
  }
});

const dateParts = Object.fromEntries(inCairo({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(wedding).map(p => [p.type, p.value]));
const texts = {
  bride: CONFIG.bride,
  groom: CONFIG.groom,
  couple: `${CONFIG.bride} و${CONFIG.groom}`,
  venue: CONFIG.venue,
  date: `${dateParts.weekday} ${dateParts.day} ${dateParts.month} ${dateParts.year}`,
  time: inCairo({ hour: 'numeric', minute: '2-digit' }).format(wedding),
};
document.querySelectorAll('[data-text]').forEach(el => { el.textContent = texts[el.dataset.text]; });
$('names').style.setProperty('--fit', Math.min(1, 13 / (texts.couple.length + 1)));
document.title = `دعوة زفاف ${texts.couple}`;
$('map-link').href = zMap(CONFIG.mapQuery);
if (zPlan().length) document.querySelector('.plan ol').replaceChildren(...zPlan().map(([t, n]) => { const li = document.createElement('li'), tm = document.createElement('time'), d = document.createElement('div'), h = document.createElement('h3'); tm.textContent = t; h.textContent = n; d.append(h); li.append(tm, d); return li; }));
if (Z.dr) document.querySelector('.dress h2').nextElementSibling.textContent = Z.dr;

/* Opening */
const content = $('content');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

function aimPieces() {
  const env = $('env').getBoundingClientRect();
  const x = env.left + env.width / 2, y = env.top + env.height / 2;
  document.querySelectorAll('.piece').forEach((piece, i) => {
    const box = piece.getBoundingClientRect();
    piece.style.setProperty('--fx', `${x - box.left - box.width / 2}px`);
    piece.style.setProperty('--fy', `${y - box.top - box.height / 2}px`);
    piece.style.setProperty('--i', i);
  });
}

let openingFallback = 0;

function finishOpening() {
  if (!$('intro')) return;
  clearTimeout(openingFallback);
  $('intro').remove();
  root.classList.remove('closed', 'opening');
  content.inert = false;
  $('names').focus({ preventScroll: true });
}

// The head script drops the js class when an earlier script failed: leave the invitation open then.
if (root.classList.contains('js') && $('intro') && $('open')) {
  history.scrollRestoration = 'manual';
  $('open').addEventListener('click', () => {
    $('open').disabled = true;
    scrollTo(0, 0);
    if (calm.matches) return finishOpening();
    aimPieces();
    root.classList.add('opening');
    const last = [...document.querySelectorAll('.piece')].at(-1);
    last.addEventListener('animationend', finishOpening, { once: true });
    const duration = last.getAnimations?.()[0]?.effect?.getComputedTiming().endTime ?? 4300;
    // Only a safety net: the margin keeps it from cutting a slow but running animation.
    openingFallback = setTimeout(finishOpening, duration + 2000);
  });
  content.inert = true;
} else {
  root.classList.remove('js', 'closed');
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && root.classList.contains('opening')) finishOpening();
});
calm.addEventListener('change', () => {
  if (calm.matches && root.classList.contains('opening')) finishOpening();
});

/* Countdown */
const units = [['days', 86400], ['hours', 3600], ['minutes', 60], ['seconds', 1]];
function tick() {
  let left = Math.floor((wedding - Date.now()) / 1000);
  if (left <= 0) {
    $('clock').hidden = true;
    $('count-done').hidden = false;
    clearInterval(clockTimer);
    return;
  }
  units.forEach(([unit, size]) => {
    document.querySelector(`[data-unit="${unit}"]`).textContent = arabic(Math.floor(left / size));
    left %= size;
  });
}
const clockTimer = setInterval(tick, 1000);
tick();

/* RSVP, kept in this browser only */
const RSVP_KEY = 'zaffa-collage-rsvp';
const form = $('rsvp');
const attendance = () => form.elements.attend.value;

function syncCount() {
  $('count-field').hidden = attendance() === 'no';
}
function showError(id, input, visible) {
  $(id).hidden = !visible;
  input.setAttribute('aria-invalid', visible);
}
function validate() {
  const noName = !$('guest').value.trim(), noChoice = !attendance();
  showError('guest-error', $('guest'), noName);
  showError('attend-error', form.elements.attend[0], noChoice);
  if (noName) $('guest').focus();
  else if (noChoice) form.elements.attend[0].focus();
  return !noName && !noChoice;
}

form.addEventListener('change', syncCount);
form.addEventListener('input', () => {
  $('rsvp-status').textContent = '';
  if ($('guest').value.trim()) showError('guest-error', $('guest'), false);
  if (attendance()) showError('attend-error', form.elements.attend[0], false);
});
form.addEventListener('submit', event => {
  event.preventDefault();
  $('rsvp-status').textContent = '';
  if (!validate()) return;
  const attend = attendance();
  const reply = { guest: $('guest').value.trim(), attend, count: attend === 'yes' ? $('count').value : '0' };
  try {
    localStorage.setItem(RSVP_KEY, JSON.stringify(reply));
    $('rsvp-status').textContent = 'حُفظ ردك على هذا الجهاز فقط';
    $('rsvp-clear').hidden = false;
  } catch {
    $('rsvp-status').textContent = 'لم يُحفظ الرد: المتصفح يمنع التخزين';
  }
});
// Disabled in the HTML so a native submit can never put the reply in the URL.
$('rsvp-save').disabled = false;
$('rsvp-clear').addEventListener('click', () => {
  try {
    localStorage.removeItem(RSVP_KEY);
  } catch {
    $('rsvp-status').textContent = 'تعذر مسح الرد: المتصفح يمنع التخزين';
    return;
  }
  form.reset();
  syncCount();
  $('rsvp-clear').hidden = true;
  $('rsvp-status').textContent = 'مُسح الرد من هذا الجهاز';
  $('guest').focus();
});
try {
  const saved = JSON.parse(localStorage.getItem(RSVP_KEY));
  if (saved) {
    $('guest').value = saved.guest;
    form.elements.attend.value = saved.attend;
    if (saved.attend === 'yes') $('count').value = saved.count;
    $('rsvp-clear').hidden = false;
    $('rsvp-status').textContent = 'ردك محفوظ على هذا الجهاز فقط';
    syncCount();
  }
} catch {
  $('rsvp-status').textContent = 'تعذرت قراءة الرد المحفوظ';
}

/* Voice greeting: the microphone is requested only by the record button */
const MAX_SECONDS = 60;
const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
let recorder = null, micStream = null, voiceUrl = '', voiceTimer = 0, micRequest = 0;

const voiceStatus = text => { $('voice-status').textContent = text; };
const showTime = seconds => { $('voice-time').textContent = `${arabic(Math.floor(seconds / 60))}:${arabic(Math.floor(seconds % 60 / 10))}${arabic(seconds % 10)}`; };

function releaseMic() {
  clearInterval(voiceTimer);
  micStream?.getTracks().forEach(track => track.stop());
  micStream = null;
  recorder = null;
  $('record').disabled = false;
  $('record').textContent = voiceUrl ? 'سجّل من جديد' : 'ابدأ التسجيل';
  $('record').classList.remove('live');
}
function clearVoice() {
  if (voiceUrl) URL.revokeObjectURL(voiceUrl);
  voiceUrl = '';
  $('voice-audio').removeAttribute('src');
  $('voice-audio').load();
  $('voice-result').hidden = true;
  showTime(0);
}
function showVoice(blob) {
  clearVoice();
  voiceUrl = URL.createObjectURL(blob);
  $('voice-audio').src = voiceUrl;
  $('voice-result').hidden = false;
}
function offerFile(reason) {
  $('voice-fallback').hidden = false;
  voiceStatus(reason);
}

async function startRecording() {
  const request = ++micRequest;
  $('record').disabled = true;
  voiceStatus('في انتظار إذن الميكروفون');
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (error) {
    if (request !== micRequest) return;
    releaseMic();
    offerFile(error.name === 'NotAllowedError' ? 'لم يُسمح باستخدام الميكروفون' : 'الميكروفون غير متاح');
    return;
  }
  if (request !== micRequest) {
    stream.getTracks().forEach(track => track.stop());
    return;
  }
  micStream = stream;
  const chunks = [];
  try {
    const current = recorder = new MediaRecorder(stream);
    current.addEventListener('dataavailable', event => { if (event.data.size) chunks.push(event.data); });
    current.addEventListener('stop', () => {
      if (request !== micRequest) return;
      if (chunks.length) {
        showVoice(new Blob(chunks, { type: current.mimeType }));
        voiceStatus('انتهى التسجيل وأُغلق الميكروفون');
      } else {
        voiceStatus('لم يُسجَّل صوت');
      }
      releaseMic();
    });
    current.start();
  } catch {
    releaseMic();
    offerFile('التسجيل غير متاح في هذا المتصفح');
    return;
  }
  clearVoice();
  $('record').disabled = false;
  $('record').textContent = 'أوقف التسجيل';
  $('record').classList.add('live');
  voiceStatus('جارٍ التسجيل');
  const started = Date.now();
  voiceTimer = setInterval(() => {
    const seconds = Math.floor((Date.now() - started) / 1000);
    showTime(seconds);
    if (seconds >= MAX_SECONDS) stopRecording();
  }, 250);
}
function stopRecording() {
  clearInterval(voiceTimer);
  if (recorder?.state === 'recording') recorder.stop();
  micStream?.getTracks().forEach(track => track.stop());
}

if (!canRecord) {
  $('record').hidden = true;
  $('voice-time').hidden = true;
  offerFile('التسجيل غير متاح في هذا المتصفح');
}
$('record').addEventListener('click', () => recorder ? stopRecording() : startRecording());
$('voice-delete').addEventListener('click', () => {
  clearVoice();
  releaseMic();
  voiceStatus('حُذف التسجيل');
  (canRecord ? $('record') : $('voice-file')).focus();
});
$('voice-file').addEventListener('change', event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (!file.type.startsWith('audio/')) return voiceStatus('اختر ملفًا صوتيًا');
  showVoice(file);
  voiceStatus('');
});
$('voice-audio').addEventListener('error', () => {
  if (voiceUrl) voiceStatus('تعذر تشغيل هذا الملف');
});
addEventListener('pagehide', () => {
  micRequest++;
  if (recorder?.state === 'recording') recorder.stop();
  clearVoice();
  releaseMic();
  voiceStatus('');
});

/* Guest photos, kept in memory only */
const MAX_PHOTOS = 12;
$('photos').addEventListener('change', event => {
  const files = [...event.target.files];
  event.target.value = '';
  $('photo-status').textContent = '';
  const room = MAX_PHOTOS - $('gallery').children.length;
  if (files.length > room) $('photo-status').textContent = `الحد الأقصى ${arabic(MAX_PHOTOS)} صورة`;
  files.slice(0, room).forEach(addPhoto);
});
function addPhoto(file) {
  const url = URL.createObjectURL(file);
  const item = document.createElement('li'), img = new Image(), remove = document.createElement('button');
  const discard = () => { URL.revokeObjectURL(url); item.remove(); };
  img.alt = file.name;
  img.addEventListener('error', () => {
    discard();
    $('photo-status').textContent = `تعذر عرض ${file.name}`;
  });
  remove.type = 'button';
  remove.textContent = '×';
  remove.setAttribute('aria-label', `احذف ${file.name}`);
  remove.addEventListener('click', () => { discard(); $('photos').focus(); });
  item.append(img, remove);
  $('gallery').append(item);
  img.src = url;
}

/* Sections ease in as they are reached */
if (!calm.matches) {
  const seen = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('seen');
    seen.unobserve(entry.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('main section:not(.hero)').forEach(section => {
    section.classList.add('ease');
    seen.observe(section);
  });
}

window.inviteReady = true;
