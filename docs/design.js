window.VexxoDesign=(()=>{"use strict";const i=()=>[{name:"likesinix",role:"Owner / Developer",badge:"crown",photo:"assets/team/likesinix.png",from:"#ffd076",to:"#ff786d"},{name:"Crypted",role:"Developer",badge:"code",photo:"assets/team/c-crypted.png",from:"#6be8e1",to:"#6697ff"},{name:"MzG",role:"Developer",badge:"code",photo:"assets/team/mzg.gif",from:"#b793ff",to:"#f386cf"}],d={lead:"Fabric mods for",highlight:"Donut SMP",neon:"#aa57ff",glow:68},a=e=>typeof e=="string"&&/^#[a-f0-9]{6}$/i.test(e),u=(e,t,o,n)=>Number.isInteger(e)&&e>=t&&e<=o?e:n,f=(e,t="")=>typeof e=="string"?e:t;function l(e){return typeof e!="string"?!1:/^media\/[a-f0-9]{64}\.(png|jpg|webp|gif)$/.test(e)||/^assets\/team\/(likesinix\.png|c-crypted\.png|mzg\.(png|gif))$/.test(e)?!0:e.length<=14*1024*1024&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(e)}const g="./";function p(e){return l(e)?e.startsWith("data:")?e:g+e:""}function y(e){return p(e?.iconImage)||Vexxo.itemImage(e?.icon||"cube")}function x(e){return{lead:f(e?.lead,d.lead),highlight:f(e?.highlight,d.highlight),neon:a(e?.neon)?e.neon:d.neon,glow:u(e?.glow,0,100,d.glow)}}const C={crown:[["path",{d:"M2 6.5 7.8 11 12 3.5 16.2 11 22 6.5 19.5 17h-15L2 6.5ZM5.5 20.5h13"}]],code:[["path",{d:"m7.5 6.5-5.5 5.5 5.5 5.5m9-11 5.5 5.5-5.5 5.5M14.1 4l-4.2 16"}]],vexxo:[["path",{d:"M0 3.12H5.568L12.6 15.888 18.384 3.12H24L14.52 20.88H9.984ZM7.776 3.12H16.152L12.312 10.896Z",fill:"currentColor",stroke:"none"}]]},I={path:["d","fill","stroke","opacity"],circle:["cx","cy","r","fill"],rect:["x","y","width","height","rx","ry","fill"],line:["x1","x2","y1","y2"],ellipse:["cx","cy","rx","ry"],polyline:["points"]};function M(e){return Array.isArray(e)&&e.length>0&&e.length<=24&&e.every(t=>{if(!Array.isArray(t)||t.length!==2)return!1;const[o,n]=t;return typeof o=="string"&&Object.hasOwn(I,o)&&n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length>0&&Object.entries(n).every(([r,s])=>I[o].includes(r)&&typeof s=="string"&&s.length<=(r==="d"?4500:600)&&(r==="fill"?s==="currentColor":r==="stroke"?s==="none":r==="opacity"?s===".5":r==="d"?/^[\d., ACHLMQSTVZachlmqstvz-]+$/.test(s):/^[\d., -]+$/.test(s)))})}function w(e,t){return e==="none"||typeof e=="string"&&Object.hasOwn(C,e)?{badge:e}:typeof e=="string"&&/^[a-z0-9-]{1,80}$/.test(e)&&M(t)?{badge:e,badgeGlyph:t}:{badge:"code"}}function S(e){const{badge:t,badgeGlyph:o}=w(e.badge,e.badgeGlyph);if(t==="none")return document.createDocumentFragment();const n="http://www.w3.org/2000/svg",r=document.createElementNS(n,"svg");r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("aria-hidden","true"),r.setAttribute("class","ic team-symbol"),r.setAttribute("fill","none"),r.setAttribute("stroke",t==="vexxo"?"none":"currentColor"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),r.setAttribute("stroke-width","2");for(const[s,c]of o||C[t]){const m=document.createElementNS(n,s);for(const[h,b]of Object.entries(c))m.setAttribute(h,b);r.append(m)}return r}function k(e){return Array.isArray(e)?e.map(t=>({name:f(t?.name),role:f(t?.role),...w(t?.badge,t?.badgeGlyph),...t?.nameSymbol?.badge&&t.nameSymbol.badge!=="none"?{nameSymbol:w(t.nameSymbol.badge,t.nameSymbol.badgeGlyph)}:{},photo:l(t?.photo)?t.photo:"",from:a(t?.from)?t.from:"#b793ff",to:a(t?.to)?t.to:"#f386cf"})):i()}function E(e){return{iconImage:l(e.iconImage)?e.iconImage:"",cardImage:l(e.cardImage)?e.cardImage:"",focus:u(e.focus,0,100,50),shade:u(e.shade,20,85,45),iconSize:u(e.iconSize,60,130,100),neon:a(e.neon)?e.neon:"",glow:u(e.glow,0,100,null)}}function q(e,t){const o=E(t);e.style.setProperty("--icon-scale",o.iconSize/100),o.cardImage&&(e.dataset.cover="custom",e.style.setProperty("--card-art",'url("'+p(o.cardImage)+'")'),e.style.setProperty("--shade",o.shade/100),e.style.setProperty("--focus","50% "+o.focus+"%"))}function D(e,t,o){const n=x(t),r=u(o?.glow,0,100,n.glow);e.classList.toggle("neon-frame",r>0),e.style.setProperty("--neon",a(o?.neon)?o.neon:n.neon),e.style.setProperty("--power",r/100)}const P=new Map([["assets/team/mzg.gif","mzg"],["assets/team/likesinix.png","likesinix"],["assets/team/c-crypted.png","crypted"]]),A="IntersectionObserver"in window?new IntersectionObserver(e=>{for(const{target:t,isIntersecting:o}of e)o&&(A.unobserve(t),t.src=t.dataset.stillSrc&&document.documentElement.dataset.still==="true"?t.dataset.stillSrc:t.dataset.portrait)},{rootMargin:"820px 0px"}):null;function z(e,t){e.replaceChildren(),e.setAttribute("aria-hidden","true");const o=()=>{const c=document.createElement("span");c.textContent=Array.from(t.name.trim())[0]?.toUpperCase()||"?",e.replaceChildren(c)};if(!t.photo)return o();const n=new Image(200,200);n.alt="",n.loading="lazy",n.decoding="async",n.fetchPriority="low";const r=location.protocol==="https:"&&P.get(t.photo),s=p(t.photo);n.dataset.portrait=r?g+"assets/small/"+r+".webp":s,n.onerror=()=>{if(!r||n.getAttribute("src")!==n.dataset.portrait)return o();n.onerror=o,n.dataset.animatedSrc&&(n.dataset.animatedSrc=s),n.src=s},t.photo==="assets/team/mzg.gif"&&(n.dataset.stillSrc=p("assets/team/mzg.png"),n.dataset.animatedSrc=n.dataset.portrait),e.append(n),r&&A?A.observe(n):n.src=n.dataset.stillSrc&&matchMedia("(prefers-reduced-motion: reduce)").matches?n.dataset.stillSrc:n.dataset.portrait}function O(e){const t=x(e.design),o=document.querySelector(".hero .intro > p span"),n=document.createElement("strong");n.textContent=t.highlight,o.replaceChildren(t.lead+(t.lead&&t.highlight?" ":""),n),o.closest("p").hidden=!o.textContent.trim();const r=k(e.team),s=document.querySelector("#team .developers");document.querySelector("#team").hidden=!r.length,document.querySelector('#nav [href="#team"]').hidden=!r.length,s.replaceChildren();for(const c of r){const m=document.createElement("article");m.className="developer",m.style.setProperty("--from",c.from),m.style.setProperty("--to",c.to);const h=document.createElement("div");h.className="portrait",z(h,c);const b=document.createElement("h3"),v=document.createElement("p");b.textContent=c.name,c.nameSymbol&&b.append(S(c.nameSymbol)),v.append(S(c));const V=document.createElement("span");V.textContent=c.role,v.append(V),m.append(h,b,v),s.append(m)}}return{src:p,picture:l,icon:y,readStyle:x,team:k,badgeData:w,badgeIcon:S,art:E,decorate:q,frame:D,render:O,portrait:z,defaults:d}})(),(()=>{const i=document.getElementById("license-dialog");if(!i)return;const d=i.querySelector("form"),a=i.querySelector("input");function u(){i.open||i.showModal(),a.focus()}document.getElementById("license-open").onclick=u,i.querySelector(".close").onclick=()=>i.close(),i.addEventListener("close",()=>{d.reset(),a.setCustomValidity("")}),a.oninput=()=>a.setCustomValidity(""),d.onsubmit=async f=>{if(window!==window.top){f.preventDefault();return}const l=a.value.trim().toUpperCase();if(!/^VX(-[0-9A-F]{4}){8}$/.test(l)){f.preventDefault(),a.setCustomValidity("Paste the complete VX key from your confirmed order."),a.reportValidity();return}if(a.value=l,!window.VexxoInvoice)return;f.preventDefault();const g=d.querySelector('button[type="submit"]'),p=i.querySelector("#license-feedback");if(!g.disabled){g.disabled=!0,p.textContent="Verifying your license…";try{const y=await VexxoInvoice.post("license",{license:l});if(!i.open||a.value!==l)return;y.legacy?d.submit():location.assign(VexxoInvoice.link(y.id))}catch(y){p.textContent=y.message}finally{g.disabled=!1}}},document.querySelectorAll('a[href="#license"]').forEach(f=>f.onclick=l=>{l.preventDefault(),u()}),location.hash==="#license"&&u(),window.addEventListener("pagehide",()=>{d.reset(),i.open&&i.close()})})();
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
