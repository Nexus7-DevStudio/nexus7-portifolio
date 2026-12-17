import original from './original/worker.mjs';
import {buildHTML} from './markup.mjs';
import {css} from './style.mjs';
import {js} from './client.mjs';
import {assets} from './media.mjs';
const routes=new Set(['/','/site.css','/site.js']);
const headers={'Content-Type':'image/webp','Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow, noarchive'};
function error(status,method){return new Response(method==='HEAD'?null:status===405?'Método não permitido.':'Página não encontrada.',{status,headers:{...headers,'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store',...(status===405?{Allow:'GET, HEAD'}:{})}})}
export default {async fetch(req,env,ctx){
 const path=new URL(req.url).pathname;
 if(path.startsWith('/n7-capturas/')||path.startsWith('/n7-orbita/')){
  if(!['GET','HEAD'].includes(req.method))return error(405,req.method);
  const m=/^\/(?:n7-capturas|n7-orbita)\/([a-z0-9-]+\.webp)$/.exec(path);
  if(!m||!Object.hasOwn(assets,m[1]))return error(404,req.method);
  return new Response(req.method==='HEAD'?null:Uint8Array.from(atob(assets[m[1]]),c=>c.charCodeAt(0)),{headers});
 }
 if(!routes.has(path)||!['GET','HEAD'].includes(req.method))return original.fetch(req,env,ctx);
 const response=await original.fetch(new Request(req,{method:'GET'}),env,ctx);if(response.status!==200)return response;
 const h=new Headers(response.headers);for(const key of ['Content-Length','ETag','Last-Modified','Content-Encoding'])h.delete(key);
 const content=path==='/'?buildHTML(await response.text()):path==='/site.css'?(await response.text())+'\n'+css:js;
 return new Response(req.method==='HEAD'?null:content,{status:response.status,headers:h});
}};
