import base from './story-worker.mjs';
import { html, css, js } from './next-slice.mjs';
const output=new Map();
export default {async fetch(req){
 const path=new URL(req.url).pathname,response=await base.fetch(req);
 if(req.method!=='GET'||response.status!==200||!['/','/site.css','/site.js'].includes(path))return response;
 if(!output.has(path)){const src=await response.text();output.set(path,path==='/'?html(src):src+(path==='/site.css'?css:js));}
 return new Response(output.get(path),{status:response.status,headers:response.headers});
}};
