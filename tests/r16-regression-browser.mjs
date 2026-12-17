import {createServer} from 'node:http';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import app from '../worker/r16-motion/entry.mjs';
const server=createServer(async(req,res)=>{try{const response=await app.fetch(new Request(new URL(req.url,'http://127.0.0.1'),{method:req.method}));res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))}catch(e){res.writeHead(500);res.end(String(e))}});
server.listen(0,'127.0.0.1');await once(server,'listening');const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch();const errors=[];
function observe(p){p.on('pageerror',e=>errors.push(String(e)))}
async function visible(l){await l.waitFor({state:'visible',timeout:10000})}
async function geometry(p,w,h){await p.setViewportSize({width:w,height:h});await p.goto(origin,{waitUntil:'networkidle'});await visible(p.locator('h1'));const z=await p.evaluate(()=>({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth,broken:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)}));assert.ok(z.s<=z.w+1,'overflow '+w+' '+JSON.stringify(z));assert.deepEqual(z.broken,[]);console.log('geometry',w,z.s,z.w)}
const count=p=>p.locator('#project-grid article:not([hidden])').count();
try{
const ctx=await browser.newContext({permissions:['clipboard-read','clipboard-write'],acceptDownloads:true});const p=await ctx.newPage();observe(p);
await geometry(p,1440,900);
assert.equal(await p.locator('html').getAttribute('data-r16-ready'),'true');
await p.waitForFunction(()=>[...document.querySelectorAll('.n16-orbit-media img')].every(i=>i.complete&&i.naturalWidth>0));
await p.locator('#orbit-next').click();assert.match(await p.locator('#orbit-status').textContent(),/StatLab/);
await p.locator('#orbit-prev').click();assert.match(await p.locator('#orbit-status').textContent(),/InfoCursos/);
await p.locator('[data-orbit="2"]').hover();assert.match(await p.locator('#orbit-status').textContent(),/Granja/);
await p.locator('[data-orbit="2"]').focus();await p.keyboard.press('ArrowLeft');assert.match(await p.locator('#orbit-status').textContent(),/StatLab/);
await p.locator('.n7-timeline li').nth(1).hover();assert.match(await p.locator('#timeline-title').textContent(),/Escopo/);
await p.locator('.n7-timeline li').nth(3).locator('summary').focus();assert.match(await p.locator('#timeline-title').textContent(),/Entrega/);

await p.locator('#servicos [data-brief-kind="Site ou portal"]').click();assert.equal(await p.locator('#kind').inputValue(),'Site ou portal');
await p.locator('.n7-stage summary').nth(2).click();assert.equal(await p.locator('.n7-stage').nth(2).getAttribute('open'),'');assert.equal(await p.locator('.n7-stage[open]').count(),1);
await p.locator('#faq summary').first().click();await visible(p.locator('#faq details').first().locator('p'));

assert.equal(await p.locator('meta[name=nexus7-release]').getAttribute('content'),'R16-MOTION');
assert.equal(await p.locator('#demonstracoes,#n7-story').count(),0);
assert.equal(await count(p),3);
await p.locator('[data-flow="1"]').click();assert.equal(await p.locator('[data-flow="1"]').getAttribute('aria-pressed'),'true');assert.match(await p.locator('#flow-caption').textContent(),/regras/);
await p.locator('#trabalho-infocursos .case summary').click();await visible(p.locator('#trabalho-infocursos .case dl'));
await p.locator('#filters summary').click();await p.locator('#project-search').fill('statlab');assert.equal(await count(p),1);await visible(p.locator('#trabalho-statlab'));
await p.locator('#project-search').fill('statlab');
await p.locator('[data-orbit="0"]').click();assert.equal(await count(p),3);assert.equal(new URL(p.url()).hash,'#trabalho-infocursos');
await p.locator('#project-search').fill('inexistente-teste');assert.equal(await count(p),0);await visible(p.locator('#project-empty'));
await p.locator('#project-reset').click();assert.equal(await count(p),3);
await p.locator('#project-owner').selectOption('joao');assert.equal(await count(p),2);
await p.locator('#project-reset').click();
await p.locator('#project-sort').selectOption('name');assert.equal(await p.locator('#project-grid article').first().getAttribute('id'),'trabalho-granja');await p.locator('#project-reset').click();
await p.locator('[data-view="mobile"]').click();assert.match(await p.locator('#trabalho-infocursos img').getAttribute('src'),/-mobile.webp$/);await p.locator('[data-view="auto"]').click();
await p.locator('[data-zoom="infocursos"]').click();await visible(p.locator('#project-dialog'));await p.waitForFunction(()=>{const i=document.querySelector('#dialog-image');return i.complete&&i.naturalWidth>0});
await p.locator('#dialog-mode').click();assert.match(await p.locator('#dialog-image').getAttribute('src'),/-mobile.webp$/);
await p.keyboard.press('ArrowRight');assert.equal(await p.locator('#dialog-title').textContent(),'StatLab');
await p.keyboard.press('Escape');await p.locator('#project-dialog').waitFor({state:'hidden'});assert.equal(await p.evaluate(()=>document.activeElement.dataset.zoom),'infocursos');
await p.locator('[data-compare="infocursos"]').check();await p.locator('[data-compare="granja"]').check();await visible(p.locator('#comparison'));assert.match(await p.locator('#compare-items').textContent(),/InfoCursos/);assert.match(await p.locator('#compare-items').textContent(),/Granja/);await p.locator('#clear-compare').click();await p.locator('#comparison').waitFor({state:'hidden'});
await p.locator('[data-copy="infocursos"]').click();assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),'https://nevez06.github.io/infocursos/');
await p.locator('#copy-selection').click();assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/StatLab/);
assert.match(await p.locator('#contato a.primary').getAttribute('href'),/^mailto:nexus7devstudio@gmail.com/);
await p.locator('#kind').selectOption('Site ou portal');await p.locator('#goal').fill('Organizar projeto sintético e validar o fluxo.');await p.locator('#success').fill('Resultado sintético');await p.locator('#where').selectOption('Planilha');await p.locator('#priority').selectOption('Tempo');await p.locator('#brief-form button[type=submit]').click();await visible(p.locator('#brief-result'));assert.match(await p.locator('#draft').inputValue(),/Resultado sintético/);assert.match(await p.locator('#email-draft').getAttribute('href'),/^mailto:nexus7devstudio@gmail.com/);
const d=p.waitForEvent('download');await p.locator('#download-draft').click();assert.equal((await d).suggestedFilename(),'nexus7-rascunho.txt');await p.locator('#edit').click();await visible(p.locator('#brief-form'));
await p.locator('#motion-toggle').click();assert.equal(await p.locator('html').getAttribute('data-motion'),'reduce');await p.locator('#motion-toggle').click();
console.log('nominal flow passed: real projects, search, filters, sort, view, gallery, compare, clipboard, draft, download, mailto inspection');
for(const w of [320,360,390,768,1024])await geometry(p,w,w<=390?844:900);
await geometry(p,390,844);
await p.locator('#orbit-next').click();assert.match(await p.locator('#orbit-status').textContent(),/StatLab/);
await p.waitForTimeout(650);assert.ok(await p.locator('#orbit-track').evaluate(e=>e.scrollLeft>0));
await p.locator('.n7-timeline li').nth(3).scrollIntoViewIfNeeded();await p.waitForTimeout(150);assert.ok(await p.locator('.n7-timeline li[data-active=true]').count()===1);
await visible(p.locator('#nav-toggle'));assert.equal(await p.locator('#nav-toggle').getAttribute('aria-expanded'),'false');await p.locator('#nav-toggle').click();await visible(p.locator('#primary-nav'));await p.keyboard.press('Escape');assert.equal(await p.locator('#nav-toggle').getAttribute('aria-expanded'),'false');await p.locator('#nav-toggle').click();await p.locator('#primary-nav a[href="#trabalhos"]').click();assert.equal(new URL(p.url()).hash,'#trabalhos');assert.equal(await p.locator('#nav-toggle').getAttribute('aria-expanded'),'false');
const w=await p.locator('#trabalho-infocursos img').evaluate(i=>({width:i.getBoundingClientRect().width,viewport:document.documentElement.clientWidth}));assert.ok(Math.abs(w.width-w.viewport)<=2,JSON.stringify(w));
await p.locator('#kind').selectOption('Site ou portal');await p.locator('#goal').fill('abc');await p.locator('#brief-form button[type=submit]').click();assert.equal(await p.locator('#brief-result').isVisible(),false);
await p.locator('#goal').fill('                    ');await p.locator('#brief-form button[type=submit]').click();assert.equal(await p.locator('#brief-result').isVisible(),false);
await p.locator('#goal').fill('Fixture sintética <img src=x onerror="document.body.dataset.testMarker=1"> &bcc=invalid@example.invalid');await p.locator('#brief-form button[type=submit]').click();await visible(p.locator('#brief-result'));assert.equal(await p.locator('body').getAttribute('data-test-marker'),null);assert.match(await p.locator('#draft').inputValue(),/<img src=x/);const mail=await p.locator('#email-draft').getAttribute('href');assert.ok(mail.includes('%26bcc%3D'));assert.ok(!mail.includes('&bcc='));await p.locator('#edit').click();
assert.equal(await p.evaluate(()=>document.cookie),'');assert.equal(await p.evaluate(()=>sessionStorage.length),0);
await ctx.close();
const clean=await browser.newContext({reducedMotion:'reduce',viewport:{width:390,height:844}});const r=await clean.newPage();observe(r);await r.goto(origin+'/#trabalhos',{waitUntil:'networkidle'});assert.equal(await r.locator('html').getAttribute('data-motion'),'reduce');assert.equal(await r.locator('[data-enter=once]').count(),0);await r.locator('#filters summary').click();await r.locator('#project-search').fill('granja');assert.equal(await count(r),1);await r.locator('[data-zoom="granja"]').click();await visible(r.locator('#project-dialog'));await r.keyboard.press('Escape');await clean.close();
const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const s=await nojs.newPage();await s.goto(origin);await visible(s.locator('#primary-nav'));await visible(s.locator('[data-orbit="0"]'));await s.locator('.n7-stage summary').nth(2).click();await visible(s.locator('.n7-stage').nth(2).locator('.n7-stage-body'));await visible(s.locator('#trabalho-infocursos'));await s.locator('#trabalho-infocursos .case summary').click();await visible(s.locator('#trabalho-infocursos .case dl'));await visible(s.locator('#contato a.primary'));await nojs.close();
assert.deepEqual(errors,[]);console.log('adversarial and clean-context regression passed; no page errors');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
