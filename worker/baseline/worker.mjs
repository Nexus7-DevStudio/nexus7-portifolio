import original from './current.mjs';
import {enhanceHTML, css, js} from './round10.mjs';
const cache=new Map();
export default {async fetch(req){
 const path=new URL(req.url).pathname;
 const res=await original.fetch(req);
 if(req.method!=='GET'||res.status!==200||!['/','/site.css','/site.js'].includes(path))return res;
 if(!cache.has(path)){const text=await res.text();cache.set(path,path==='/'?enhanceHTML(text):text+(path==='/site.css'?css:js));}
 return new Response(cache.get(path),{status:res.status,headers:res.headers});
}};
