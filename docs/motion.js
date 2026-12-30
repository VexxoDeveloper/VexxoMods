(() => {
  'use strict';
  const root = document.documentElement;
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = document.querySelector('#team img[data-still-src]');
  const animatedSrc = portrait?.getAttribute('src');
  function apply() {
    const still = system.matches;
    root.dataset.still = String(still);
    if (portrait) {
      const src = still ? portrait.dataset.stillSrc : animatedSrc;
      if (portrait.getAttribute('src') !== src) portrait.src = src;
    }
    window.dispatchEvent(new CustomEvent('motionchange'));
  }
  system.addEventListener('change',apply);
  apply();

  // Sparse floating sparks extend the sky down the two sides of the page.
  const stars = document.querySelector('#sky-dust');
  for (let i=0; i<52; i++) {
    const star = document.createElement('i');
    star.style.cssText = [
      (i%2 ? 'left:' : 'right:') + (Math.random()*27).toFixed(2) + '%',
      'top:' + (Math.random()*99).toFixed(2) + '%',
      'animation-duration:' + (8 + Math.random()*14).toFixed(1) + 's',
      'animation-delay:-' + (Math.random()*21).toFixed(1) + 's'
    ].join(';');
    stars.append(star);
  }

  // The bright edge follows the pointer without shifting the card's contents.
  const grid = document.querySelector('#cards');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  let frame;
  grid.addEventListener('pointermove',e => {
    if (!fine.matches || root.dataset.still === 'true') return;
    const card = e.target.closest('.card');
    if (!card) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--px', (e.clientX - box.left).toFixed(1)+'px');
      card.style.setProperty('--py', (e.clientY - box.top).toFixed(1)+'px');
    });
  }, {passive:true});

  // Expand a short ripple from the point of contact.
  document.addEventListener('pointerdown', e => {
    if (root.dataset.still === 'true') return;
    const el=e.target.closest('.button:not(:disabled), .square:not(:disabled)');
    if (!el) return;
    const box = el.getBoundingClientRect();
    const pulse = document.createElement('span');
    pulse.className='pulse';
    pulse.setAttribute('aria-hidden','true');
    pulse.style.left=(e.clientX-box.left)+'px';
    pulse.style.top=(e.clientY-box.top)+'px';
    el.appendChild(pulse);
    setTimeout(()=>pulse.remove(),560);
  }, {passive:true});
})();
