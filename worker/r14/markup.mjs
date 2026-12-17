import {cases,caseDetails} from './cases.mjs';

function replaceOnce(s,anchor,value){
 const first=s.indexOf(anchor);
 if(first<0||s.indexOf(anchor,first+anchor.length)>=0)throw new Error('R14 anchor: '+anchor);
 return s.slice(0,first)+value+s.slice(first+anchor.length);
}
function sectionBounds(s,id){
 const index=s.indexOf('id="'+id+'"');
 if(index<0)throw new Error('R14 missing section '+id);
 const start=s.lastIndexOf('<section',index),end=s.indexOf('</section>',index);
 if(start<0||end<0)throw new Error('R14 invalid section '+id);
 return [start,end+10];
}
export function editorialHTML(source){
 let s=source;
 s=replaceOnce(s,'<meta name="nexus7-release" content="R04">','<meta name="nexus7-release" content="R14">');
 s=replaceOnce(s,'<body>','<body data-r14="true">');
 // V2's single-page structure remains the source of truth. Place verified work before examples.
 const [start,end]=sectionBounds(s,'trabalhos');
 const proof=s.slice(start,end);
 s=s.slice(0,start)+s.slice(end);
 const [insert]=sectionBounds(s,'n7-story');
 s=s.slice(0,insert)+proof+s.slice(insert);
 // Decorative index follows actual section order.
 let index=0;
 s=s.replace(/(<span class="n7-index" aria-hidden="true">)\d{2} \/ 08(<\/span>)/g,(_,a,b)=>a+String(++index).padStart(2,'0')+' / 08'+b);
 if(index!==8)throw new Error('R14 section index mismatch');
 s=replaceOnce(s,'<nav aria-label="Menu principal">','<button type="button" id="r14-nav-toggle" class="r14-nav-toggle" aria-controls="r14-main-nav" aria-expanded="false" hidden><span>Menu</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><nav id="r14-main-nav" aria-label="Menu principal">');
 s=replaceOnce(s,'<a class="primary" href="#demonstracoes">','<a class="primary" href="#trabalhos">Ver trabalhos <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a><a class="secondary r14-example-link" href="#demonstracoes">');
 s=replaceOnce(s,'O trabalho por trás da equipe.','Projetos em que colocamos o software para funcionar.');
 s=replaceOnce(s,'Projetos de Cristiano e João, com capturas das páginas originais.','Explore os trabalhos públicos dos membros da Nexus7, examine as telas originais e conheça o contexto de cada projeto.');
 // Keep all previous search, sorting, compare, gallery and direct-link controls.
 for(const id of Object.keys(cases)){
   const at=s.indexOf('id="trabalho-'+id+'"');
   if(at<0)throw new Error('R14 missing project '+id);
   const end=s.indexOf('</article>',at);
   const target=s.indexOf('<div class="n7-proof-footer">',at);
   if(target<0||target>end)throw new Error('R14 missing case anchor '+id);
   s=s.slice(0,target)+caseDetails(id)+s.slice(target);
 }
 s=s.replaceAll('Capa do InfoCursos, com destaque para explorar cursos de TI','InfoCursos: formação em tecnologia, trilhas de estudo e acesso à área do aluno');
 // Carousel remains a real gallery, below the filterable work list.
 const orbitStart=s.indexOf('<div class="n7-orbit-wrap" id="n7-orbit-projects"');
 const orbitEnd=s.indexOf('<div class="n7-proof-tools">',orbitStart);
 if(orbitStart<0||orbitEnd<0)throw new Error('R14 missing gallery');
 const orbit=s.slice(orbitStart,orbitEnd);
 s=s.slice(0,orbitStart)+s.slice(orbitEnd);
 const galleryAt=s.indexOf('<details id="n7-proof-compare"');
 if(galleryAt<0)throw new Error('R14 missing comparison');
 s=s.slice(0,galleryAt)+orbit+s.slice(galleryAt);
 return s;
}
