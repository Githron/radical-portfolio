(()=>{'use strict';const root=document.documentElement,theme=document.getElementById('theme'),nav=document.getElementById('navigation');function updateTheme(){const light=root.dataset.theme==='light';theme.setAttribute('aria-pressed',String(light));theme.setAttribute('aria-label',`Switch to ${light?'dark':'light'} mode`);}updateTheme();theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('radical-theme',root.dataset.theme)}catch(e){}updateTheme()});
/* DG5-COMPACT-NAV-1 */
const header = document.querySelector('.site-header');
const scrollPosition = () => Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
let last = scrollPosition(), direction = 0, distance = 0, queued = false;
function reveal(){ header.classList.remove('nav-hidden'); }
function updateHeader(){
  queued = false;
  const y = scrollPosition(), delta = y - last;
  last = y;
  if(y <= 16){ reveal(); direction = 0; distance = 0; return; }
  if(!delta) return;
  const next = Math.sign(delta);
  if(next !== direction){ direction = next; distance = 0; }
  distance += Math.abs(delta);
  if(direction < 0 && distance >= 10) reveal();
  if(direction > 0 && distance >= 18 && y > header.offsetHeight + 16 && !header.querySelector(':focus-visible')) header.classList.add('nav-hidden');
}
window.addEventListener('scroll', () => {if(!queued){queued=true;requestAnimationFrame(updateHeader);}}, {passive:true});
header.addEventListener('focusin', e => {if(e.target.matches(':focus-visible')) reveal();});
window.addEventListener('resize', () => {reveal();last=scrollPosition();direction=0;distance=0;});
window.addEventListener('pageshow', () => {reveal();last=scrollPosition();direction=0;distance=0;});
nav.addEventListener('click', e => {
  const link=e.target.closest('a'); if(!link) return;
  const target=document.getElementById(link.hash.slice(1));
  if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}
});
})();
