(() => {
  'use strict';
  const canvas = document.getElementById('ascii-eye');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;

  const look = {x:0, y:0};
  let mouse = {x:-999, y:-999};
  let blinkAt = performance.now()+2500, blinkFrom = -1e9, pupil = 1;
  let on = document.documentElement.dataset.still !== 'true';
  let frame;

  // The supplied eye moves across a fixed text grid. Re-evaluate the iris
  // on each frame so its character pattern ripples even at a steady gaze.
  function eye(t) {
    const r = canvas.getBoundingClientRect();
    if ((on && r.bottom<0) || !r.width || !r.height) return;
    const dpr = devicePixelRatio||1, w = r.width, h = r.height;
    if (canvas.width!==Math.round(w*dpr) || canvas.height!==Math.round(h*dpr)) {
      canvas.width = Math.round(w*dpr);
      canvas.height = Math.round(h*dpr);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);

    let tx=0, ty=0;
    if (mouse.x>-99) {
      tx=Math.max(-1,Math.min(1,(mouse.x-r.x-w/2)/(innerWidth*.35)));
      ty=Math.max(-1,Math.min(1,(mouse.y-r.y-h/2)/(innerHeight*.35)));
    } else if (on) {
      tx=Math.sin(t*.0007)*.6;
      ty=Math.sin(t*.0011)*.35;
    }
    look.x+=(tx-look.x)*.6;
    look.y+=(ty-look.y)*.6;
    if (on && t>blinkAt) {
      blinkFrom=t;
      blinkAt=t+2000+Math.random()*4000;
    }
    const b=(t-blinkFrom)/240;
    const open=on && b<1 ? Math.abs(1-2*b) : 1;
    pupil+=((document.querySelector('.button:hover')?1.55:1)-pupil)*.15;

    const fs=Math.max(7,w/74), cw=fs*.62, ch=fs*.92;
    const A=Math.min(w*.48,h*1.45), B=Math.min(h*.46,A*.52);
    const cx=w/2, cy=h/2, R=B*.74;
    const ix=cx+look.x*(A*.36), iy=cy+look.y*(B*.23);
    ctx.font='700 '+fs*1.05+'px monospace';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    for (let y=cy-B-ch*2;y<cy+B+ch*2;y+=ch) {
      for (let x=cx-A;x<=cx+A;x+=cw) {
        const u=(x-cx)/A, lid=Math.max(0,1-u*u)**.85*B;
        const top=cy-lid*open, bottom=cy+lid*(.25+.75*open);
        if (y<top-ch*1.6 || y>bottom+ch) continue;
        if (y<top || y>bottom) {
          ctx.fillStyle='#b98cff';
          ctx.fillText(y<top?(u<-.3?'/':u>.3?'\\':'='):(u<-.3?'\\':u>.3?'/':'='),x,y);
          continue;
        }
        const dx=x-ix, dy=y-iy, d=Math.hypot(dx,dy)/R, angle=Math.atan2(dy,dx);
        if (Math.hypot(x-(ix-R*.3),y-(iy-R*.32))<R*.15) {
          ctx.fillStyle='#fff';
          ctx.fillText('@',x,y);
        } else if (d<.34*pupil) {
          ctx.fillStyle='#2a0a4d';
          ctx.fillText('.',x,y);
        } else if (d<1) {
          const s=Math.sin(angle*23+Math.sin(d*9-t*.004)*2), edge=d>.86;
          ctx.fillStyle='hsl('+(268+s*22+(d<.55?30:0))+' 100% '+(edge?48:58+s*18)+'%)';
          ctx.fillText(edge?'@':d<.34*pupil+.14?'#':s>.3?'%':s>-.4?'*':':',x,y);
        } else {
          const sh=1-Math.abs(u)*.75;
          ctx.fillStyle='rgba(215,190,255,'+(.12+.3*sh)+')';
          ctx.fillText(Math.sin(x*12.9+y*78.2)>.93?'~':':',x,y);
        }
      }
    }
  }

  function loop(t) {
    eye(t);
    frame=requestAnimationFrame(loop);
  }
  function reset() { mouse={x:-999,y:-999}; }
  function playback() {
    cancelAnimationFrame(frame);
    on=document.documentElement.dataset.still!=='true';
    if (!on) reset();
    if (document.hidden) return;
    eye(performance.now());
    if (on) frame=requestAnimationFrame(loop);
  }
  window.addEventListener('pointermove',e=>{mouse={x:e.clientX,y:e.clientY};},{passive:true});
  document.addEventListener('pointerleave',reset);
  window.addEventListener('pointerdown',()=>{blinkFrom=performance.now();},{passive:true});
  window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse') setTimeout(reset,1500);},{passive:true});
  window.addEventListener('resize',()=>eye(performance.now()),{passive:true});
  window.addEventListener('motionchange',playback);
  document.addEventListener('visibilitychange',playback);
  playback();
})();
