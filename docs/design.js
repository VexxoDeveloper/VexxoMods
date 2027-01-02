window.VexxoDesign=(()=>{"use strict";const c=()=>[{name:"likesinix",role:"Owner / Developer",badge:"crown",photo:"assets/team/likesinix.png",from:"#ffd076",to:"#ff786d"},{name:"Crypted",role:"Developer",badge:"code",photo:"assets/team/c-crypted.png",from:"#6be8e1",to:"#6697ff"},{name:"MzG",role:"Developer",badge:"code",photo:"assets/team/mzg.gif",from:"#b793ff",to:"#f386cf"}],d={lead:"Fabric mods for",highlight:"Donut SMP",neon:"#aa57ff",glow:68},i=e=>typeof e=="string"&&/^#[a-f0-9]{6}$/i.test(e),u=(e,t,r,n)=>Number.isInteger(e)&&e>=t&&e<=r?e:n,f=(e,t="")=>typeof e=="string"?e:t;function a(e){return typeof e!="string"?!1:/^media\/[a-f0-9]{64}\.(png|jpg|webp|gif)$/.test(e)||/^assets\/team\/(likesinix\.png|c-crypted\.png|mzg\.(png|gif))$/.test(e)?!0:e.length<=14*1024*1024&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(e)}const m="./";function p(e){return a(e)?e.startsWith("data:")?e:m+e:""}function y(e){return p(e?.iconImage)||Vexxo.itemImage(e?.icon||"cube")}function I(e){return["square","rounded","circle"].includes(e?.iconShape)?e.iconShape:e?.iconImage?["media/72eba63afc4520d6866182d2aef271de3e579072028350f7f5966a22fbc39a35.png","media/ed4bae6fa9fd1d5661eabc5917c08ddf8a1ba917cf6ebbd03a4474679852f87e.png"].includes(e.iconImage)?"rounded":"square":e?.icon==="rig"?"rounded":"square"}function w(e){const t=e?.clickSound;return{clickSound:typeof t=="string"&&t.length>0&&t.length<=256e3&&t.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(t)&&atob(t).length%2===0?t:"",clickVolume:u(e?.clickVolume,0,100,12),lead:f(e?.lead,d.lead),highlight:f(e?.highlight,d.highlight),neon:i(e?.neon)?e.neon:d.neon,glow:u(e?.glow,0,100,d.glow)}}const k={crown:[["path",{d:"M2 6.5 7.8 11 12 3.5 16.2 11 22 6.5 19.5 17h-15L2 6.5ZM5.5 20.5h13"}]],code:[["path",{d:"m7.5 6.5-5.5 5.5 5.5 5.5m9-11 5.5 5.5-5.5 5.5M14.1 4l-4.2 16"}]],vexxo:[["path",{d:"M0 3.12H5.568L12.6 15.888 18.384 3.12H24L14.52 20.88H9.984ZM7.776 3.12H16.152L12.312 10.896Z",fill:"currentColor",stroke:"none"}]]},C={path:["d","fill","stroke","opacity"],circle:["cx","cy","r","fill"],rect:["x","y","width","height","rx","ry","fill"],line:["x1","x2","y1","y2"],ellipse:["cx","cy","rx","ry"],polyline:["points"]};function M(e){return Array.isArray(e)&&e.length>0&&e.length<=24&&e.every(t=>{if(!Array.isArray(t)||t.length!==2)return!1;const[r,n]=t;return typeof r=="string"&&Object.hasOwn(C,r)&&n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length>0&&Object.entries(n).every(([o,s])=>C[r].includes(o)&&typeof s=="string"&&s.length<=(o==="d"?4500:600)&&(o==="fill"?s==="currentColor":o==="stroke"?s==="none":o==="opacity"?s===".5":o==="d"?/^[\d., ACHLMQSTVZachlmqstvz-]+$/.test(s):/^[\d., -]+$/.test(s)))})}function S(e,t){return e==="none"||typeof e=="string"&&Object.hasOwn(k,e)?{badge:e}:typeof e=="string"&&/^[a-z0-9-]{1,80}$/.test(e)&&M(t)?{badge:e,badgeGlyph:t}:{badge:"code"}}function x(e){const{badge:t,badgeGlyph:r}=S(e.badge,e.badgeGlyph);if(t==="none")return document.createDocumentFragment();const n="http://www.w3.org/2000/svg",o=document.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("aria-hidden","true"),o.setAttribute("class","ic team-symbol"),o.setAttribute("fill","none"),o.setAttribute("stroke",t==="vexxo"?"none":"currentColor"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round"),o.setAttribute("stroke-width","2");for(const[s,l]of r||k[t]){const g=document.createElementNS(n,s);for(const[h,b]of Object.entries(l))g.setAttribute(h,b);o.append(g)}return o}function z(e){return Array.isArray(e)?e.map(t=>({name:f(t?.name),role:f(t?.role),...S(t?.badge,t?.badgeGlyph),...t?.nameSymbol?.badge&&t.nameSymbol.badge!=="none"?{nameSymbol:S(t.nameSymbol.badge,t.nameSymbol.badgeGlyph)}:{},photo:a(t?.photo)?t.photo:"",from:i(t?.from)?t.from:"#b793ff",to:i(t?.to)?t.to:"#f386cf"})):c()}function E(e){return{iconImage:a(e.iconImage)?e.iconImage:"",cardImage:a(e.cardImage)?e.cardImage:"",focus:u(e.focus,0,100,50),shade:u(e.shade,20,85,45),iconSize:u(e.iconSize,60,130,100),iconShape:I(e),neon:i(e.neon)?e.neon:"",glow:u(e.glow,0,100,null)}}function D(e,t){const r=E(t);e.style.setProperty("--icon-scale",r.iconSize/100),r.cardImage&&(e.dataset.cover="custom",e.style.setProperty("--card-art",'url("'+p(r.cardImage)+'")'),e.style.setProperty("--shade",r.shade/100),e.style.setProperty("--focus","50% "+r.focus+"%"))}function P(e,t,r){const n=w(t),o=u(r?.glow,0,100,n.glow);e.classList.toggle("neon-frame",o>0),e.style.setProperty("--neon",i(r?.neon)?r.neon:n.neon),e.style.setProperty("--power",o/100)}const O=new Map([["assets/team/mzg.gif","mzg"],["assets/team/likesinix.png","likesinix"],["assets/team/c-crypted.png","crypted"]]),A="IntersectionObserver"in window?new IntersectionObserver(e=>{for(const{target:t,isIntersecting:r}of e)r&&(A.unobserve(t),t.src=t.dataset.stillSrc&&document.documentElement.dataset.still==="true"?t.dataset.stillSrc:t.dataset.portrait)},{rootMargin:"820px 0px"}):null;function V(e,t){e.replaceChildren(),e.setAttribute("aria-hidden","true");const r=()=>{const l=document.createElement("span");l.textContent=Array.from(t.name.trim())[0]?.toUpperCase()||"?",e.replaceChildren(l)};if(!t.photo)return r();const n=new Image(200,200);n.alt="",n.loading="lazy",n.decoding="async",n.fetchPriority="low";const o=location.protocol==="https:"&&O.get(t.photo),s=p(t.photo);n.dataset.portrait=o?m+"assets/small/"+o+".webp":s,n.onerror=()=>{if(!o||n.getAttribute("src")!==n.dataset.portrait)return r();n.onerror=r,n.dataset.animatedSrc&&(n.dataset.animatedSrc=s),n.src=s},t.photo==="assets/team/mzg.gif"&&(n.dataset.stillSrc=p("assets/team/mzg.png"),n.dataset.animatedSrc=n.dataset.portrait),e.append(n),o&&A?A.observe(n):n.src=n.dataset.stillSrc&&matchMedia("(prefers-reduced-motion: reduce)").matches?n.dataset.stillSrc:n.dataset.portrait}function $(e){const t=w(e.design),r=document.querySelector(".hero .intro > p span"),n=document.createElement("strong");n.textContent=t.highlight,r.replaceChildren(t.lead+(t.lead&&t.highlight?" ":""),n),r.closest("p").hidden=!r.textContent.trim();const o=z(e.team),s=document.querySelector("#team .developers");document.querySelector("#team").hidden=!o.length,document.querySelector('#nav [data-section="team"]').hidden=!o.length,s.replaceChildren();for(const l of o){const g=document.createElement("article");g.className="developer",g.style.setProperty("--from",l.from),g.style.setProperty("--to",l.to);const h=document.createElement("div");h.className="portrait",V(h,l);const b=document.createElement("h3"),v=document.createElement("p");b.textContent=l.name,l.nameSymbol&&b.append(x(l.nameSymbol)),v.append(x(l));const q=document.createElement("span");q.textContent=l.role,v.append(q),g.append(h,b,v),s.append(g)}}return{src:p,picture:a,icon:y,iconShape:I,readStyle:w,team:z,badgeData:S,badgeIcon:x,art:E,decorate:D,frame:P,render:$,portrait:V,defaults:d}})(),(()=>{const c=document.getElementById("license-dialog");if(!c)return;const d=c.querySelector("form"),i=c.querySelector("input");function u(){c.open||c.showModal(),i.focus()}document.getElementById("license-open").onclick=u,c.querySelector(".close").onclick=()=>c.close(),c.addEventListener("close",()=>{d.reset(),i.setCustomValidity(""),window===window.top&&/\/license(?:\.html)?$/.test(location.pathname)&&history.replaceState({section:"home"},"","./")}),i.oninput=()=>i.setCustomValidity(""),d.onsubmit=async f=>{if(window!==window.top){f.preventDefault();return}const a=i.value.trim().toUpperCase();if(!/^VX(-[0-9A-F]{4}){8}$/.test(a)){f.preventDefault(),i.setCustomValidity("Paste the complete VX key from your confirmed order."),i.reportValidity();return}if(i.value=a,!window.VexxoInvoice)return;f.preventDefault();const m=d.querySelector('button[type="submit"]'),p=c.querySelector("#license-feedback");if(!m.disabled){m.disabled=!0,p.textContent="Verifying your license…";try{const y=await VexxoInvoice.post("license",{license:a});if(!c.open||i.value!==a)return;y.legacy?d.submit():location.assign(VexxoInvoice.link(y.id))}catch(y){p.textContent=y.message}finally{m.disabled=!1}}},document.querySelectorAll('a[data-section="license"]').forEach(f=>f.onclick=a=>{a.ctrlKey||a.metaKey||a.shiftKey||a.altKey||(a.preventDefault(),u())}),window.addEventListener("pagehide",()=>{d.reset(),c.open&&c.close()})})();
/*! Lucide icon license
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/*! Tabler icon license
MIT License

Copyright (c) 2020-2026 Paweł Kuna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
