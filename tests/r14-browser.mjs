import {createServer} from 'node:http';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import app from '../worker/entry.mjs';
import old from '../worker/baseline/motion-r04.mjs';

const server=createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1');
  const prior=url.searchParams.get('baseline')==='1';
  const worker=prior?old:app;
  const response=await worker.fetch(new Request(url,{method:req.method}));
  res.writeHead(response.status,Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
 }catch(e){res.writeHead(500,{'content-type':'text/plain'});res.end(String(e))}
});
server.listen(0,'127.0.0.1');await once(server,'listening');
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
const errors=[];
const attach=page=>page.on('pageerror',e=>errors.push(String(e)));
const count=page=>page.locator('#trabalhos .n7-proof-card:not([hidden])').count();
async function visible(locator){await locator.waitFor({state:'visible',timeout:10000})}
async function checkViewport(page,width,height){
 await page.setViewportSize({width,height});
 await page.goto(origin,{waitUntil:'networkidle'});
 await visible(page.locator('h1'));
 const result=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,heading:document.querySelector('h1').textContent.trim(),links:[...document.querySelectorAll('nav a[href^="#"]')].every(a=>!!document.getElementById(a.hash.slice(1)))}));
 assert.ok(result.scroll<=result.width+1,'horizontal overflow at '+width+' '+JSON.stringify(result));
 assert.ok(result.links,'broken nav anchor');
 assert.match(result.heading,/Rotina complexa/);
 console.log('geometry',width,result.scroll,result.width);
}
try{
 const ctx=await browser.newContext({permissions:['clipboard-read','clipboard-write'],acceptDownloads:true});
 const page=await ctx.newPage();attach(page);
 // Nominal portfolio, gallery, compare, and demonstration/draft.
 await checkViewport(page,1440,900);
 assert.equal(await count(page),3);
 const details=page.locator('#trabalho-infocursos .r14-case');
 await details.locator('summary').click();await visible(details.locator('dl'));
 assert.match(await details.textContent(),/Capturas da página pública/);
 await details.locator('summary').click();
 await page.locator('#n7-find').fill('StatLab');assert.equal(await count(page),1);
 assert.equal(await page.locator('#trabalho-statlab').isVisible(),true);
 await page.locator('#n7-find').fill('nenhum-projeto-sintetico');await visible(page.locator('#n7-proof-empty'));
 assert.equal(await count(page),0);
 await page.locator('#n7-proof-reset').click();assert.equal(await count(page),3);
 await page.locator('#trabalho-infocursos [data-zoom]').click();
 const dialog=page.locator('#n7-image-dialog');await visible(dialog);
 await page.waitForFunction(()=>{const i=document.querySelector('#n7-image-dialog img');return i.complete&&i.naturalWidth>0});
 const first=await dialog.locator('img').getAttribute('src');
 await page.locator('#n7-image-device').click();
 assert.notEqual(await dialog.locator('img').getAttribute('src'),first);
 await page.locator('#n7-image-next').click();
 assert.match(await page.locator('#n7-image-title').textContent(),/StatLab|Granja/);
 await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
 assert.equal(await page.evaluate(()=>document.activeElement.hasAttribute('data-zoom')),true);
 await page.locator('#trabalho-infocursos .n7-proof-select').click();
 await visible(page.locator('#n7-proof-compare'));
 assert.match(await page.locator('#n7-proof-compare').textContent(),/InfoCursos/);
 await page.locator('#n7-clear-compare').click();await page.locator('#n7-proof-compare').waitFor({state:'hidden'});
 await page.locator('#tab-gestao').click();
 await page.locator('#advance').click();
 assert.match(await page.locator('#step-number').textContent(),/02/);
 await page.locator('#n7-previous').click();
 assert.match(await page.locator('#step-number').textContent(),/01/);
 await page.locator('#tab-gestao').focus();await page.keyboard.press('ArrowRight');
 assert.equal(await page.locator('#tab-web').getAttribute('aria-selected'),'true');
 await page.locator('#n7-checklist summary').click();await page.locator('#n7-check-items label').first().click();
 assert.match(await page.locator('#n7-check-score').textContent(),/1 de 3/);
 await page.locator('#n7-exception summary').click();await page.locator('#n7-example-error').click();
 assert.ok((await page.locator('#n7-exception-result').textContent()).trim());
 await page.locator('#n7-transfer').click();assert.equal(await page.locator('#kind').inputValue(),'Site ou portal');
 await page.locator('#goal').fill('Organizar o fluxo de um projeto sintético para homologação.');
 await page.locator('#brief-form button[type=submit]').click();await visible(page.locator('#brief-result'));
 assert.match(await page.locator('#draft').inputValue(),/projeto sintético/);
 const download=page.waitForEvent('download');await page.locator('#n7-download').click();assert.equal((await download).suggestedFilename(),'nexus7-rascunho.txt');
 await page.locator('#edit').click();await visible(page.locator('#brief-form'));
 await page.locator('#n7-motion').click();assert.equal(await page.locator('html').getAttribute('data-n7-still'),'true');
 console.log('nominal flows: search, empty, reset, case, gallery, compare, demo keyboard, checklist, exception, draft, download, motion');
 // Adversarial layout and real responsive navigation.
 for(const width of [320,360,390,768,1024])await checkViewport(page,width,width<500?800:900);
 await checkViewport(page,390,800);
 const toggle=page.locator('#r14-nav-toggle');await visible(toggle);
 assert.equal(await toggle.getAttribute('aria-expanded'),'false');
 await toggle.click();await visible(page.locator('#r14-main-nav'));
 await page.keyboard.press('Escape');assert.equal(await toggle.getAttribute('aria-expanded'),'false');
 await toggle.click();await page.locator('#r14-main-nav a[href="#trabalhos"]').click();
 assert.equal(await toggle.getAttribute('aria-expanded'),'false');
 assert.equal(new URL(page.url()).hash,'#trabalhos');
 // Native validation: whitespace or too short may not create result.
 await page.locator('#kind').selectOption('Site ou portal');
 await page.locator('#goal').fill('abc');
 await page.locator('#brief-form button[type=submit]').click();
 assert.equal(await page.locator('#brief-result').isVisible(),false);
 await ctx.close();
 // Regression in a clean browser context and reduced motion.
 const fresh=await browser.newContext({reducedMotion:'reduce',viewport:{width:390,height:800}}),replay=await fresh.newPage();attach(replay);
 await replay.goto(origin+'/#demo-integracoes-2',{waitUntil:'networkidle'});
 assert.equal(await replay.locator('#tab-integracoes').getAttribute('aria-selected'),'true');
 assert.match(await replay.locator('#step-number').textContent(),/02/);
 assert.equal(await replay.locator('html').getAttribute('data-n7-still'),'true');
 assert.equal(await replay.locator('[data-r14-enter]').count(),0);
 await replay.locator('#n7-find').fill('Granja');assert.equal(await count(replay),1);
 await replay.locator('#trabalho-granja [data-zoom]').click();await visible(replay.locator('#n7-image-dialog'));
 await replay.keyboard.press('Escape');
 await fresh.close();
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:800}}),staticPage=await nojs.newPage();
 await staticPage.goto(origin);
 await visible(staticPage.locator('#r14-main-nav'));await staticPage.locator('#trabalho-infocursos .r14-case summary').click();
 await visible(staticPage.locator('#trabalho-infocursos .r14-case dl'));
 await nojs.close();
 assert.deepEqual(errors,[]);
 console.log('adversarial and clean-context regression completed; no page errors');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
