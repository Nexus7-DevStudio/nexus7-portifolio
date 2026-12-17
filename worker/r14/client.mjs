export const editorialJS=String.raw`
;(()=>{
 "use strict";
 const root=document.documentElement,body=document.body;
 if(body.dataset.r14!=='true')return;
 const button=document.getElementById('r14-nav-toggle'),nav=document.getElementById('r14-main-nav');
 const mobile=matchMedia('(max-width:760px)');
 if(button&&nav){
   const set=(open,restore=false)=>{button.setAttribute('aria-expanded',String(open));nav.hidden=mobile.matches&&!open;if(restore)button.focus()};
   const resize=()=>{button.hidden=!mobile.matches;set(false)};
   button.addEventListener('click',()=>set(button.getAttribute('aria-expanded')!=='true'));
   nav.addEventListener('click',e=>{if(mobile.matches&&e.target.closest('a[href^="#"]')){set(false);const id=e.target.closest('a').getAttribute('href').slice(1);const target=document.getElementById(id);if(target){target.tabIndex=-1;target.focus({preventScroll:true})}}});
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile.matches&&button.getAttribute('aria-expanded')==='true'){set(false,true);e.preventDefault()}});
   mobile.addEventListener?.('change',resize);root.dataset.r14NavReady='true';resize();
 }
 // One reveal per semantic text group, never hide text when JavaScript, observer or motion is unavailable.
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const isReduced=()=>reduced.matches||root.dataset.n7Still==='true'||root.dataset.motion==='reduce';
 const textSelector='h1,h2,h3,h4,h5,h6,p,figcaption,dt,dd,li,summary,label,button,a,small,legend,output,[role="status"],select,textarea,input,svg text';
 let observer;
 if('IntersectionObserver' in window)observer=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);if(!isReduced())e.target.dataset.r14Enter='yes'}
 },{threshold:0.08});
 function assign(el){
   if(el.dataset.r14Typo)return;
   if(el.matches('button,label,summary,select,input,textarea,[role="status"],output,svg text')){el.dataset.r14Typo='TYPO-08';return}
   if(el.matches('a')){el.dataset.r14Typo='TYPO-15';return}
   if(el.matches('.n7-index,.step-number,#goal-count,#n7-proof-count,#n7-image-count')){el.dataset.r14Typo='TYPO-09';return}
   el.dataset.r14Typo='TYPO-11';
   if(!isReduced()&&!el.closest('[hidden],dialog:not([open])')&&el.matches('h1,h2,h3,p,figcaption,dt,dd,li'))observer?.observe(el);
 }
 function inventory(base){if(base.nodeType!==1)return;if(base.matches(textSelector))assign(base);base.querySelectorAll(textSelector).forEach(assign)}
 inventory(body);
 const mutation=new MutationObserver(records=>{for(const r of records)for(const el of r.addedNodes)inventory(el)});
 mutation.observe(body,{childList:true,subtree:true});
 const stop=()=>{if(isReduced()){for(const el of body.querySelectorAll('[data-r14-enter]'))delete el.dataset.r14Enter;observer?.disconnect()}};
 reduced.addEventListener?.('change',stop);
 new MutationObserver(stop).observe(root,{attributes:true,attributeFilter:['data-n7-still','data-motion']});
 addEventListener('pagehide',()=>{observer?.disconnect();mutation.disconnect()},{once:true});
})();
`;
