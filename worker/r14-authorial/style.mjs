export const css=String.raw`
/* R14: restored v2 paper, ink, serif accents and original blueprint. */
:root{--wrap:1248px;--ease:cubic-bezier(.22,1,.36,1);--rule:#acbbd1}
body[data-release=r14]{background:var(--paper);color:var(--ink)}
body[data-release=r14] .header-inner{min-height:78px}
body[data-release=r14] .hero{grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);gap:clamp(24px,5vw,76px);padding-block:clamp(40px,6.5vw,98px)}
body[data-release=r14] .hero h1{font-size:clamp(3.5rem,7.3vw,7rem);letter-spacing:-.075em;line-height:1.01}
body[data-release=r14] .hero h1 em{display:inline-block;letter-spacing:-.08em}
body[data-release=r14] .hero .lead{font-size:clamp(1rem,1.7vw,1.17rem);max-width:40ch}
body[data-release=r14] .hero-visual{padding:clamp(13px,2.3vw,28px);box-shadow:none;border:1px solid #41628a}
body[data-release=r14] .primary,body[data-release=r14] .secondary{min-height:44px;transition:background-color .18s var(--ease),box-shadow .18s var(--ease)}
body[data-release=r14] .primary:is(:hover,:focus-visible){box-shadow:inset 0 1px 0 #bcd8ff80,0 0 0 1px #7296c3}
body[data-release=r14] h2 em{font:400 italic 1em/1 Georgia,serif;letter-spacing:-.06em;color:var(--accent)}
.nav-contact{padding-inline:12px!important;border:1px solid #8ba7c9;border-radius:6px;display:inline-flex;gap:6px}
#nav-toggle{min-height:44px;align-items:center;gap:8px;border:1px solid #8fa6c3;background:var(--paper);border-radius:6px;padding:7px 11px}
#nav-toggle[aria-expanded=true] svg{transform:rotate(180deg)}
.blueprint-control{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:9px}
.blueprint-control button{min-height:44px;border:1px solid #6f93bd;background:#183655;color:#e3efff;border-radius:6px;padding:6px}
.blueprint-control button[aria-pressed=true]{background:#b9d6ff;color:#102743}
.flow-caption{margin:10px 0 0;color:#d6e4f8;font-size:.86rem;line-height:1.4;min-height:2.8em}
.hero-visual[data-flow-active=0] .blueprint>rect:nth-of-type(2),.hero-visual[data-flow-active=1] .blueprint>rect:nth-of-type(3),.hero-visual[data-flow-active=2] .blueprint>rect:nth-of-type(4){stroke:#c5dfff;stroke-width:3}
.work,.team,.contact{margin-block:clamp(44px,7vw,100px)}
.work-heading{display:grid;grid-template-columns:1fr minmax(190px,28%);align-items:end;gap:15px;margin-bottom:24px}
.work-heading h2{font-size:clamp(3.2rem,7vw,6.6rem);margin-bottom:0}
.work-heading>p{margin:0;color:var(--muted);line-height:1.5}
.work-toolbar{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:10px;border-block:1px solid var(--rule);padding:10px 0}
#filters{flex:1 1 200px;min-width:0}
#filters summary,.case summary,.process-details summary{display:flex;min-height:44px;align-items:center;justify-content:space-between;gap:8px;list-style:none;cursor:pointer;font-weight:650;color:#234b83}
summary::-webkit-details-marker{display:none}
details[open]>summary>svg{transform:rotate(180deg)}
summary>svg{flex:none;transition:transform .2s var(--ease)}
.filters-body{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:8px 0}
.filters-body label{font-size:.82rem;font-weight:650}
.filters-body input,.filters-body select,.brief-tool input{width:100%;min-height:44px;border:1px solid #7b96bb;border-radius:6px;background:#f8fafe;padding:8px;color:var(--ink);font:inherit;margin:5px 0}
.filters-body .secondary{justify-self:start}
.view-select{display:flex;background:#0d1f37;border:1px solid #54749c;border-radius:9px;padding:3px;gap:3px;max-width:100%}
.view-select button{min-height:44px;border:0;background:transparent;color:#e5efff;border-radius:6px;font-size:.84rem;padding:7px 12px}
.view-select button[aria-pressed=true]{background:#bcd8ff;color:#142b49;font-weight:650}
.work-meta{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:14px 0;font-size:.84rem;color:var(--muted)}
.work-meta button,.project-tools button{border:0;background:transparent;color:#234b83;text-decoration:underline;text-underline-offset:4px;min-height:44px;padding:6px}
.project{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,.75fr);gap:clamp(20px,4vw,50px);align-items:center;padding:clamp(16px,3vw,34px) 0;border-top:1px solid var(--rule)}
.project:nth-child(even){grid-template-columns:minmax(0,.75fr) minmax(0,1.45fr)}
.project:nth-child(even) .project-visual{grid-column:2;grid-row:1}
.project:nth-child(even) .project-copy{grid-column:1;grid-row:1}
.project-visual{margin:0;position:relative;min-width:0}
.project-visual picture{display:block;width:100%;background:#e1ebf9}
.project-visual img{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}
.project-visual figcaption{display:flex;justify-content:space-between;gap:10px;color:var(--muted);font-size:.7rem;letter-spacing:.04em;padding-top:8px}
.capture{position:absolute;right:9px;top:9px;z-index:1;min-width:44px;min-height:44px;display:grid;place-items:center;background:#0d1f37ed;color:#eff6ff;border:1px solid #7898c1;border-radius:7px}
.project-copy{min-width:0}
.project-index{display:flex;align-items:center;gap:14px;font-size:.78rem;color:var(--accent);font-weight:650;margin-bottom:12px}
.project-index span:first-child{font-variant-numeric:tabular-nums;font-size:1.2rem}
.project-copy h3{font:400 clamp(2.5rem,4.5vw,4.6rem)/1 Georgia,serif;letter-spacing:-.045em;margin-bottom:12px}
.project-description{font-size:clamp(1rem,1.6vw,1.14rem);line-height:1.5;margin-bottom:10px}
.project-author{color:var(--muted);font-size:.85rem}
.case{margin-top:20px;border-block:1px solid var(--rule)}
.case dl{margin:6px 0 12px}
.case dt{font-weight:700;color:#234b83;font-size:.78rem}
.case dd{margin:4px 0 12px;font-size:.87rem;line-height:1.5;color:var(--muted)}
.case>a{display:block;line-height:1.4;padding:9px 0 12px;color:#234b83}
.project-tools{display:flex;align-items:center;gap:14px;font-size:.8rem;margin-top:8px}
.project-tools label{display:inline-flex;align-items:center;gap:5px;min-height:44px}
.project-tools input{width:18px;height:18px;accent-color:#234b83}
.comparison{border:1px solid var(--rule);padding:16px;border-radius:9px;margin-top:16px}
.compare-title{display:flex;justify-content:space-between;gap:10px;align-items:center}
.compare-title h3{margin:0}
#compare-items{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:12px;margin-top:12px}
#compare-items>div{border-top:1px solid var(--rule);padding:8px;line-height:1.5}
#compare-items p{margin:8px 0;color:var(--muted)}
#work-status{font-size:.8rem;color:var(--muted);margin:5px 0}
#work-status:empty{display:none}
#project-dialog{box-sizing:border-box;max-width:min(1100px,calc(100vw - 24px));width:100%;max-height:calc(100dvh - 24px);border:1px solid #9db4d3;background:#f1f5fb;color:var(--ink);padding:0;border-radius:12px;overflow:auto}
#project-dialog::backdrop{background:#071526bb}
#project-dialog header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;gap:10px;border-bottom:1px solid var(--rule)}
#project-dialog header h3{margin:0;font:400 1.8rem/1 Georgia,serif}
#dialog-position{margin:0 0 5px;font-size:.7rem;color:var(--muted)}
#project-dialog :is(button,a){min-height:44px;border:1px solid #8fa6c3;border-radius:6px;background:var(--paper);padding:8px 12px;font:inherit;color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.dialog-image{display:grid;place-items:center;background:#e2ebf9;padding:10px}
.dialog-image img{max-height:calc(100dvh - 190px);max-width:100%;height:auto;object-fit:contain}
.dialog-controls{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:10px}
.process-details{border-top:1px solid var(--rule);margin-top:12px}
.process-details p{padding:6px 0 12px}
body[data-release=r14] .process li>span{font:400 2.25rem/1 Georgia,serif}
.team h2{margin-bottom:20px}
.team-list{border-top:1px solid var(--rule)}
.team-list>a{display:flex;justify-content:space-between;align-items:center;gap:15px;min-height:64px;border-bottom:1px solid var(--rule);text-decoration:none}
.team-list>a span:first-child{font:400 clamp(1.2rem,2.8vw,2rem)/1.15 Georgia,serif}
.team-list>a span:last-child{display:flex;align-items:center;gap:6px;font-size:.8rem;color:var(--accent)}
.contact{background:#0d1f37;color:#edf5ff;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr);gap:24px;align-items:center;padding:clamp(24px,5vw,68px);border-radius:24px 8px 24px 8px}
.contact h2{font-size:clamp(2.5rem,5.8vw,5.25rem)}
.contact h2 em{color:#bcd8ff}
.contact .overline,.contact p{color:#bcd8ff}
.contact p:last-child{margin:14px 0 0}
.contact-action{display:flex;flex-direction:column;align-items:stretch;gap:10px}
.contact-action .primary{background:#c8e0ff;color:#102744}
.contact-action .secondary{color:#e3efff;border-color:#779dc8}
.address{overflow-wrap:anywhere;font-size:.9rem;color:#e1efff;text-underline-offset:4px}
.contact-action small{color:#bcd0e6;line-height:1.4}
.brief-tool input{margin:0 0 12px}
.footer-tools{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--rule)}
#motion-toggle{min-height:44px;border:1px solid #8197b7;border-radius:6px;background:transparent;padding:8px;color:#234b83}
@keyframes editorial-rise{from{transform:translateY(5px);opacity:.88}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:no-preference){html:not([data-motion=reduce]) [data-enter=once]{animation:editorial-rise .32s var(--ease) both}}
html[data-motion=reduce]{scroll-behavior:auto}
html[data-motion=reduce] *,html[data-motion=reduce] *::before,html[data-motion=reduce] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
@media(max-width:760px){
 body[data-release=r14] .header-inner{min-height:64px;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px}
 body[data-release=r14] .header-inner .brand{margin-right:auto}
 html[data-nav=ready] body[data-release=r14]>header{position:sticky;top:0;z-index:20}
 html[data-nav=ready] #nav-toggle:not([hidden]){display:flex}
 #primary-nav{width:100%;flex:1 1 100%;display:flex;flex-wrap:wrap;gap:8px}
 html[data-nav=ready] #primary-nav:not([hidden]){display:grid;grid-template-columns:1fr 1fr;padding:6px 0}
 section{scroll-margin-top:84px}
 body[data-release=r14] .hero{grid-template-columns:minmax(0,1fr);padding-block:32px;gap:22px}
 body[data-release=r14] .hero h1{font-size:clamp(2.9rem,10vw,4.5rem);max-width:13ch}
 .work.wrap{width:100%}
 .work-heading,.work-toolbar,.work-meta,#project-empty,#work-status,.comparison{margin-inline:clamp(16px,5vw,28px)}
 .work-heading{display:block}.work-heading>p{margin-top:8px}
 .work-toolbar{display:flex}.view-select{flex:0 1 auto}
 .project,.project:nth-child(even){display:flex;flex-direction:column;align-items:stretch;gap:12px;padding:0 0 24px;margin-bottom:24px}
 .project-visual picture{width:100%}
 .project-visual figcaption,.project-copy{padding-inline:clamp(16px,5vw,28px)}
 .project-copy{padding-top:6px}
 .project-copy h3{font-size:2.8rem}
 .project-visual img{width:100%;height:auto}
 .process ol{display:block}.process li,.process li:first-child,.process li:last-child{border-right:0;padding:12px 0}.process li+li{border-top:1px solid var(--rule)}
 .contact{grid-template-columns:1fr}
 .team-list>a{align-items:flex-start;flex-direction:column;justify-content:center;padding:10px 0;gap:5px}
 #project-dialog{max-width:calc(100vw - 12px);max-height:calc(100dvh - 12px)}
 .dialog-image img{max-height:calc(100dvh - 220px)}
}
@media(max-width:360px){body[data-release=r14] .hero h1{font-size:2.65rem}.hero .actions>a{width:100%}.filters-body{grid-template-columns:1fr}.view-select button{padding:7px 9px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
