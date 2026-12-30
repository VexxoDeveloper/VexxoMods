window.VexxoDesign=(()=>{"use strict";const k=()=>[{name:"likesinix",role:"Owner / Developer",badge:"crown",photo:"assets/team/likesinix.png",from:"#ffd076",to:"#ff786d"},{name:"Crypted",role:"Developer",badge:"code",photo:"assets/team/c-crypted.png",from:"#6be8e1",to:"#6697ff"},{name:"MzG",role:"Developer",badge:"code",photo:"assets/team/mzg.gif",from:"#b793ff",to:"#f386cf"}],d={lead:"Fabric mods for",highlight:"Donut SMP",neon:"#aa57ff",glow:68},g=e=>typeof e=="string"&&/^#[a-f0-9]{6}$/i.test(e),i=(e,t,r,n)=>Number.isInteger(e)&&e>=t&&e<=r?e:n,p=(e,t="")=>typeof e=="string"?e:t;function f(e){return typeof e!="string"?!1:/^media\/[a-f0-9]{64}\.(png|jpg|webp|gif)$/.test(e)||/^assets\/team\/(likesinix\.png|c-crypted\.png|mzg\.(png|gif))$/.test(e)?!0:e.length<=14*1024*1024&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(e)}const j="./";function l(e){return f(e)?e.startsWith("data:")?e:j+e:""}function v(e){return l(e?.iconImage)||Vexxo.itemImage(e?.icon||"cube")}function m(e){return{lead:p(e?.lead,d.lead),highlight:p(e?.highlight,d.highlight),neon:g(e?.neon)?e.neon:d.neon,glow:i(e?.glow,0,100,d.glow)}}const x={crown:[["path",{d:"M2 6.5 7.8 11 12 3.5 16.2 11 22 6.5 19.5 17h-15L2 6.5ZM5.5 20.5h13"}]],code:[["path",{d:"m7.5 6.5-5.5 5.5 5.5 5.5m9-11 5.5 5.5-5.5 5.5M14.1 4l-4.2 16"}]],vexxo:[["path",{d:"M0 3.12H5.568L12.6 15.888 18.384 3.12H24L14.52 20.88H9.984ZM7.776 3.12H16.152L12.312 10.896Z",fill:"currentColor",stroke:"none"}]]},w={path:["d","fill"],circle:["cx","cy","r","fill"],rect:["x","y","width","height","rx","ry","fill"],line:["x1","x2","y1","y2"],ellipse:["cx","cy","rx","ry"],polyline:["points"]};function E(e){return Array.isArray(e)&&e.length>0&&e.length<=24&&e.every(t=>{if(!Array.isArray(t)||t.length!==2)return!1;const[r,n]=t;return typeof r=="string"&&Object.hasOwn(w,r)&&n&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).length>0&&Object.entries(n).every(([o,s])=>w[r].includes(o)&&typeof s=="string"&&s.length<=600&&(o==="fill"?s==="currentColor":o==="d"?/^[\d., ACHLMQSTVZachlmqstvz-]+$/.test(s):/^[\d., -]+$/.test(s)))})}function y(e,t){return e==="none"||typeof e=="string"&&Object.hasOwn(x,e)?{badge:e}:typeof e=="string"&&/^[a-z0-9-]{1,80}$/.test(e)&&E(t)?{badge:e,badgeGlyph:t}:{badge:"code"}}function A(e){const{badge:t,badgeGlyph:r}=y(e.badge,e.badgeGlyph);if(t==="none")return document.createDocumentFragment();const n="http://www.w3.org/2000/svg",o=document.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("aria-hidden","true"),o.setAttribute("class","ic team-symbol"),o.setAttribute("fill","none"),o.setAttribute("stroke",t==="vexxo"?"none":"currentColor"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round"),o.setAttribute("stroke-width","2");for(const[s,a]of r||x[t]){const c=document.createElementNS(n,s);for(const[u,h]of Object.entries(a))c.setAttribute(u,h);o.append(c)}return o}function S(e){return Array.isArray(e)?e.map(t=>({name:p(t?.name),role:p(t?.role),...y(t?.badge,t?.badgeGlyph),photo:f(t?.photo)?t.photo:"",from:g(t?.from)?t.from:"#b793ff",to:g(t?.to)?t.to:"#f386cf"})):k()}function C(e){return{iconImage:f(e.iconImage)?e.iconImage:"",cardImage:f(e.cardImage)?e.cardImage:"",focus:i(e.focus,0,100,50),shade:i(e.shade,20,85,45),iconSize:i(e.iconSize,60,130,100),neon:g(e.neon)?e.neon:"",glow:i(e.glow,0,100,null)}}function M(e,t){const r=C(t);e.style.setProperty("--icon-scale",r.iconSize/100),r.cardImage&&(e.dataset.cover="custom",e.style.setProperty("--card-art",'url("'+l(r.cardImage)+'")'),e.style.setProperty("--shade",r.shade/100),e.style.setProperty("--focus","50% "+r.focus+"%"))}function P(e,t,r){const n=m(t),o=i(r?.glow,0,100,n.glow);e.classList.toggle("neon-frame",o>0),e.style.setProperty("--neon",g(r?.neon)?r.neon:n.neon),e.style.setProperty("--power",o/100)}function I(e,t){e.replaceChildren(),e.setAttribute("aria-hidden","true");const r=()=>{const o=document.createElement("span");o.textContent=Array.from(t.name.trim())[0]?.toUpperCase()||"?",e.replaceChildren(o)};if(!t.photo)return r();const n=new Image(200,200);n.alt="",n.loading=/^assets\/team\/.*\.png$/.test(t.photo)?"eager":"lazy",n.decoding="async",n.onerror=r,t.photo==="assets/team/mzg.gif"&&(n.dataset.stillSrc=l("assets/team/mzg.png"),n.dataset.animatedSrc=l(t.photo)),n.src=n.dataset.stillSrc&&matchMedia("(prefers-reduced-motion: reduce)").matches?n.dataset.stillSrc:l(t.photo),e.append(n)}function O(e){const t=m(e.design),r=document.querySelector(".hero .intro > p span"),n=document.createElement("strong");n.textContent=t.highlight,r.replaceChildren(t.lead+(t.lead&&t.highlight?" ":""),n),r.closest("p").hidden=!r.textContent.trim();const o=S(e.team),s=document.querySelector("#team .developers");document.querySelector("#team").hidden=!o.length,document.querySelector('#nav [href="#team"]').hidden=!o.length,s.replaceChildren();for(const a of o){const c=document.createElement("article");c.className="developer",c.style.setProperty("--from",a.from),c.style.setProperty("--to",a.to);const u=document.createElement("div");u.className="portrait",I(u,a);const h=document.createElement("h3"),b=document.createElement("p");h.textContent=a.name,b.append(A(a));const z=document.createElement("span");z.textContent=a.role,b.append(z),c.append(u,h,b),s.append(c)}}return{src:l,picture:f,icon:v,readStyle:m,team:S,badgeData:y,badgeIcon:A,art:C,decorate:M,frame:P,render:O,portrait:I,defaults:d}})();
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
