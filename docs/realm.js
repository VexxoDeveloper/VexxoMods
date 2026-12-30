(() => {
  'use strict';
  const scene = document.querySelector('.realm');
  if (!scene) return;
  const {sin, PI} = Math;
  let W=1, H=1;
  const canvas = (width, height) => Object.assign(document.createElement('canvas'), {width, height});
  const lights = canvas(1, 1);
  const ctx = lights.getContext('2d');
  if (!ctx) return;

  // Seed the stars and generate one seamlessly repeating, low-resolution
  // cloud texture. Reuse it at different speeds for two depths of mist.
  let seed = 935;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const mix = (a, b, u) => a + (b - a) * u;
  const smooth = t => t * t * (3 - 2 * t);
  let cloudLayer;
  function buildClouds() {
    const w = 512, h = 224;
    const field = new Float32Array(w * h);
    for (let octave = 0; octave < 6; octave++) {
      const cols = 6 << octave, rows = 9 << octave;
      const lattice = Float32Array.from({length: cols * (rows + 1)}, random);
      const weight = .44 * .57 ** octave;
      for (let y = 0; y < h; y++) {
        const v = y * rows / h, row = Math.floor(v) * cols;
        const dy = smooth(v % 1);
        for (let x = 0; x < w; x++) {
          const u = x * cols / w, dx = smooth(u % 1);
          const a = row + Math.floor(u), b = row + ((Math.floor(u) + 1) % cols);
          const top = mix(lattice[a], lattice[b], dx);
          const low = mix(lattice[a + cols], lattice[b + cols], dx);
          field[y*w + x] += mix(top, low, dy) * weight;
        }
      }
    }
    const tile = new ImageData(w, h);
    field.forEach((n, i) => {
      const density = Math.max(0, (n - .356) * 2.2);
      tile.data[4*i] = 86 + density * 99;
      tile.data[4*i+1] = 44 + density * 51;
      tile.data[4*i+2] = 198 + density * 79;
      tile.data[4*i+3] = density * density * 140;
    });
    const strip = canvas(w * 3, h);
    const source = strip.getContext('2d');
    for (let i = 0; i < 3; i++) source.putImageData(tile, i * w, 0);
    // Concentrate the mist around the outer edges, clear of the eye.
    const mask = canvas(w, h);
    const fade = mask.getContext('2d');
    for (const [x,y,rx,ry,a] of [
      [.06,.28,.41,.61,1], [.94,.60,.38,.61,.9], [.21,.82,.24,.28,.48],
      [.81,.08,.36,.27,.45], [.54,.03,.41,.33,.18]
    ]) {
      fade.setTransform(w*rx,0,0,h*ry,w*x,h*y);
      const g = fade.createRadialGradient(0,0,.13,0,0,1);
      fade.globalAlpha = a;
      g.addColorStop(0, '#000');
      g.addColorStop(1, '#0000');
      fade.fillStyle = g;
      fade.fillRect(-1,-1,2,2);
    }
    const layer = canvas(w,h);
    const sky = layer.getContext('2d');
    return t => {
      sky.globalCompositeOperation = 'copy';
      sky.drawImage(strip, -w*(t/88%1), 0);
      sky.globalCompositeOperation = 'source-over';
      sky.globalAlpha = .65;
      sky.drawImage(strip, -w*(1-((t+22)/51%1))*.71, -h*.08, w*2.13, h*1.1);
      sky.globalAlpha = 1;
      sky.globalCompositeOperation = 'destination-in';
      sky.drawImage(mask,0,0);
      ctx.globalAlpha = W<=680 ? .42 : .65;
      ctx.drawImage(layer, 0,0,W,H);
    };
  }

  // Reusable light sprites keep glows cheap on high pixel density screens.
  function glowSprite(color) {
    const sprite = canvas(96, 96);
    const g = sprite.getContext('2d');
    const tint = g.createRadialGradient(48,48,0,48,48,48);
    tint.addColorStop(0, color);
    tint.addColorStop(.45, color + '50');
    tint.addColorStop(1, color + '00');
    g.fillStyle = tint;
    g.fillRect(0,0,96,96);
    return sprite;
  }
  const violet = glowSprite('#b181ff');
  function glow(sprite, x, y, r, alpha) {
    ctx.globalAlpha = alpha;
    ctx.drawImage(sprite, x-r, y-r, 2*r, 2*r);
  }


  const stars = Array.from({length:480},()=>[random(),random(),random(),random()]);
  let starCount=0, time=0, last=0, frame=0;
  function night(t) {
    ctx.fillStyle='#f2eaff';
    for(let i=0;i<starCount;i++) {
      const [u,v,s,z]=stars[i];
      const x=u*W, y=v*H;
      const pulse=.5+.5*sin(31*z+t*(1.1+s*1.7));
      const size=.7+s*1.55;
      const behindArt=Math.abs(u-.5)*W<Math.min(W*.43,405) && v>.14 && v<.81;
      const intensity=(.24+.72*pulse*pulse)*(behindArt ? .36 : 1);
      if(s>.92) {
        glow(violet,x,y,11,intensity*.62);
        ctx.globalAlpha=.64*intensity;
        ctx.fillRect(x-.5,y-4*pulse,1,8*pulse);
        ctx.fillRect(x-4*pulse,y-.5,8*pulse,1);
      }
      ctx.globalAlpha=intensity;
      ctx.fillRect(x-size/2,y-size/2,size,size);
    }
    // Keep the shooting star near the upper edges instead of crossing the iris.
    const flight=(t+7)/11, p=(flight%1)*10;
    if(p>=1) return;
    const length=Math.min(W*.24,310);
    const x=(Math.floor(flight)%2 ? .28 : .98)*W-p*length,y=H*.025+p*length*.32;
    const streak=ctx.createLinearGradient(x,y,x+length*.42,y-length*.135);
    streak.addColorStop(0,'#fff5ff');
    streak.addColorStop(.25,'#e7aaff9e');
    streak.addColorStop(1,'#9056ff00');
    ctx.globalAlpha=sin(PI*p)*.88;
    ctx.strokeStyle=streak;
    ctx.lineWidth=1.4;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x+length*.42,y-length*.135);
    ctx.stroke();
    glow(violet,x,y,12,ctx.globalAlpha);
  }

  function fit() {
    W=scene.clientWidth;
    H=scene.clientHeight;
    if(!W||!H) return;
    const ratio=Math.min(devicePixelRatio||1,1.5,2200/W);
    lights.width=Math.round(W*ratio);
    lights.height=Math.round(H*ratio);
    ctx.setTransform(lights.width/W,0,0,lights.height/H,0,0);
    starCount=Math.min(stars.length,Math.max(85,Math.round(W*H/3650)));
    draw();
  }
  function draw() {
    ctx.globalCompositeOperation='copy';
    cloudLayer(time);
    ctx.globalCompositeOperation='lighter';
    night(time);
  }
  function tick(now) {
    frame=requestAnimationFrame(tick);
    if(now-last<1000/30-1) return;
    if(last) time+=Math.min((now-last)/1000,.1);
    last=now;
    draw();
  }
  function playback() {
    const play=!document.hidden && document.documentElement.dataset.still!=='true';
    if(play && !frame) frame=requestAnimationFrame(tick);
    if(!play && frame) {
      cancelAnimationFrame(frame);
      last=frame=0;
    }
  }
  scene.append(lights);
  cloudLayer=buildClouds();
  fit();
  new ResizeObserver(fit).observe(scene);
  document.addEventListener('visibilitychange',playback);
  window.addEventListener('motionchange',playback);
  playback();
})();
