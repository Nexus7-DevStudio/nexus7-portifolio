import {orbitImages} from "./orbit-images.mjs";
import base from './next-worker.mjs';
import {html,css,js,rubberSegmentCss,rubberSegmentJs,n7BareOrbitCss,n7BareOrbitJs,n7ExperienceCss,n7ExperienceJs,n7UsefulCss,n7UsefulJs} from './proof.mjs';
import {assets} from './images.mjs';
const cache=new Map();
export default {async fetch(req){
 const path=new URL(req.url).pathname;
 const orbitPrefix='/n7-orbita/';if(path.startsWith(orbitPrefix)){const image=orbitImages[path.slice(orbitPrefix.length)];if(!image)return new Response('Não encontrado',{status:404});if(req.method!=='GET'&&req.method!=='HEAD')return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});return new Response(req.method==='HEAD'?null:Uint8Array.from(atob(image),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=3600','X-Content-Type-Options':'nosniff'}})}
 if(path.startsWith('/n7-capturas/')){const image=assets[path.slice(13)];if(!image)return new Response('Não encontrado',{status:404});if(req.method!=='GET'&&req.method!=='HEAD')return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});return new Response(req.method==='HEAD'?null:Uint8Array.from(atob(image),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=3600','X-Content-Type-Options':'nosniff'}})}
 const response=await base.fetch(req);
 if(req.method!=='GET'||response.status!==200||!['/','/site.css','/site.js'].includes(path))return response;
 if(!cache.has(path)){const src=await response.text();cache.set(path,path==='/'?html(src):src+(path==='/site.css'?css+rubberSegmentCss+n7BareOrbitCss+n7ExperienceCss+n7UsefulCss:js+rubberSegmentJs+n7BareOrbitJs+n7ExperienceJs+n7UsefulJs))}
 return new Response(cache.get(path),{headers:response.headers})
}};
