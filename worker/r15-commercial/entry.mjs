import base from '../r14-authorial/entry.mjs';
import {commercialHTML} from './markup.mjs';
import {css} from './style.mjs';
import {js} from './client.mjs';
const routes=new Set(['/','/site.css','/site.js']);
export default {async fetch(req,env,ctx){
 const path=new URL(req.url).pathname;
 if(!routes.has(path)||!['GET','HEAD'].includes(req.method))return base.fetch(req,env,ctx);
 const response=await base.fetch(new Request(req,{method:'GET'}),env,ctx);
 if(response.status!==200)return response;
 const h=new Headers(response.headers);for(const k of ['content-length','etag','last-modified','content-encoding'])h.delete(k);
 const text=await response.text(),body=path==='/'?commercialHTML(text):text+'\n'+(path==='/site.css'?css:js);
 return new Response(req.method==='HEAD'?null:body,{status:response.status,headers:h});
}};