(() => {
  'use strict';
  const motionSet=new Map([
    ['spawner-protect','aurora'],['meteor-client','orbit'],['glazed','ripple'],
    ['rig-master','prism'],['tpa-macro-v2','flux'],['schematic-builder','lattice']
  ]);
  const sceneSet=new Map([
    ['spawner-protect','dungeon'],['meteor-client','observatory'],['glazed','grotto'],
    ['rig-master','mansion'],['tpa-macro-v2','endlands'],['schematic-builder','village']
  ]);
  const scenes=[...sceneSet.values(),'blossom'];
  const covers=[...scenes,...motionSet.values(),'classic','amethyst','moonrise','contour'];
  const coverFor=mod=>covers.includes(mod.cover)?mod.cover:sceneSet.get(mod.id)||'classic';
  const types={
    mp4:'video/mp4',webm:'video/webm',jpg:'image/jpeg',jpeg:'image/jpeg',
    png:'image/png',webp:'image/webp',gif:'image/gif'
  };
  const extension=value=>types[value.split('.').at(-1).toLowerCase()];
  const youtubeHosts=['youtube.com','www.youtube.com','m.youtube.com','youtu.be','www.youtube-nocookie.com'];
  function source(src) {
    if (typeof src!=='string' || !src) return null;
    if (src.startsWith('data:')) {
      const mime=Object.values(types).find(t=>src.startsWith('data:'+t+';base64,'));
      return mime && src.length>mime.length+14 ? {kind:mime.split('/')[0],src} : null;
    }
    let path=src;
    if (/^https:\/\//i.test(src)) {
      if (!window.Vexxo.external(src)) return null;
      const u=new URL(src);
      if (youtubeHosts.includes(u.hostname)) {
        const id=u.hostname==='youtu.be'?u.pathname.split('/')[1]:
          u.pathname==='/watch'?u.searchParams.get('v'):u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)?.[1];
        // Recognize links in older drafts without ever loading a third-party player.
        return id && /^[\w-]{11}$/.test(id)?{kind:'youtube'}:null;
      }
      path=u.pathname;
    } else if (!/^(?:\.\/)?media\/(?:[\w-]+\/)*[\w()-][\w. ()-]*\.[a-z0-9]+$/i.test(src)) return null;
    const mime=extension(path);
    return typeof mime==='string' && path.includes('.')?{kind:mime.split('/')[0],src}:null;
  }
  function importItems(list) {
    if (list==null) return [];
    if (!Array.isArray(list)) throw new Error('Expected a list of mod previews.');
    return list.map(item=>{
      if (!source(item?.src)) throw new Error('Unsupported mod preview. Check the video or image address.');
      return {src:item.src,caption:typeof item.caption==='string'?item.caption:''};
    });
  }
  function publicCatalog(catalog) {
    const mods=catalog.mods.filter(mod=>!mod.hidden && !mod.sample).map(mod=>mod.previews?.length
      ? {...mod,previews:mod.previews.filter(item=>source(item.src)?.kind!=='youtube')}
      : mod);
    const announcement=catalog.announcement;
    if (announcement?.link?.startsWith('#') && !mods.some(mod=>'#'+mod.id===announcement.link)) {
      return {...catalog,mods,announcement:{enabled:false}};
    }
    return {...catalog,mods};
  }
  function node(tag,cls,txt) {
    const e=document.createElement(tag);
    if(cls) e.className=cls;
    if(txt!==undefined) e.textContent=txt;
    return e;
  }
  function clear(root) {
    root.querySelectorAll('video').forEach(v=>{v.onerror=null;v.pause();v.removeAttribute('src');v.load();});
    root.replaceChildren();
  }
  function time(seconds) {
    const s=Math.floor(seconds);
    return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  }
  function player(video) {
    const box=node('div','media-player'), controls=node('div','clip-controls');
    const toggle=node('button','clip-toggle'), seek=node('input','clip-seek');
    const clock=node('span','clip-time','0:00');
    const icon=(button,label,path)=>{
      button.type='button';
      button.setAttribute('aria-label',label);
      button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="'+path+'"/></svg>';
    };
    video.playsInline=true;
    video.defaultMuted=true;
    video.muted=true;
    video.volume=0;
    video.autoplay=true;
    video.disablePictureInPicture=true;
    video.disableRemotePlayback=true;
    video.onvolumechange=()=>{
      if(!video.muted) video.muted=true;
      if(video.volume) video.volume=0;
    };
    function playback() {
      const paused=video.paused||video.ended;
      box.classList.toggle('playing',!paused);
      if(paused) icon(toggle,'Play preview','M6 4v16l14-8z');
      else icon(toggle,'Pause preview','M5 4h5v16H5zm9 0h5v16h-5z');
    }
    playback();
    video.onplay=video.onpause=video.onended=playback;
    video.onclick=toggle.onclick=()=>{
      if(video.paused) video.play().catch(playback);
      else video.pause();
    };
    seek.type='range';
    seek.setAttribute('aria-label','Seek preview');
    seek.step='0.01';
    seek.disabled=true;
    video.ontimeupdate=video.ondurationchange=()=>{
      const duration=video.duration;
      if(!Number.isFinite(duration)||!duration) return;
      seek.disabled=false;
      seek.max=duration;
      seek.value=video.currentTime;
      const stamp=time(video.currentTime)+' / '+time(duration);
      seek.setAttribute('aria-valuetext',stamp);
      clock.textContent=stamp;
    };
    seek.oninput=()=>{video.currentTime=seek.valueAsNumber;};
    controls.append(toggle,seek,clock);
    box.append(video,controls);
    if(document.fullscreenEnabled && box.requestFullscreen) {
      const expand=node('button','clip-expand');
      const update=()=>{
        if(document.fullscreenElement===box) icon(expand,'Exit fullscreen','M8 3v5H3v2h7V3zm8 0v5h5v2h-7V3zM8 21v-5H3v-2h7v7zm8 0v-5h5v-2h-7v7z');
        else icon(expand,'Enter fullscreen','M3 3h7v2H5v5H3zm18 0h-7v2h5v5h2zM3 21h7v-2H5v-5H3zm18 0h-7v-2h5v-5h2z');
      };
      expand.onclick=async()=>{
        try {
          if(document.fullscreenElement===box) await document.exitFullscreen();
          else await box.requestFullscreen();
        } catch {expand.remove();}
      };
      box.onfullscreenchange=update;
      update();
      controls.append(expand);
    }
    return box;
  }

  // Only mount the current slide. Removing a slide also stops its player.
  function viewer(root,mod,start=0,onSelect=()=>{}) {
    clear(root);
    const items=mod.previews||[];
    if(!items.length) return;
    let index=start;
    const stage=node('div','media-stage'), nav=node('div','media-nav');
    const desc=node('div','media-desc'), count=node('span','media-kind'), caption=node('span','media-caption');
    desc.setAttribute('aria-live','polite');
    desc.append(count,caption);
    nav.append(desc);
    root.append(stage,nav);
    function slide(n) {
      clear(stage);
      index=(n+items.length)%items.length;
      const item=items[index], media=source(item.src);
      if(!media) {stage.textContent='This preview is unavailable.';return;}
      const name=media.kind==='image'?'Image':'Video';
      count.textContent=name+(items.length>1?' '+(index+1)+' of '+items.length:'');
      caption.textContent=item.caption;
      if(media.kind==='youtube'){
        stage.append(node('div','media-error','This link is hidden from visitors. Replace it with an MP4 or WebM file.'));
      }else{
        const image=media.kind==='image';
        const el=node(image?'img':'video');
        const label=item.caption||mod.name+' preview '+(index+1);
        if(image) el.alt=label;
        else el.setAttribute('aria-label',label);
        el.onerror=()=>{
          if(!stage.contains(el)) return;
          stage.replaceChildren(node('div','media-error','This '+name.toLowerCase()+' could not load.'));
        };
        stage.append(image?el:player(el));
        el.src=new URL(media.src,document.getElementById('site-url')?.href || document.baseURI).href;
      }
      onSelect(index);
    }
    if(items.length>1){
      for(const step of [-1,1]){
        const control=node('button','media-step',step<0?'‹':'›');
        control.type='button';
        control.setAttribute('aria-label',step<0?'Previous preview':'Next preview');
        control.onclick=()=>slide(index+step);
        nav.append(control);
      }
    }
    slide(start);
  }

  window.VexxoMedia={source,extension,viewer,clear,importItems,publicCatalog,covers,scenes,sceneSet,motionSet,coverFor};
})();
