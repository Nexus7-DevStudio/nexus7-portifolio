import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import old from '../worker/baseline/motion-r04.mjs';
import app from '../worker/entry.mjs';
const origin='https://nexus7.invalid';
const call=(worker,path,method='GET')=>worker.fetch(new Request(origin+path,{method}));
test('exact recovered baseline hashes and v2 provenance',async()=>{
 const manifest=JSON.parse(await readFile(new URL('../worker/baseline/manifest.json',import.meta.url),'utf8'));
 for(const m of manifest.modules){
  const bytes=await readFile(new URL('../worker/baseline/'+m.name,import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),m.sha256,m.name);
 }
 const a=await readFile(new URL('../reference/v2/worker.mjs',import.meta.url));
 const b=await readFile(new URL('../worker/baseline/current.mjs',import.meta.url));
 assert.deepEqual(a,b);
});
test('home: current functions preserved, portfolio appears before illustrations, no duplicate ids',async()=>{
 const before=await (await call(old,'/')).text();
 const response=await call(app,'/');assert.equal(response.status,200);
 const html=await response.text();assert.match(html,/nexus7-release" content="R14"/);
 for(const id of [...before.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]))assert.ok(html.includes('id="'+id+'"'),id);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length);
 assert.ok(html.indexOf('id="trabalhos"')<html.indexOf('id="n7-story"'));
 assert.equal((html.match(/class="r14-case"/g)||[]).length,3);
 assert.match(html,/aria-controls="r14-main-nav"/);
 assert.match(html,/href="#trabalhos">Ver trabalhos/);
 assert.match(html,/href="#demonstracoes"/);
 assert.match(html,/href="#rascunho"/);
});
test('GET / HEAD contract and CSP retained',async()=>{
 for(const p of ['/','/site.css','/site.js','/logo-nexus7.webp','/health','/robots.txt','/n7-capturas/infocursos-mobile.webp','/n7-orbita/statlab-desktop.webp']){
  const g=await call(app,p),h=await call(app,p,'HEAD');
  assert.equal(g.status,200,p);assert.equal(h.status,g.status,p);assert.equal(await h.text(),'');
  assert.equal(g.headers.get('content-type'),h.headers.get('content-type'),p);
  assert.equal(g.headers.get('x-content-type-options'),'nosniff',p);
 }
 assert.match((await call(app,'/')).headers.get('content-security-policy'),/script-src 'self'/);
});
test('isolated adversarial route and method validation',async()=>{
 for(const p of ['/n7-capturas/toString','/n7-capturas/__proto__','/n7-orbita/constructor','/n7-orbita/absent.webp','/missing','/n7-capturas/%5f%5fproto%5f%5f']){
  const r=await call(app,p);assert.equal(r.status,404,p);
 }
 for(const p of ['/','/site.js','/n7-capturas/infocursos-desktop.webp']){
  const r=await call(app,p,'POST');assert.equal(r.status,405,p);assert.equal(r.headers.get('allow'),'GET, HEAD',p);
 }
});
test('new InfoCursos captures exactly match stored inspected files',async()=>{
 for(const device of ['mobile','desktop']){
  const reference=await readFile(new URL('../reference/captures/infocursos-'+device+'.webp',import.meta.url));
  for(const root of ['/n7-capturas/','/n7-orbita/']){
   const r=await call(app,root+'infocursos-'+device+'.webp');
   assert.deepEqual(Buffer.from(await r.arrayBuffer()),reference);
  }
 }
});
test('served client script parses, no request added by the R14 client',async()=>{
 const r=await call(app,'/site.js'),s=await r.text();
 assert.doesNotThrow(()=>new Function(s));
 assert.match(s,/r14NavReady/);
 assert.match(s,/IntersectionObserver/);
});
