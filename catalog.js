(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const shapes = {
    purchase:'<path d="M3 5h2l2.2 10h11.5L21 8H6M10 19a1 1 0 1 1-2 0 1 1 0 1 1 2 0M19 19a1 1 0 1 1-2 0 1 1 0 1 1 2 0"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    crown:'<path d="M2 6.5 7.8 11 12 3.5 16.2 11 22 6.5 19.5 17h-15L2 6.5ZM5.5 20.5h13"/>',
    code:'<path d="m7.5 6.5-5.5 5.5 5.5 5.5m9-11 5.5 5.5-5.5 5.5M14.1 4l-4.2 16"/>',
    volume:'<path d="M11 4 5.8 8.5H3c-.6 0-1 .4-1 1v5c0 .6.4 1 1 1h2.8L11 20zM15.5 8.5a5 5 0 0 1 0 7M18.6 5a9.7 9.7 0 0 1 0 14"/>',
    mute:'<path d="M11 4 5.8 8.5H3c-.6 0-1 .4-1 1v5c0 .6.4 1 1 1h2.8L11 20zM16 9l6 6m-6 0 6-6"/>',
    tiles:'<g fill="currentColor" stroke-width="1"><rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/></g>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield:'<path d="M12 2q4 3 9 3v6q0 7-9 11-9-4-9-11V5q5 0 9-3Zm-4 9.5 3 3 5-5"/>',
    discord: '<path stroke="none" fill="currentColor" d="M20.4 4.65A19 19 0 0 0 15.6 3l-.62 1.3a18 18 0 0 0-6 0L8.35 3a19 19 0 0 0-4.8 1.65C.65 9 .1 13.2.55 17.3a19 19 0 0 0 5.9 3.05l1.2-1.95-1.9-.95.45-.38a14 14 0 0 0 11.6 0l.48.38-1.9.95 1.19 1.95a20 20 0 0 0 5.89-3.05c.5-4.8-.55-9.1-3.05-12.65ZM8.35 15.1c-1.18 0-2.08-1.05-2.08-2.35s.9-2.35 2.08-2.35c1.16 0 2.1 1.05 2.08 2.35 0 1.3-.92 2.35-2.08 2.35Zm7.3 0c-1.16 0-2.08-1.05-2.08-2.35s.92-2.35 2.08-2.35 2.1 1.05 2.08 2.35c0 1.3-.92 2.35-2.08 2.35Z"/>',
    external:'<path d="M10 5H5a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2v-5M14 3h7v7m0-7L10 14"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4"/>',
    book:'<path d="M12 6c-2-2-6-2.5-10-1v14c4-1.5 8-1 10 1 2-2 6-2.5 10-1V5c-4-1.5-8-1-10 1v14"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
    search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    folder:'<path d="M2 5c0-1.1.9-2 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20"/>',
    play:'<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
    next:'<path d="m9 5 7 7-7 7"/>',
    star:'<path fill="currentColor" d="m12 2 3 6.6L22 9.6l-5 5 1.3 7-6.3-3.5-6.3 3.5 1.3-7-5-5 7-1z"/>',
  };
  function icon(key) {
    return '<svg aria-hidden="true" class="ic '+key+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+shapes[key]+'</svg>';
  }
  $$('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));
  $$('a[target="_blank"]').forEach(a => a.title = 'External link · opens in a new tab');
  const text = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sheet = $('#sheet'), search = $('#search'), menu = $('#menu');
  let data, filter = 'all';
  function setMenu(open) {
    $('#nav').classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? 'Close navigation' : 'Open navigation');
    menu.innerHTML = icon(open ? 'close' : 'menu');
  }
  menu.onclick = () => setMenu(!$('#nav').classList.contains('open'));
  document.addEventListener('click',e => {
    if (!menu.contains(e.target) && $('#nav').classList.contains('open')) setMenu(false);
  },true);
  document.addEventListener('keydown',e => {
    if (sheet.open) return;
    if (e.key === 'Escape' && $('#nav').classList.contains('open')) { setMenu(false); menu.focus(); }
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && e.target !== search) {
      e.preventDefault(); search.focus(); search.select();
    }
  });
  const onScroll = () => {
    let hash = '#home';
    for (const id of ['#mods','#install','#faq','#team']) if ($(id).getBoundingClientRect().top <= 125) hash = id;
    // Large viewports can fit more than one complete section at the end.
    if (window.scrollY > 0 && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3) {
      const target = location.hash;
      hash = ['#install','#faq'].includes(target) && $(target).getBoundingClientRect().top >= 85 ? target : '#team';
    }
    $$('#nav a').forEach(a => a.hash === hash ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
  };
  window.addEventListener('scroll',onScroll,{passive:true});
  function modal(html, initialFocus='.close') {
    versions.close();
    stopPreview();
    $('#content').innerHTML = html;
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
    $('#content').classList.remove('arrive');
    void sheet.offsetHeight;
    $('#content').classList.add('arrive');
    sheet.querySelector(initialFocus).focus({preventScroll:true});
  }
  sheet.addEventListener('click', e => {
    if (e.target !== sheet) return;
    const r = sheet.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close();
  });
  $('.close').onclick = () => sheet.close();
  function stopPreview() {
    sheet.classList.remove('has-media');
    const viewer=sheet.querySelector('.mod-viewer');
    if (viewer) VexxoMedia.clear(viewer);
  }
  sheet.addEventListener('close',()=>{
    if (!sheet.open) {
      versions.close();
      stopPreview();
    }
  });
  const artwork = mod => '<span class="artifact" aria-hidden="true"><img class="item" src="'+Vexxo.itemImage(mod.icon)+'" alt="" width="80" height="80"></span>';
  // One set of labels for the card, details dialog and search index.
  function addTags(header, mod) {
    const row = document.createElement('div');
    row.className = 'mod-tags';
    const key = label => label.trim().toLocaleLowerCase();
    const tags = Vexxo.tagsFor(mod);
    const labels = new Set(tags.map(tag => key(tag.text)));
    function status(label, className, symbol) {
      if (labels.has(key(label))) return;
      labels.add(key(label));
      const badge = document.createElement('span');
      badge.className = className;
      badge.textContent = label;
      if (symbol) badge.insertAdjacentHTML('afterbegin',icon(symbol));
      row.append(badge);
    }
    if (Vexxo.comingSoon(mod)) status('Coming soon', 'status-badge pending', 'clock');
    if (mod.featured) {
      header.querySelector('h2,h3').insertAdjacentHTML('beforeend','<span class="featured-star" title="Featured" role="img" aria-label="Featured">'+icon('star')+'</span>');
      labels.add('featured');
    }
    if (mod.updating) labels.add('updating');
    const shown = new Set();
    for (const tag of tags) {
      const label = key(tag.text);
      if (shown.has(label)) continue;
      row.append(Vexxo.tagElement(tag));
      shown.add(label);
    }
    if (row.childElementCount) header.after(row);
    return [...labels];
  }
  const downloadBase = $('meta[name="vexxo-download-base"]')?.content || document.baseURI;
  // Anonymous daily browser counts. The same random event ID is reused on retry.
  // Nothing here waits on the counter before displaying a card or saving a file.
  const record = (() => {
    // Staff can check this browser's own delivery status without exposing totals.
    const check=new URLSearchParams(location.search).get('analytics')==='check';
    const reportState=state=>{if(check) document.title='Vexxo analytics · '+state;};
    reportState('Ready');
    if (!['https://vexxomods.shop','https://www.vexxomods.shop','https://vexxodeveloper.github.io'].includes(location.origin)
        || location.protocol!=='https:' || navigator.globalPrivacyControl || navigator.doNotTrack==='1') {
      reportState('Tracking off');
      return () => {};
    }
    const url='https://vexxo-mods-live.john-jimmy-0328.chatgpt.site/event';
    const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
    const seen=new Set();
    let stamp='', visitor='';
    function dailyVisitor(){
      const today=new Date().toISOString().slice(0,10);
      if (today!==stamp) {
        stamp=today;
        seen.clear();
        visitor=random();
        try {
          const key='vexxo:daily';
          const [date,id]=(localStorage.getItem(key)||'').split('/');
          if(date===today && /^[a-f0-9]{32}$/.test(id)) visitor=id;
          else localStorage.setItem(key,today+'/'+visitor);
        } catch { /* In memory only when storage is blocked. */ }
      }
      return visitor;
    }
    async function post(body){
      for(let attempt=0;attempt<3;attempt++){
        try {
          const response=await fetch(url,{method:'POST',body,credentials:'omit',redirect:'error',
            referrerPolicy:'no-referrer',keepalive:true,signal:AbortSignal.timeout(12000)});
          if(response.ok) {reportState('Connected');return true;}
          reportState('Server returned '+response.status);
          if(response.status<500 && response.status!==429 && response.status!==422) break;
        } catch (error) {reportState('Request failed · '+error.name);}
        if(attempt<2) await new Promise(done=>setTimeout(done,attempt?12000:2000));
      }
      return false;
    }
    return (mod,release,download=false)=>{
      try {
        const payload={visitor:dailyVisitor()};
        if(mod) payload.id=mod.id;
        if(release) Object.assign(payload,{mc:release.mc,build:release.version});
        if(download) payload.download=random();
        const body=JSON.stringify(payload);
        if(!download && seen.has(body)) return;
        if(!download) seen.add(body);
        reportState('Connecting');
        post(body).then(ok=>{if(!ok) seen.delete(body);});
      } catch (error) {reportState('Unavailable · '+error.name);}
    };
  })();
  const versions = window.createVersionMenu(icon, text, metadata, record);
  function metadata(mod) {
    const release = versions.current(mod);
    return '<div class="meta"><img src="./assets/grass.svg" alt="Minecraft" width="16" height="16">'+text(release.mc)+'</div>';
  }
  function tintArtwork(mod) {
    const tint = document.getElementById(mod.id)?.style.getPropertyValue('--glow');
    if (tint) $('#content .artifact').style.setProperty('--glow',tint);
  }
  function action(mod) {
    if (Vexxo.comingSoon(mod)) return '<button class="button secondary pending-action" disabled>'+icon('clock')+'Coming soon</button>';
    if (mod.updating) return '<button class="button secondary" disabled>Updating</button>';
    const download = '<button type="button" data-click-sound class="button primary get">'+icon(mod.priceCents?'purchase':'download')+'<span class="download-label"></span></button>';
    return '<div class="download-split">'+download+
      '<button type="button" class="version-toggle" aria-controls="version-menu" aria-haspopup="menu" aria-expanded="false" data-hint="Choose version">'+
      icon('down')+'</button></div>';
  }
  function details(mod) {
    record(mod,versions.selected(mod)||mod.versions[0]);
    const hasMedia=mod.previews?.length;
    modal('<div class="detail-head">'+artwork(mod)+'<div><div class="eyebrow">Mod preview</div><h2 id="dialog-title">'+text(mod.name)+'</h2>'+metadata(mod)+'</div></div>'+
      (hasMedia?'<div class="mod-viewer"></div>':'')+
      '<p>'+text(mod.description)+'</p>'+
      (mod.features?.length ? '<ul>'+mod.features.map(f => '<li>'+text(f)+'</li>').join('')+'</ul>' : '')+
      (mod.note ? '<p class="note">'+text(mod.note)+'</p>' : '')+
      (hasMedia?'':'<div class="preview-pending">'+icon('play')+'No videos or screenshots yet</div>'));
    addTags($('#content .detail-head'), mod);
    tintArtwork(mod);
    if (hasMedia) {
      sheet.classList.add('has-media');
      const tags=sheet.querySelector('.mod-tags');
      if (tags) sheet.querySelector('.meta').append(tags);
      VexxoMedia.viewer(sheet.querySelector('.mod-viewer'),mod);
    }
  }
  function saveFile(file,blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url),60000);
  }
  // Read the response before handing it to the browser. A missing JAR or a
  // host's HTML error page must never replace the catalog or become a download.
  async function downloadRelease(mod,release,button) {
    record(mod,release);
    if(mod.priceCents){
      const url=new URL('https://vexxo-mods-live.john-jimmy-0328.chatgpt.site/checkout');
      url.search=new URLSearchParams({id:mod.id,mc:release.mc,build:release.version});
      location.assign(url.href);
      return;
    }
    if(release.privateId)return chooseDownload(mod,'This release is currently unavailable.');
    const panel = button.closest('.release-panel');
    const controls = panel ? panel.querySelectorAll('button') : [button];
    const controller = new AbortController();
    const cancel = () => controller.abort();
    if (panel) sheet.addEventListener('close',cancel,{once:true});
    const timeout = setTimeout(cancel,60000);
    for (const control of controls) control.disabled = true;
    button.setAttribute('aria-busy','true');
    if (panel) panel.querySelector('.release-message').textContent = '';
    const unavailable = 'Minecraft '+release.mc+' is unavailable right now. Try another version or check back later.';
    let message = unavailable;
    try {
      const file = new URL('./downloads/'+encodeURIComponent(release.file),downloadBase);
      if (!['http:', 'https:'].includes(file.protocol)) throw new Error('Unavailable release');
      message = 'The download failed. Try again or choose another version.';
      const response = await fetch(file,{mode:'same-origin',signal:controller.signal,cache:'no-store'});
      if (!response.ok || /^(text\/html|application\/xhtml\+xml)/i.test(response.headers.get('content-type') || '')) {
        message = unavailable;
        throw new Error('Unavailable release');
      }
      const blob = await response.blob();
      if (!blob.size) throw new Error('Empty release');
      if (panel && (!sheet.open || !panel.isConnected)) return;
      saveFile(release.file,blob);
      record(mod,release,true);
      if (panel) sheet.close();
    } catch {
      if (panel) {
        if (!sheet.open || !panel.isConnected) return;
        panel.querySelector('.release-message').textContent = message;
      } else if (!sheet.open && versions.selected(mod) === release) {
        chooseDownload(mod,message);
      }
    } finally {
      clearTimeout(timeout);
      sheet.removeEventListener('close',cancel);
      for (const control of controls) control.disabled = false;
      button.removeAttribute('aria-busy');
      if (panel && sheet.open && panel.isConnected) button.focus({preventScroll:true});
    }
  }
  function chooseDownload(mod,message='') {
    record(mod);
    const selectedIndex = mod.versions.indexOf(versions.selected(mod));
    const rows = mod.versions.map(release =>
      '<button type="button" class="release-choice" aria-pressed="false">'+
        '<img src="./assets/grass.svg" alt="" width="28" height="28">'+
        versions.versionInfo(mod,release)+
        '<span class="release-icon" aria-hidden="true">'+icon('check')+'</span></button>');
    modal('<div class="release-panel">'+
      '<div class="release-banner" data-cover="'+VexxoMedia.coverFor(mod)+'">'+artwork(mod)+
      '<div><div class="eyebrow">'+(mod.priceCents?'Purchase':'Download')+'</div><h2 id="dialog-title">'+text(mod.name)+'</h2></div></div>'+
      '<div class="release-body"><div class="release-heading"><h3>Choose a Minecraft version</h3>'+
      '<span>'+icon('layers')+'Fabric</span></div>'+
      '<div class="release-list">'+rows.join('')+'</div>'+
      '<button type="button" class="button primary release-download" data-click-sound disabled>'+icon(mod.priceCents?'purchase':'download')+'<span class="download-label"></span></button>'+
      '<div class="release-message" role="status">'+text(message)+'</div></div></div>',
      '.release-choice:nth-child('+(Math.max(0,selectedIndex)+1)+')');
    tintArtwork(mod);
    const choices = [...sheet.querySelectorAll('.release-choice')];
    const download = sheet.querySelector('.release-download');
    const notice = sheet.querySelector('.release-message');
    function showSelection() {
      const selected = versions.selected(mod);
      choices.forEach((choice,index) => {
        choice.setAttribute('aria-pressed',String(mod.versions[index] === selected));
      });
      versions.updateDownload(mod,download);
      download.disabled = !selected;
    }
    showSelection();
    if (selectedIndex>=0) choices[selectedIndex].scrollIntoView({block:'nearest',behavior:'instant'});
    choices.forEach((choice,index) => {
      choice.onclick = () => {
        versions.remember(mod,mod.versions[index]);
        notice.textContent = '';
        showSelection();
      };
    });
    download.onclick = () => {
      const release = versions.selected(mod);
      if (!release) return;
      downloadRelease(mod,release,download);
    };
    sheet.querySelector('.release-list').onkeydown = event => {
      const index = choices.indexOf(event.target);
      const next = {ArrowUp:index-1,ArrowDown:index+1,Home:0,End:choices.length-1};
      if (!Object.hasOwn(next,event.key)) return;
      event.preventDefault();
      choices[(next[event.key]+choices.length)%choices.length].focus();
    };
  }
  function requestMod(mod) {
    if (mod.updating || Vexxo.comingSoon(mod)) return;
    const release = versions.selected(mod);
    if (!release) return chooseDownload(mod);
    versions.close();
    downloadRelease(mod,release,document.getElementById(mod.id).querySelector('.get'));
  }
  // Keep the cards mounted while filtering. Typing doesn't restart the
  // entrance animation or rebuild icons and event handlers on each keystroke.
  const entries = [];
  function buildCards() {
    const items = [...data.mods].sort((a,b) => Number(!!b.featured)-Number(!!a.featured));
    const grid = $('#cards');
    for (const mod of items) {
      versions.restore(mod);
      const card = document.createElement('article');
      card.className = 'card'+(mod.featured ? ' featured' : '');
      card.id = mod.id;
      card.dataset.cover=VexxoMedia.coverFor(mod);
      if (/^\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*$/.test(mod.accent)) card.style.setProperty('--glow', mod.accent);
      card.innerHTML = '<div class="card-head">'+artwork(mod)+'<div class="card-name"><h3><button class="name" aria-haspopup="dialog">'+text(mod.name)+'</button></h3>'+
        metadata(mod)+'</div></div>'+
        '<p>'+text(mod.description)+'</p>'+
        '<div class="card-foot">'+action(mod)+'<button type="button" class="button preview-button" aria-label="Preview '+text(mod.name)+'" aria-haspopup="dialog">'+icon('play')+'Preview</button></div>';
      const labels = addTags(card.querySelector('.card-head'), mod);
      card.querySelector('.name').onclick = card.querySelector('.preview-button').onclick = () => details(mod);
      const get = card.querySelector('.get');
      if (get) get.onclick = () => requestMod(mod);
      if (card.querySelector('.version-toggle')) versions.attach(mod,card);
      grid.append(card);
      VexxoMotion.mount(card);
      const type = Vexxo.comingSoon(mod) ? 'soon' : mod.priceCents?'paid':'free';
      const terms = [mod.name,mod.description,mod.mc,...labels,...mod.versions.map(v=>v.mc)].join(' ').toLocaleLowerCase();
      entries.push({card,type,terms});
    }
    grid.setAttribute('aria-busy','false');
  }
  function render() {
    if (!data) return;
    const query = search.value.toLocaleLowerCase().trim();
    let count = 0;
    for (const {card,type,terms} of entries) {
      card.hidden = !((filter === 'all' || type === filter) && terms.includes(query));
      if (!card.hidden) card.style.setProperty('--n', String(count++ % 6));
    }
    $('#matches').textContent = count + (count === 1 ? ' mod' : ' mods') + ' shown';
    $('#empty').hidden = count > 0;
    $('.version-hint').hidden = !$('#cards .card:not([hidden]) .version-toggle');
    $$('.filters button').forEach(el => el.setAttribute('aria-pressed',String(el.dataset.filter === filter)));
  }
  function reset() { filter = 'all'; search.value = ''; render(); }
  $('#reset').onclick = () => { reset(); search.focus(); };
  search.oninput = render;
  $$('.filters button').forEach(el => el.onclick = () => { filter = el.dataset.filter; render(); });
  function reveal(id) {
    if (!data?.mods.some(mod => mod.id === id)) return;
    const card = document.getElementById(id);
    if (card.hidden) reset();
    card.scrollIntoView({block:'center'});
    card.querySelector('.name').focus({preventScroll:true});
  }
  window.addEventListener('hashchange', () => {
    reveal(location.hash.slice(1));
    onScroll();
  });
  function announcement(info) {
    if (!info?.enabled) return;
    $('.notice').hidden = false;
    $('#news').innerHTML = (info.tag ? '<strong>'+text(info.tag)+'</strong>' : '')+'<span>'+text(info.title)+' '+text(info.text)+'</span>'+icon('next');
    $('#news').onclick = () => {
      const local = info.link?.startsWith('#');
      const open = local ? '' : ' target="_blank" rel="noopener noreferrer"';
      modal('<div class="eyebrow">'+text(info.tag || 'Announcement')+'</div><h2 id="dialog-title">'+text(info.title)+'</h2>'+
        '<p>'+text([info.title,info.text,info.more].filter(Boolean).join(' '))+'</p>'+
        (info.link ? '<a class="button primary wide" href="'+text(info.link)+'"'+open+'>'+text(info.linkText || 'Learn more')+(local ? '' : icon('external'))+'</a>' : ''));
      if (local) $('#content a').onclick = e => {
        e.preventDefault(); sheet.close(); history.pushState(null,'',info.link); reveal(info.link.slice(1));
      };
    };
  }
  async function init() {
    if (document.visibilityState==='visible') record();
    document.addEventListener('visibilitychange',()=>{if(!document.hidden) record();});
    try {
      const source = await Vexxo.load();
      const errors = Vexxo.validate(source);
      if (errors.length) throw new Error(errors[0]);
      data = VexxoMedia.publicCatalog(source);
      document.documentElement.dataset.theme = data.theme;
      $$('[data-link]').forEach(a => {
        const href = data.links[a.dataset.link];
        if (href) a.href = href; else a.hidden = true;
      });
      $('[data-filter=soon]').hidden = !data.mods.some(Vexxo.comingSoon);
      $('[data-filter=free]').hidden = !data.mods.some(m => !Vexxo.comingSoon(m)&&!m.priceCents);
      const paidFilter=$('[data-filter=paid]');
      if(paidFilter)paidFilter.hidden=!data.mods.some(m=>!Vexxo.comingSoon(m)&&m.priceCents);
      announcement(data.announcement);
      buildCards();
      render();
      $('#loading').hidden = true;
      onScroll();
      if (location.hash) requestAnimationFrame(() => reveal(location.hash.slice(1)));
    } catch (err) {
      $('#loading').textContent = 'The library could not load. '+err.message;
      $('#cards').setAttribute('aria-busy','false');
      $$('.tools button, #search').forEach(el => el.disabled = true);
    }
  }
  init();
})();
