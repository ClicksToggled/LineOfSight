{
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// settings: vibration guidance and keeping the screen on (both on unless turned off)
const opts={vib:true,awake:true};try{Object.assign(opts,JSON.parse(localStorage.getItem('wp.opts')||'{}'))}catch(_){}
const saveOpts=()=>{try{localStorage.setItem('wp.opts',JSON.stringify(opts))}catch(_){}};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)};

// ---- guide ring: rows of dots like a lit sphere edge; brightest at the top, where the arrow points ----
{let h='';for(const r of [44,48.5,53,57.5]){const n=Math.round(2*Math.PI*r/3.1);for(let i=0;i<n;i++){const a=i/n*2*Math.PI,lit=Math.pow((1+Math.cos(a))/2,3);
  h+=`<circle cx="${(r*Math.sin(a)).toFixed(2)}" cy="${(-r*Math.cos(a)).toFixed(2)}" r="${(.55+.45*lit).toFixed(2)}" fill="currentColor" opacity="${(.07+.85*lit*(1-(r-44)/30)).toFixed(2)}"/>`}}
  document.getElementById('ring').innerHTML=h}
// ---- app icon: the user's arrow in cream on a solid coral rounded tile ----
const ARROW='M26 24C25 16 31 13 37 17L84 50C89 54 87 61 81 62L63 64C60 64 57 66 55 69L42 85C37 91 30 89 30 82Z';
// Pip, the mascot: the guide arrow pointing up, with eyes. The app icon is Pip on an orange tile;
// inside the app Pip appears bare (no tile) when there's nothing else to look at.
const PIP_EYES={idle:'<ellipse cx="42" cy="59" rx="4.8" ry="7.2"/><ellipse cx="58" cy="59" rx="4.8" ry="7.2"/>',
  look:'<ellipse cx="45.5" cy="58" rx="4.4" ry="7"/><ellipse cx="61" cy="58" rx="4.4" ry="7"/>',
  search:'<ellipse cx="40" cy="55" rx="4.4" ry="6.6"/><ellipse cx="55.5" cy="55" rx="4.4" ry="6.6"/>',
  happy:'<path d="M37 61Q42 53 47 61M53 61Q58 53 63 61" fill="none" stroke-width="3.6" stroke-linecap="round"/>',
  sleep:'<path d="M37 60H47M53 60H63" fill="none" stroke-width="3.6" stroke-linecap="round"/>'};
const pipBody=c=>`<g transform="translate(50 54) scale(.86) rotate(33.4) translate(-45.6 -47.2)"><path d="${ARROW}" fill="${c}"/></g>`;
// the frame fits Pip's real outline (x 21–77, y 24–82) with room to spare, so no part of Pip is ever cut off
const pipSvg=(mood='idle')=>`<svg class="pip-svg" viewBox="16.5 20.5 65 65" aria-hidden="true">${pipBody('var(--ac)')}<g fill="var(--bg)" stroke="var(--bg)">${PIP_EYES[mood]}</g></svg>`;
const appIcon=()=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" rx="24" fill="#BC3345"/>${pipBody("#000")}<g fill="#FEE17D">${PIP_EYES.idle}</g></svg>`;
(function setIcons(){
  const url='data:image/svg+xml,'+encodeURIComponent(appIcon());
  const link=(rel,href,type)=>{let l=document.querySelector(`link[rel="${rel}"]`);if(!l){l=document.createElement('link');l.rel=rel;document.head.appendChild(l)}if(type)l.type=type;l.href=href};
  link('icon',url,'image/svg+xml');
  // home-screen icon (iPhone/Android "Add to Home Screen") needs a PNG: draw the SVG at 180px
  const img=new Image();img.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=180;c.getContext('2d').drawImage(img,0,0,180,180);link('apple-touch-icon',c.toDataURL('image/png'))}catch(_){}};img.src=url;
  const m=document.querySelector('meta[name=theme-color]')||document.head.appendChild(Object.assign(document.createElement('meta'),{name:'theme-color'}));m.content='#000000'})();
