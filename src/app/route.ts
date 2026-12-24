import { page } from "@/engineering/shell";

export const dynamic = "force-static";

/* The front page: one name, two doors. Each half of the name is set in the type of the side it opens. */
const css = `
@font-face{font-family:A;src:url(/engineering/fonts/atkinson-2.woff2)format("woff2");font-weight:400 800;font-display:swap}
@font-face{font-family:B;src:url(/engineering/fonts/bodoni-edwin.woff2)format("woff2");font-display:swap}
@view-transition{navigation:auto}
*{box-sizing:border-box;margin:0}
body{background:#120605;font:400 19px/1.4 A,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
main{display:flex;height:100svh;min-height:500px;overflow:hidden}
a{--e:cubic-bezier(.16,1,.3,1);position:relative;isolation:isolate;flex:1 1 0;min-width:0;overflow:hidden;text-decoration:none;transition:flex-grow .8s var(--e)}
.m{background:#6b1c10;color:#f3f0e7}.e{background:#dfe3e6;color:#12161b}
.m img{position:absolute;z-index:-2;inset:0;width:100%;height:100%;object-fit:cover;object-position:62% 50%;transition:transform 1.2s var(--e)}
.m:before{position:absolute;z-index:-1;inset:0;background:linear-gradient(0deg,#120605e6,#12060522 45%,#12060500),#ee3b22;background-blend-mode:normal;mix-blend-mode:multiply;content:"";transition:opacity .7s}
.m:after{position:absolute;z-index:-1;inset:55% 0 0;background:linear-gradient(0deg,#120605d9,#12060500);content:""}
canvas{position:absolute;z-index:-1;inset:0;display:block;width:100%;height:86%}
b{position:absolute;top:50%;font-weight:400;font-size:min(17vw,46svh);line-height:1;letter-spacing:-.04em;white-space:nowrap;transform:translateY(-60%)}
.m b{right:.07em;font-family:B,"Times New Roman",serif}.e b{left:.09em;font-weight:780;letter-spacing:-.06em}
span.l{position:absolute;right:clamp(20px,5vw,76px);bottom:clamp(24px,5vh,48px);left:clamp(20px,5vw,76px)}
strong{display:block;font-size:clamp(34px,3.5vw,58px);line-height:1.1;letter-spacing:-.03em}
.m strong{font-weight:400;font-family:B,"Times New Roman",serif;letter-spacing:-.02em}.e strong{font-weight:760}
strong i{display:inline-block;font:500 .7em A,Arial,sans-serif;transition:transform .4s var(--e)}
a:focus-visible{outline:4px solid #f0a020;outline-offset:-8px}
a:hover,a:focus-visible{flex-grow:1.22}a:hover:before{opacity:.12}a:hover img{transform:scale(1.03)}a:hover i{transform:translate(4px,-4px)}
.m{animation:l 1s var(--e) both}.e{animation:r 1s var(--e) both}
@keyframes l{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0)}}@keyframes r{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@media(max-width:767px),(orientation:portrait){
main{flex-direction:column}b{top:auto;font-size:min(35vw,24svh);transform:none}
.m b{right:auto;bottom:.02em;left:16px}.e b{top:.04em;left:16px}
.m .l{top:max(22px,env(safe-area-inset-top));bottom:auto}strong{font-size:38px}
.m:after{inset:0 0 45%;background:linear-gradient(180deg,#120605cc,#12060500)}
canvas{top:33%;height:41%}
.m{animation-name:u}.e{animation-name:d}}
@keyframes u{from{clip-path:inset(100% 0 0)}to{clip-path:inset(0)}}@keyframes d{from{clip-path:inset(0 0 100%)}to{clip-path:inset(0)}}
@media(max-height:480px) and (orientation:landscape){main{min-height:0}b{transform:translateY(-82%)}canvas{height:72%}}
@media(prefers-reduced-motion:reduce){*,*:before{animation:none!important;transition:none!important}@view-transition{navigation:none}}`;

const photo = (width: number) => `/_next/image?url=%2Fimages%2Fhero%2Fraft.jpg&amp;w=${width}&amp;q=75`;

export function GET() {
  return page({
    title: "Edwin Aby - Media and engineering",
    description: "Edwin Aby makes photographs and films, and builds AI agents, Android apps and web apps.",
    path: "/", image: "/share/edwin-aby.jpg", css, bare: true, scene: "wave",
    body: `<main><h1 class="sr">Edwin Aby</h1><a class="m" href="/media"><img src="${photo(828)}" srcset="${[640, 828, 1200, 1920].map((width) => `${photo(width)} ${width}w`).join(",")}" sizes="(max-width:767px) 36vh,60vw" alt="" fetchpriority="high"><b aria-hidden="true">Edwin</b><span class="l"><strong>Media <i aria-hidden="true">↗</i></strong>Photographs, films and editing</span></a><a class="e" href="/engineering"><canvas id="board" aria-hidden="true"></canvas><b aria-hidden="true">Aby</b><span class="l"><strong>Engineering <i aria-hidden="true">↗</i></strong>AI agents, Android and web apps</span></a></main>`,
  });
}
