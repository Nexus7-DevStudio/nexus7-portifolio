import official from './worker.mjs';
import {html,css,js} from './story-slice.mjs';
const cache=new Map();
export default {async fetch(req){
 const p=new URL(req.url).pathname;const response=await official.fetch(req);
 if(req.method!=='GET'||response.status!==200||!['/','/site.css','/site.js'].includes(p))return response;
 if(!cache.has(p)){const s=await response.text();cache.set(p,p==='/'?html(s):s+(p==='/site.css'?css:js));}
 return new Response(cache.get(p),{status:response.status,headers:response.headers});
}};
