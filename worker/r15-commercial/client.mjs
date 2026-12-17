export const js=String.raw`
;(()=>{
 const root=document.documentElement;
 const q=s=>document.querySelector(s);
 for(const a of document.querySelectorAll('[data-brief-kind]')){
  a.addEventListener('click',()=>{const select=q('#kind');if(select&&[...select.options].some(o=>o.value===a.dataset.briefKind))select.value=a.dataset.briefKind});
 }
 const links=[...document.querySelectorAll('#primary-nav a[href^="#"]')];
 function update(){const h=location.hash;for(const a of links){if(a.hash===h)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
 update();addEventListener('hashchange',update);
 const stages=[...document.querySelectorAll('.n7-stage')];
 // Native disclosures remain fully functional without JS. Opening one via user action closes siblings.
 for(const d of stages)d.querySelector('summary').addEventListener('click',()=>{if(!d.open)for(const other of stages)if(other!==d)other.open=false});
 root.dataset.commercialReady='true';
})();
`;