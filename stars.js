(() => {
  const sky = document.createElement('div');
  sky.className = 'site-sky';
  sky.setAttribute('aria-hidden', 'true');
  const positions = [[4,12],[94,20],[16,38],[88,49],[6,67],[96,84],[29,9],[72,15],[45,32],[63,55],[24,75],[79,89],[9,92],[54,8],[35,58],[91,7],[48,92],[67,78]];
  positions.forEach(([x,y], i) => {
    const star = document.createElement('span');
    star.className = 'sky-star';
    star.style.cssText = '--x:'+x+'%;--y:'+y+'%;--size:'+(i%3===0?15:9)+'px;--drift:'+(5+i%5)+'s;--twinkle:'+(3.2+i%4)+'s;--delay:-'+(i*.7)+'s';
    const spark = document.createElement('span');
    spark.textContent = i%3===0 ? '✦' : '✧';
    star.append(spark); sky.append(star);
  });
  for (let i=0;i<2;i++) { const shooting = document.createElement('span'); shooting.className='shooting-star'; sky.append(shooting); }
  document.body.prepend(sky);
  const button = document.createElement('button');
  button.type='button'; button.className='site-motion-toggle';
  document.body.append(button);
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  try { paused = sessionStorage.getItem('site-motion-paused') === 'true'; } catch {}
  function update() {
    const stopped = paused || preference.matches;
    document.body.dataset.motion = stopped ? 'paused' : 'playing';
    button.textContent = paused ? 'Resume animations' : 'Pause animations';
    button.setAttribute('aria-pressed', String(paused));
    button.hidden = preference.matches;
    document.dispatchEvent(new Event('site-motion-change'));
  }
  button.addEventListener('click', () => { paused=!paused; try { sessionStorage.setItem('site-motion-paused', String(paused)); } catch {} update(); });
  preference.addEventListener('change', update);
  update();
})();
