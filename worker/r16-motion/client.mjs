import {projects} from '../r14-authorial/projects.mjs';
import {stages} from '../r15-commercial/content.mjs';
export const js=';(()=>{"use strict";const projects='+JSON.stringify(projects)+';const stages='+JSON.stringify(stages)+';'+String.raw`
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),root=document.documentElement;
const track=q('#orbit-track'),tiles=all('[data-orbit]'),small=matchMedia('(max-width:760px)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const reduced=()=>root.dataset.motion==='reduce'||matchMedia('(prefers-reduced-motion:reduce)').matches;
let orbitIndex=0,orbitFrame=0,scrollTarget=-1,scrollTimer=0;
function selectOrbit(i,scroll=false){
 i=(i+tiles.length)%tiles.length;orbitIndex=i;
 tiles.forEach((t,j)=>{t.dataset.current=String(j===i);t.dataset.side=j>i?'right':'left';if(j===i)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current')});
 const p=projects[i];q('#orbit-status').textContent='0'+(i+1)+' / 0'+tiles.length+' · '+p.title;q('#orbit-case').href='#trabalho-'+p.id;
 if(scroll&&small.matches){scrollTarget=i;clearTimeout(scrollTimer);track.scrollTo({left:tiles[i].offsetLeft-4,behavior:reduced()?'instant':'smooth'});scrollTimer=setTimeout(()=>{scrollTarget=-1},500)}
}
function orbitStep(delta){selectOrbit(orbitIndex+delta,true)}
q('#orbit-prev').addEventListener('click',()=>orbitStep(-1));q('#orbit-next').addEventListener('click',()=>orbitStep(1));
for(const t of tiles){t.addEventListener('pointerenter',e=>{if(fine.matches&&e.pointerType==='mouse'&&!small.matches)selectOrbit(Number(t.dataset.orbit))});t.addEventListener('focus',()=>selectOrbit(Number(t.dataset.orbit)));t.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();orbitStep(e.key==='ArrowLeft'?-1:1);tiles[orbitIndex].focus({preventScroll:true})}})}
track.addEventListener('scroll',()=>{if(!small.matches||scrollTarget!==-1||orbitFrame)return;orbitFrame=requestAnimationFrame(()=>{orbitFrame=0;const x=track.scrollLeft+4;let best=0;for(let i=1;i<tiles.length;i++)if(Math.abs(tiles[i].offsetLeft-x)<Math.abs(tiles[best].offsetLeft-x))best=i;selectOrbit(best)})},{passive:true});
track.addEventListener('pointerdown',()=>{scrollTarget=-1;clearTimeout(scrollTimer)},{passive:true});
q('.n16-orbit-controls').hidden=false;selectOrbit(0);
// A link to a filtered-out case must still reach its actual content.
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#trabalho-"]');if(!a)return;const id=a.getAttribute('href').slice(1),target=document.getElementById(id);if(target?.hidden)q('#project-reset').click()});
const timeline=q('#timeline-track'),stageRows=Array.from(timeline.children),panel=q('.n16-timeline-intro');
let stageIndex=-1,hoverIndex=-1,frame=0,near=false;
function selectStage(i){
 if(i<0||i>=stages.length||i===stageIndex)return;stageIndex=i;panel.dataset.stage=String(i);
 stageRows.forEach((r,j)=>r.dataset.active=String(j===i));
 q('#timeline-number').textContent='0'+(i+1)+' / 0'+stages.length;q('#timeline-title').textContent=stages[i][0];q('#timeline-desc').textContent=stages[i][1];q('#timeline-delivery').textContent=stages[i][2];
}
function fromScroll(){frame=0;if(!near||hoverIndex>=0)return;const rect=timeline.getBoundingClientRect(),anchor=innerHeight*.52;if(rect.bottom<0||rect.top>innerHeight)return;
 if(small.matches){let best=0;for(let i=1;i<stageRows.length;i++)if(Math.abs(stageRows[i].getBoundingClientRect().top-anchor)<Math.abs(stageRows[best].getBoundingClientRect().top-anchor))best=i;selectStage(best)}
 else{const progress=(anchor-rect.top)/Math.max(1,rect.height);selectStage(Math.min(stages.length-1,Math.max(0,Math.floor(progress*stages.length))))}
}
function queue(){if(near&&!frame)frame=requestAnimationFrame(fromScroll)}
for(const [i,row] of stageRows.entries()){const summary=row.querySelector('summary');summary.addEventListener('focus',()=>selectStage(i));summary.addEventListener('click',()=>selectStage(i));row.addEventListener('pointerenter',e=>{if(fine.matches&&e.pointerType==='mouse'){hoverIndex=i;selectStage(i)}});row.addEventListener('pointerleave',()=>{hoverIndex=-1})}
let io;if('IntersectionObserver'in window){io=new IntersectionObserver(es=>{near=es[0].isIntersecting;if(near)queue()},{rootMargin:'150px 0px'});io.observe(timeline)}else near=true;
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});addEventListener('pagehide',()=>{io?.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(orbitFrame);clearTimeout(scrollTimer)},{once:true});
selectStage(0);root.dataset.r16Ready='true';
})();`;