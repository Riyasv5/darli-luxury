// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Header shadow on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.service-card, .package-card, .dest-card, .testimonial, .cat-card, .about-media, .about-text, .contact-item').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i % 6) * 60 + 'ms';
  io.observe(el);
});

// Animated counter for stats
const counters = document.querySelectorAll('.hero-stats strong');
const countObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const txt = el.textContent.trim();
    const match = txt.match(/(\d+)(.*)/);
    if (!match) return;
    const target = parseInt(match[1]);
    const suffix = match[2];
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = () => {
      cur = Math.min(target, cur + step);
      el.textContent = cur + suffix;
      if (cur < target) requestAnimationFrame(tick);
    };
    tick();
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => countObs.observe(c));

// Parallax-lite for hero background
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < 800) hero.style.backgroundPosition = `center ${y * 0.3}px`;
  }, { passive: true });
}

