export const css=String.raw`
/* R16: native spatial gallery, route narrative and deliberate motion. */
[data-motion-release=r16]{--n16-ink:#0d1f37;--n16-blue:#27508c;--n16-surface:#e2ebf8;--n16-light:#b9d6ff;--n16-fast:160ms;--n16-medium:320ms}
[data-motion-release] .hero-visual{position:relative;overflow:hidden;border-radius:32px 12px 32px 12px;background:radial-gradient(ellipse at 82% 13%,#234d7d 0%,#122b4a 44%,#0d1f37 78%)}
[data-motion-release] .hero-visual:after{content:"";position:absolute;inset:0;pointer-events:none;border:1px solid #9bc6ff26;border-radius:inherit}
[data-motion-release] .primary{position:relative;isolation:isolate;overflow:hidden}
[data-motion-release] .primary:after{content:"";position:absolute;z-index:-1;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 25%,#e1eeff26 48%,transparent 70%);transform:translateX(-120%)}
@media(hover:hover) and (pointer:fine){[data-motion-release] .primary:hover:after{animation:n16-specular .52s ease-out both}}
@keyframes n16-specular{to{transform:translateX(120%)}}
[data-motion-release] .primary:active,[data-motion-release] .secondary:active{box-shadow:inset 0 0 0 2px #a8cbff}
[data-motion-release] .n7-services{gap:16px}
[data-motion-release] .n7-service{min-height:clamp(270px,28vw,360px);overflow:hidden}
[data-motion-release] .n7-service:after{position:absolute;content:"";pointer-events:none;inset:0;opacity:0;background:radial-gradient(ellipse at 88% 0%,#8bb7ff35,transparent 56%);transition:opacity var(--n16-medium)}
@media(hover:hover) and (pointer:fine){[data-motion-release] .n7-service:hover:after{opacity:1}}
.n16-kicker{font-size:.72rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin:0 0 8px}
.n16-orbit{position:relative;isolation:isolate;background:#0d1f37;color:#eef5ff;border-radius:28px;padding:clamp(18px,3vw,38px);margin:0 0 28px;overflow:hidden}
.n16-orbit:before{content:"";position:absolute;z-index:-1;inset:0;background:radial-gradient(ellipse at 50% 30%,#244e81 0%,transparent 65%);pointer-events:none}
.n16-orbit-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin-bottom:24px}
.n16-orbit-head .n16-kicker,.n16-timeline-copy .n16-kicker{color:#b9d6ff}
.n16-orbit h3,.n16-timeline-copy h3{font:400 clamp(1.8rem,3.6vw,3.4rem)/1.04 Georgia,serif;letter-spacing:-.045em;margin:0}
.n16-orbit-controls{display:flex;gap:8px;flex-wrap:wrap}
.n16-orbit-controls button{min-height:44px;background:#173453;border:1px solid #8ba9cd;color:#eef5ff;border-radius:12px;padding:8px 13px;display:inline-flex;align-items:center;gap:7px;font-size:.83rem}
.n16-orbit-controls button:hover,.n16-orbit-controls button:focus-visible{background:#2e5583}
.n16-orbit-track{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,2vw,24px);padding:12px 4px;perspective:1200px}
.n16-orbit-item{display:flex;flex-direction:column;gap:12px;min-width:0;color:#eef5ff;text-decoration:none;outline-offset:4px}
.n16-orbit-media{display:block;aspect-ratio:16/10;background:#183653;overflow:hidden;border:1px solid #7799c3;border-radius:14px;transform-origin:center;transition:transform var(--n16-medium) cubic-bezier(.22,1,.36,1),border-color var(--n16-fast),box-shadow var(--n16-medium)}
.n16-orbit-media img{width:100%;height:100%;object-fit:contain;display:block}
html[data-r16-ready] .n16-orbit-item:not([data-current=true]) .n16-orbit-media{transform:rotateY(8deg) scale(.96)}
html[data-r16-ready] .n16-orbit-item[data-side=right]:not([data-current=true]) .n16-orbit-media{transform:rotateY(-8deg) scale(.96)}
.n16-orbit-item[data-current=true] .n16-orbit-media{border-color:#e2efff;box-shadow:0 10px 32px #08142666}
.n16-orbit-label{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:56px;padding:0 5px}
.n16-orbit-label small{display:block;font-size:.69rem;color:#b9d6ff;margin-bottom:5px}
.n16-orbit-label strong{font:400 clamp(1.25rem,2.8vw,2.1rem)/1.1 Georgia,serif}
.n16-orbit-item:focus-visible,.n16-orbit-controls button:focus-visible,.n16-orbit-footer a:focus-visible{outline:3px solid #b9d6ff}
.n16-orbit-footer{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-top:1px solid #53739a;margin-top:12px;padding-top:10px}
.n16-orbit-footer p{margin:0;color:#b9d6ff;font-size:.83rem;font-variant-numeric:tabular-nums}
.n16-orbit-footer a{display:inline-flex;gap:8px;align-items:center;min-height:44px;font-size:.9rem;text-underline-offset:5px}
.n16-timeline-intro{display:grid;grid-template-columns:minmax(180px,.72fr) minmax(0,1.28fr);gap:clamp(18px,4vw,48px);align-items:center;border-radius:24px;background:#0d1f37;color:#eef5ff;padding:clamp(20px,3.5vw,44px);margin:22px 0}
.n16-timeline-visual{position:relative;min-width:0}
.n16-timeline-visual svg{width:100%;height:auto;max-height:180px}
.n16-timeline-visual span{display:block;color:#b9d6ff;font:400 1.3rem Georgia,serif;font-variant-numeric:tabular-nums}
.n16-flow-line{stroke-dasharray:100;stroke-dashoffset:75;transition:stroke-dashoffset .35s ease}
.n16-timeline-intro[data-stage="1"] .n16-flow-line{stroke-dashoffset:50}
.n16-timeline-intro[data-stage="2"] .n16-flow-line{stroke-dashoffset:25}
.n16-timeline-intro[data-stage="3"] .n16-flow-line{stroke-dashoffset:0}
.n16-timeline-copy p:not(.n16-kicker){line-height:1.55;color:#d4e4f9;margin:12px 0 0}
.n16-timeline-copy #timeline-delivery{font-size:.88rem;color:#b9d6ff;border-top:1px solid #52739d;padding-top:12px}
[data-motion-release] .process .n7-timeline li{transition:border-color var(--n16-fast),background-color var(--n16-fast);padding-inline:8px}
[data-motion-release] .process .n7-timeline li[data-active=true]{border-color:#245dac;background:#e1ebfb}
[data-motion-release] .n7-stage summary:focus-visible{outline-offset:0}
[data-motion-release] .project-visual picture{border-radius:20px;overflow:hidden;border:1px solid #9eb5d4}
[data-motion-release] .capture{border-radius:12px}
@media(max-width:760px){
 .n16-orbit{margin-inline:clamp(16px,5vw,28px);padding:20px 14px;border-radius:24px}
 .n16-orbit-head{align-items:flex-start;flex-direction:column;margin-bottom:12px}
 .n16-orbit-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:4px;padding:8px 4px 14px;perspective:none;overscroll-behavior-x:contain}
 .n16-orbit-item{flex:0 0 85%;scroll-snap-align:start}
 html[data-r16-ready] .n16-orbit-item:not([data-current=true]) .n16-orbit-media,html[data-r16-ready] .n16-orbit-item[data-side=right]:not([data-current=true]) .n16-orbit-media{transform:none}
 .n16-orbit-label strong{font-size:1.6rem}
 .n16-timeline-intro{grid-template-columns:1fr;gap:14px}
 .n16-timeline-visual{display:flex;align-items:center;gap:18px}
 .n16-timeline-visual svg{max-width:140px}
 [data-motion-release] .n7-service{min-height:0}
 [data-motion-release] .project-visual picture{border-radius:0;border-inline:0}
}
html[data-motion=reduce] .n16-flow-line,html[data-motion=reduce] .n16-orbit-media,html[data-motion=reduce] .n7-service:after,html[data-motion=reduce] .primary:after{transition:none!important;animation:none!important;transform:none!important}
@media(prefers-reduced-motion:reduce){.n16-flow-line,.n16-orbit-media,.n7-service:after,.primary:after{transition:none!important;animation:none!important;transform:none!important}}
`;