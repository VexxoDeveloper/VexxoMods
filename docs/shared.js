(() => {
  'use strict';
  const filled = value => typeof value === 'string' && value.trim().length > 0;
  function external(value) {
    if (!filled(value) || !/^https:\/\//i.test(value) || /\s/.test(value)) return false;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !!url.hostname && !url.username && !url.password;
    } catch { return false; }
  }
  const comingSoon = mod => !mod.versions?.length;
  const validFile = file => typeof file === 'string' && /^[a-z0-9_+()\-][a-z0-9_+() .\-]*\.jar$/i.test(file);
  // Migrate older catalogs using only their local filename, never a third-party URL.
  function versionsFor(mod) {
    const rows = mod.versions ?? (mod.file ? [mod] : []);
    if (!Array.isArray(rows)) throw new Error('Expected a list of versions.');
    return rows.map(v => {
      if (!v || typeof v !== 'object') throw new Error('Check the format of the version list.');
      return {version: String(v.version ?? '').trim(), mc: String(v.mc ?? '').trim(),
        file: String(v.file ?? '').trim()};
    });
  }
  function syncRelease(mod) {
    const first = mod.versions[0];
    mod.version = first?.version ?? '';
    mod.mc = first?.mc ?? (mod.mc || '1.21.11');
    mod.file = first?.file ?? '';
    mod.comingSoon = comingSoon(mod);
    return mod;
  }
  const icons = ['spawner','meteor','glazed','rig','tpa','schematic','dispenser','crown','cube'];
  function itemImage(icon) {
    const name = icons.includes(icon) ? icon : 'cube';
    const extension = ['spawner','meteor','glazed','rig','tpa','schematic','dispenser'].includes(name) ? 'png' : 'svg';
    return './assets/items/' + name + '.' + extension;
  }
  const tagColors = new Map([
    ['new','#ffb477'], ['add-on','#c8a5ff'], ['open source','#63e6bc'], ['flagship','#98bcff']
  ]);
  const tagColor = label => tagColors.get(label.trim().toLowerCase()) || '#c8a5ff';
  const isTagColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
  const hasOpenSource = tags => tags.some(tag => tag.text.trim().toLowerCase() === 'open source');

  // A tags array, even an empty one, takes precedence over legacy metadata.
  function tagsFor(mod) {
    if (mod.tags !== undefined) {
      if (!Array.isArray(mod.tags)) throw new Error('Expected a list of tags.');
      return mod.tags.map(tag => {
        if (typeof tag?.text !== 'string' || typeof tag.color !== 'string')
          throw new Error('Each tag needs text and a color.');
        return {text: tag.text, color: tag.color};
      });
    }
    if (mod.badges != null && !Array.isArray(mod.badges)) throw new Error('Check the badges list.');
    const tags = [];
    for (const label of mod.badges || []) {
      if (!filled(label) || label.trim().toLowerCase() === 'free') continue;
      if (mod.sample && label.trim().toLowerCase() === 'sample') continue;
      tags.push({text:label.trim(),color:tagColor(label)});
    }
    if (mod.openSource === true && !hasOpenSource(tags))
      tags.push({text:'Open Source',color:tagColor('Open Source')});
    return tags;
  }

  const symbols = new Map([
    ['open source','M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16'],
    ['add-on','M4 4h6a2.5 2.5 0 1 1 5 0h5v6a2.5 2.5 0 1 1 0 5v5h-6a2.5 2.5 0 1 0-5 0H4v-5a2.5 2.5 0 1 0 0-5Z'],
    ['new','M10 3l2.5 6.5L19 12l-6.5 2.5L10 21l-2.5-6.5L1 12l6.5-2.5ZM19 2v5m-2.5-2.5h5'],
    ['flagship','M5 21V4m0 1c6-6 9 5 15-1v11c-6 5-9-6-15 0']
  ]);
  function tagElement(tag) {
    const chip = document.createElement('span');
    chip.className = 'mod-tag';
    const symbol = document.createElementNS('http://www.w3.org/2000/svg','svg');
    symbol.setAttribute('viewBox','0 0 24 24');
    symbol.setAttribute('aria-hidden','true');
    const path = document.createElementNS(symbol.namespaceURI,'path');
    path.setAttribute('d', symbols.get(tag.text.toLowerCase().trim()) || 'M3 3h9l10 10-9 9L3 12ZM8 8h.1');
    symbol.append(path);
    chip.append(symbol,tag.text.trim());
    const color = isTagColor(tag.color) ? tag.color : tagColor(tag.text);
    const rgb = color.slice(1).match(/../g).map(hex => {
      const n = parseInt(hex,16) / 255;
      return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
    });
    const luminance = .2126*rgb[0] + .7152*rgb[1] + .0722*rgb[2];
    chip.style.color = color;
    if (luminance < .13) chip.classList.add('ink-outline');
    return chip;
  }
  function validate(data) {
    if (!data || !Array.isArray(data.mods)) return ['Choose a Vexxo catalog with a mods list.'];
    const errors = [], ids = new Set();
    if (!['violet','indigo','rose','mint'].includes(data.theme)) errors.push('Choose a supported theme.');
    if (!external(data.links?.discord)) errors.push('Add an HTTPS Discord link.');
    if (data.links?.youtube && !external(data.links.youtube)) errors.push('Use HTTPS for YouTube.');
    data.mods.forEach((mod,i) => {
      const label = (mod?.name || 'Mod ' + (i+1)) + ' — ';
      if (!mod || !filled(mod.name)) errors.push(label + 'add a name.');
      if (!mod) return;
      if (!filled(mod.id) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(mod.id) ||
          ['home','mods','install','faq','main','support','top','title','news','menu','nav','preview','targetver','mod-title',
           'search','matches','cards','loading','empty','reset','install-title','faq-title','sheet','content','dialog-title',
           'review','back','done','sound-toggle','sky-dust','team','team-title','version-menu','version-status'].includes(mod.id))
        errors.push(label + 'use a unique lowercase ID with letters, numbers and hyphens, distinct from page sections.');
      if (ids.has(mod.id)) errors.push(label + 'this ID is already used.');
      ids.add(mod.id);
      if (!filled(mod.mc) || !filled(mod.description)) errors.push(label + 'add a Minecraft version and description.');
      if (!icons.includes(mod.icon)) errors.push(label + 'select a mod icon.');
      if (mod.cover != null && !VexxoMedia.covers.includes(mod.cover)) errors.push(label+'choose a card background.');
      if (mod.previews != null && (!Array.isArray(mod.previews) || mod.previews.some(item=>
        !VexxoMedia.source(item?.src) || typeof item.caption!=='string')))
        errors.push(label+'check the video and image sources.');
      if (!Array.isArray(mod.versions)) errors.push(label+'check the versions list.');
      else {

        const seen = new Set();
        mod.versions.forEach((v,n) => {
          const line = label + 'version ' + (n+1) + ' — ';
          if (!filled(v?.version) || !filled(v?.mc)) errors.push(line+'enter both version numbers.');
          if (!validFile(v?.file)) errors.push(line+'enter a .jar filename without a folder or URL.');
          const key = JSON.stringify([v?.version,v?.mc]).toLowerCase();
          if (seen.has(key)) errors.push(line+'this mod and Minecraft version pair is already listed.');
          seen.add(key);
        });
      }
      if (mod.features != null && (!Array.isArray(mod.features) || mod.features.some(value => typeof value !== 'string')))
        errors.push(label + 'check the features list.');
      try {
        tagsFor(mod).forEach((tag,index) => {
          if (!filled(tag.text)) errors.push(label + 'add text to tag ' + (index+1) + ' or remove it.');
          if (!isTagColor(tag.color)) errors.push(label + 'choose a color for tag ' + (index+1) + ' or enter a hex value like #C8A5FF.');
        });
      } catch (err) { errors.push(label + err.message); }
    });
    const info = data.announcement;
    if (info?.enabled) {
      if (!filled(info.title)) errors.push('Give your announcement a title.');
      if (info.link && !external(info.link) && !(typeof info.link === 'string' && info.link.startsWith('#') && ids.has(info.link.slice(1))))
        errors.push('Link the announcement to an existing #mod-id or an HTTPS address.');
    }
    return errors;
  }
  async function load() {
    if (location.protocol === 'file:') return JSON.parse(JSON.stringify(window.VEXXO_SNAPSHOT));
    const response = await fetch('./site-data.json', {cache:'no-store'});
    if (!response.ok) throw new Error('Could not read site-data.json.');
    return response.json();
  }
  window.Vexxo = {load,validate,external,icons,comingSoon,itemImage,tagsFor,tagElement,tagColor,isTagColor,hasOpenSource,validFile,versionsFor,syncRelease};
})();
