/* Abstract artwork for the mod catalog. Each drawing uses a 400 × 210 stage.
   The type, controls and original mod icons live above it in the DOM. */
(() => {
  'use strict';
  const {sin,cos,PI,abs,pow}=Math, TAU=PI*2;
  const colors={
    aurora:['#132450','#3377fa','#54f7ff','#a685ff'],
    orbit:['#241452','#843cfc','#d38aff','#fc9eff'],
    ripple:['#32134c','#9c36ef','#ff73da','#9888ff'],
    prism:['#261048','#913ced','#d69bff','#ff6bc6'],
    flux:['#092a3a','#047bb1','#29ffe1','#94abff'],
    lattice:['#371836','#cc4e64','#ffb868','#fb7ab9']
  };
  function gradient(c,x,y,xx,yy,...values){
    const g=c.createLinearGradient(x,y,xx,yy);
    values.forEach((col,i)=>g.addColorStop(i/(values.length-1),col));
    return g;
  }
  function stroke(c,color,width=1,opacity=1){
    c.strokeStyle=color;c.lineWidth=width;c.globalAlpha=opacity;c.stroke();
  }
  function disc(c,x,y,r,color,opacity=1){
    c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.globalAlpha=opacity;c.fill();
  }
  // Share precomputed light sprites across strokes, particles and thumbnails.
  const lights=new Map();
  function glow(c,x,y,rx,ry,color,alpha){
    if(!lights.has(color)){
      const sprite=document.createElement('canvas');
      sprite.width=sprite.height=192;
      const a=sprite.getContext('2d'),g=a.createRadialGradient(96,96,0,96,96,96);
      g.addColorStop(0,color);g.addColorStop(.29,color+'96');g.addColorStop(.64,color+'32');g.addColorStop(1,color+'00');
      a.fillStyle=g;a.fillRect(0,0,192,192);lights.set(color,sprite);
    }
    c.globalAlpha=alpha;c.drawImage(lights.get(color),x-rx,y-ry,rx*2,ry*2);
  }
  function spark(c,x,y,r,color,opacity=1){
    glow(c,x,y,9*r,9*r,color,opacity*.6);
    disc(c,x,y,r*1.12,'#ffffff',opacity);
  }
  // A pair of luminous silk curtains. Fine ribs slip along their crests.
  function aurora(c,t,[,blue,ice,violet]){
    const tint=gradient(c,85,80,411,45,blue+'00',blue,violet,ice,blue);
    for(let layer=0;layer<2;layer++){
      const a=t*.73+layer*2.6;
      const base=layer?76:57;
      const y=x=>base+19*sin(x*.026+a)+10*sin(x*.044-a*.7)+.12*(300-x);
      const band=f=>{
        c.beginPath();
        for(let x=80;x<410;x+=5) c.lineTo(x+f*13,y(x)+f*(26+15*sin(x*.02-a)));
      };
      for(let i=0;i<29;i++){
        const f=(i-28)/16;
        band(f);stroke(c,tint,2.8,(.018+pow((i+1)/29,3)*.097)*(layer?1:.75));
      }
      band(0);
      stroke(c,tint,10,.06);stroke(c,tint,4,.19);stroke(c,tint,1.2,.8);
      for(let i=0;i<165;i++){
        const x=91+i*2,yy=y(x),h=10+27*pow(.5+.5*sin(x*.054+a),2);
        c.beginPath();c.moveTo(x,yy);c.lineTo(x-h*.37,yy-h);
        stroke(c,tint,.85,.04+.085*pow(sin(i*3.3+a),4));
      }
      const x=307+53*sin(a);
      glow(c,x,y(x),54,21,layer?ice:violet,.34);
    }
  }
  // Tilted orbital paths with moving highlights and fading trails.
  function orbit(c,t,[,purple,lilac,pink]){
    c.save();c.translate(343+6*cos(.37*t),67+6*sin(.56*t));
    c.rotate(-.53+.1*sin(t*.38));
    glow(c,0,0,109,62,purple,.45);
    for(let i=0;i<7;i++){
      const rx=37+i*16,ry=16+i*4.7;
      const col=i%2?pink:lilac;
      c.rotate(.038*sin(i+t*.58));
      c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);
      stroke(c,col,.8,i%2?.38:.25);
      const angle=t*(.58+i*.08)+i*2.39;
      for(let j=0;j<12;j++){
        const end=angle-j*.098;
        c.beginPath();c.ellipse(0,0,rx,ry,0,end-.105,end);
        stroke(c,col,1.65-j*.08,.9-j*.07);
        stroke(c,purple,5,.15-j*.012);
      }
      spark(c,rx*cos(angle),ry*sin(angle),i%3?1.28:2.08,col);
    }
    c.restore();
  }
  // Smooth closed contours move outward through an asymmetric wave field.
  function ripple(c,t,[,purple,pink,lilac]){
    const x=360+9*cos(t*.46),y=58+8*sin(t*.62);
    const tint=gradient(c,187,8,394,75,purple+'00',purple,pink,lilac);
    glow(c,x,y,80,65,pink,.18);
    for(let i=0;i<23;i++){
      const r=(i*7.5+t*9)%172.5;
      const fade=Math.min(1,r/26,(173-r)/57);
      const light=pow(.5+.5*sin(r*.077-t*1.48),3);
      const p=t*.49-r*.014;
      c.beginPath();
      for(let j=0;j<=88;j++){
        const a=j*TAU/88;
        const radius=r*(1+.13*sin(3*a+p)+.085*cos(5*a-p*1.3));
        c.lineTo(x+radius*cos(a),y+radius*.75*sin(a)-radius*.26*cos(a));
      }
      c.closePath();
      stroke(c,tint,1+light*.55,(.21+light*.60)*fade);
      if(light>.1)stroke(c,tint,5.5,.19*light*fade);
    }
  }
  // A slowly turning glass polyhedron with translucent, depth-sorted facets.
  const rings=Array.from({length:10},(_,i)=>{
    const angle=(i%5+(i>=5?.5:0))*TAU/5;
    return [cos(angle),i<5?-.52:.52,sin(angle)];
  });
  const vertices=[[0,-1.28,0],...rings,[0,1.28,0]];
  const faces=[];
  for(let i=0;i<5;i++){
    const a=i+1,b=(i+1)%5+1;
    faces.push([0,a,b],[a,b,a+5],[b,a+5,b+5],[11,a+5,b+5]);
  }
  function prism(c,t,[,violet,ice,pink]){
    const a=t*.43,b=.42*sin(t*.57)+.27,d=.32*cos(t*.42);
    const x=343+2*cos(t*.45),y=65+4*sin(.77*t);
    glow(c,x,y,95,77,violet,.44);
    const pts=vertices.map(([px,py,pz])=>{
      const u=px*cos(a)-pz*sin(a),w=px*sin(a)+pz*cos(a);
      const v=py*cos(b)-w*sin(b),z=py*sin(b)+w*cos(b);
      const s=42/(1-z*.12);
      return [x+s*(u*cos(d)-v*sin(d)),y+s*(u*sin(d)+v*cos(d)),z];
    });
    const depth=f=>pts[f[0]][2]+pts[f[1]][2]+pts[f[2]][2];
    const shades=[violet,pink,ice,'#6764ff'];
    const tris=faces.map((f,i)=>({f,i,z:depth(f)})).sort((a,b)=>a.z-b.z);
    for(const {f,i,z} of tris){
      const [a,b,d]=f.map(j=>pts[j]),col=shades[i%4];
      const flash=pow(.5+.5*cos(t*1.5+i*4.5),4);
      c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.closePath();
      c.fillStyle=gradient(c,a[0],a[1],d[0],d[1],col+'04',col);
      c.globalAlpha=z<0?.12:.23+.44*flash;c.fill();
      stroke(c,col,z<0?.78:1.14,z<0?.23:.45+.42*flash);
    }
    for(const [u,v,z] of pts) if(z>-.25) spark(c,u,v,.92+z*.52,ice,.78);
    for(let i=0;i<5;i++){
      const x=232+35*i,y=73+52*sin(i*4.4+t*.48),w=5+i*1.4;
      c.save();c.translate(x,y);c.rotate(i*3+t*.28);
      c.beginPath();c.moveTo(0,-w);c.lineTo(w*.72,w*.7);c.lineTo(-w*.45,w*.2);c.closePath();
      stroke(c,i%2?ice:pink,.87,.52);c.restore();
    }
  }
  // A field of points flowing along a folded, sinusoidal ribbon.
  function flux(c,t,[,blue,mint,lavender]){
    const line=gradient(c,80,63,407,82,blue+'00',blue,mint,lavender);
    const height=(x,p)=>80+(p-.5)*60+.09*(302-x)+
      29*sin(x*.026-t*.83+p*2.7)+15*cos(x*.037+t*.64-p*.87);
    for(let i=0;i<23;i++){
      const phase=i/22, f=pow(.5+.5*sin(phase*12+t*1.1),4);
      c.fillStyle=line;c.globalAlpha=.3+f*.68;
      c.beginPath();
      for(let j=0;j<=70;j++){
        const x=125+j*4+(t*12)%4,y=height(x,phase);
        const sz=.94+f*.64;
        if(i%7===0)c.lineTo(x,y);
        else c.fillRect(x,y,sz,sz);
      }
      if(i%7===0){
        stroke(c,line,1.1,.62);stroke(c,line,5,.12);
        const h=326+54*sin(t*.75+i*1.9);
        glow(c,h,height(h,phase),47,17,mint,.19);
      }
    }
  }
  // Isometric lattice with a wave of illuminated cells and traveling signals.
  function lattice(c,t,[,berry,gold,pink]){
    const u=22,v=12;
    for(let r=-4;r<10;r++){
      for(let k=0;k<7;k++){
        const x=175+(r&1)*u+k*u*2;
        if(x>425) continue;
        const y=11+r*v;
        const phase=t*1.35+x*.035-y*.038+2.45;
        const wave=pow(.5+.5*cos(phase),4),lit=pow(.5+.5*sin(x*6.7+r*3.18+t*1.5),3);
        const h=1+wave*12+lit*5, alpha=Math.min(1,(x-170)/133);
        const col=(k+r)%3===0?pink:gold;
        c.beginPath();c.moveTo(x-u,y);c.lineTo(x-u,y-h);c.lineTo(x,y-h-v);c.lineTo(x+u,y-h);
        c.lineTo(x,y-h+v);c.lineTo(x-u,y-h);c.lineTo(x,y-h+v);c.lineTo(x,y+v);
        stroke(c,col,.87,(.16+.47*wave+.18*lit)*alpha);
        c.beginPath();c.moveTo(x-u,y-h);c.lineTo(x,y-h-v);c.lineTo(x+u,y-h);c.lineTo(x,y-h+v);c.closePath();
        c.globalAlpha=(.035+wave*.105+lit*wave*.36)*alpha;
        c.fillStyle=lit>.6?gold:berry;c.fill();
        if(lit*wave>.11)glow(c,x,y-h,32,20,col,.47*lit*wave*alpha);
      }
    }
    for(let i=0;i<4;i++){
      const pos=(t*.4+i*.27)%1,xx=205+pos*213;
      const yy=-5+24*i+(1-pos)*116;
      spark(c,xx,yy,1.42,gold,sin(pos*PI)*.86);
    }
  }
  const drawings={aurora,orbit,ripple,prism,flux,lattice};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const stages=new Map();
  const active=new Set();
  let frame=0,last=null;
  function draw(s){
    const {c,canvas,key,time:t}=s;
    const palette=colors[key], [dark,mid,bright]=palette;
    c.setTransform(canvas.width/400,0,0,canvas.height/210,0,0);
    c.globalCompositeOperation='source-over';
    c.globalAlpha=1;c.fillStyle='#0d0b1c';c.fillRect(0,0,400,210);
    c.globalCompositeOperation='lighter';
    glow(c,315,61,247,146,dark,.86);
    glow(c,356+22*cos(.63*t),64+16*sin(.67*t),117,95,mid,.24);
    glow(c,62,60,84,75,mid,.125);
    for(let i=0;i<42;i++){
      const x=195+198*sin(i*21.937)+5*cos(i+t*.32);
      const y=(i*73.3+18+8*sin(.45*t+i*2.24))%163;
      const strength=.48+.36*sin(i+t*(.68+.08*(i%7)));
      c.globalAlpha=strength;c.fillStyle=i%3?'#a5aef5':bright;
      const n=1+i%4*.23;
      c.fillRect(x,y,n,n);
      if(i%7===0) glow(c,x,y,6,6,bright,strength*.5);
    }
    c.lineJoin='round';c.lineCap='round';
    drawings[key](c,t,palette);
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
  }
  function resize(s,w,h){
    if(w<=0 || h<=0) return;
    const scale=Math.min(devicePixelRatio||1,1.6,660/w);
    const width=Math.round(w*scale),height=Math.round(h*scale);
    if(s.canvas.width===width && s.canvas.height===height && s.ready) return;
    s.canvas.width=width;s.canvas.height=height;s.ready=true;
    draw(s);
  }
  function tick(now){
    if(last===null) last=now-33;
    const elapsed=now-last;
    if(elapsed>=32){
      const delta=Math.min(elapsed/1000,.09);
      last=now;
      for(const s of active){
        s.time+=delta;
        draw(s);
      }
    }
    frame=requestAnimationFrame(tick);
  }
  function playback(){
    const play=!document.hidden && !reduced.matches && document.documentElement.dataset.still!=='true';
    active.clear();
    for(const s of stages.values()) {
      if(play && s.ready && s.visible && (!s.mini || s.hover || s.focus)) active.add(s);
    }
    if(active.size && !frame) frame=requestAnimationFrame(tick);
    if(!active.size && frame){
      cancelAnimationFrame(frame);
      frame=0;last=null;
    }
  }
  const resizeObserver=new ResizeObserver(entries=>{
    for(const {target,contentRect:r} of entries) resize(stages.get(target),r.width,r.height);
    playback();
  });
  const visibility=new IntersectionObserver(entries=>{
    for(const entry of entries) stages.get(entry.target).visible=entry.isIntersecting;
    playback();
  });
  // The landscape itself stays still. Sparse flecks catch the local light.
  function addDust(node,key){
    const dust=document.createElement('span');
    dust.className='scene-dust';
    dust.setAttribute('aria-hidden','true');
    const offset=VexxoMedia.scenes.indexOf(key);
    for(let i=0;i<8;i++){
      const mote=document.createElement('i');
      const step=offset*11+i;
      mote.style.cssText='--x:'+(58+(step*23)%40)+'%;--y:'+(5+(step*13)%43)+
        '%;--size:'+(i%3?1.5:2)+'px;--delay:-'+((step*3.71)%8)+'s;--period:'+(4.6+(step%5)*.83)+'s';
      dust.append(mote);
    }
    node.prepend(dust);
  }
  function mount(node,mini=false){
    const key=node.dataset.cover;
    if(VexxoMedia.scenes.includes(key)){
      node.classList.add('has-scene');
      if(!mini) addDust(node,key);
      return;
    }
    if(!Object.hasOwn(drawings,key)) return;
    const canvas=document.createElement('canvas'), c=canvas.getContext('2d',{alpha:false});
    if(!c) return;
    canvas.className='card-motion';
    canvas.setAttribute('aria-hidden','true');
    const s={canvas,c,key,mini,time:0,ready:false,visible:false};
    stages.set(canvas,s);
    node.classList.add('has-motion');
    node.prepend(canvas);
    resizeObserver.observe(canvas);
    visibility.observe(canvas);
    if(mini) {
      for(const [event,field,value] of [['pointerenter','hover',true],['pointerleave','hover',false],['focus','focus',true],['blur','focus',false]])
        node.addEventListener(event,()=>{s[field]=value;playback();});
    }
  }
  document.addEventListener('visibilitychange',playback);
  window.addEventListener('motionchange',playback);
  reduced.addEventListener('change',playback);
  window.VexxoMotion={mount};
})();
