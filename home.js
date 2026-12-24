document.getElementById('year').textContent = new Date().getFullYear();
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const entrances = new Set();
document.addEventListener('site-motion-change', () => {
  if (document.body.dataset.motion === 'paused') {
    entrances.forEach(animation => animation.cancel());
    entrances.clear();
  }
});
if ('IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (document.body.dataset.motion === 'paused' || motionPreference.matches) return;
      const animation = entry.target.animate(
        [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 650, easing: 'cubic-bezier(.2,.7,.3,1)' }
      );
      entrances.add(animation);
      animation.onfinish = () => entrances.delete(animation);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
}
