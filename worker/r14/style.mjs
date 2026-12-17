export const editorialCSS=String.raw`
/* R14 — v2's blueprint, paper/ink and serif contrast, reconstructed as an editorial studio.
   No imported font, runtime dependency, external tracking or new media vendor. */
:root{--paper:#f1f5fb;--ink:#182a45;--dark:#0d1f37;--dark2:#162d4a;--accent:#27508c;--line:#acbbd1;--n7-r14-night:#0d1f37;--n7-r14-rule:#aabdd4;--n7-r14-blue:#27508c;--n7-r14-serif:Georgia,"Times New Roman",serif;--n7-r14-ease:cubic-bezier(.22,1,.36,1);--wrap:1248px}
body[data-r14]{background:var(--paper);color:var(--ink)}
body[data-r14] .wrap{width:min(var(--wrap),calc(100% - 2 * clamp(16px,5vw,72px)))}
body[data-r14] header{background:#f8fafd;border-bottom:1px solid var(--n7-r14-rule)}
body[data-r14] .brand{font-weight:760;letter-spacing:-.035em}
body[data-r14] .header-inner{min-height:76px}
body[data-r14] .header-inner nav a{font-size:.86rem;text-decoration:none;border-radius:8px}
body[data-r14] .header-inner nav a[aria-current=location]{box-shadow:inset 0 -2px #27508c}
.r14-nav-toggle{display:none!important;align-items:center;justify-content:space-between;gap:10px;min-height:44px;min-width:96px;background:#f1f5fb;color:#182a45;border:1px solid #8fa6c3;border-radius:9px;padding:8px 12px;font-weight:650}
.r14-nav-toggle svg{flex:none;transition:transform .18s var(--n7-r14-ease)}
.r14-nav-toggle[aria-expanded=true] svg{transform:rotate(90deg)}
body[data-r14] .n7-spiral-hero{background:#0d1f37}
body[data-r14] .n7-spiral-hero::after{background:linear-gradient(90deg,#0d1f37ee 0%,#0d1f37b0 48%,#0d1f3733)}
body[data-r14] .hero{grid-template-columns:minmax(0,1.06fr) minmax(0,.94fr);align-items:center;gap:clamp(24px,5.2vw,78px);padding-block:clamp(44px,6vw,86px)}
body[data-r14] .hero .n7-index{margin-bottom:22px}
body[data-r14] .hero h1{font-family:var(--n7-r14-serif);font-size:clamp(3.25rem,6.3vw,6.75rem);font-weight:400;letter-spacing:-.057em;line-height:.98;max-width:10.5ch;margin-bottom:.3em}
body[data-r14] .hero h1 .n7-tech-title{display:block;position:relative;margin-top:12px;max-width:100%;background:transparent;border:0;box-shadow:none;border-radius:0;padding:0;color:#bcd8ff;font-family:var(--n7-r14-serif);font-weight:400;font-style:italic;letter-spacing:-.05em}
body[data-r14] .hero h1 .n7-tech-title span{font-family:inherit;font-style:inherit;letter-spacing:inherit}
body[data-r14] .hero h1 .n7-tech-title canvas{pointer-events:none;opacity:.38}
body[data-r14] .hero .lead{max-width:44ch;margin:16px 0 0;color:#dbe8fa;line-height:1.62;font-size:clamp(1rem,1.6vw,1.17rem)}
body[data-r14] .hero .actions{margin-top:26px;gap:10px}
body[data-r14] .hero .actions .primary{background:#d2e5ff;color:#102744;border:1px solid #d2e5ff}
body[data-r14] .hero .actions .primary:hover{background:#fff}
body[data-r14] .hero .actions .secondary{color:#f2f7ff;border-color:#7398c5;background:#173554}
body[data-r14] .hero .actions .secondary:hover{background:#234b83}
body[data-r14] .hero-visual{padding:clamp(12px,2.5vw,26px);border-radius:28px 10px 28px 10px;background:#102640;border-color:#52729a;box-shadow:0 24px 60px #07152638}
body[data-r14] .hero-visual .blueprint{width:100%;height:auto;max-height:365px}
body[data-r14] .hero-visual figcaption{color:#dce8fa}
body[data-r14] .hero-visual::before{display:none}
body[data-r14] .what{background:#e2ebf9;border-color:var(--n7-r14-rule)}
body[data-r14] h2{font-family:var(--n7-r14-serif);font-weight:400;letter-spacing:-.045em;line-height:1.06;font-size:clamp(2.35rem,4.7vw,4.4rem)}
body[data-r14] .n7-proof{margin-top:clamp(42px,6vw,86px);padding-top:0;border-top:0}
body[data-r14] .n7-proof-head{display:grid;grid-template-columns:minmax(0,1fr);margin-bottom:24px}
body[data-r14] .n7-proof-head h2{max-width:16ch;margin-bottom:.26em}
body[data-r14] .n7-proof-head p:last-child{max-width:60ch;line-height:1.6}
body[data-r14] .n7-proof-tools{border:1px solid #b5c8dd;border-radius:12px;background:#f9fbfe;box-shadow:none}
body[data-r14] .n7-proof-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;align-items:start}
body[data-r14] .n7-proof-card{display:grid;grid-template-columns:minmax(0,1fr);border:0;border-top:1px solid #8fa8c5;border-radius:0;background:transparent;box-shadow:none;padding-top:12px;overflow:visible}
body[data-r14] .n7-proof-card[hidden]{display:none!important}
body[data-r14] #trabalho-infocursos{grid-column:1/-1;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(14px,3vw,38px);align-items:start}
body[data-r14] .n7-proof-frame{background:#dce8f6;border:1px solid #b3c6de;border-radius:15px 5px 15px 5px;box-shadow:none;padding:12px;aspect-ratio:16/10}
body[data-r14] .n7-proof-frame picture{width:100%;height:100%;min-height:0}
body[data-r14] .n7-proof-frame img{width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;box-shadow:none}
body[data-r14] .n7-proof[data-view=mobile] .n7-proof-frame{aspect-ratio:4/5}
body[data-r14] .n7-proof-body{padding:16px 0 4px;min-width:0}
body[data-r14] #trabalho-infocursos .n7-proof-body{padding-top:0}
body[data-r14] .n7-proof-name h3{font-family:var(--n7-r14-serif);font-size:clamp(1.9rem,3.25vw,3rem);font-weight:400;letter-spacing:-.035em;color:#182a45}
body[data-r14] .n7-proof-name .n7-proof-meta{font-size:.88rem;color:#435671}
body[data-r14] .n7-proof-links{gap:8px}
body[data-r14] .n7-proof-links a.n7-proof-open{background:#234b83;color:#fff}
.r14-case{margin-top:14px;border-block:1px solid #adbed4;padding:2px 0}
.r14-case summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;list-style:none;color:#234b83;font-weight:650;cursor:pointer}
.r14-case summary::-webkit-details-marker{display:none}
.r14-case summary svg{flex:none;transition:transform .18s var(--n7-r14-ease)}
.r14-case[open] summary svg{transform:rotate(180deg)}
.r14-case dl{margin:5px 0 10px}
.r14-case dl>div{padding:9px 0;border-top:1px solid #d5e1ef}
.r14-case dt{font-weight:650;font-size:.78rem;color:#234b83;margin:0 0 4px}
.r14-case dd{margin:0;color:#344960;font-size:.91rem;line-height:1.53;overflow-wrap:anywhere}
.r14-case-cta{display:inline-flex;align-items:center;min-height:44px;color:#234b83;font-weight:650;text-underline-offset:4px}
body[data-r14] #n7-orbit-projects{width:100%;left:auto;transform:none;margin:36px 0 22px;padding:14px 0;border-block:1px solid #aabdd4}
body[data-r14] #n7-orbit-projects .circular-carousel{height:clamp(300px,38vw,480px)}
body[data-r14] #n7-orbit-projects .n7-orbit-controls{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
body[data-r14] #n7-orbit-projects .n7-orbit-controls button{display:inline-flex!important;align-items:center;justify-content:center}
body[data-r14] #n7-orbit-projects .n7-orbit-controls :is(button,a){min-height:44px}
body[data-r14] .n7-story,body[data-r14] .demos,body[data-r14] .process,body[data-r14] .n7-team,body[data-r14] .n7-faq,body[data-r14] .brief{margin-block:clamp(50px,7.5vw,110px)}
body[data-r14] .n7-story h2,body[data-r14] .n7-team h2,body[data-r14] .n7-faq h2,body[data-r14] .section-intro h2{font-family:var(--n7-r14-serif);font-size:clamp(2.3rem,4.6vw,4rem);font-weight:400;letter-spacing:-.042em}
body[data-r14] .n7-paths{gap:0;border-block:1px solid #aabdd4}
body[data-r14] .n7-path{border:0;border-right:1px solid #aabdd4;border-radius:0;background:transparent;box-shadow:none;padding:clamp(14px,2.4vw,26px)}
body[data-r14] .n7-path:last-child{border-right:0}
body[data-r14] .process ol{gap:0;border-block:1px solid #aabdd4}
body[data-r14] .process li,body[data-r14] .process li:first-child,body[data-r14] .process li:last-child{border:0;border-right:1px solid #aabdd4;border-radius:0;background:transparent;padding:clamp(14px,2.6vw,28px)}
body[data-r14] .process li:last-child{border-right:0}
body[data-r14] .n7-team-links a{border:0;border-top:1px solid #aabdd4;border-radius:0;background:transparent;box-shadow:none}
body[data-r14] .n7-team-links a:hover{background:#e2ebf9}
body[data-r14] .brief{border-radius:28px 10px 28px 10px}
body[data-r14] .brief-tool{min-width:0}
body[data-r14] :is(.primary,.secondary,.continue,.n7-launch,.n7-proof-open,.r14-case-cta){min-height:44px;transition:background-color .18s var(--n7-r14-ease),border-color .18s var(--n7-r14-ease),box-shadow .18s var(--n7-r14-ease),color .18s var(--n7-r14-ease)}
/* Specular treatment on real CTA variants; no pointer-tracking or changing geometry. */
body[data-r14] :is(.primary,.secondary,.continue,.n7-launch,.n7-proof-open):is(:hover,:focus-visible){box-shadow:inset 0 1px 0 #ffffff70,0 0 0 1px #7296c3}
body[data-r14] :is(button,a,summary,label,input,select,textarea){text-decoration-thickness:1px;text-underline-offset:.25em}
body[data-r14] :is(button,a,summary):focus-visible{outline-offset:4px}
body[data-r14] :is(.n7-index,.step-number,#goal-count,#n7-proof-count,#n7-image-count){font-variant-numeric:tabular-nums}
body[data-r14] [data-r14-typo="TYPO-15"]:is(:hover,:focus-visible){text-decoration-thickness:2px;text-underline-offset:.26em}
body[data-r14] [data-r14-typo="TYPO-08"]:focus-visible{box-shadow:inset 0 -2px #7199c8}
@keyframes r14-text-in{from{transform:translateY(5px);opacity:.88}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:no-preference){
 html:not([data-n7-still=true]):not([data-motion=reduce]) body[data-r14] [data-r14-enter="yes"]{animation:r14-text-in .24s var(--n7-r14-ease) both}
}
@media(max-width:900px){
 body[data-r14] .hero{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}
 body[data-r14] .hero h1{font-size:clamp(2.8rem,6.2vw,4.7rem)}
 body[data-r14] #trabalho-infocursos{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
}
@media(max-width:760px){
 body[data-r14] .header-inner{display:flex;flex-direction:row;align-items:center;gap:12px;flex-wrap:wrap;min-height:64px}
 body[data-r14] .header-inner .brand{margin-right:auto}
 body[data-r14] .header-inner nav{display:flex;flex-wrap:wrap;flex:1 1 100%;gap:4px}
 html[data-r14-nav-ready=true] body[data-r14] header{position:sticky;top:0;z-index:90}
 html[data-r14-nav-ready=true] body[data-r14] .r14-nav-toggle:not([hidden]){display:inline-flex!important}
 html[data-r14-nav-ready=true] body[data-r14] #r14-main-nav[hidden]{display:none!important}
 html[data-r14-nav-ready=true] body[data-r14] #r14-main-nav:not([hidden]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));padding:4px 0 10px;max-height:60dvh;overflow:auto}
 body[data-r14] section,body[data-r14] aside{scroll-margin-top:90px}
 body[data-r14] .hero{grid-template-columns:minmax(0,1fr);padding-block:34px 42px;gap:22px}
 body[data-r14] .hero h1{font-size:clamp(2.9rem,10vw,4.6rem);max-width:12ch}
 body[data-r14] .hero .n7-index{margin-bottom:12px}
 body[data-r14] .hero .lead{font-size:1rem}
 body[data-r14] .hero-visual{max-width:none}
 body[data-r14] .n7-proof-grid,body[data-r14] #trabalho-infocursos{grid-template-columns:minmax(0,1fr);gap:16px}
 body[data-r14] #trabalho-infocursos .n7-proof-body{padding-top:12px}
 body[data-r14] .n7-proof-frame{aspect-ratio:16/10}
 body[data-r14] .n7-proof:not([data-view=desktop]) .n7-proof-frame{aspect-ratio:4/5}
 body[data-r14] .n7-proof-name h3{font-size:2.2rem}
 body[data-r14] .n7-paths,body[data-r14] .process ol{display:grid;grid-template-columns:minmax(0,1fr)}
 body[data-r14] .n7-path,body[data-r14] .process li,body[data-r14] .process li:first-child,body[data-r14] .process li:last-child{border-right:0;border-bottom:1px solid #aabdd4;padding:15px 0}
 body[data-r14] .n7-path:last-child,body[data-r14] .process li:last-child{border-bottom:0}
 body[data-r14] #n7-orbit-projects .circular-carousel{height:clamp(275px,78vw,390px)}
}
@media(max-width:390px){
 body[data-r14] .hero h1{font-size:clamp(2.65rem,10vw,3.55rem)}
 body[data-r14] .hero .actions{gap:8px}
 body[data-r14] .hero .actions a{flex:1 1 100%;justify-content:space-between}
 body[data-r14] .n7-proof-links :is(a,button){max-width:100%;white-space:normal}
 body[data-r14] .r14-nav-toggle{min-width:84px;padding:7px 9px}
}
@media(prefers-reduced-motion:reduce){body[data-r14] *,body[data-r14] *::before,body[data-r14] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
html[data-n7-still=true] body[data-r14] *,html[data-motion=reduce] body[data-r14] *{animation:none!important;transition:none!important;scroll-behavior:auto!important}
`;
