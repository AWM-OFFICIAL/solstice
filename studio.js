const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (event.target !== toggle) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const statement = document.querySelector('.about h2');
const pitch = document.querySelector('.pitch');
if (statement) {
  const words = statement.textContent.split(' ').map(text => {
    const word = document.createElement('span');
    word.textContent = text + ' ';
    return word;
  });
  statement.replaceChildren(...words);
  let pending = false;
  function paint() {
    pending = false;
    const rect = statement.getBoundingClientRect();
    const progress = (innerHeight * .88 - rect.top) / (innerHeight * .45 + rect.height * .45);
    words.forEach((word, index) => {
      word.style.opacity = !motion.matches || index < progress * words.length ? 1 : .32;
    });
  }
  function schedule() {
    if (!pending) requestAnimationFrame(paint);
    pending = true;
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  document.fonts.ready.then(schedule);
  pitch.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    pitch.style.setProperty('--dx', (event.clientX / innerWidth - .5) * 28 + 'px');
    pitch.style.setProperty('--dy', (event.clientY / innerHeight - .5) * 30 + 'px');
  });
}

if ('IntersectionObserver' in window && motion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.rule,.card,.work h2,blockquote,.contact .wrap,.cta h2').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}
