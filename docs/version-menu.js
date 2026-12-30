// One floating menu keeps the options clear of card edges, even on small screens.
window.createVersionMenu = function (icon,text,metadata,record) {
  'use strict';
  record ||= () => {};
  const selection = new Map();
  // The first listed release is used for display. Downloads require an explicit choice.
  const scope = location.protocol==='blob:' ? 'editor' : location.pathname;
  const storageKey = mod => 'vexxo:version:'+scope+':'+mod.id;
  const releaseKey = release => JSON.stringify([release.mc,release.version]);
  function restore(mod) {
    try {
      const saved = localStorage.getItem(storageKey(mod));
      if (!saved) return;
      const match = mod.versions.find(release=>releaseKey(release)===saved);
      if (match) selection.set(mod,match);
      else localStorage.removeItem(storageKey(mod));
    } catch { /* Storage may be blocked. In-page choices still work. */ }
  }
  function updateToggle(mod,toggle) {
    const chosen = selection.get(mod);
    toggle.setAttribute('aria-label',chosen
      ? 'Change Minecraft version for '+mod.name+'. '+chosen.mc+' selected'
      : 'Choose a Minecraft version for '+mod.name);
  }
  const menu = document.createElement('div');
  menu.id = 'version-menu';
  menu.hidden = true;
  menu.setAttribute('role','menu');
  const status = document.createElement('div');
  status.id = 'version-status';
  status.setAttribute('role','status');
  document.body.append(menu,status);
  let trigger = null;
  const selected = mod => selection.get(mod);
  const current = mod => selected(mod) || mod.versions[0] || mod;
  function updateDownload(mod,button) {
    const release = selected(mod);
    const label = mod.priceCents ? 'Buy · $'+(mod.priceCents/100).toFixed(2) : release ? 'Download '+release.mc : 'Download';
    button.querySelector('.download-label').textContent = label;
    button.classList.toggle('has-version',!!release);
    if (button.classList.contains('get')) {
      button.setAttribute('aria-label',mod.priceCents?label+' — '+mod.name+(release?' for '+release.mc:''):release ? label+' — '+mod.name : 'Choose a Minecraft version to download '+mod.name);
      if (!release) button.setAttribute('aria-haspopup','dialog');
      else button.removeAttribute('aria-haspopup');
    }
  }
  function close(refocus=false) {
    if (!trigger) return;
    const old = trigger;
    trigger = null;
    old.setAttribute('aria-expanded','false');
    menu.hidden = true;
    menu.replaceChildren();
    if (refocus) old.focus({preventScroll:true});
  }
  function place() {
    if (!trigger) return;
    const box = (trigger.closest('.download-split') || trigger).getBoundingClientRect();
    if (!box.width || box.bottom < 0 || box.top >= innerHeight) return close();
    const width = Math.min(document.documentElement.clientWidth-24, 244);
    menu.style.width = width+'px';
    menu.style.left = Math.round(Math.max(12,Math.min(box.right-width,document.documentElement.clientWidth-width-12)))+'px';
    const below = innerHeight-box.bottom-22, above = box.top-22;
    const up = below < Math.min(344,menu.scrollHeight+2) && above > below;
    menu.style.maxHeight = Math.max(92,Math.min(344,up ? above : below))+'px';
    menu.style.top = Math.round(up ? box.top-9-menu.offsetHeight : box.bottom+9)+'px';
    menu.style.transformOrigin = up ? 'bottom right' : 'top right';
  }
  function versionInfo(mod,release) {
    const duplicate = mod.versions.some(other=>other!==release && other.mc===release.mc);
    const detail = duplicate ? '<small>'+text(release.version)+'</small>' : '';
    return '<span class="version-info"><strong>'+text(release.mc)+'</strong>'+detail+'</span>';
  }
  function open(mod,toggle,last=false) {
    record(mod);
    close();
    trigger = toggle;
    toggle.setAttribute('aria-expanded','true');
    menu.setAttribute('aria-label','Versions of '+mod.name);
    menu.innerHTML = '<div class="version-heading">'+icon('layers')+'Minecraft version</div>';
    for (const release of mod.versions) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'version-option';
      row.tabIndex = -1;
      row.setAttribute('role','menuitemradio');
      row.setAttribute('aria-checked',String(release===selected(mod)));
      row.innerHTML = '<img src="./assets/grass.svg" alt="" width="20" height="20">'+versionInfo(mod,release)+icon('check');
      row.onclick = () => {
        close(true);
        remember(mod,release);
      };
      menu.append(row);
    }
    menu.hidden = false;
    place();
    const target = last ? menu.lastElementChild : menu.querySelector('[aria-checked="true"]') || menu.querySelector('button');
    target?.focus({preventScroll:true});
    if (target) menu.scrollTop = Math.max(0,target.offsetTop+target.clientHeight-menu.clientHeight+10);
  }
  function remember(mod,release) {
    selection.set(mod,release);
    record(mod,release);
    try { localStorage.setItem(storageKey(mod),releaseKey(release)); } catch {}
    const root=document.getElementById(mod.id);
    const toggle=root.querySelector('.version-toggle');
    updateToggle(mod,toggle);
    root.querySelector('.meta').outerHTML=metadata(mod);
    root.querySelector('.meta').classList.add('version-changed');
    updateDownload(mod,root.querySelector('.get'));
    const control=toggle.closest('.download-split');
    control.classList.remove('version-changed');
    void control.offsetWidth;
    control.classList.add('version-changed');
    status.textContent=mod.name+' selected for Minecraft '+release.mc;
  }
  function attach(mod,root) {
    const toggle=root.querySelector('.version-toggle');
    updateToggle(mod,toggle);
    updateDownload(mod,root.querySelector('.get'));
    toggle.onclick=()=>trigger===toggle ? close(true) : open(mod,toggle);
    toggle.onkeydown=e=>{
      if (['ArrowUp','ArrowDown'].includes(e.key)) {
        e.preventDefault();
        open(mod,toggle,e.key==='ArrowUp');
      }
    };
  }
  menu.onkeydown = e => {
    if (e.key==='Tab') return close(true);
    const options = [...menu.querySelectorAll('button')];
    const i = options.indexOf(document.activeElement);
    const moves = {Home:0,End:options.length-1,ArrowDown:(i+1)%options.length,ArrowUp:(i+options.length-1)%options.length};
    if (!Object.hasOwn(moves,e.key)) return;
    e.preventDefault();
    options[moves[e.key]].focus({preventScroll:true});
    options[moves[e.key]].scrollIntoView({block:'nearest',behavior:'instant'});
  };
  document.addEventListener('keydown',e => {
    if (trigger && e.key==='Escape') { e.preventDefault(); close(true); }
  });
  const outside = e => {
    if (trigger && !menu.contains(e.target) && !trigger.contains(e.target)) close();
  };
  document.addEventListener('pointerdown',outside,true);
  document.addEventListener('focusin',outside);
  window.addEventListener('resize',place);
  window.addEventListener('scroll',place,{passive:true});
  return {attach,current,selected,updateDownload,close,restore,remember,versionInfo};
};
