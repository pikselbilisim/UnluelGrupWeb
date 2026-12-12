// Mobil menü
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('menu');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Kapat' : 'Menü';
  });
}

// Slider (yalnızca anasayfa)
(function () {
  const root = document.querySelector('.slider');
  if (!root) return;
  const slides = [...root.querySelectorAll('.slide')];
  const dots = [...root.querySelectorAll('.slide-dots button')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer;
  function go(n) {
    slides[i].classList.remove('is-active');
    dots[i].setAttribute('aria-selected', 'false');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-active');
    dots[i].setAttribute('aria-selected', 'true');
  }
  function start() { if (!reduce) { stop(); timer = setInterval(() => go(i + 1), 6000); } }
  function stop() { clearInterval(timer); }
  root.querySelector('.prev').addEventListener('click', () => { go(i - 1); start(); });
  root.querySelector('.next').addEventListener('click', () => { go(i + 1); start(); });
  dots.forEach((d, n) => d.addEventListener('click', () => { go(n); start(); }));
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  let x0 = null;
  root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { go(dx < 0 ? i + 1 : i - 1); start(); }
    x0 = null;
  });
  start();
})();

// Fotoğraf büyütme (gruplar içinde ileri/geri)
(function () {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const img = lb.querySelector('img');
  const count = lb.querySelector('.lb-count');
  let list = [], idx = 0, last;
  function show() {
    const b = list[idx];
    img.src = b.dataset.full;
    img.alt = b.querySelector('img').alt;
    count.textContent = (idx + 1) + ' / ' + list.length;
  }
  function visible(b) { return !b.hidden; }
  document.querySelectorAll('[data-full]').forEach(b => b.addEventListener('click', () => {
    last = b;
    list = [...document.querySelectorAll('[data-full][data-group="' + b.dataset.group + '"]')].filter(visible);
    idx = list.indexOf(b);
    show();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  }));
  function close() { lb.hidden = true; img.src = ''; document.body.style.overflow = ''; if (last) last.focus(); }
  function step(d) { idx = (idx + d + list.length) % list.length; show(); }
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); step(-1); });
  lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); step(1); });
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    x0 = null;
  });
})();

// Galeri süzgeci
(function () {
  const bar = document.querySelector('.filters');
  if (!bar) return;
  const items = [...document.querySelectorAll('#galeri .g')];
  bar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    bar.querySelectorAll('button').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.filter;
    items.forEach(it => { it.hidden = f !== 'all' && it.dataset.cat !== f; });
  });
})();

// Videolar: ekrana girince oynat, çıkınca durdur
(function () {
  const vids = document.querySelectorAll('video.autoplay');
  if (!vids.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { vids.forEach(v => v.setAttribute('controls', '')); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    const v = en.target;
    if (en.isIntersecting) { v.play().catch(() => v.setAttribute('controls', '')); } else { v.pause(); }
  }), { threshold: 0.4 });
  vids.forEach(v => io.observe(v));
})();

// Teklif formu -> WhatsApp
(function () {
  const form = document.getElementById('quote');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const msg = ['Merhaba, teklif almak istiyorum.', 'Ad: ' + f.get('ad'), 'Makina: ' + f.get('makina'), 'İş: ' + f.get('is'), f.get('not') ? 'Not: ' + f.get('not') : '']
      .filter(Boolean).join('\n');
    window.open('https://wa.me/905333223273?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();

const yil = document.getElementById('yil');
if (yil) yil.textContent = new Date().getFullYear();
