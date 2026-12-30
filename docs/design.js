window.VexxoDesign=(()=>{"use strict";const a=()=>[{name:"likesinix",role:"Owner / Developer",badge:"crown",photo:"assets/team/likesinix.png",from:"#ffd076",to:"#ff786d"},{name:"Crypted",role:"Developer",badge:"code",photo:"assets/team/c-crypted.png",from:"#6be8e1",to:"#6697ff"},{name:"MzG",role:"Developer",badge:"code",photo:"assets/team/mzg.gif",from:"#b793ff",to:"#f386cf"}],l={lead:"Fabric mods for",highlight:"Donut SMP",neon:"#aa57ff",glow:68},s=e=>typeof e=="string"&&/^#[a-f0-9]{6}$/i.test(e),d=(e,t,r,n)=>Number.isInteger(e)&&e>=t&&e<=r?e:n,u=(e,t="")=>typeof e=="string"?e:t;function i(e){return typeof e!="string"?!1:/^media\/[a-f0-9]{64}\.(png|jpg|webp|gif)$/.test(e)||/^assets\/team\/(likesinix\.png|c-crypted\.png|mzg\.(png|gif))$/.test(e)?!0:e.length<=14*1024*1024&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(e)}const y="./";function g(e){return i(e)?e.startsWith("data:")?e:y+e:""}function m(e){return g(e?.iconImage)||Vexxo.itemImage(e?.icon||"cube")}function w(e){return{lead:u(e?.lead,l.lead),highlight:u(e?.highlight,l.highlight),neon:s(e?.neon)?e.neon:l.neon,glow:d(e?.glow,0,100,l.glow)}}const C={crown:[["path",{d:"M2 6.5 7.8 11 12 3.5 16.2 11 22 6.5 19.5 17h-15L2 6.5ZM5.5 20.5h13"}]],code:[["path",{d:"m7.5 6.5-5.5 5.5 5.5 5.5m9-11 5.5 5.5-5.5 5.5M14.1 4l-4.2 16"}]],vexxo:[["path",{d:"M0 3.12H5.568L12.6 15.888 18.384 3.12H24L14.52 20.88H9.984ZM7.776 3.12H16.152L12.312 10.896Z",fill:"currentColor",stroke:"none"}]]},v={path:["d","fill","stroke","opacity"],circle:["cx","cy","r","fill"],rect:["x","y","width","height","rx","ry","fill"],line:["x1","x2","y1","y2"],ellipse:["cx","cy","rx","ry"],polyline:["points"]};function z(e){return Array.isArray(e)&&e.length>0&&e.length<=24&&e.every(t=>{if(!Array.isArray(t)||t.length!==2)return!1;const[r,n]=t;return typeof r=="string"&&Object.hasOwn(v,r)&&n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length>0&&Object.entries(n).every(([o,c])=>v[r].includes(o)&&typeof c=="string"&&c.length<=(o==="d"?4500:600)&&(o==="fill"?c==="currentColor":o==="stroke"?c==="none":o==="opacity"?c===".5":o==="d"?/^[\d., ACHLMQSTVZachlmqstvz-]+$/.test(c):/^[\d., -]+$/.test(c)))})}function x(e,t){return e==="none"||typeof e=="string"&&Object.hasOwn(C,e)?{badge:e}:typeof e=="string"&&/^[a-z0-9-]{1,80}$/.test(e)&&z(t)?{badge:e,badgeGlyph:t}:{badge:"code"}}function S(e){const{badge:t,badgeGlyph:r}=x(e.badge,e.badgeGlyph);if(t==="none")return document.createDocumentFragment();const n="http://www.w3.org/2000/svg",o=document.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("aria-hidden","true"),o.setAttribute("class","ic team-symbol"),o.setAttribute("fill","none"),o.setAttribute("stroke",t==="vexxo"?"none":"currentColor"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round"),o.setAttribute("stroke-width","2");for(const[c,f]of r||C[t]){const p=document.createElementNS(n,c);for(const[h,b]of Object.entries(f))p.setAttribute(h,b);o.append(p)}return o}function I(e){return Array.isArray(e)?e.map(t=>({name:u(t?.name),role:u(t?.role),...x(t?.badge,t?.badgeGlyph),...t?.nameSymbol?.badge&&t.nameSymbol.badge!=="none"?{nameSymbol:x(t.nameSymbol.badge,t.nameSymbol.badgeGlyph)}:{},photo:i(t?.photo)?t.photo:"",from:s(t?.from)?t.from:"#b793ff",to:s(t?.to)?t.to:"#f386cf"})):a()}function k(e){return{iconImage:i(e.iconImage)?e.iconImage:"",cardImage:i(e.cardImage)?e.cardImage:"",focus:d(e.focus,0,100,50),shade:d(e.shade,20,85,45),iconSize:d(e.iconSize,60,130,100),neon:s(e.neon)?e.neon:"",glow:d(e.glow,0,100,null)}}function q(e,t){const r=k(t);e.style.setProperty("--icon-scale",r.iconSize/100),r.cardImage&&(e.dataset.cover="custom",e.style.setProperty("--card-art",'url("'+g(r.cardImage)+'")'),e.style.setProperty("--shade",r.shade/100),e.style.setProperty("--focus","50% "+r.focus+"%"))}function D(e,t,r){const n=w(t),o=d(r?.glow,0,100,n.glow);e.classList.toggle("neon-frame",o>0),e.style.setProperty("--neon",s(r?.neon)?r.neon:n.neon),e.style.setProperty("--power",o/100)}function E(e,t){e.replaceChildren(),e.setAttribute("aria-hidden","true");const r=()=>{const o=document.createElement("span");o.textContent=Array.from(t.name.trim())[0]?.toUpperCase()||"?",e.replaceChildren(o)};if(!t.photo)return r();const n=new Image(200,200);n.alt="",n.loading=/^assets\/team\/.*\.png$/.test(t.photo)?"eager":"lazy",n.decoding="async",n.onerror=r,t.photo==="assets/team/mzg.gif"&&(n.dataset.stillSrc=g("assets/team/mzg.png"),n.dataset.animatedSrc=g(t.photo)),n.src=n.dataset.stillSrc&&matchMedia("(prefers-reduced-motion: reduce)").matches?n.dataset.stillSrc:g(t.photo),e.append(n)}function M(e){const t=w(e.design),r=document.querySelector(".hero .intro > p span"),n=document.createElement("strong");n.textContent=t.highlight,r.replaceChildren(t.lead+(t.lead&&t.highlight?" ":""),n),r.closest("p").hidden=!r.textContent.trim();const o=I(e.team),c=document.querySelector("#team .developers");document.querySelector("#team").hidden=!o.length,document.querySelector('#nav [href="#team"]').hidden=!o.length,c.replaceChildren();for(const f of o){const p=document.createElement("article");p.className="developer",p.style.setProperty("--from",f.from),p.style.setProperty("--to",f.to);const h=document.createElement("div");h.className="portrait",E(h,f);const b=document.createElement("h3"),A=document.createElement("p");b.textContent=f.name,f.nameSymbol&&b.append(S(f.nameSymbol)),A.append(S(f));const V=document.createElement("span");V.textContent=f.role,A.append(V),p.append(h,b,A),c.append(p)}}return{src:g,picture:i,icon:m,readStyle:w,team:I,badgeData:x,badgeIcon:S,art:k,decorate:q,frame:D,render:M,portrait:E,defaults:l}})(),(()=>{const a=document.getElementById("license-dialog");if(!a)return;const l=a.querySelector("form"),s=a.querySelector("input");function d(){a.open||a.showModal(),s.focus()}document.getElementById("license-open").onclick=d,a.querySelector(".close").onclick=()=>a.close(),a.addEventListener("close",()=>{l.reset(),s.setCustomValidity("")}),s.oninput=()=>s.setCustomValidity(""),l.onsubmit=async u=>{if(window!==window.top){u.preventDefault();return}const i=s.value.trim().toUpperCase();if(!/^VX(-[0-9A-F]{4}){8}$/.test(i)){u.preventDefault(),s.setCustomValidity("Paste the complete VX key from your confirmed order."),s.reportValidity();return}if(s.value=i,!window.VexxoInvoice)return;u.preventDefault();const y=l.querySelector('button[type="submit"]'),g=a.querySelector("#license-feedback");if(!y.disabled){y.disabled=!0,g.textContent="Verifying your license…";try{const m=await VexxoInvoice.post("license",{license:i});if(!a.open||s.value!==i)return;m.legacy?l.submit():location.assign(VexxoInvoice.link(m.id))}catch(m){g.textContent=m.message}finally{y.disabled=!1}}},document.querySelectorAll('a[href="#license"]').forEach(u=>u.onclick=i=>{i.preventDefault(),d()}),location.hash==="#license"&&d(),window.addEventListener("pagehide",()=>{l.reset(),a.open&&a.close()})})();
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
