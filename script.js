// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});
// Close on outside click
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  }
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

// Animate hero on load
document.querySelector('.hero-content').style.cssText =
  'opacity:0;transform:translateY(30px);transition:opacity .6s ease,transform .6s ease;';
document.querySelector('.hero-image').style.cssText =
  'opacity:0;transform:translateX(30px);transition:opacity .6s .2s ease,transform .6s .2s ease;';
window.addEventListener('load', () => {
  requestAnimationFrame(() => {
    document.querySelector('.hero-content').style.cssText =
      'opacity:1;transform:translateY(0);transition:opacity .6s ease,transform .6s ease;';
    document.querySelector('.hero-image').style.cssText =
      'opacity:1;transform:translateX(0);transition:opacity .6s .2s ease,transform .6s .2s ease;';
  });
});