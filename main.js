(()=>{"use strict";
const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav-links');
if(toggle&&nav){const setOpen=open=>{nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));};toggle.addEventListener('click',()=>setOpen(!nav.classList.contains('open')));nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setOpen(false);toggle.focus()}});}
document.querySelectorAll('img').forEach(im=>{const hide=()=>{im.style.visibility='hidden'};im.addEventListener('error',hide);if(im.complete&&!im.naturalWidth)hide()});
const backToTop=document.createElement('button');backToTop.className='to-top';backToTop.setAttribute('aria-label','Back to top');backToTop.textContent='↑';backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));document.body.append(backToTop);const syncScroll=()=>backToTop.classList.toggle('show',window.scrollY>450);window.addEventListener('scroll',syncScroll,{passive:true});syncScroll();
document.documentElement.classList.add('js');
})();
