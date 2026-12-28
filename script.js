// Phone menu
const nav = document.getElementById('nav'), burger = document.querySelector('.burger');
function menu(open) {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
  (open ? nav.querySelector('.close') : burger).focus();
}
burger.onclick = () => menu(true);
nav.querySelector('.close').onclick = () => menu(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) menu(false); });
matchMedia('(min-width:768px)').addEventListener('change', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = ''; });

// Book cover slideshow (Research page)
const box = document.querySelector('.covers');
if (box) {
  const track = box.querySelector('.track'), originals = [...track.children], n = originals.length;
  // Repeat the covers on both sides so the row never runs out
  for (let i = 0; i < 4; i++) originals.forEach(img => {
    const copy = img.cloneNode(); copy.alt = ''; copy.setAttribute('aria-hidden', 'true');
    track.append(copy);
  });
  let at = 2 * n, timer;
  const place = still => {
    const all = track.children;
    track.classList.toggle('still', !!still);
    [...all].forEach((img, i) => img.classList.toggle('on', i === at));
    track.style.transform = `translateX(${box.clientWidth / 2 - all[at].offsetLeft - all[at].offsetWidth / 2}px)`;
    if (still) track.offsetWidth;
  };
  const go = step => {
    if (at < n || at >= 4 * n) { at = 2 * n + at % n; place(true); }   // jump back unseen
    at += step; place();
  };
  const play = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => go(1), 4000); };
  const stop = () => clearInterval(timer);
  box.querySelector('.prev').onclick = () => go(-1);
  box.querySelector('.next').onclick = () => go(1);
  box.onmouseenter = stop; box.onmouseleave = play;
  box.addEventListener('focusin', stop); box.addEventListener('focusout', play);
  addEventListener('resize', () => place(true));
  addEventListener('load', () => place(true));
  place(true); play();
}
