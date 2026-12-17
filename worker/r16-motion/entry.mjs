import base from '../r15-commercial/entry.mjs';
import {motionHTML} from './markup.mjs';
import {css} from './style.mjs';
import {js} from './client.mjs';
const routes=new Set(['/','/site.css','/site.js']);
export default {async fetch(req,env,ctx){
 const path=new URL(req.url).pathname;
 if(!routes.has(path)||!['GET','HEAD'].includes(req.method))return base.fetch(req,env,ctx);
 const r=await base.fetch(new Request(req,{method:'GET'}),env,ctx);
 if(r.status!==200)return r;
 const h=new Headers(r.headers);for(const k of ['content-length','etag','last-modified','content-encoding'])h.delete(k);
 const src=await r.text(),body=path==='/'?motionHTML(src):src+'\n'+(path==='/site.css'?css:js);
 return new Response(req.method==='HEAD'?null:body,{status:r.status,headers:h});
}};