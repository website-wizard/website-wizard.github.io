document.getElementById('year').textContent = new Date().getFullYear();

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = document.querySelector('.motion-toggle');
let paused = false;
const entrances = new Set();

function updateMotion() {
  const stopped = paused || motionPreference.matches;
  document.body.dataset.motion = stopped ? 'paused' : 'playing';
  motionButton.hidden = motionPreference.matches;
  motionButton.textContent = paused ? 'Resume animation' : 'Pause animation';
  motionButton.setAttribute('aria-pressed', String(paused));
  if (stopped) {
    entrances.forEach(animation => animation.cancel());
    entrances.clear();
  }
}
motionButton.addEventListener('click', () => { paused = !paused; updateMotion(); });
motionPreference.addEventListener('change', updateMotion);
updateMotion();

// Content is visible by default, including with JavaScript disabled.
if ('IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (paused || motionPreference.matches) return;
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
