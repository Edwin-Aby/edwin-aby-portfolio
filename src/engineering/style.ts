/** All the styling for the engineering half, sent inside each page so there is nothing else to wait for. */
export const style = `
@font-face{font-family:A;src:url(/engineering/fonts/atkinson-2.woff2)format("woff2");font-weight:400 800;font-display:swap}
@view-transition{navigation:auto}
:root{--g:#dfe3e6;--key:#f5f7f8;--ink:#12161b;--soft:#434b54;--blue:#1b46b8;--line:#b4bbc1;--pad:clamp(20px,5vw,76px);--ease:cubic-bezier(.16,1,.3,1);color-scheme:light}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;scroll-padding-top:88px;-webkit-text-size-adjust:100%}
body{background:var(--g);color:var(--ink);font:400 18px/1.55 A,Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}ul,ol,dl{padding:0;list-style:none}dd{margin:0}
::selection{background:var(--blue);color:#fff}
:focus-visible{outline:3px solid var(--blue);outline-offset:4px;border-radius:4px}
h1,h2,h3{font-weight:760;letter-spacing:-.035em;line-height:1;text-wrap:balance}
.skip{position:fixed;z-index:9;top:-80px;left:16px;padding:12px 18px;background:var(--ink);color:#fff}.skip:focus{top:12px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}

/* Keycaps: every control on this side is a key you can press */
.key{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 20px;border:0;border-radius:9px;background:var(--key);color:var(--ink);box-shadow:0 5px 0 #a9b1b8,0 9px 16px -6px #12161b59;font:650 17px/1.15 A,Arial,sans-serif;text-decoration:none;cursor:pointer;transition:transform .12s,box-shadow .12s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.key:hover{transform:translateY(1px);box-shadow:0 4px 0 #a9b1b8,0 7px 12px -5px #12161b59}
.key:active,.key[aria-pressed=true]{transform:translateY(4px);box-shadow:0 1px 0 #a9b1b8,0 2px 5px -2px #12161b59}
.key.main{background:var(--blue);color:#fff;box-shadow:0 5px 0 #0f2c7c,0 9px 16px -6px #12161b80}
.key.main:hover{box-shadow:0 4px 0 #0f2c7c,0 7px 12px -5px #12161b80}.key.main:active,.key.main[aria-pressed=true]{box-shadow:0 1px 0 #0f2c7c}
.keys{display:flex;flex-wrap:wrap;gap:16px 14px;pointer-events:auto}

header.top{position:fixed;z-index:5;inset:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px;height:76px;padding:0 var(--pad);background:var(--g);pointer-events:none}
header.top>*{pointer-events:auto}
.brand{font-weight:760;font-size:21px;letter-spacing:-.02em;text-decoration:none;padding:10px 0}
.menu{display:flex;gap:10px}.menu .key{min-height:44px;padding:0 16px;font-size:16px}
.menu [aria-current]{background:var(--ink);color:#fff;box-shadow:0 5px 0 #000}

/* The board stays put while the words move past it */
#board{display:block;width:100%;height:100%;touch-action:pan-y}
.stage{position:fixed;inset:0;z-index:0}
.scenes{position:relative;z-index:1;pointer-events:none}
.scenes>section{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;width:min(40vw,560px);min-height:86svh;margin-left:var(--pad);padding:60px 0}
.scenes>section>*{pointer-events:auto}
.scenes>section:first-child{min-height:100svh;padding-top:96px}
.scenes h1{font-size:clamp(46px,5.4vw,88px);line-height:.96}
.scenes h2{font-size:clamp(40px,4.6vw,74px)}
.scenes h2 a{text-decoration:none}.scenes h2 a:hover{color:var(--blue)}
.scenes p{margin-top:18px;max-width:40ch;font-size:clamp(18px,1.35vw,21px);text-wrap:pretty}
.scenes .proof{padding-left:14px;border-left:3px solid var(--blue);font-weight:620}
.meta{color:var(--soft);font-size:17px!important}
.scenes .keys{margin-top:30px}
.scenes .big{margin:0;font-weight:780;font-size:clamp(96px,12vw,200px);line-height:.8;letter-spacing:-.06em}
.piano{--w:clamp(38px,3.4vw,54px);position:relative;display:flex;gap:6px;width:max-content;max-width:100%;margin-top:24px;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.piano button{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px;width:var(--w);height:140px;min-height:0;padding:0 0 10px;font-size:16px;line-height:1.1}
.piano .sharp{position:absolute;z-index:1;top:0;left:calc((100% + 6px)/8*var(--at) - 3px);width:62%;width:calc(var(--w)*.64);height:84px;padding-bottom:8px;border-radius:0 0 7px 7px;background:var(--ink);color:#fff;box-shadow:0 4px 0 #000;transform:translateX(-50%)}
.piano .down{background:var(--blue);color:#fff;box-shadow:0 1px 0 #0b2a78;translate:0 3px}
.piano kbd{display:none;font:560 13px A,Arial,sans-serif;opacity:.72}
.typed{display:none}@media(hover:hover) and (pointer:fine){.piano kbd{display:block}.typed{display:inline}}

.say{margin-top:30px;width:100%;max-width:340px}.say label{display:block;font-weight:620;font-size:17px}
.say input{width:100%;min-height:52px;margin-top:8px;padding:0 16px;border:2px solid #7b858e;border-radius:9px;background:var(--key);color:var(--ink);font:650 20px A,Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase}
.say input::placeholder{color:#5a636c;font-weight:450;letter-spacing:0;text-transform:none}
.say output{display:block;font-size:17px;color:var(--soft)}
html:not(.has-board) .say{display:none}

/* Plain sections after the board */
.plain{position:relative;z-index:2;background:var(--ink);color:#eef1f3;padding:clamp(72px,9vw,140px) var(--pad)}
.plain h2{font-size:clamp(38px,4.6vw,74px)}
.rows{margin-top:clamp(28px,4vw,56px)}
.rows>*{display:grid;grid-template-columns:minmax(180px,.42fr) 1fr;gap:4px 32px;padding:20px 0;border-top:1px solid #3a424b;font-size:19px}
.rows dt,.rows b{font-weight:680}.rows span,.rows dd{color:#c5ccd2}
.rows a{text-underline-offset:4px}
footer{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:10px 32px;align-items:center;justify-content:space-between;padding:26px var(--pad);background:var(--ink);color:#c5ccd2;border-top:1px solid #3a424b;font-size:17px}
footer a{display:inline-flex;align-items:center;min-height:44px;text-underline-offset:4px}
footer b{color:#fff}
[hidden]{display:none!important}

/* A project page */
.case{padding:0 var(--pad)}
.case-top{position:relative;display:flex;flex-direction:column;justify-content:center;min-height:min(92svh,860px);padding:96px 0 48px;pointer-events:none}
.case-top>*{pointer-events:auto;max-width:min(42vw,620px)}
.case-top h1{margin-top:12px;font-size:clamp(50px,6.4vw,108px);line-height:.94}
.case-top .line{margin-top:20px;font-size:clamp(20px,1.7vw,25px);line-height:1.4;text-wrap:pretty}
.case-top .meta{margin-top:14px}.case-top .keys{margin-top:30px}
.case-stage{position:absolute;inset:0;height:min(92svh,860px)}
.back{display:inline-flex;align-items:center;min-height:44px;font-weight:620;text-underline-offset:5px}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:clamp(32px,4vw,64px);padding:clamp(40px,5vw,80px) 0;border-top:1px solid var(--line)}
@media(min-width:900px){.steps:has(>:nth-child(4)){grid-template-columns:1fr 1fr}}
.steps h2{font-size:27px;letter-spacing:-.02em;line-height:1.15}.steps p{margin-top:10px;max-width:58ch;color:#2a3138;text-wrap:pretty}
.shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:16px;padding-bottom:clamp(48px,6vw,96px)}
.shots img{display:block;width:100%;height:auto;border-radius:10px;background:#cbd1d5}
.shots.tall{grid-template-columns:repeat(4,1fr)}
.next{display:block;margin:0 calc(var(--pad)*-1);padding:clamp(44px,6vw,88px) var(--pad);background:var(--blue);color:#fff;text-decoration:none}
.next strong{display:block;margin-top:4px;font-weight:760;font-size:clamp(42px,7vw,112px);line-height:1;letter-spacing:-.045em}
.next i{display:inline-block;font-style:normal;transition:transform .4s var(--ease)}.next:hover i{transform:translateX(12px)}

.demo{display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1fr);gap:24px clamp(32px,5vw,88px);margin:0 calc(var(--pad)*-1);padding:clamp(40px,5vw,76px) var(--pad);background:var(--ink);color:#eef1f3}
.demo h2{font-size:clamp(34px,4vw,60px)}.demo>div p{margin-top:14px;max-width:40ch;color:#c5ccd2}
.demo label{display:flex;justify-content:space-between;gap:16px;font-weight:620}
.demo input[type=text]{width:100%;min-height:58px;margin-top:10px;padding:0 18px;border:2px solid #77818b;border-radius:9px;background:#1c222a;color:#fff;font:500 21px A,Arial,sans-serif}
.demo input:focus-visible{outline-color:#f0a020}
.demo input[type=range]{width:100%;height:44px;margin-top:8px;accent-color:#f0a020;cursor:pointer}
.demo .keys{margin-top:16px;gap:14px 10px}.demo .key{min-height:44px;padding:0 14px;font-size:16px;font-weight:560;box-shadow:0 4px 0 #8c959d}
.demo output{display:block;min-height:190px;margin-top:26px;padding-top:20px;border-top:1px solid #3a424b}
.demo strong{display:block;margin-bottom:12px;font-size:clamp(22px,2vw,29px);line-height:1.2;letter-spacing:-.02em}.demo .no{color:#ffb84a}
.demo output span{display:flex;justify-content:space-between;gap:20px;padding:7px 0}.demo i{font-style:normal;color:#c5ccd2}.demo output b{text-align:right}
.demo .pick{display:flex;align-items:center;justify-content:space-between;gap:8px 16px;padding:8px 0;border-bottom:1px solid #3a424b;font-weight:450}
.demo .pick b{display:block;font-weight:620}.demo select{min-height:46px;max-width:52%;padding:0 10px;border:2px solid #77818b;border-radius:9px;background:#1c222a;color:#fff;font:500 17px A,Arial,sans-serif}
.demo+.steps{border-top:0}
html:not(.js) .demo{display:none}

dialog{width:100vw;height:100dvh;max-width:none;max-height:none;padding:0;border:0;background:#1c0716}
dialog div,dialog iframe{display:block;width:100%;height:100%;border:0}
dialog form{position:absolute;z-index:1;top:14px;left:14px}

/* CV */
.cv{max-width:900px;margin:0 auto;padding:120px var(--pad) 90px}
.cv-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:20px 32px;padding-bottom:28px}
.cv h1{font-size:clamp(50px,7vw,92px)}
.cv-head p{margin-top:12px;max-width:44ch;font-size:20px}
.cv .links{display:flex;flex-wrap:wrap;gap:0 26px}.cv .links a{display:inline-flex;align-items:center;min-height:44px;text-underline-offset:4px;overflow-wrap:anywhere}
.cv section{padding:28px 0;border-top:2px solid var(--ink)}
.cv h2{margin-bottom:16px;font-size:25px;letter-spacing:-.02em}
.cv li,.cv dl>div{display:grid;grid-template-columns:1fr auto;gap:2px 28px}
.cv li+li,.cv dl>div+div{margin-top:18px}
.cv h3{font-size:19px;font-weight:680;letter-spacing:0;line-height:1.35}
.cv li p{grid-column:1/-1;max-width:70ch;color:var(--soft);font-size:17px;line-height:1.5}
.cv li span{color:var(--soft);font-size:17px;white-space:nowrap}
.cv dl>div{grid-template-columns:210px 1fr}.cv dt{font-weight:680}

@media screen and (max-width:899px){
  header.top{height:62px;background:var(--g)}
  .menu{position:fixed;z-index:6;inset:auto 0 0;gap:8px;padding:10px 12px calc(14px + env(safe-area-inset-bottom));background:var(--g);border-top:1px solid var(--line)}
  .menu .key{flex:1;min-height:48px;padding:0 6px;font-size:16px}
  .keys{gap:14px 12px}.keys .key{min-height:46px;padding:0 15px;font-size:16px}
  .top>.key{min-height:44px!important;padding:0 13px!important}
  .stage{position:sticky;z-index:2;inset:0 0 auto;height:40svh;padding-top:62px;background:linear-gradient(var(--g) 94%,transparent)}
  .scenes>section{width:auto;min-height:64svh;margin:0 var(--pad);padding:14px 0 72px;justify-content:flex-start}
  .has-board .scenes>section{scroll-margin-top:calc(40svh - 88px)}
  .scenes>section:first-child{min-height:62svh;padding-top:4px}
  .scenes h1{font-size:min(10.6vw,60px)}.scenes h2{font-size:min(10.6vw,58px)}
  .scenes p{margin-top:12px;font-size:17.5px;line-height:1.5}.scenes .keys{margin-top:20px}
  .piano{--w:calc((100vw - 2*20px - 42px)/8);width:100%}.piano button{height:112px;padding:0 0 8px}.piano button:not(.sharp){flex:1;width:auto}.piano .sharp{height:66px}
  .rows>*{grid-template-columns:1fr}
  footer{padding-bottom:104px;flex-direction:column;align-items:flex-start;gap:2px}
  .case-top{min-height:0;padding:0 0 44px}
  .case-top>*{max-width:none}
  .case-top h1{font-size:min(11.5vw,60px)}.case-top .line{margin-top:14px;font-size:18px}.steps h2{font-size:23px}.next strong{font-size:min(11vw,60px)}
  .cv h1{font-size:44px}.cv-head p{font-size:18px}.plain{padding-block:56px}.plain h2{font-size:min(9.5vw,50px)}
  .case-stage{position:relative;height:36svh;margin:56px calc(var(--pad)*-1) 0}
  .demo{grid-template-columns:minmax(0,1fr)}.demo input[type=text]{font-size:18px;min-height:52px}
  .shots.tall{display:flex;margin:0 calc(var(--pad)*-1);padding-inline:var(--pad);overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none}
  .shots.tall li{flex:0 0 58vw;scroll-snap-align:center}
  .cv{padding-top:92px}.cv li,.cv dl>div{grid-template-columns:1fr}
}
@media(max-height:480px) and (orientation:landscape){.stage{display:none}.has-board .scenes>section{min-height:0;width:auto;padding:26px 0 40px;scroll-margin-top:0}.has-board .scenes>section:first-child{padding-top:78px}.case-stage{height:70svh}}
html:not(.has-board) :is(.stage,.case-stage){display:none}
html:not(.has-board) .case-top{padding-top:96px}
html:not(.js) :is([data-beat],[data-share],[data-copy],.piano){display:none}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}@view-transition{navigation:none}}
@page{size:A4;margin:13mm 15mm}
@media print{
  body{background:#fff;font-size:10.4pt;line-height:1.38}header.top,footer,.skip,.no-print{display:none!important}
  .cv{max-width:none;padding:0}.cv h1{font-size:27pt}.cv-head{padding-bottom:3mm}.cv-head p{max-width:none;margin-top:1.5mm;font-size:11.4pt}
  .cv .links{gap:0 5mm;padding-bottom:3mm}.cv .links a{min-height:0;font-size:9.6pt}
  .cv section{padding:3mm 0;border-top-width:1px}.cv h2{margin-bottom:1.8mm;font-size:12.6pt;break-after:avoid}
  .cv li,.cv dl>div{break-inside:avoid}.cv li+li,.cv dl>div+div{margin-top:1.6mm}
  .cv h3{font-size:10.8pt}.cv li p,.cv li span{font-size:10pt;line-height:1.35;color:#222}.cv dl>div{grid-template-columns:44mm 1fr}
}`;
