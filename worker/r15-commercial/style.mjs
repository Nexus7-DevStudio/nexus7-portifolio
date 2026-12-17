export const css=String.raw`
/* Nexus7: editorial, navy ink and technical connections. Native progressive enhancement. */
[data-commercial] .n7-editorial{margin-block:clamp(52px,8vw,112px)}
[data-commercial] .n7-chapter{display:flex;align-items:center;gap:8px;font-size:.78rem;font-weight:750;letter-spacing:.08em;text-transform:uppercase;color:#27508c;margin:0 0 16px}
.n7-chapter span{font-variant-numeric:tabular-nums;border:1px solid currentColor;padding:5px 8px;border-radius:8px}
.n7-editorial h2,.n7-engineering h2{font-size:clamp(2.6rem,6.1vw,5.7rem);line-height:.99;letter-spacing:-.06em;margin:0 0 24px}
.n7-manifest{display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:18px;border-top:1px solid var(--rule);padding-top:24px}
.n7-manifest p{font-size:clamp(1rem,2vw,1.3rem);line-height:1.5;margin:0}
.n7-manifest div{display:grid;align-content:start;gap:7px;padding-left:16px;border-left:1px solid var(--rule)}
.n7-manifest div strong{font-size:1.05rem}
.n7-manifest div span,.n7-note{font-size:.9rem;color:var(--muted);line-height:1.55}
.n7-services{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.n7-service{position:relative;display:flex;flex-direction:column;align-items:flex-start;min-width:0;padding:clamp(20px,3.6vw,42px);border:1px solid #a5bbd9;border-radius:24px;background:#e2ebf8;transition:background-color .18s,border-color .18s}
.n7-service:nth-child(1){background:#0d1f37;color:#eff5ff;border-color:#0d1f37}
.n7-service:nth-child(1) p{color:#c8d9ef}
.n7-service .n7-index{position:absolute;right:24px;top:25px;font-size:.8rem;font-variant-numeric:tabular-nums}
.n7-service-icon{width:48px;height:48px;margin-bottom:24px}
.n7-service h3{font:400 clamp(1.7rem,3vw,2.7rem)/1.06 Georgia,serif;letter-spacing:-.035em;margin:0 0 12px}
.n7-service p{font-size:.96rem;line-height:1.55;margin:0 0 12px;color:#344960}
.n7-service details{width:100%;border-top:1px solid #7796bd;margin-top:auto}
.n7-service summary,.n7-segment-list summary{min-height:44px;cursor:pointer;font-weight:650;padding-block:12px}
.n7-service a{min-height:44px;display:inline-flex;align-items:center;gap:10px;text-decoration:none;border-bottom:1px solid currentColor;margin-top:10px;font-size:.9rem}
.n7-service a:hover svg{transform:translateX(3px)}.n7-service a svg{transition:transform .18s}
.n7-segment-list{border-top:1px solid var(--rule)}
.n7-segment-list details{border-bottom:1px solid var(--rule);padding-inline:4px}
.n7-segment-list summary{font-size:clamp(1rem,2.1vw,1.4rem);padding-block:19px}
.n7-segment-list p{color:var(--muted);max-width:68ch;line-height:1.6;padding-bottom:10px}
.n7-segments .n7-note{margin-top:12px}
.n7-engineering{background:var(--dark);color:#eff5ff;padding-block:clamp(44px,7vw,90px);margin-block:clamp(48px,8vw,100px)}
[data-commercial] .n7-engineering .n7-chapter{color:#b9d6ff}
[data-commercial] .n7-engineering h2 em{color:#a8cbff}
.n7-engineering-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(22px,5vw,66px)}
.n7-engineering-grid p{color:#d4e1f2;font-size:1.05rem;line-height:1.65;max-width:47ch}
.n7-engineering-grid ol{padding:0;list-style:none;margin:0;display:grid;gap:8px}
.n7-engineering-grid li{display:flex;align-items:center;gap:16px;padding:14px;border:1px solid #54749c;border-radius:12px}
.n7-engineering-grid li span{color:#a8cbff;font:400 1.5rem Georgia,serif}
.n7-stack{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px;border-top:1px solid #54749c;padding-top:18px;color:#b9d6ff;font-size:.78rem;font-weight:700;letter-spacing:.04em}
.n7-stack span{border:1px solid #54749c;border-radius:8px;padding:9px 12px}
[data-commercial] .process .n7-timeline{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:0;gap:0;padding-top:16px;list-style:none}
[data-commercial] .process .n7-timeline li{border:0;border-top:2px solid #92acce;padding:0 12px 0 0}
[data-commercial] .process .n7-timeline li:has(details[open]){border-top-color:#245dac}
.n7-stage summary{min-height:76px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:9px;align-items:center;list-style:none;cursor:pointer;padding:16px 0}
.n7-stage summary::-webkit-details-marker{display:none}
.n7-stage-num{font:400 1.6rem Georgia,serif!important;color:#27508c}
.n7-stage summary strong{font-size:.95rem;line-height:1.3}
.n7-plus{font-size:1.35rem!important;transition:transform .18s}
.n7-stage[open] .n7-plus{transform:rotate(45deg)}
.n7-stage-body{padding:0 8px 16px 0}
[data-commercial] .n7-stage-body p{font-size:.9rem;line-height:1.55;margin:0 0 12px}
.n7-stage[open] .n7-stage-body{animation:n7-unfold .24s ease-out}
@keyframes n7-unfold{from{opacity:.55;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
.n7-faq-link{font-size:.85rem;line-height:1.5}
[data-commercial] .primary,[data-commercial] .secondary{border-radius:16px}
[data-commercial] #project-dialog{border-radius:24px}
[data-commercial] #primary-nav a[aria-current=location]{text-decoration:underline;text-underline-offset:5px}
@media(hover:hover) and (pointer:fine){.n7-service:not(:first-child):hover{background:#edf3fc;border-color:#557dab}}
@media(max-width:900px){.n7-manifest{grid-template-columns:repeat(2,minmax(0,1fr))}.n7-manifest p{grid-column:1/-1}.n7-manifest div{padding-left:10px}[data-commercial] .process .n7-timeline{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 4px}}
@media(max-width:760px){.n7-services,.n7-engineering-grid,.n7-manifest{grid-template-columns:1fr}.n7-manifest div{padding:10px 0 10px 12px}.n7-service{padding:24px 20px}.n7-service-icon{margin-bottom:14px}[data-commercial] .process .n7-timeline{grid-template-columns:1fr;gap:0;padding-left:10px}[data-commercial] .process .n7-timeline li{border:0;border-left:2px solid #92acce;padding:0 0 0 14px}[data-commercial] .process .n7-timeline li:has(details[open]){border-left-color:#245dac}.n7-stage summary{min-height:64px}.n7-stage-body{padding-bottom:16px}.n7-editorial h2,.n7-engineering h2{font-size:clamp(2.35rem,10vw,4rem)}}
html[data-motion=reduce] .n7-stage-body,html[data-motion=reduce] .n7-plus{animation:none;transition:none}
@media(prefers-reduced-motion:reduce){.n7-stage-body,.n7-plus,.n7-service,.n7-service a svg{animation:none!important;transition:none!important}}
`;