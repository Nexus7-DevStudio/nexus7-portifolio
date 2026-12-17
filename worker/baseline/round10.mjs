export function enhanceHTML(source){
 let out=source;
 const once=(from,to)=>{if(out.split(from).length!==2)throw Error('unexpected blue baseline: '+from);out=out.replace(from,to)};
 const button=(id,label,classes='secondary')=>'<button type="button" class="'+classes+'" id="'+id+'">'+label+'</button>';
 once('id="advance">Próxima etapa','id="advance">Próxima etapa');
 const a=out.indexOf('</button>',out.indexOf('id="advance"'))+'</button>'.length;
 if(a<20)throw Error('missing demo action');
 out=out.slice(0,a)+'<div class="n7-demo-tools">'+button('n7-previous','Voltar uma etapa','continue')+button('n7-share','Copiar link desta etapa','continue')+button('n7-transfer','Usar no rascunho','continue')+'</div><p class="n7-demo-status" id="n7-demo-status" role="status"></p>'+out.slice(a);
 const evidence=[
 ['Quem usa, que informação entra e onde a tarefa costuma travar?','Mapa curto da tarefa: quem começa, o que precisa chegar e onde a rotina trava.'],
 ['Mostramos como a primeira versão funcionaria antes de ampliar o escopo.','Fluxo de uma primeira versão: ponto de partida, decisão e resultado que dá pra conferir.'],
 ['Conferimos o caminho principal e o que acontece quando algo dá errado.','Checklist de teste do caminho principal e uma situação de erro para revisar junto.']
 ];
 evidence.forEach(([from,to])=>once('<p>'+from+'</p>','<p>'+from+'</p><details class="n7-output"><summary>O que você recebe</summary><p>'+to+'</p></details>'));
 once('</select><label for="goal">','</select><p id="n7-kind-guide" class="n7-kind-guide" aria-live="polite">Escolha o tipo pra ver uma dica de preenchimento.</p><label for="goal">');
 once('id="kind" required','id="kind" required aria-describedby="n7-kind-guide"');
 once('<button class="primary" type="submit">Montar rascunho','<label for="n7-proof">Como saber que funcionou? <small>(opcional)</small></label><input type="text" id="n7-proof" maxlength="140" placeholder="Ex.: achar o código sem procurar nas mensagens."><button class="primary" type="submit">Montar rascunho');
 once('id="edit" type="button">Editar</button>','id="edit" type="button">Editar</button><a id="n7-download" class="secondary" href="#" download="nexus7-rascunho.txt">Baixar TXT</a>');
 once('<footer><div class="wrap footer-personal">','<footer><div class="wrap n7-footer-tools"><a href="#inicio">Voltar ao topo</a>'+button('n7-motion','Reduzir movimento')+'</div><div class="wrap footer-personal">');
 return out;
}
export const css=String.raw`
/* R-00: garantir quebra real, não ocultar overflow. */
.hero{grid-template-columns:repeat(auto-fit,minmax(min(100%,17em),1fr))}.brief{grid-template-columns:repeat(auto-fit,minmax(min(100%,14em),1fr))}
:where(.header-inner,.footer-inner,.footer-personal,.hero,.brief,.section-intro,.tablist,.demo-flow,.what .wrap,.hero-visual figcaption,.demo-head,.form-note,.actions)>*{min-inline-size:0;max-inline-size:100%}
:where(.header-inner,.footer-inner,.footer-personal,.header-inner nav,.tablist,.what .wrap,.hero-visual figcaption,.demo-head,.form-note){flex-wrap:wrap}
:where(h1,h2,h3,p,button,a,label,summary,.demo-head span,.hero-visual figcaption span,.what span){overflow-wrap:anywhere}
:where(.primary,.secondary,.continue){max-inline-size:100%;min-inline-size:0;white-space:normal}
:where(.primary,.secondary,.continue) svg{flex:none}.footer-personal .secondary{white-space:normal}
.tablist button,.demo-flow button{white-space:normal;overflow-wrap:anywhere;min-width:0}
.demo-flow button{display:flex;gap:.3em;align-items:center}.demo-flow button>span{flex:none;margin:0}.demo-flow button>strong{min-width:0;overflow-wrap:anywhere}
.demo-flow{grid-template-columns:repeat(auto-fit,minmax(min(100%,8em),1fr))}
.brief-tool :is(input,textarea,select){max-inline-size:100%;min-inline-size:0}.form-note small{min-width:0;overflow-wrap:anywhere}
.hero .overline span{flex:none}
@media(max-width:750px){.hero,.brief{grid-template-columns:minmax(0,1fr)}}
@media(max-width:430px){.hero h1{font-size:clamp(2.25rem,11vw,3.68rem)}.header-inner nav{justify-content:flex-start}.tablist button{flex:1 1 7em}}
/* Rodada visual: pequenas peças na identidade azul existente. */
.header-inner nav a[aria-current="location"]{text-underline-offset:.32em;text-decoration:underline;text-decoration-thickness:2px}
.n7-demo-tools,.n7-footer-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.n7-demo-tools{margin:9px 0 0}.n7-demo-tools :is(button,a){min-height:44px}
.n7-demo-tools button:disabled{opacity:.62;cursor:default}.n7-demo-status{color:#d8e9ff;font-size:.82rem;margin:9px 0 0}.n7-demo-status:empty{margin:0}
.n7-output{margin:.64em 0 0;border-top:1px solid var(--line)}.n7-output summary{display:list-item;min-height:44px;align-content:center;cursor:pointer;font-weight:680;color:#274a79}.n7-output[open] p{border-left:2px solid #6993c8;margin-bottom:.5em;padding-inline-start:.6em}
.n7-kind-guide{color:#344e71;font-size:.82rem;margin:-.35em 0 .9em}.brief-tool label small{font-weight:540}
.brief-tool #n7-proof{background:#f8fafe;border:1px solid #7b96bb;border-radius:6px;padding:9px 10px;width:100%;min-height:44px;margin:0 0 12px;font:inherit;color:inherit}
.brief-tool #n7-proof:focus-visible{outline:3px solid #245dac;outline-offset:3px}.n7-footer-tools{justify-content:space-between;margin-bottom:.5em}.n7-footer-tools a{min-height:44px;display:inline-flex;align-items:center;color:#274a79;text-underline-offset:.25em}
#n7-motion[aria-pressed=true]{background:#d4e6fc}
html[data-n7-still=true],html[data-n7-still=true] *,html[data-n7-still=true] *::before,html[data-n7-still=true] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
`;
export const js=String.raw`
;(()=>{
 const q=(x)=>document.querySelector(x), qa=(x)=>[...document.querySelectorAll(x)];
 const tabs=qa('[data-example]'), steps=qa('[data-step]'), previous=q('#n7-previous'), kind=q('#kind'),form=q('#brief-form'),result=q('#brief-result'), draft=q('#draft'),goal=q('#goal'),status=q('#n7-demo-status'), share=q('#n7-share');
 const data=[['gestao','Sistema de gestão','Diga quem pega o pedido e em qual etapa ele costuma parar.'],['web','Site ou portal','Diga o que a pessoa precisa encontrar e o que deve conseguir fazer.'],['integracoes','Integração','Diga de onde o dado vem e em qual ferramenta precisa aparecer.']];
 const pair=()=>[Math.max(0,tabs.findIndex(x=>x.getAttribute('aria-selected')==='true')),Math.max(0,steps.findIndex(x=>x.getAttribute('aria-pressed')==='true'))];
 const follow=()=>{previous.disabled=pair()[1]===0;status.textContent='';};
 const m=new MutationObserver(follow);[...tabs,...steps].forEach(x=>m.observe(x,{attributes:true,attributeFilter:['aria-pressed','aria-selected']}));follow();
 previous.onclick=()=>{const step=pair()[1];if(step>0){steps[step-1].click();if(step===1)steps[0].focus();}};
 const motion=q('#n7-motion'), rm=matchMedia('(prefers-reduced-motion: reduce)');let quiet=false;
 function updateMotion(){const off=quiet||rm.matches;motion.setAttribute('aria-pressed',String(off));motion.disabled=rm.matches;motion.textContent=rm.matches?'Movimento reduzido pelo sistema':off?'Reativar movimento':'Reduzir movimento';document.documentElement.dataset.n7Still=String(off);}
 motion.onclick=()=>{quiet=!quiet;updateMotion();};rm.addEventListener?.('change',updateMotion);updateMotion();
 const href=new URL(location.href);share.hidden=href.protocol!=='https:'||href.pathname!=='/'||window.top!==window;
 share.onclick=async()=>{const [t,s]=pair(),url=new URL('/#demo-'+data[t][0]+'-'+(s+1),href.origin).href;try{await navigator.clipboard.writeText(url);status.textContent='Link desta etapa copiado.';}catch{status.textContent='Link desta etapa: '+url;}};
 function direct(){const match=/^#demo-(gestao|web|integracoes)-([1-3])$/.exec(location.hash);if(!match)return;tabs[data.findIndex(x=>x[0]===match[1])].click();steps[Number(match[2])-1].click();q('#demonstracoes').scrollIntoView({behavior:'instant'});}
 direct();addEventListener('hashchange',direct);
 const sectionLinks=qa('.header-inner nav a[href^="#"]').map(link=>[link,q(link.getAttribute('href'))]).filter(x=>x[1]);
 let ticking=false;function chapter(){ticking=false;const current=[...sectionLinks].reverse().find(([,e])=>e.getBoundingClientRect().top<Math.min(200,innerHeight*.34))?.[0];sectionLinks.forEach(([link])=>{if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}
 const onScroll=()=>{if(!ticking){ticking=true;requestAnimationFrame(chapter);}};addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);chapter();
 q('#n7-transfer').onclick=()=>{if(form.hidden)q('#edit').click();kind.value=data[pair()[0]][1];kind.dispatchEvent(new Event('change',{bubbles:true}));q('#rascunho').scrollIntoView({behavior:'instant'});kind.focus({preventScroll:true});};
 const guide=q('#n7-kind-guide');kind.addEventListener('change',()=>{guide.textContent=data.find(x=>x[1]===kind.value)?.[2]||(kind.value?'Descreva a tarefa que dá mais trabalho hoje, mesmo sem saber o tipo de projeto.':'Escolha o tipo pra ver uma dica de preenchimento.');});
 const proof=q('#n7-proof');form.addEventListener('submit',()=>{if(!result.hidden&&proof.value.trim())draft.value+='\n\nSinal de que funcionou: '+proof.value.trim();});
 const download=q('#n7-download');let draftURL='';download.onclick=()=>{if(draftURL)URL.revokeObjectURL(draftURL);draftURL=URL.createObjectURL(new Blob([draft.value],{type:'text/plain; charset=utf-8'}));download.href=draftURL;};addEventListener('pagehide',()=>{if(draftURL)URL.revokeObjectURL(draftURL);});
})();
`;
