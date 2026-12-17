import {projects} from './projects.mjs';
export const js=';(()=>{"use strict";const projects='+JSON.stringify(projects)+';'+String.raw`
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),root=document.documentElement;
const mobile=matchMedia('(max-width:760px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
let manual=false;
try{manual=localStorage.getItem('n7-reduced-motion')==='true'}catch{}
function motion(){return manual||reduced.matches}
function applyMotion(){root.dataset.motion=motion()?'reduce':'normal';const b=q('#motion-toggle');b.setAttribute('aria-pressed',String(motion()));b.textContent=motion()?'Movimento reduzido':'Reduzir movimento';b.hidden=false}
applyMotion();q('#motion-toggle').addEventListener('click',()=>{manual=!manual;try{localStorage.setItem('n7-reduced-motion',String(manual))}catch{}applyMotion()});reduced.addEventListener?.('change',applyMotion);
const nav=q('#primary-nav'),menu=q('#nav-toggle');
function setMenu(open,focus=false){menu.setAttribute('aria-expanded',String(open));nav.hidden=mobile.matches&&!open;if(focus)menu.focus()}
function sizeNav(){menu.hidden=!mobile.matches;setMenu(false)}root.dataset.nav='ready';sizeNav();mobile.addEventListener?.('change',sizeNav);
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&mobile.matches){setMenu(false);const t=document.getElementById(a.hash.slice(1));if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false,true);e.preventDefault()}});
const flow=['As informações chegam ao sistema.','As regras conferem os dados antes da próxima etapa.','O resultado aparece para quem precisa agir.'];
for(const b of all('button[data-flow]'))b.addEventListener('click',()=>{q('.hero-visual').dataset.flowActive=b.dataset.flow;all('button[data-flow]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));q('#flow-caption').textContent=flow[Number(b.dataset.flow)]});
q('.blueprint-control').hidden=false;q('#flow-caption').hidden=false;q('.hero-visual').dataset.flowActive='0';
const cards=all('[data-project]'),grid=q('#project-grid'),selected=new Set(),status=q('#work-status');
let mode='auto',dialogIndex=0,dialogDevice='desktop',returnFocus=null;
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const get=id=>projects.find(p=>p.id===id);
const visible=()=>Array.from(grid.children).filter(c=>!c.hidden);
function render(){const term=normalize(q('#project-search').value.trim()),owner=q('#project-owner').value,kind=q('#project-type').value;
 for(const c of cards){const p=get(c.dataset.project);c.hidden=!!((term&&!normalize(p.title+' '+p.author+' '+p.description).includes(term))||(owner&&p.owner!==owner)||(kind&&p.type!==kind))}
 const order=q('#project-sort').value==='name'?[...cards].sort((a,b)=>get(a.dataset.project).title.localeCompare(get(b.dataset.project).title,'pt-BR')):cards;for(const c of order)grid.append(c);
 const n=visible().length;q('#project-count').textContent=n+' '+(n===1?'projeto':'projetos');q('#project-empty').hidden=n!==0;q('#copy-selection').disabled=n===0;
}
function device(){return mode==='auto'?(mobile.matches?'mobile':'desktop'):mode}
function setView(next){mode=next;for(const b of all('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===mode));for(const c of cards){const id=c.dataset.project,picture=c.querySelector('picture'),source=picture.querySelector('source'),img=picture.querySelector('img');source.media=mode==='auto'?'(max-width:760px)':'not all';const d=device();img.src='/n7-capturas/'+id+'-'+d+'.webp';img.width=d==='mobile'?390:1280;img.height=d==='mobile'?740:800}}
for(const b of all('[data-view]'))b.addEventListener('click',()=>setView(b.dataset.view));mobile.addEventListener?.('change',()=>setView(mode));
for(const id of ['project-search','project-owner','project-type','project-sort'])q('#'+id).addEventListener(id==='project-search'?'input':'change',render);
q('#project-reset').addEventListener('click',()=>{q('#project-search').value='';q('#project-owner').value='';q('#project-type').value='';q('#project-sort').value='original';render()});
async function copy(text,target){try{await navigator.clipboard.writeText(text);target.textContent='Copiado.'}catch{const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.setAttribute('aria-label','Texto para copiar');target.replaceChildren(t);t.focus();t.select();target.append(' Use o comando Copiar do seu aparelho.');}}
for(const b of all('[data-copy]'))b.addEventListener('click',()=>copy(get(b.dataset.copy).url,status));
q('#copy-selection').addEventListener('click',()=>copy(visible().map(c=>{const p=get(c.dataset.project);return p.title+' — '+p.url}).join('\n'),status));
function compare(){const holder=q('#compare-items');holder.replaceChildren();for(const id of selected){const p=get(id),d=document.createElement('div'),h=document.createElement('strong'),a=document.createElement('p'),b=document.createElement('p');h.textContent=p.title;a.textContent=p.description;b.textContent=p.author;d.append(h,a,b);holder.append(d)}q('#comparison').hidden=selected.size===0}
for(const b of all('[data-compare]'))b.addEventListener('change',()=>{b.checked?selected.add(b.dataset.compare):selected.delete(b.dataset.compare);compare()});
q('#clear-compare').addEventListener('click',()=>{selected.clear();all('[data-compare]').forEach(x=>x.checked=false);compare()});
const dialog=q('#project-dialog'),image=q('#dialog-image');
function showDialog(){const p=projects[dialogIndex],url='/n7-capturas/'+p.id+'-'+dialogDevice+'.webp';q('#dialog-title').textContent=p.title;q('#dialog-position').textContent=(dialogIndex+1)+' / '+projects.length+' · '+(dialogDevice==='mobile'?'Celular':'Computador');image.src=url;image.alt='Captura de '+p.title;q('#dialog-original').href=url;q('#dialog-mode').textContent=dialogDevice==='mobile'?'Computador':'Celular'}
for(const b of all('[data-zoom]')){b.hidden=false;b.addEventListener('click',()=>{returnFocus=b;dialogIndex=projects.findIndex(p=>p.id===b.dataset.zoom);dialogDevice=device();showDialog();dialog.showModal();q('#dialog-close').focus()})}
q('#dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>returnFocus?.focus());
function step(d){dialogIndex=(dialogIndex+d+projects.length)%projects.length;showDialog()}
q('#dialog-prev').addEventListener('click',()=>step(-1));q('#dialog-next').addEventListener('click',()=>step(1));q('#dialog-mode').addEventListener('click',()=>{dialogDevice=dialogDevice==='mobile'?'desktop':'mobile';showDialog()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}});
for(const e of all('.work-toolbar,.work-meta,.project-tools'))e.hidden=false;render();setView('auto');
const form=q('#brief-form'),goal=q('#goal'),draft=q('#draft'),result=q('#brief-result'),copyStatus=q('#copy-status');
goal.addEventListener('input',()=>{goal.setCustomValidity('');q('#goal-count').textContent=goal.value.length+' / 460'});
form.addEventListener('submit',e=>{e.preventDefault();const text=goal.value.trim();if(text.length<12||text.length>460){goal.setCustomValidity('Descreva a tarefa em 12 a 460 caracteres.');goal.reportValidity();return}const values=[['Projeto',q('#kind').value],['Tarefa a melhorar',text],['Resultado esperado',q('#success').value.trim()],['Onde acontece hoje',q('#where').value],['Prioridade',q('#priority').value]];draft.value=values.filter(x=>x[1]).map(x=>x[0]+': '+x[1]).join('\n\n');copyStatus.textContent='';q('#email-draft').href='mailto:nexus7devstudio@gmail.com?subject=Briefing%20Nexus7&body='+encodeURIComponent(draft.value.toWellFormed?draft.value.toWellFormed():draft.value.replace(/[\uD800-\uDFFF]/g,'\uFFFD'));form.hidden=true;result.hidden=false;q('label[for=draft]').focus()});
q('#edit').addEventListener('click',()=>{result.hidden=true;form.hidden=false;goal.focus()});q('#copy').addEventListener('click',()=>copy(draft.value,copyStatus));
q('#download-draft').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([draft.value],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='nexus7-rascunho.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
const touched=new WeakSet(),opened=new WeakSet();const details=all('.process-details');
for(const d of details){d.querySelector('summary').addEventListener('click',()=>touched.add(d));d.parentElement.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!motion()&&!touched.has(d)&&!opened.has(d)){d.open=true;opened.add(d)}})}
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){io.unobserve(e.target);if(!motion()){e.target.dataset.enter='once';const d=e.target.querySelector('.process-details');if(d&&mobile.matches&&!touched.has(d)&&!opened.has(d)){d.open=true;opened.add(d)}}}}},{threshold:.65});all('.process li,.hero-copy,.work-heading,.project-copy,.contact>div,.team-list').forEach(el=>io.observe(el));addEventListener('pagehide',()=>io.disconnect(),{once:true})}
})();`;
