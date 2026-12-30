document.getElementById('year').textContent = new Date().getFullYear();
const burger = document.getElementById('burger');
const nav = document.getElementById('mainNav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Reveal on scroll + price counters (respect reduced motion)
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.section-head,.service,.work-card,.price-card,.process-grid li,.about-grid > div,.about-card,.contact-inner > div,.hero-copy,.hero-panel');
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.setProperty('--reveal-delay', `${(i % 3) * 90}ms`);
});
function animateCounter(el) {
  const target = Number(el.dataset.count || 0);
  if (prefersReduced || !target) { el.textContent = target.toLocaleString('en-US'); return; }
  const start = performance.now(), dur = 1100;
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-US');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
if ('IntersectionObserver' in window && !prefersReduced) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        e.target.querySelectorAll?.('.counter').forEach(animateCounter);
        if (e.target.classList.contains('counter')) animateCounter(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
  document.querySelectorAll('.counter').forEach(animateCounter);
}
