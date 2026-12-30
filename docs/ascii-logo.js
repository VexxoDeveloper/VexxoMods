(() => {
  'use strict';
  const canvas = document.getElementById('ascii-logo');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;

  // The two words are composed from the reference's seven-row glyphs.
  const NOISE='!<>-_\\/[]{}=+*^?#%&@$';const rnd=s=>s[Math.random()*s.length|0];
  const G={V:['10001','10001','10001','10001','01010','01010','00100'],E:['11111','10000','10000','11110','10000','10000','11111'],X:['10001','10001','01010','00100','01010','10001','10001'],O:['01110','10001','10001','10001','10001','10001','01110'],M:['10001','11011','10101','10101','10001','10001','10001'],D:['11110','10001','10001','10001','10001','10001','11110'],S:['01111','10000','10000','01110','00001','00001','11110']};
  function word(text) {
    return Array.from({length:7}, (_,row) =>
      [...text].map(letter => [...G[letter][row]].map(bit => bit==='1'?'##':'  ').join('')).join('    ')
    );
  }
  const vexxo=word('VEXXO'), mods=word('MODS');
  const wide=vexxo.map((line,i)=>line+'      '+mods[i]);
  const stacked=[...vexxo,'',...mods];
  const font='700 27px "JetBrains Mono",monospace';
  const born=performance.now();
  let on=document.documentElement.dataset.still!=='true';
  let visible=true, last=0, frame=0, raf=0;

  function banner(now=performance.now()) {
    const lines=innerWidth<700?stacked:wide;
    const cols=Math.max(...lines.map(line=>line.length));
    const w=cols*16+40, h=lines.length*30+20;
    if (canvas.width!==w || canvas.height!==h) {
      canvas.width=w;
      canvas.height=h;
    }
    ctx.clearRect(0,0,w,h);
    ctx.font=font;
    ctx.textBaseline='top';

    // Resolve the opening scramble over 700 ms. Each row can briefly
    // split into cyan and pink while the color and glint travel across it.
    const p=on?(now-born)/700:2;
    const glitch=on && Math.random()<.05 ? Math.floor(Math.random()*lines.length) : -1;
    lines.forEach((line,r)=>{
      const offset=r===glitch?(Math.random()-.5)*36:0;
      for (let i=0;i<line.length;i++) {
        if (line[i]!=='#') continue;
        const wave=on?Math.sin(i*.16+r*.25-now*.0035):0;
        const flare=Math.max(0,Math.sin(i*.09-now*.0022))**12;
        const c=Math.random()<p && !(on && Math.random()<.006)?'#':rnd(NOISE);
        const x=20+i*16+offset;
        const y=10+r*30+(on?Math.sin(i*.2+now*.003)*3:0);
        if (offset) {
          ctx.fillStyle='#ff3fd0aa';
          ctx.fillText(c,x-6,y);
          ctx.fillStyle='#5ce1ffaa';
          ctx.fillText(c,x+6,y);
        }
        ctx.fillStyle='hsl('+(272+wave*28)+' 100% '+(70+wave*10+flare*25)+'%)';
        ctx.fillText(c,x,y);
      }
    });
  }

  // The reference updates the banner on alternate 33 ms ticks.
  function loop(t) {
    raf=requestAnimationFrame(loop);
    if (t-last<33) return;
    last=t;
    if (frame++ & 1) banner(t);
  }
  function playback() {
    cancelAnimationFrame(raf);
    if (on && visible && !document.hidden) raf=requestAnimationFrame(loop);
  }
  window.addEventListener('motionchange',()=>{
    on=document.documentElement.dataset.still!=='true';
    if (!on) banner();
    playback();
  });
  document.addEventListener('visibilitychange',playback);
  window.addEventListener('resize',()=>banner(),{passive:true});
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{
      if (visible===entry.isIntersecting) return;
      visible=entry.isIntersecting;
      playback();
    }).observe(canvas);
  }
  banner();
  if (document.fonts && !document.fonts.check(font)) {
    document.fonts.load(font).then(()=>{if(!on) banner();}).catch(()=>{});
  }
  playback();
})();