const openSet=o=>{$('#sheet').classList.toggle('on',o);$('#scrim').classList.toggle('on',o);$('#sheet').setAttribute('aria-hidden',!o);if(o)$('#setClose').focus();else $('#gearBtn').focus()};
$('#gearBtn').onclick=()=>openSet(true);
$('#optVib').checked=opts.vib;$('#optAwake').checked=opts.awake;
$('#optVib').onchange=e=>{opts.vib=e.target.checked;saveOpts();if(opts.vib)buzz(14)};
$('#optAwake').onchange=e=>{opts.awake=e.target.checked;saveOpts();keepAwake(document.body.dataset.view==='vGuide')};$('#setClose').onclick=$('#scrim').onclick=()=>openSet(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sheet').classList.contains('on'))openSet(false)});


// ---- first-run guide ----
// fold a card away (fade, shrink, then close the gap) instead of making it vanish
function foldAway(el,done){if(el.hidden||el._folding)return;if(RM()){el.hidden=true;done&&done();return}
  el._folding=true;const h=el.offsetHeight,mb=getComputedStyle(el).marginBottom;el.style.overflow='hidden';el.style.height=h+'px';
  el.animate([{opacity:1,transform:'scale(1)',height:h+'px',marginBottom:mb},{opacity:0,transform:'scale(.97)',height:h+'px',marginBottom:mb,offset:.45},{opacity:0,transform:'scale(.97)',height:'0px',marginBottom:'0px'}],
    {duration:380,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=()=>{el.hidden=true;el.style.overflow=el.style.height='';el._folding=false;done&&done()}}
function slideIn(el){el.hidden=false;if(!RM())el.animate([{opacity:0,transform:'translateY(-8px) scale(.98)'},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.22,1,.36,1)'})}
const welcome=on=>{if(on)$('#welcome').hidden=false;else foldAway($('#welcome'));if(!on)try{localStorage.setItem('wp.seen','1')}catch(_){}};
// the quick guide is for brand-new users only: it shows on the very first open and is marked seen
// straight away, so it never comes back on its own (anyone with saved places or a chosen palette is not new)
let seen=null;try{seen=localStorage.getItem('wp.seen')||localStorage.getItem('wp.v1')||localStorage.getItem('wp.pal')}catch(_){}
$('#welcome').hidden=!!seen;if(!seen)try{localStorage.setItem('wp.seen','1')}catch(_){}
$('#gotIt').onclick=$('#welcomeX').onclick=()=>welcome(false);
$('#showGuide').onclick=()=>{openSet(false);show('vList');welcome(true)};

const ICONS={pin:'<path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"/><path d="M12 22C16 18 20 14.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 14.4183 8 18 12 22Z"/>',car:'<path d="M5 13H8M2 9L4 10L5.27064 6.18807C5.53292 5.40125 5.66405 5.00784 5.90729 4.71698C6.12208 4.46013 6.39792 4.26132 6.70951 4.13878C7.06236 4 7.47705 4 8.30643 4H15.6936C16.523 4 16.9376 4 17.2905 4.13878C17.6021 4.26132 17.8779 4.46013 18.0927 4.71698C18.3359 5.00784 18.4671 5.40125 18.7294 6.18807L20 10L22 9M16 13H19M6.8 10H17.2C18.8802 10 19.7202 10 20.362 10.327C20.9265 10.6146 21.3854 11.0735 21.673 11.638C22 12.2798 22 13.1198 22 14.8V17.5C22 17.9647 22 18.197 21.9616 18.3902C21.8038 19.1836 21.1836 19.8038 20.3902 19.9616C20.197 20 19.9647 20 19.5 20H19C17.8954 20 17 19.1046 17 18C17 17.7239 16.7761 17.5 16.5 17.5H7.5C7.22386 17.5 7 17.7239 7 18C7 19.1046 6.10457 20 5 20H4.5C4.03534 20 3.80302 20 3.60982 19.9616C2.81644 19.8038 2.19624 19.1836 2.03843 18.3902C2 18.197 2 17.9647 2 17.5V14.8C2 13.1198 2 12.2798 2.32698 11.638C2.6146 11.0735 3.07354 10.6146 3.63803 10.327C4.27976 10 5.11984 10 6.8 10Z"/>',home:'<path d="M9 21V13.6C9 13.0399 9 12.7599 9.10899 12.546C9.20487 12.3578 9.35785 12.2049 9.54601 12.109C9.75992 12 10.0399 12 10.6 12H13.4C13.9601 12 14.2401 12 14.454 12.109C14.6422 12.2049 14.7951 12.3578 14.891 12.546C15 12.7599 15 13.0399 15 13.6V21M11.0177 2.764L4.23539 8.03912C3.78202 8.39175 3.55534 8.56806 3.39203 8.78886C3.24737 8.98444 3.1396 9.20478 3.07403 9.43905C3 9.70352 3 9.9907 3 10.5651V17.8C3 18.9201 3 19.4801 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21H17.8C18.9201 21 19.4802 21 19.908 20.782C20.2843 20.5903 20.5903 20.2843 20.782 19.908C21 19.4801 21 18.9201 21 17.8V10.5651C21 9.9907 21 9.70352 20.926 9.43905C20.8604 9.20478 20.7526 8.98444 20.608 8.78886C20.4447 8.56806 20.218 8.39175 19.7646 8.03913L12.9823 2.764C12.631 2.49075 12.4553 2.35412 12.2613 2.3016C12.0902 2.25526 11.9098 2.25526 11.7387 2.3016C11.5447 2.35412 11.369 2.49075 11.0177 2.764Z"/>',shop:'<path d="M15 21V15.6C15 15.0399 15 14.7599 14.891 14.546C14.7951 14.3578 14.6422 14.2049 14.454 14.109C14.2401 14 13.9601 14 13.4 14H10.6C10.0399 14 9.75992 14 9.54601 14.109C9.35785 14.2049 9.20487 14.3578 9.10899 14.546C9 14.7599 9 15.0399 9 15.6V21M3 7C3 8.65685 4.34315 10 6 10C7.65685 10 9 8.65685 9 7C9 8.65685 10.3431 10 12 10C13.6569 10 15 8.65685 15 7C15 8.65685 16.3431 10 18 10C19.6569 10 21 8.65685 21 7M6.2 21H17.8C18.9201 21 19.4802 21 19.908 20.782C20.2843 20.5903 20.5903 20.2843 20.782 19.908C21 19.4802 21 18.9201 21 17.8V6.2C21 5.0799 21 4.51984 20.782 4.09202C20.5903 3.71569 20.2843 3.40973 19.908 3.21799C19.4802 3 18.9201 3 17.8 3H6.2C5.0799 3 4.51984 3 4.09202 3.21799C3.71569 3.40973 3.40973 3.71569 3.21799 4.09202C3 4.51984 3 5.07989 3 6.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z"/>',flag:'<path d="M4 15C4 15 5 14 8 14C11 14 13 16 16 16C19 16 20 15 20 15V3C20 3 19 4 16 4C13 4 11 2 8 2C5 2 4 3 4 3L4 22"/>',heart:'<path d="M11.9932 5.13581C9.9938 2.7984 6.65975 2.16964 4.15469 4.31001C1.64964 6.45038 1.29697 10.029 3.2642 12.5604C4.89982 14.6651 9.84977 19.1041 11.4721 20.5408C11.6536 20.7016 11.7444 20.7819 11.8502 20.8135C11.9426 20.8411 12.0437 20.8411 12.1361 20.8135C12.2419 20.7819 12.3327 20.7016 12.5142 20.5408C14.1365 19.1041 19.0865 14.6651 20.7221 12.5604C22.6893 10.029 22.3797 6.42787 19.8316 4.31001C17.2835 2.19216 13.9925 2.7984 11.9932 5.13581Z"/>',star:'<path d="M6.5 13L7.28446 14.5689C7.54995 15.0999 7.68269 15.3654 7.86003 15.5954C8.01739 15.7996 8.20041 15.9826 8.40455 16.14C8.63462 16.3173 8.9001 16.4501 9.43108 16.7155L11 17.5L9.43108 18.2845C8.9001 18.5499 8.63462 18.6827 8.40455 18.86C8.20041 19.0174 8.01739 19.2004 7.86003 19.4046C7.68269 19.6346 7.54995 19.9001 7.28446 20.4311L6.5 22L5.71554 20.4311C5.45005 19.9001 5.31731 19.6346 5.13997 19.4046C4.98261 19.2004 4.79959 19.0174 4.59545 18.86C4.36538 18.6827 4.0999 18.5499 3.56892 18.2845L2 17.5L3.56892 16.7155C4.0999 16.4501 4.36538 16.3173 4.59545 16.14C4.79959 15.9826 4.98261 15.7996 5.13997 15.5954C5.31731 15.3654 5.45005 15.0999 5.71554 14.5689L6.5 13Z"/><path d="M15 2L16.1786 5.06442C16.4606 5.79765 16.6016 6.16426 16.8209 6.47264C17.0153 6.74595 17.254 6.98475 17.5274 7.17909C17.8357 7.39836 18.2024 7.53937 18.9356 7.82138L22 9L18.9356 10.1786C18.2024 10.4606 17.8357 10.6016 17.5274 10.8209C17.254 11.0153 17.0153 11.254 16.8209 11.5274C16.6016 11.8357 16.4606 12.2024 16.1786 12.9356L15 16L13.8214 12.9356C13.5394 12.2024 13.3984 11.8357 13.1791 11.5274C12.9847 11.254 12.746 11.0153 12.4726 10.8209C12.1643 10.6016 11.7976 10.4606 11.0644 10.1786L8 9L11.0644 7.82138C11.7976 7.53937 12.1643 7.39836 12.4726 7.17909C12.746 6.98475 12.9847 6.74595 13.1791 6.47264C13.3984 6.16426 13.5394 5.79765 13.8214 5.06442L15 2Z"/>',camera:'<path d="M2 8.37722C2 8.0269 2 7.85174 2.01462 7.70421C2.1556 6.28127 3.28127 5.1556 4.70421 5.01462C4.85174 5 5.03636 5 5.40558 5C5.54785 5 5.61899 5 5.67939 4.99634C6.45061 4.94963 7.12595 4.46288 7.41414 3.746C7.43671 3.68986 7.45781 3.62657 7.5 3.5C7.54219 3.37343 7.56329 3.31014 7.58586 3.254C7.87405 2.53712 8.54939 2.05037 9.32061 2.00366C9.38101 2 9.44772 2 9.58114 2H14.4189C14.5523 2 14.619 2 14.6794 2.00366C15.4506 2.05037 16.126 2.53712 16.4141 3.254C16.4367 3.31014 16.4578 3.37343 16.5 3.5C16.5422 3.62657 16.5633 3.68986 16.5859 3.746C16.874 4.46288 17.5494 4.94963 18.3206 4.99634C18.381 5 18.4521 5 18.5944 5C18.9636 5 19.1483 5 19.2958 5.01462C20.7187 5.1556 21.8444 6.28127 21.9854 7.70421C22 7.85174 22 8.0269 22 8.37722V16.2C22 17.8802 22 18.7202 21.673 19.362C21.3854 19.9265 20.9265 20.3854 20.362 20.673C19.7202 21 18.8802 21 17.2 21H6.8C5.11984 21 4.27976 21 3.63803 20.673C3.07354 20.3854 2.6146 19.9265 2.32698 19.362C2 18.7202 2 17.8802 2 16.2V8.37722Z"/><path d="M12 16.5C14.2091 16.5 16 14.7091 16 12.5C16 10.2909 14.2091 8.5 12 8.5C9.79086 8.5 8 10.2909 8 12.5C8 14.7091 9.79086 16.5 12 16.5Z"/>',water:'<path d="M12 21.5C13.8565 21.5 15.637 20.7625 16.9497 19.4497C18.2625 18.137 19 16.3565 19 14.5C19 12.5 18 10.6 16 9C14 7.4 12.5 5 12 2.5C11.5 5 10 7.4 8 9C6 10.6 5 12.5 5 14.5C5 16.3565 5.7375 18.137 7.05025 19.4497C8.36301 20.7625 10.1435 21.5 12 21.5Z"/>',anchor:'<path d="M12 8C13.6569 8 15 6.65685 15 5C15 3.34315 13.6569 2 12 2C10.3431 2 9 3.34315 9 5C9 6.65685 10.3431 8 12 8ZM12 8V22M12 22C9.34784 22 6.8043 20.9464 4.92893 19.0711C3.05357 17.1957 2 14.6522 2 12H5M12 22C14.6522 22 17.1957 20.9464 19.0711 19.0711C20.9464 17.1957 22 14.6522 22 12H19"/>',sun:'<path d="M12 2V4M12 20V22M4 12H2M6.31412 6.31412L4.8999 4.8999M17.6859 6.31412L19.1001 4.8999M6.31412 17.69L4.8999 19.1042M17.6859 17.69L19.1001 19.1042M22 12H20M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"/>',sunset:'<path d="M4 18H2M6.31412 12.3141L4.8999 10.8999M17.6858 12.3141L19.1 10.8999M22 18H20M7 18C7 15.2386 9.23858 13 12 13C14.7614 13 17 15.2386 17 18M22 22H2M16 5L12 9M12 9L8 5M12 9V2"/>',moon:'<path d="M18 2L18.6178 3.23558C18.8833 3.76656 19.016 4.03205 19.1934 4.26211C19.3507 4.46626 19.5337 4.64927 19.7379 4.80664C19.9679 4.98397 20.2334 5.11672 20.7644 5.38221L22 6L20.7644 6.61779C20.2334 6.88328 19.9679 7.01603 19.7379 7.19336C19.5337 7.35073 19.3507 7.53374 19.1934 7.73789C19.016 7.96795 18.8833 8.23344 18.6178 8.76442L18 10L17.3822 8.76442C17.1167 8.23344 16.984 7.96795 16.8066 7.73789C16.6493 7.53374 16.4663 7.35073 16.2621 7.19336C16.0321 7.01603 15.7666 6.88328 15.2356 6.61779L14 6L15.2356 5.38221C15.7666 5.11672 16.0321 4.98397 16.2621 4.80664C16.4663 4.64927 16.6493 4.46626 16.8066 4.26211C16.984 4.03205 17.1167 3.76656 17.3822 3.23558L18 2Z"/><path d="M21 13.3893C19.689 15.689 17.2145 17.2395 14.3779 17.2395C10.1711 17.2395 6.76075 13.8292 6.76075 9.62233C6.76075 6.78554 8.31149 4.31094 10.6115 3C5.77979 3.45812 2 7.52692 2 12.4785C2 17.7371 6.26292 22 11.5215 22C16.4729 22 20.5415 18.2206 21 13.3893Z"/>',umbrella:'<path d="M7 19.4C7 20.8359 8.11929 22 9.5 22C10.8807 22 12 20.8359 12 19.4V11M12 11C10.3898 11 8 12 8 12C8 12 6.61017 11 5 11C3.38983 11 2 12 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 12 20.6102 11 19 11C17.3898 11 16 12 16 12C16 12 13.6102 11 12 11Z"/>',plane:'<path d="M17.7448 2.81298C18.7095 1.8165 20.3036 1.80361 21.2843 2.78436C22.2382 3.73823 22.2559 5.27921 21.3243 6.25481L18.5456 9.16457C18.3278 9.39265 18.219 9.50668 18.1518 9.64024C18.0924 9.75847 18.0571 9.88732 18.0478 10.0193C18.0374 10.1684 18.0728 10.3221 18.1438 10.6293L19.8717 18.1169C19.9444 18.4323 19.9808 18.59 19.9691 18.7426C19.9587 18.8776 19.921 19.0091 19.8582 19.1291C19.7873 19.2647 19.6729 19.3792 19.444 19.608L19.0732 19.9788C18.4671 20.585 18.164 20.888 17.8538 20.9429C17.583 20.9908 17.3043 20.925 17.0835 20.761C16.8306 20.5733 16.695 20.1666 16.424 19.3534L14.4142 13.3241L11.0689 16.6695C10.8692 16.8691 10.7694 16.969 10.7026 17.0866C10.6434 17.1907 10.6034 17.3047 10.5846 17.423C10.5633 17.5565 10.5789 17.6968 10.61 17.9775L10.7937 19.6309C10.8249 19.9116 10.8405 20.0519 10.8192 20.1854C10.8004 20.3037 10.7604 20.4177 10.7012 20.5219C10.6344 20.6394 10.5346 20.7393 10.3349 20.939L10.1374 21.1365C9.66434 21.6095 9.42781 21.8461 9.16496 21.9146C8.93442 21.9746 8.68999 21.9504 8.47571 21.8463C8.2314 21.7276 8.04585 21.4493 7.67475 20.8926L6.10643 18.5401C6.04013 18.4407 6.00698 18.391 5.96849 18.3459C5.9343 18.3058 5.89701 18.2685 5.85694 18.2343C5.81184 18.1958 5.76212 18.1627 5.66267 18.0964L3.31018 16.5281C2.75354 16.157 2.47521 15.9714 2.35649 15.7271C2.25236 15.5128 2.22816 15.2684 2.28824 15.0378C2.35674 14.775 2.59327 14.5385 3.06633 14.0654L3.26384 13.8679C3.46352 13.6682 3.56337 13.5684 3.68095 13.5016C3.78511 13.4424 3.89906 13.4024 4.01736 13.3836C4.15089 13.3623 4.29123 13.3779 4.5719 13.4091L6.22529 13.5928C6.50596 13.6239 6.6463 13.6395 6.77983 13.6182C6.89813 13.5994 7.01208 13.5594 7.11624 13.5002C7.23382 13.4334 7.33366 13.3336 7.53335 13.1339L10.8787 9.7886L4.84939 7.77884C4.03616 7.50776 3.62955 7.37222 3.44176 7.11932C3.27777 6.89848 3.212 6.61984 3.2599 6.34898C3.31477 6.03879 3.61784 5.73572 4.22399 5.12957L4.59476 4.7588C4.82365 4.52991 4.9381 4.41546 5.07369 4.34457C5.1937 4.28183 5.3252 4.24411 5.46023 4.23371C5.61278 4.22197 5.77049 4.25836 6.0859 4.33115L13.545 6.05249C13.855 6.12401 14.01 6.15978 14.1596 6.14914C14.3041 6.13886 14.4446 6.09733 14.5714 6.02742C14.7028 5.95501 14.8134 5.84074 15.0347 5.6122L17.7448 2.81298Z"/>',bus:'<path d="M8.5 19V21.2C8.5 21.48 8.5 21.62 8.4455 21.727C8.39757 21.8211 8.32108 21.8976 8.227 21.9455C8.12004 22 7.98003 22 7.7 22H5.8C5.51997 22 5.37996 22 5.273 21.9455C5.17892 21.8976 5.10243 21.8211 5.0545 21.727C5 21.62 5 21.48 5 21.2V19M19 19V21.2C19 21.48 19 21.62 18.9455 21.727C18.8976 21.8211 18.8211 21.8976 18.727 21.9455C18.62 22 18.48 22 18.2 22H16.3C16.02 22 15.88 22 15.773 21.9455C15.6789 21.8976 15.6024 21.8211 15.5545 21.727C15.5 21.62 15.5 21.48 15.5 21.2V19M3 12H21M3 5.5H21M6.5 15.5H8M16 15.5H17.5M7.8 19H16.2C17.8802 19 18.7202 19 19.362 18.673C19.9265 18.3854 20.3854 17.9265 20.673 17.362C21 16.7202 21 15.8802 21 14.2V6.8C21 5.11984 21 4.27976 20.673 3.63803C20.3854 3.07354 19.9265 2.6146 19.362 2.32698C18.7202 2 17.8802 2 16.2 2H7.8C6.11984 2 5.27976 2 4.63803 2.32698C4.07354 2.6146 3.6146 3.07354 3.32698 3.63803C3 4.27976 3 5.11984 3 6.8V14.2C3 15.8802 3 16.7202 3.32698 17.362C3.6146 17.9265 4.07354 18.3854 4.63803 18.673C5.27976 19 6.11984 19 7.8 19Z"/>',compass:'<path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/><path d="M14.7221 8.26596C15.2107 8.10312 15.4549 8.02169 15.6174 8.07962C15.7587 8.13003 15.87 8.24127 15.9204 8.38263C15.9783 8.54507 15.8969 8.78935 15.734 9.27789L14.2465 13.7405C14.2001 13.8797 14.1769 13.9492 14.1374 14.007C14.1024 14.0582 14.0582 14.1024 14.007 14.1374C13.9492 14.1769 13.8797 14.2001 13.7405 14.2465L9.27789 15.734C8.78935 15.8969 8.54507 15.9783 8.38263 15.9204C8.24127 15.87 8.13003 15.7587 8.07962 15.6174C8.02169 15.4549 8.10312 15.2107 8.26596 14.7221L9.75351 10.2595C9.79989 10.1203 9.82308 10.0508 9.8626 9.99299C9.8976 9.94182 9.94182 9.8976 9.99299 9.8626C10.0508 9.82308 10.1203 9.79989 10.2595 9.75351L14.7221 8.26596Z"/>',target:'<path d="M16 8V5L19 2L20 4L22 5L19 8H16ZM16 8L12 11.9999M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7"/>',globe:'<path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22M12 2C9.49872 4.73835 8.07725 8.29203 8 12C8.07725 15.708 9.49872 19.2616 12 22M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22M2.50002 9H21.5M2.5 15H21.5"/>',route:'<path d="M11.5 5H11.9344C14.9816 5 16.5053 5 17.0836 5.54729C17.5836 6.02037 17.8051 6.71728 17.6702 7.39221C17.514 8.17302 16.2701 9.05285 13.7823 10.8125L9.71772 13.6875C7.2299 15.4471 5.98599 16.327 5.82984 17.1078C5.69486 17.7827 5.91642 18.4796 6.41636 18.9527C6.99474 19.5 8.51836 19.5 11.5656 19.5H12.5M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5ZM22 19C22 20.6569 20.6569 22 19 22C17.3431 22 16 20.6569 16 19C16 17.3431 17.3431 16 19 16C20.6569 16 22 17.3431 22 19Z"/>',map:'<path d="M9 18L2 22V6L9 2M9 18L16 22M9 18V2M16 22L22 18V2L16 6M16 22V6M16 6L9 2"/>'};
const ICON_ALIAS={tent:'moon',tree:'sun',mountain:'flag',bike:'route',food:'shop'};const ick=k=>ICONS[k]?k:(ICON_ALIAS[k]||'pin');
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[ick(k)]}</svg>`;
const icon=w=>w.custom?`<img alt="" src="${esc(w.custom)}">`:svg(w.icon);
const R=6371000,rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const dist=(a,b)=>{const p1=rad(a.lat),p2=rad(b.lat),dp=p2-p1,dl=rad(b.lon-a.lon);const h=Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const bearing=(a,b)=>{const p1=rad(a.lat),p2=rad(b.lat),dl=rad(b.lon-a.lon);return (deg(Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl)))+360)%360};
const fmtD=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(m<10000?2:1)+' km';
const card=b=>['N','NE','E','SE','S','SW','W','NW'][Math.round(b/45)%8];
const UP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M12 5L5 12M12 5L19 12"/></svg>',DN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5V19M12 19L19 12M12 19L5 12"/></svg>',LV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12H19"/></svg>';

// ---- state ----
let pos=null,heading=null,real=false,realHeading=false,cur=null,editing=null,editSrc=null,delArm=false,wasHere=false;
const store={load(){try{return JSON.parse(localStorage.getItem('wp.v1'))}catch(e){return null}},save(){try{localStorage.setItem('wp.v1',JSON.stringify(wps))}catch(e){if(e&&(e.name==='QuotaExceededError'||e.code===22))toast('Storage full — remove some photos')}}};
let wps=store.load()||[];

// ---- views ----
let listDrawn=false;
const DEPTH={vList:0,vGuide:1,vEdit:2,vShare:2};
// settings: vibration guidance and keeping the screen on (both on unless turned off)
// keep the screen on while the guide shows, so the arrow doesn't disappear mid-walk
let wl=null;
async function keepAwake(on){try{if(on&&opts.awake&&!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}
  else if((!on||!opts.awake)&&wl){const w=wl;wl=null;await w.release()}}catch(_){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.body.dataset.view==='vGuide')keepAwake(true)});
const show=id=>{const prev=document.querySelector('.view.on')?.id;const dir=prev&&DEPTH[id]<DEPTH[prev]?'back':'fwd';
  document.querySelectorAll('.view').forEach(v=>{const on=v.id===id;v.classList.toggle('on',on);v.classList.remove('fwd','back');if(on&&prev!==id){void v.offsetWidth;v.classList.add(dir)}});scrollTo(0,0);document.body.dataset.view=id;
  document.querySelectorAll('#tabs [data-tab]').forEach(b=>b.toggleAttribute('aria-current',b.dataset.tab===(id==='vGuide'?'guide':id==='vList'?'home':'')));
  keepAwake(id==='vGuide');render()};
// touch ripple: starts where the finger lands, grows to cover the control
// press feedback: a quick tap lifts the finger in ~60 ms, before :active can show, so hold the pressed look for at least 140 ms
document.addEventListener('pointerdown',e=>{const t=e.target.closest('button,.btn,.wp,label.file');if(!t||t.disabled)return;
  t.classList.add('prs');t._pt=performance.now();
  const up=()=>{removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
    setTimeout(()=>t.classList.remove('prs'),Math.max(0,140-(performance.now()-t._pt)))};
  addEventListener('pointerup',up);addEventListener('pointercancel',up)},{passive:true});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.hero,.primary,.wp,.file,#gShare,.danger,#eUseShared,.help');if(!b||b.disabled)return;
  const r=b.getBoundingClientRect();b.style.setProperty('--rx',(e.clientX-r.left)+'px');b.style.setProperty('--ry',(e.clientY-r.top)+'px');b.style.setProperty('--rs',(Math.hypot(r.width,r.height)/8).toFixed(1));
  b.classList.remove('rip');void b.offsetWidth;b.classList.add('rip');clearTimeout(b._rt);b._rt=setTimeout(()=>b.classList.remove('rip'),600)},{passive:true});
document.addEventListener('touchstart',()=>{},{passive:true}); // lets iPhone show the pressed state
const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(_){}};
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>b.closest('#vEdit')?leaveEdit():show(cur&&b.closest('#vShare')&&wps.includes(cur)?'vGuide':'vList'));
const ago=t=>{const m=(Date.now()-t)/6e4;return m<1?'just now':m<60?Math.round(m)+' min ago':m<1440?Math.round(m/60)+' h ago':m<2880?'yesterday':Math.round(m/1440)+' days ago'};
const elevTxt=dz=>Math.abs(dz)<2?'Same height':`${Math.round(Math.abs(dz))} m ${dz>0?'above':'below'} you`;

// GPS accuracy as shown to people: whole metres, the middle value of the last 8 s, and it only changes when it
// has really moved by a metre (and not more than once every 4 s), so it doesn't flicker while you sit still
let accShown=null,accT=0;
function steadyAcc(){if(!pos)return accShown=null;const now=Date.now(),a=fixLog.filter(f=>now-f.t<8000).map(f=>f.acc).sort((x,y)=>x-y);
  const v=Math.max(1,Math.round(a.length?a[a.length>>1]:pos.acc));
  if(accShown==null||(Math.abs(v-accShown)>=1&&now-accT>=4000)){accShown=v;accT=now}return accShown}
const sigWord=a=>a<=5?'Strong signal':a<=12?'Good signal':'Weak signal';
function drawCard(){
  const n=wps.length;$('#helloSub').textContent=n?`${n} place${n>1?'s':''} saved`:'Save your first spot';
  if(saving)return;
  const a=steadyAcc();$('#saveBig').innerHTML=a==null?'–':`<span class="pm">±</span>${a}<span class="u">m</span>`;
  if(pos&&(loc==='granted'||loc==='coarse'))$('#gpsPill').lastChild.textContent=sigWord(a);
  $('#saveMeta').textContent=pos?'How precise a save would be'+(pos.alt!=null?` · height ${Math.round(pos.alt)} m`:''):loc==='denied'||loc==='off'?'Location is off':'Waiting for GPS';
  // the line on the card: GPS quality over the last minute (higher is sharper)
  const now=Date.now(),f=fixLog.filter(x=>now-x.t<60000);
  if(f.length>2){const t0=f[0].t,span=Math.max(1,now-t0),sm=f.map((x,i)=>{const w=f.slice(Math.max(0,i-3),i+4);return w.reduce((a,y)=>a+y.acc,0)/w.length});
    const q=a=>34-Math.min(28,Math.max(0,(a-2)*4));
    const pts=f.map((x,i)=>[(x.t-t0)/span*100,q(sm[i])]);let d='M'+pts[0][0].toFixed(1)+' '+pts[0][1].toFixed(1);
    for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i],mx=(x0+x1)/2;d+=`C${mx.toFixed(1)} ${y0.toFixed(1)} ${mx.toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`}
    $('#sparkP').setAttribute('d',d)}}
function renderList(){
  const L=$('#list');drawCard();
  {const c=$('#count'),n=String(wps.length);if(c.textContent!==n){if(c.textContent&&!RM())c.animate([{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.34,1.45,.64,1)'});c.textContent=n}c.hidden=!wps.length}
  // the list redraws on every GPS and compass update: only rebuild it when its contents change, or the fade-in replays and it flickers
  if(!wps.length){if(L.dataset.k!=='empty'){L.dataset.k='empty';L.innerHTML='<li class="empty">'+pipSvg('idle')+'<b>No saved places yet</b>Tap Save my location wherever you want to come back to.</li>';
      if(listDrawn)L.firstChild.style.animation='none';listDrawn=true}return}
  const rows=wps.map(w=>({w,d:pos?dist(pos,w):null})).sort((a,b)=>(a.d??0)-(b.d??0));
  const key=rows.map(r=>r.w.id+r.w.name+(r.w.custom||r.w.icon).length).join();
  if(L.dataset.k!==key){L.dataset.k=key;
    L.innerHTML=rows.map(({w})=>`<li><button class="wp" data-id="${esc(w.id)}"><span class="ic">${icon(w)}</span><span style="flex:1;min-width:0"><b>${esc(w.name)}</b><small></small></span><span class="d num"><span></span><em><svg class="mini" viewBox="0 0 100 100" aria-hidden="true"><g class="mr"><path d="M26 24C25 16 31 13 37 17L84 50C89 54 87 61 81 62L58 58C55 57.5 52 59 50.5 62L42 85C37 91 30 89 30 82Z" fill="currentColor" transform="translate(50 50) rotate(31) translate(-47.5 -49.3)"/></g></svg><i></i></em></span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" stroke-linejoin="round"><path d="M9 18L15 12L9 6"/></svg></button></li>`).join('');
    if(listDrawn)L.querySelectorAll('li').forEach(li=>li.style.animation='none');listDrawn=true
    if(freshId){const b=L.querySelector(`[data-id="${CSS.escape(freshId)}"]`);if(b)b.parentElement.classList.add('fresh');freshId=null}
    $('#swHint').hidden=!(wps.length&&wps.length<3)}
  for(const {w,d} of rows){const b=L.querySelector(`[data-id="${CSS.escape(w.id)}"]`);if(!b)continue;
    b.querySelector('small').textContent=(w.alt!=null&&pos&&pos.alt!=null?elevTxt(w.alt-pos.alt)+' · ':'')+ago(w.t);
    b.querySelector('.d span').textContent=d==null?'–':fmtD(d);
    b.querySelector('.mr').style.transform=`rotate(${pos&&heading!=null?bearing(pos,w)-heading:0}deg)`;
    b.querySelector('.d em i').textContent=pos?card(bearing(pos,w)):''}
}

let arrAng=0,shownD=null,hist=[],tickT=0,inCone=false;
const TDN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5V19M12 19L19 12M12 19L5 12"/></svg>';
const TUP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M12 5L5 12M12 5L19 12"/></svg>';
// closer / farther over the last 15 s, a rough walking time, and the distance over the last 2 minutes
function drawTrend(d){const now=Date.now();
  if(!hist.length||now-hist[hist.length-1].t>=1000){hist.push({t:now,d});hist=hist.filter(h=>now-h.t<=120000)}
  const old=hist.find(h=>now-h.t<=15000)||hist[0],delta=d-old.d,c=$('#gTrendChip');
  const k=hist.length<3||Math.abs(delta)<2?'flat':delta<0?'down':'up';
  if(c.dataset.k!==k||k!=='flat'){c.dataset.k=k;c.className='tchip '+k;c.innerHTML=k==='flat'?'Holding steady':`${k==='down'?TDN:TUP}${Math.round(Math.abs(delta))} m ${k==='down'?'closer':'farther'}`}
  $('#gEta').textContent=d<15?'Almost there':`~${Math.max(1,Math.round(d/1.3/60))} min walk`;
  if(hist.length<2){$('#gLine').setAttribute('d','');$('#gArea').setAttribute('d','');$('#gDot').style.opacity=0;return}
  let lo=Math.min(...hist.map(h=>h.d)),hi=Math.max(...hist.map(h=>h.d));if(hi-lo<10){const m=(hi+lo)/2;lo=m-5;hi=m+5}
  const X=h=>100-(now-h.t)/1200,Y=h=>4+32*(hi-h.d)/(hi-lo),pts=hist.map(h=>[X(h),Y(h)]);
  const line=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(2)+' '+p[1].toFixed(2)).join('');
  $('#gLine').setAttribute('d',line);$('#gArea').setAttribute('d',line+`L${pts[pts.length-1][0].toFixed(2)} 40L${pts[0][0].toFixed(2)} 40Z`);
  const p=pts[pts.length-1],dot=$('#gDot');dot.style.opacity=1;dot.style.left=p[0]+'%';dot.style.top=(p[1]/40*100)+'%'}
// the distance number rolls to its new value (about 0.45 s) instead of jumping
let dShown=null,dAnim=0;
function setDist(m){const el=$('#gDist');cancelAnimationFrame(dAnim);
  if(m==null){if(el.textContent!=='You’re here'){el.textContent='You’re here';if(!RM())el.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.34,1.45,.64,1)'})}dShown=null;return}
  if(dShown==null||RM()||Math.abs(m-dShown)>500){dShown=m;el.textContent=fmtD(m);return}
  const a=dShown,t0=performance.now(),step=t=>{const k=Math.min(1,(t-t0)/450),e=1-Math.pow(1-k,3);dShown=a+(m-a)*e;el.textContent=fmtD(dShown);if(k<1)dAnim=requestAnimationFrame(step)};dAnim=requestAnimationFrame(step)}
// the hint cross-fades only when its meaning changes (not on every degree)
function setHint(t){const el=$('#gHint'),kind=t.replace(/\d+°/,'');if(el._k!==kind&&!RM()&&el._k!=null)el.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.22,1,.36,1)'});el._k=kind;el.textContent=t}
const turn=(prev,target)=>prev+((target-prev+540)%360-180);
function renderGuide(){
  if(!cur)return;
  $('#gName').textContent=cur.name;
  if(!pos){$('#gDist').textContent='–';$('#gHint').textContent='Waiting for GPS…';return}
  const d=dist(pos,cur),b=bearing(pos,cur),h=heading??0,acc=Math.max(pos.acc||0,cur.acc||0),rel=((b-h+540)%360)-180;
  const here=d<=Math.max(6,acc);
  if(here&&!wasHere&&navigator.vibrate)try{navigator.vibrate([80,60,80])}catch(_){}
  wasHere=here;
  if(here&&!$('#pipWin'))$('#abox').insertAdjacentHTML('beforeend','<div class="pipwin" id="pipWin">'+pipSvg('happy')+'</div>');
  $('#abox').classList.toggle('arrived',here);
  // last few metres: GPS can't get closer, so the photos and note take over
  const near=here&&cur.photos.length>0;$('#vGuide').classList.toggle('near',near);$('#gLook').hidden=!near;
  arrAng=turn(arrAng,b-h);$('#arrow').style.transform=$('#ring').style.transform=`rotate(${arrAng}deg)`;
  // only change the number when the distance has really changed by a metre or more
  if(here||shownD==null||Math.abs(d-shownD)>=1||d>=1000)shownD=d;
  setDist(here?null:shownD);
  drawTrend(d);
  // vibration guidance: a double tick when you face it, then ticks that speed up as you get closer
  if(opts.vib&&!here&&heading!=null){const cone=Math.abs(rel)<15;if(cone&&!inCone)buzz([12,50,12]);inCone=cone;
    if(cone&&Date.now()-tickT>Math.min(2500,Math.max(450,d*22))){tickT=Date.now();buzz(14)}}else inCone=false;
  setHint(here?'':heading==null?'No compass reading yet — hold the phone flat':Math.abs(rel)<15?'Straight ahead':Math.abs(rel)>160?'Turn around':`Turn ${rel<0?'left':'right'} ${Math.round(Math.abs(rel))}°`);
  $('#gAcc').textContent=`GPS accuracy ±${Math.round(acc)} m`;
  const e=$('#gElev');
  if(cur.alt!=null&&pos.alt!=null){const dz=cur.alt-pos.alt;e.innerHTML=Math.abs(dz)<2?`${LV} Same height`:`${dz>0?UP:DN} ${Math.round(Math.abs(dz))} m <span>${dz>0?'above you':'below you'}</span>`}
  else e.innerHTML=`${LV} <span>Height not available</span>`;
  const m=$('#gMsg');m.classList.toggle('ok',here);
  const txt=here?`Within ${Math.round(Math.max(6,acc))} m.${cur.note?' Look for: '+cur.note:' Check your photos to find the exact spot.'}`:d<25?'Very close — GPS gets fuzzy now. Use your photos and note.':'';
  m.hidden=!txt;m.textContent=txt;
}
function openGuide(w){cur=w;wasHere=false;shownD=null;hist=[];inCone=false;$('#gNote').textContent=w.note||'';$('#gPhotos').innerHTML=w.photos.map(p=>`<img alt="Landmark photo" src="${esc(p)}">`).join('');show('vGuide')}
function render(){if($('#vList').classList.contains('on'))renderList();if($('#vGuide').classList.contains('on'))renderGuide()}
$('#list').onclick=e=>{const b=e.target.closest('[data-id]');if(b&&!b._swiped)openGuide(wps.find(w=>w.id===b.dataset.id))};
// swipe a saved place: right to start guiding, left to delete (with Undo)
{const L=$('#list');let s=null;
  L.addEventListener('pointerdown',e=>{const b=e.target.closest('.wp');if(!b||e.button>0)return;s={b,li:b.parentElement,x:e.clientX,y:e.clientY,dx:0,on:false,id:e.pointerId}});
  L.addEventListener('pointermove',e=>{if(!s||e.pointerId!==s.id)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;
    if(!s.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){s=null;return}if(Math.abs(dx)<12)return;
      s.on=true;try{s.b.setPointerCapture(e.pointerId)}catch(_){}s.li.classList.add('swiping');s.b.classList.remove('prs')}
    s.dx=dx;const arm=Math.abs(dx)>s.b.offsetWidth*.33;s.b.style.setProperty('--sx',dx+'px');s.li.dataset.dir=dx>0?'r':'l';
    if(arm!==s.li.classList.contains('arm')){s.li.classList.toggle('arm',arm);if(arm)buzz(8)}});
  const end=e=>{if(!s||e.pointerId!==s.id)return;const {b,li,dx,on}=s;s=null;if(!on)return;
    b._swiped=true;setTimeout(()=>b._swiped=false,350);const go=Math.abs(dx)>b.offsetWidth*.33,w=wps.find(x=>x.id===b.dataset.id);
    b.style.transform=`translateX(${dx}px)`;b.style.removeProperty('--sx');li.classList.remove('swiping','arm');void b.offsetWidth;
    if(go&&dx<0&&w){b.style.transition='transform .22s cubic-bezier(.4,0,1,1)';b.style.transform='translateX(-110%)';
      setTimeout(()=>foldAway(li,()=>{const i=wps.indexOf(w);wps=wps.filter(x=>x!==w);store.save();render();
        snack(`Deleted ${w.name}`,'Undo',()=>{wps.splice(Math.max(0,i),0,w);store.save();render()})}),200);return}
    b.style.transition='transform .34s cubic-bezier(.34,1.45,.64,1)';b.style.transform='';setTimeout(()=>b.style.transition='',360);
    if(go&&dx>0&&w)setTimeout(()=>openGuide(w),160)};
  L.addEventListener('pointerup',end);L.addEventListener('pointercancel',end)}
// quick actions and the tab bar
const nearest=()=>pos&&wps.length?wps.reduce((a,b)=>dist(pos,a)<=dist(pos,b)?a:b):wps[0];
function quick(q){
  if(q==='set')return openSet(true);
  if(q==='import'){if(!pos)return toast('Waiting for GPS — try again in a moment');
    openEdit({id:'w'+Date.now(),name:'Place '+(wps.length+1),icon:'pin',lat:pos.lat,lon:pos.lon,alt:pos.alt??null,acc:pos.acc,note:'',photos:[],t:Date.now()},true);
    setTimeout(()=>{$('#eShared').scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'});$('#eShared').focus({preventScroll:true})},360);return}
  if(!wps.length)return toast('Save a place first');
  openGuide(q==='last'?wps.reduce((a,b)=>a.t>=b.t?a:b):q==='guide'&&cur&&wps.includes(cur)?cur:nearest())}
document.querySelector('.qa').onclick=e=>{const b=e.target.closest('[data-q]');if(b)quick(b.dataset.q)};
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(!b)return;const t=b.dataset.tab;t==='home'?show('vList'):quick(t==='set'?'set':'guide')};
{const hr=new Date().getHours();$('#hello').textContent=hr>=5&&hr<12?'Good morning':hr>=12&&hr<18?'Good afternoon':'Good evening';$('#ava').innerHTML=pipSvg('idle')}

// ---- saving: averages fresh GPS fixes until the position settles ----
// Phone GPS errors drift slowly, so a few seconds of fixes are mostly the same error repeated: averaging over
// a little longer (5–10 s) and dropping stray fixes helps. Tap the button again to save straight away.
let saving=null,freshId=null;
// a bar at the bottom with up to two actions (Undo, Add details); goes by itself after a few seconds
function snack(text,a,fa,b,fb,ms=6000){const s=$('#snack'),A=$('#snackA'),B=$('#snackB');const hide=()=>{s.classList.remove('on');clearTimeout(s._t)};
  $('#snackT').textContent=text;A.hidden=!a;B.hidden=!b;A.textContent=a||'';B.textContent=b||'';
  A.onclick=()=>{hide();fa&&fa()};B.onclick=()=>{hide();fb&&fb()};s.classList.add('on');clearTimeout(s._t);s._t=setTimeout(hide,ms)}
function saveMode(on){$('.savep').classList.toggle('saving',on);$('#saveH').textContent=on?'Hold still':'Your position';if(on&&!$('#savePip').firstChild)$('#savePip').innerHTML=pipSvg('search')}
function estimate(fixes){
  if(!fixes.length)return null;
  const fit=fs=>{let W=0,la=0,lo=0,al=0,aw=0;for(const f of fs){const w=1/Math.max(1,f.acc)**2;W+=w;la+=f.lat*w;lo+=f.lon*w;if(f.alt!=null){al+=f.alt*w;aw+=w}}
    return {lat:la/W,lon:lo/W,alt:aw?al/aw:null}};
  // ignore fixes much worse than the best ones, then any that sit far from the rest
  const best=Math.min(...fixes.map(f=>f.acc));let fs=fixes.filter(f=>f.acc<=Math.max(best*2,best+8));
  let c=fit(fs);const off=f=>dist(c,f),med=fs.map(off).sort((a,b)=>a-b)[fs.length>>1];
  const kept=fs.filter(f=>off(f)<=Math.max(3*med,f.acc,3));if(kept.length>=2&&kept.length<fs.length){fs=kept;c=fit(fs)}
  // honest error: errors over ~10 s are linked, so they only partly average out; never below the spread itself
  const span=(fs[fs.length-1].t-fs[0].t)/1000,medAcc=fs.map(f=>f.acc).sort((a,b)=>a-b)[fs.length>>1];
  const spread=Math.sqrt(fs.reduce((a,f)=>a+off(f)**2,0)/fs.length);
  c.acc=Math.max(1.5,spread,medAcc/Math.sqrt(Math.min(fs.length,1+span/10)));c.n=fs.length;
  c.P=Math.max(1,1/fs.reduce((a,f)=>a+1/Math.max(1,f.acc)**2,0));c.t=fs[fs.length-1].t;return c}
function finishSave(){if(!saving)return;const sv=saving;saving=null;clearInterval(sv.iv);
  const btn=$('#saveBtn');btn.classList.remove('busy');saveMode(false);$('#saveLbl').textContent='Save my location';$('#saveSub').textContent='Mark where you are now. The arrow brings you back, even offline.';
  const fresh=fixLog.filter(f=>f.t>=sv.t0-1500),e=estimate(fresh.length?fresh:fixLog.slice(-1))||{...pos};
  // the live position starts from the saved spot, so the guide opens at 0 m instead of a few metres off and wandering
  // (locked: the phone hasn't moved since, so this is where it is until it moves)
  if(e.P&&kf){kf={lat:e.lat,lon:e.lon,alt:e.alt??kf.alt,P:Math.min(e.P,2),t:e.t,out:0};pos={...pos,lat:e.lat,lon:e.lon,alt:kf.alt}}
  // saved straight away; details are optional (Undo or Add details in the bar at the bottom)
  const w={id:'w'+Date.now(),name:'Place '+(wps.length+1),icon:'pin',lat:e.lat,lon:e.lon,alt:e.alt??null,acc:e.acc,note:'',photos:[],t:Date.now()};
  wps.unshift(w);store.save();freshId=w.id;buzz([10,40,20]);render();
  snack(`Saved · ±${Math.round(w.acc)} m`,'Undo',()=>{wps=wps.filter(x=>x!==w);store.save();render()},'Add details',()=>openEdit(w,false))}
$('#saveBtn').onclick=()=>{
  if(saving)return finishSave();   // second tap: save now with what we have
  if(!pos){if(loc!=='granted'&&loc!=='waiting')checkLoc(true);return toast(loc==='granted'||loc==='waiting'?'Still finding GPS — try again in a moment':'Allow location to save places')}
  if(!real)return finishSave();
  buzz(10);$('#saveBtn').classList.add('busy');saveMode(true);$('#saveSub').textContent='Averaging GPS for a sharper fix. Tap the button to save now.';
  const sv=saving={t0:Date.now(),tick(){if(saving!==sv)return;const el=(Date.now()-sv.t0)/1000,fr=fixLog.filter(f=>f.t>=sv.t0-1500),e=estimate(fr);
      $('#saveLbl').textContent=e?`Hold still · ±${e.acc<10?e.acc.toFixed(1):Math.round(e.acc)} m`:'Hold still…';
      // done once settled (at least 5 s and 4 fixes, error ≤ 5 m), and always by 10 s with whatever we have
      if((e&&el>=5&&e.n>=4&&e.acc<=5)||el>=10)finishSave()}};
  sv.iv=setInterval(()=>sv.tick(),500);sv.tick()};
// leaving the home screen or the app mid-save cancels it
document.addEventListener('visibilitychange',()=>{if(document.hidden&&saving){clearInterval(saving.iv);saving=null;$('#saveBtn').classList.remove('busy');saveMode(false);$('#saveLbl').textContent='Save my location';$('#saveSub').textContent='Mark where you are now. The arrow brings you back, even offline.'}});

// ---- edit ----
const coordsTxt=w=>`${w.lat.toFixed(6)}, ${w.lon.toFixed(6)}${w.alt!=null?' · '+Math.round(w.alt)+' m high':''} · ±${Math.round(w.acc)} m`;
// the edit screen works on a copy: nothing is stored until Done. isNew = a place just captured, not in the list yet
function openEdit(w,isNew){editSrc=isNew?null:w;editing={...w,photos:[...(w.photos||[])]};w=editing;delArm=false;$('#eDel').classList.remove('armed');$('#eDel').textContent=editSrc?'Delete place':'Discard';$('#eTitle').textContent=editSrc?'Edit place':'New place';$('#eName').value=w.name;$('#eNote').value=w.note;
  $('#eShared').value='';$('#eSharedMsg').hidden=true;$('#eCoords').textContent=coordsTxt(w);drawEdit();show('vEdit')}
function drawEdit(){const w=editing;
  $('#eIcons').innerHTML=Object.keys(ICONS).map(k=>`<button data-ic="${k}" aria-label="${k} icon" aria-pressed="${!w.custom&&ick(w.icon)===k}">${svg(k)}</button>`).join('')+(w.custom?`<button data-ic="custom" aria-label="My own icon" aria-pressed="true"><img alt="" src="${esc(w.custom)}"></button>`:'');
  $('#eThumbs').innerHTML=w.photos.map((p,i)=>`<div><img alt="Photo ${i+1}" src="${esc(p)}"><button data-rm="${i}" aria-label="Remove photo ${i+1}">✕</button></div>`).join('')||'<span class="note" style="margin:0 6px">Add a photo of a landmark so you recognise the spot.</span>'}
$('#eIcons').onclick=e=>{const b=e.target.closest('[data-ic]');if(!b||b.dataset.ic==='custom')return;editing.icon=b.dataset.ic;editing.custom=null;drawEdit()};
$('#eThumbs').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){editing.photos.splice(+b.dataset.rm,1);drawEdit()}};
const shrink=(file,max,q)=>new Promise((ok,no)=>{const img=new Image();img.onload=()=>{const s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);ok(c.toDataURL('image/jpeg',q))};img.onerror=no;img.src=URL.createObjectURL(file)});
$('#eIconFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{editing.custom=await shrink(f,128,.85);drawEdit()}catch(_){toast("Couldn't read that image")}e.target.value=''};
$('#ePhotoFile').onchange=async e=>{for(const f of e.target.files){try{editing.photos.push(await shrink(f,900,.72))}catch(_){toast("Couldn't read an image")}}drawEdit();e.target.value=''};
$('#eSave').onclick=()=>{editing.name=$('#eName').value.trim()||editing.name;editing.note=$('#eNote').value.trim();
  let w;if(editSrc){w=Object.assign(editSrc,editing)}else{w=editing;wps.unshift(w)}
  store.save();toast(editSrc?'Changes saved':`Saved · ±${Math.round(w.acc)} m`);editSrc=w;openGuide(w)};
// leaving the edit screen without Done keeps nothing
const leaveEdit=()=>{const was=editSrc;editing=null;editSrc=null;if(was){cur=was;show('vGuide')}else show('vList')};
$('#eDel').onclick=()=>{if(!editSrc){toast('Discarded');leaveEdit();return}
  if(!delArm){delArm=true;$('#eDel').classList.add('armed');buzz(12);$('#eDel').textContent='Tap again to delete';return}wps=wps.filter(w=>w!==editSrc);store.save();cur=null;editSrc=null;toast('Deleted');show('vList')};
$('#gEdit').onclick=()=>openEdit(cur);

// ---- share / import ----
const shareText=w=>{const q=new URLSearchParams({v:1,lat:w.lat.toFixed(7),lon:w.lon.toFixed(7),acc:Math.round(w.acc),name:w.name,icon:w.icon||'pin'});if(w.alt!=null)q.set('alt',w.alt.toFixed(1));if(w.note)q.set('note',w.note);return `📍 ${w.name}\n${w.lat.toFixed(6)}, ${w.lon.toFixed(6)}${w.alt!=null?' · '+Math.round(w.alt)+' m':''}\nOpen in LineOfSight:\nlineofsight://add?${q}`};
$('#gShare').onclick=()=>{$('#sText').textContent=shareText(cur);show('vShare')};
$('#sCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('#sText').textContent);toast('Copied')}catch(_){const r=document.createRange();r.selectNodeContents($('#sText'));getSelection().removeAllRanges();getSelection().addRange(r);toast('Selected — copy it from the menu')}};
function parse(t){const m=t.match(/(?:lineofsight|waypoint):\/\/add\?(\S+)/);
  if(m){const q=new URLSearchParams(m[1]),lat=+q.get('lat'),lon=+q.get('lon');if(isFinite(lat)&&isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180)return{name:(q.get('name')||'Shared place').slice(0,60),icon:ick(q.get('icon')),lat,lon,alt:q.has('alt')?+q.get('alt'):null,acc:+q.get('acc')||10,note:(q.get('note')||'').slice(0,500)}}
  const c=t.match(/(-?\d{1,2}\.\d{3,})\s*[,; ]\s*(-?\d{1,3}\.\d{3,})/);if(c){const lat=+c[1],lon=+c[2];if(Math.abs(lat)<=90&&Math.abs(lon)<=180)return{name:'Shared place',icon:'pin',lat,lon,alt:null,acc:10,note:''}}
  return null}
// a shared place pasted on the edit screen replaces this place's position (and fills name, icon and note if still blank)
$('#eUseShared').onclick=()=>{const p=parse($('#eShared').value),m=$('#eSharedMsg');m.hidden=false;
  if(!p){m.classList.remove('ok');m.textContent="Couldn't find a location in that text. Paste the whole message, including the lineofsight:// line.";return}
  const w=editing;Object.assign(w,{lat:p.lat,lon:p.lon,alt:p.alt,acc:p.acc});
  const nm=$('#eName').value.trim();if(!nm||/^Place \d+$/.test(nm)){$('#eName').value=p.name}
  if(!w.custom&&w.icon==='pin')w.icon=p.icon;
  if(!$('#eNote').value.trim()&&p.note)$('#eNote').value=p.note;
  $('#eCoords').textContent=coordsTxt(w);drawEdit();
  m.classList.add('ok');m.textContent=`Location set to “${p.name}”. Tap Done to save.`;$('#eShared').value=''};

// ---- location: ask for permission, watch the GPS, and say plainly when it can't be used ----
// In the Android app (Capacitor) the Geolocation plugin uses Android's own permission dialog and fused location;
// in a browser the standard geolocation API shows the browser's prompt.
const CAP=window.Capacitor,NATIVE=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform());
const plugin=n=>NATIVE?(CAP.registerPlugin?CAP.registerPlugin(n):CAP.Plugins[n]):null;
const Geo=plugin('Geolocation');
let loc='checking',watchId=null; // checking | prompt | waiting | granted | coarse | denied | off | unsupported
const LOC={
  prompt:['Allow location','LineOfSight uses your phone’s GPS to save places and point the arrow back to them. Your location never leaves your phone.','Allow location'],
  coarse:['Turn on precise location','Your phone is only sharing an approximate location, so the arrow could be off by hundreds of metres. Tap below and choose “Precise”.','Use precise location'],
  denied:NATIVE?['Location is blocked','Open Settings › Apps › LineOfSight › Permissions › Location, choose “Allow only while using the app” and turn on “Use precise location”. Then come back here.','Try again']
               :['Location is blocked','Allow location for this site in your browser’s site settings, then tap Try again.','Try again'],
  off:['Turn on Location','Your phone’s location is switched off. Turn on Location from the quick settings, then tap Try again.','Try again'],
  unsupported:['No location on this device','This device or browser can’t share its location, so places can’t be saved here.',null]};
function locUI(){const c=$('#locCard'),t=LOC[loc];if(!t)foldAway(c);else if(c.hidden)slideIn(c);
  if(t){const m=loc==='prompt'?'idle':loc==='coarse'?'look':'sleep';if($('#locPip').dataset.m!==m){$('#locPip').dataset.m=m;$('#locPip').innerHTML=pipSvg(m)}}
  if(t){$('#locT').textContent=t[0];$('#locP').textContent=t[1];$('#locBtn').hidden=!t[2];$('#locBtn').textContent=t[2]||''}
  const pl=$('#gpsPill');pl.className='status'+(pos&&(loc==='granted'||loc==='coarse')?'':' sim');
  pl.lastChild.textContent=pos&&(loc==='granted'||loc==='coarse')?sigWord(steadyAcc()):loc==='checking'||loc==='waiting'||loc==='granted'?'Finding GPS…':'Location off';
  render()}
// Every raw fix is kept for a minute (saving averages them), and the live position is a smoothed estimate:
// a small Kalman filter in local metres that trusts each fix by its reported accuracy.
// GPS wanders by a few metres even when nothing moves, so the filter needs to know whether you're moving:
// - moving (motion sensor shaking, or GPS speed over 2 m/s): it follows you at up to a brisk walk or faster
// - still: it averages until the position is settled (±1.5 m), then locks, because GPS drift would otherwise
//   walk the distance up and down by several metres with the phone lying untouched
let fixLog=[],kf=null,moveT=0,motionSeen=false,accW=[];
const M_LAT=111320,mLon=lat=>111320*Math.cos(rad(lat));
// the accelerometer tells "carried or walking" from "lying on a table / held still": no permission needed on Android
function onMotion(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;motionSeen=true;
  const t=e.timeStamp,m=Math.hypot(a.x,a.y,a.z);accW.push([t,m]);while(t-accW[0][0]>1500)accW.shift();
  if(accW.length<6)return;const mean=accW.reduce((s,v)=>s+v[1],0)/accW.length;
  if(Math.sqrt(accW.reduce((s,v)=>s+(v[1]-mean)**2,0)/accW.length)>0.5)moveT=Date.now()}
addEventListener('devicemotion',onMotion);
// still = no shaking for 3 s; without a motion sensor, fall back to the last fixes' GPS speed
const isStill=()=>motionSeen?Date.now()-moveT>3000:fixLog.length>=3&&fixLog.slice(-3).every(f=>f.speed!=null&&f.speed<0.5);
function smooth(f){
  const R2=Math.max(1,f.acc)**2;
  if(f.speed>2)moveT=Date.now();   // in a car or on a bike the phone can sit still while you move
  if(kf){const dt=Math.max(0,(f.t-kf.t)/1000),dy=(f.lat-kf.lat)*M_LAT,dx=(f.lon-kf.lon)*mLon(kf.lat),off=Math.hypot(dx,dy);
    let still=isStill();
    // still, but two fixes in a row far from where we think we are: we are moving after all
    if(still&&off>3*Math.sqrt(kf.P+R2)+3){kf.out=(kf.out||0)+1;if(kf.out<2)return {lat:kf.lat,lon:kf.lon,alt:kf.alt,acc:f.acc};moveT=Date.now();still=false}
    if(still&&kf.P<=2.25){kf.t=f.t;kf.out=0;return {lat:kf.lat,lon:kf.lon,alt:kf.alt,acc:f.acc}}   // settled and not moving: hold
    const v=still?0:Math.max(2.5,1.5*(f.speed||0)),P=kf.P+v*v*dt;
    // after a long gap or a jump far beyond both error estimates, start again from this fix
    if(dt>60||off>4*Math.sqrt(P+R2)+30)kf=null;
    else{const K=P/(P+R2);kf={lat:kf.lat+K*dy/M_LAT,lon:kf.lon+K*dx/mLon(kf.lat),
      alt:f.alt==null?kf.alt:kf.alt==null?f.alt:kf.alt+Math.min(1,K*1.5)*(f.alt-kf.alt),P:Math.max(still?0.5:1,(1-K)*P),t:f.t,out:0}}}
  if(!kf)kf={lat:f.lat,lon:f.lon,alt:f.alt,P:R2,t:f.t,out:0};
  // accuracy shown stays the phone's own figure: GPS errors drift together, so the filter's smaller number would flatter it
  return {lat:kf.lat,lon:kf.lon,alt:kf.alt,acc:f.acc}}
const onFix=p=>{const c=p.coords,f={lat:c.latitude,lon:c.longitude,alt:c.altitude??null,acc:c.accuracy||99,speed:c.speed,t:p.timestamp||Date.now()};
  if(fixLog.length&&f.t<=fixLog[fixLog.length-1].t)return;   // a repeat of a fix we already have
  fixLog.push(f);while(fixLog.length&&f.t-fixLog[0].t>60000)fixLog.shift();
  pos=smooth(f);real=true;if(loc!=='coarse')loc='granted';locUI();if(saving)saving.tick()};
function onErr(e){const m=String((e&&(e.message||e.code))||'');
  if(e&&e.code===1||/denied|permission/i.test(m))loc='denied';
  else if(/disabled|not enabled|services|turned off|code.?2|unavailable/i.test(m)||e&&e.code===2)loc=pos?loc:'off';
  else return;   // a timeout just means no fix yet: keep waiting
  stopWatch();locUI()}
function stopWatch(){if(watchId==null)return;try{NATIVE?Geo.clearWatch({id:watchId}):navigator.geolocation.clearWatch(watchId)}catch(_){}watchId=null}
async function startWatch(){if(watchId!=null)return;
  // interval/minimumUpdateInterval: without them Android sends a fix only every 5–20 s
  const o={enableHighAccuracy:true,timeout:20000,maximumAge:0,interval:1000,minimumUpdateInterval:1000};
  if(NATIVE){try{watchId=await Geo.watchPosition(o,(p,err)=>{if(err)onErr(err);else if(p)onFix(p)})}catch(e){watchId=null;onErr(e)}}
  else watchId=navigator.geolocation.watchPosition(onFix,onErr,o)}
// ask=true shows the system permission dialog if it is still allowed to
async function checkLoc(ask){
  if(NATIVE){try{let st=await Geo.checkPermissions();
      if(ask&&st.location!=='granted')st=await Geo.requestPermissions({permissions:['location','coarseLocation']});
      loc=st.location==='granted'?'granted':st.coarseLocation==='granted'?'coarse':st.location==='denied'?'denied':'prompt'}
    catch(e){onErr(e);if(loc==='checking')loc='off';locUI();return}}
  else if(!('geolocation' in navigator)){loc='unsupported';locUI();return}
  else{let st='prompt';try{st=(await navigator.permissions.query({name:'geolocation'})).state}catch(_){}
    loc=st==='granted'?'granted':st==='denied'&&!ask?'denied':ask?'waiting':'prompt'}
  if(loc==='granted'||loc==='coarse'||loc==='waiting'){stopWatch();startWatch()}
  locUI()}
$('#locBtn').onclick=()=>checkLoc(true);
// coming back from Settings or the quick settings: check again
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&loc!=='granted')checkLoc(false)});
// first open: the quick guide shows first, and closing it asks for location; otherwise ask straight away
checkLoc($('#welcome').hidden);
$('#gotIt').addEventListener('click',()=>checkLoc(true));$('#welcomeX').addEventListener('click',()=>checkLoc(true));

// ---- Android back button: step back a screen instead of closing the app ----
if(NATIVE){const App=plugin('App');App.addListener('backButton',()=>{
  if($('#sheet').classList.contains('on'))return openSet(false);
  const v=document.querySelector('.view.on');if(!v||v.id==='vList')return App.exitApp();
  v.querySelector('[data-back]').click()})}

let sm=null;
function onOri(e){let h=null;if(e.webkitCompassHeading!=null)h=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)h=360-e.alpha;if(h==null)return;
  h=(h+(screen.orientation?.angle||0))%360;sm=sm==null?h:(sm+(((h-sm+540)%360)-180)*.25+360)%360;heading=sm;realHeading=true;render()}
const listen=()=>{addEventListener('deviceorientationabsolute',onOri);addEventListener('deviceorientation',onOri)};
if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission!=='function')listen();
// direction turns on by itself; iPhone only allows asking after a tap, so ask on the first tap anywhere
if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function')
  addEventListener('click',async()=>{try{if(await DeviceOrientationEvent.requestPermission()==='granted')listen()}catch(_){}
    try{typeof DeviceMotionEvent!=='undefined'&&DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()}catch(_){}},{once:true,capture:true});

}
