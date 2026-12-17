import baseline from './baseline/motion-r04.mjs';
import {assets as priorImages} from './baseline/images.mjs';
import {orbitImages as priorOrbit} from './baseline/orbit-images.mjs';
import {updatedMedia} from './r14/media.mjs';
import {editorialHTML} from './r14/markup.mjs';
import {editorialCSS} from './r14/style.mjs';
import {editorialJS} from './r14/client.mjs';

const textRoutes=new Set(['/','/site.css','/site.js']);
const methods=new Set(['GET','HEAD']);
const responses=new Map();
const assetHeaders={'Content-Type':'image/webp','Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow, noarchive'};
function failure(status,head,extra={}){
 return new Response(head?null:status===405?'Método não permitido.':'Página não encontrada.',{status,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',...extra}});
}
function assetsResponse(path,method){
 const match=/^\/(n7-capturas|n7-orbita)\/([a-z0-9-]+\.webp)$/.exec(path);
 if(!methods.has(method))return failure(405,false,{Allow:'GET, HEAD'});
 if(!match)return failure(404,method==='HEAD');
 const source=match[1]==='n7-capturas'?priorImages:priorOrbit;
 const name=match[2];
 if(!Object.hasOwn(source,name))return failure(404,method==='HEAD');
 const base64=Object.hasOwn(updatedMedia,name)?updatedMedia[name]:source[name];
 const body=method==='HEAD'?null:Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
 return new Response(body,{headers:assetHeaders});
}
export default {async fetch(request,env,ctx){
 const path=new URL(request.url).pathname;
 if(path.startsWith('/n7-capturas/')||path.startsWith('/n7-orbita/'))return assetsResponse(path,request.method);
 if(!methods.has(request.method)||!textRoutes.has(path))return baseline.fetch(request,env,ctx);
 const response=await baseline.fetch(request.method==='HEAD'?new Request(request,{method:'GET'}):request,env,ctx);
 if(response.status!==200)return response;
 const headers=new Headers(response.headers);
 for(const name of ['Content-Length','ETag','Last-Modified','Content-Encoding'])headers.delete(name);
 if(!responses.has(path)){
   const s=await response.text();
   responses.set(path,path==='/'?editorialHTML(s):s+'\n'+(path==='/site.css'?editorialCSS:editorialJS));
 }
 return new Response(request.method==='HEAD'?null:responses.get(path),{status:response.status,statusText:response.statusText,headers});
}};
