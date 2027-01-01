// @ts-nocheck
// Facto wallet as a Grok Page. Change only the marked lines: pictures, and language for English chats.
import { Floating, Image, definePage, useEffect, useRef, useState } from "grok/canvas";

export const page = definePage({
  tools: {
    wallet: { tool: "user-Facto/get_wallet", args: {} },
    cards: { tool: "user-Facto/get_my_cards", args: { lang: "zh" } }, // language 2 of 2
    alerts: { tool: "user-Facto/list_opportunities", args: {} },
    scopes: { tool: "user-Facto/get_permissions", args: {} },
    store: { tool: "user-Facto/get_context", args: { amount: 50, currency: "USD", channel: "in_person" } },
    food: { tool: "user-Facto/get_context", args: { amount: 40, currency: "USD", channel: "online", merchant: "Uber Eats" } },
    ride: { tool: "user-Facto/get_context", args: { amount: 30, currency: "USD", channel: "online", merchant: "Uber" } },
    ai: { tool: "user-Facto/get_context", args: { amount: 20, currency: "USD", channel: "online", merchant: "OpenAI" } },
    record: { tool: "user-Facto/record_event" },
    save: { tool: "user-Facto/save_profile" },
    dismiss: { tool: "user-Facto/acknowledge_opportunity" },
    access: { tool: "user-Facto/manage_access" },
  },
});
const LANG = "zh"; // language 1 of 2

const CSS_TEXT = `:root{--bg:#f5f5f5;--canvas:#fcfcfc;--text:#1c1c1c;--muted:#6b6b6b;--line:#eaeaea;--float:0 0 0 1px rgba(0,0,0,.05),0 2px 10px rgba(0,0,0,.06);--ease:cubic-bezier(.22,1,.36,1);--up:cubic-bezier(.22,1,.36,1);--press:cubic-bezier(.22,1,.36,1)}
@supports(transition-timing-function:linear(0,1)){:root{--up:linear(0,0.0355,0.1207,0.2308,0.3491,0.4647,0.5709,0.6645,0.7442,0.81,0.8629,0.9046,0.9364,0.9602,0.9775,0.9896,0.9977,1.0029,1.0059,1.0073,1.0077,1.0075,1.0068,1.006,1.0051,1.0042,1.0033,1.0026,1.002,1);--press:linear(0,0.0404,0.1412,0.2758,0.4232,0.5684,0.7009,0.8146,0.9068,0.9771,1.0272,1.0595,1.0771,1.0834,1.0813,1.0737,1.0629,1.0507,1.0384,1.0271,1.0173,1.0092,1.0029,0.9984,0.9955,0.9938,0.9931,0.9931,0.9937,1)}}
*{box-sizing:border-box}
@property --page{syntax:'<color>';inherits:true;initial-value:#fcfcfc}
html:has(>body[data-page=home]){--page:#f5f5f5!important}
html{background:var(--page)!important;--page:#fcfcfc;transition:--page .3s;-webkit-text-size-adjust:100%}
body{margin:0;padding:0!important;background:var(--page)!important;color:var(--text);font:15px/22px -apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC","Hiragino Sans GB","Microsoft YaHei",system-ui,sans-serif;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
button,input{font:inherit;color:inherit}button{appearance:none;border:0;background:none;padding:0;text-align:inherit;cursor:pointer}
button:focus-visible,input:focus-visible{outline:2px solid var(--text);outline-offset:2px}
h1,h2,p,ul{margin:0;padding:0}ul{list-style:none}b{font-weight:600}
#app,.over>div{max-width:480px;margin:0 auto;display:flex;flex-direction:column}#app{padding-bottom:calc(var(--cursor-canvas-bottom-inset,0px) + 104px)}html{overflow-x:clip}button,nav{touch-action:manipulation;-webkit-user-select:none;user-select:none}img{-webkit-touch-callout:none;-webkit-user-drag:none}
#port[data-own]{position:relative;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none;background:var(--page)}#port[data-own]::-webkit-scrollbar{display:none}#port[data-own]>#app{min-height:calc(100% + 2px);padding-bottom:calc(var(--dock,112px) + 24px)}#app[data-back] :is(.bar,.col>:not(.face)){opacity:var(--dim)}#app[data-back] .face{scale:var(--small)}#port[data-own] .bar{top:0}
#pull{position:absolute;z-index:1;top:0;left:50%;width:34px;height:34px;margin-left:-17px;display:grid;place-items:center;color:var(--muted);opacity:0;pointer-events:none}#pull[data-spin] svg{animation:spin .8s linear infinite}
#pics{position:fixed;top:var(--cursor-canvas-top-inset,0px);left:0;width:40px;height:26px;overflow:hidden;opacity:.01;pointer-events:none;z-index:-1}#pics>div{position:absolute;inset:0}
.top{display:flex;align-items:center;gap:8px;padding:12px 12px 10px 20px}
.top>span{flex:1;font-size:14px;color:var(--muted)}
.round{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.04),0 1px 3px rgba(0,0,0,.05);transition:scale .42s var(--press)}.round:active{scale:.9}
.round[data-spin] svg{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.ico{flex:none;width:40px;height:40px;border-radius:29%;object-fit:cover;background:#e9e9eb;box-shadow:0 0 0 1px rgba(0,0,0,.05);display:grid;place-items:center;font-weight:600;color:#666}
.note{display:flex;align-items:center;gap:12px;width:calc(100% - 32px);min-height:68px;margin:4px 16px 14px;padding:10px 14px 10px 12px;border-radius:20px;background:#fff;transition:scale .42s var(--press)}.note:active{scale:.97}
.note .ico{width:44px;height:44px}.grow{flex:1;min-width:0;overflow-wrap:anywhere}.grow>*{display:block}.note b{font-size:16px;line-height:21px}.note .grow span{font-size:14px;line-height:19px;color:var(--muted)}
.dot{flex:none;width:9px;height:9px;border-radius:50%;background:#ff9f0a}.note svg{flex:none;color:#b0b0b6}
.stack{padding:4px 16px 12px}
.c{position:relative;display:block;width:100%;aspect-ratio:1.586;border-radius:12px;overflow:hidden;background:#e9e9eb;box-shadow:0 -1px 4px rgba(0,0,0,.17);transition:transform .25s var(--ease)}
.c+.c{margin-top:-48.2%}.c:active{transform:scale(.985)}.c img,.face img{display:block;width:100%;height:100%;object-fit:cover}
.c::after,.face::after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 1px rgba(255,255,255,.28),inset 0 0 0 .5px rgba(255,255,255,.14);pointer-events:none}
.plain{display:flex;align-items:center;gap:12px;padding:8px 14px}.plain b{font-size:16px}
.tip{padding:6px 20px 24px;font-size:13px;line-height:19px;color:var(--muted);text-align:center;text-wrap:balance}
#dock{position:relative;width:min(400px,calc(100vw - 40px));display:grid;align-items:center}#dock>[data-out]{position:absolute;inset:auto 0;top:50%;translate:0 -50%;pointer-events:none}
@property --l{syntax:'<length-percentage>';inherits:true;initial-value:0%}@property --r{syntax:'<length-percentage>';inherits:true;initial-value:25%}
nav{padding:5px;border-radius:34px;background:rgba(255,255,255,.86);-webkit-backdrop-filter:blur(22px) saturate(1.6);backdrop-filter:blur(22px) saturate(1.6);box-shadow:0 0 0 .5px rgba(0,0,0,.09),0 1px 2px rgba(0,0,0,.05),0 14px 34px rgba(0,0,0,.14);touch-action:none!important;transition:scale .42s var(--press)}nav[data-drag]{scale:1.025}
nav>div{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));transition:--l .46s var(--up),--r .46s var(--up)}nav>div[data-to=right]{transition:--l .56s var(--up),--r .3s var(--ease)}nav>div[data-to=left]{transition:--l .3s var(--ease),--r .56s var(--up)}nav[data-drag]>div{transition:none}
nav button,.lit span{display:grid;justify-items:center;align-content:center;gap:3px;height:54px;min-width:0;border-radius:29px;font-size:10.5px;font-weight:500;line-height:13px;white-space:nowrap;color:#77777c}nav svg{transition:scale .42s var(--press)}nav button:active svg{scale:.84}
.lit{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:29px;background:linear-gradient(#2b2b2b,#161616);pointer-events:none;clip-path:inset(0 calc(100% - var(--r)) 0 var(--l) round 29px)}.lit span{color:#fff}
.dock .btn{min-height:54px;box-shadow:0 10px 28px rgba(0,0,0,.22);font-size:16px}
.bar{position:sticky;top:var(--cursor-canvas-top-inset,0px);z-index:3;display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;gap:8px;padding:10px 12px 16px;background:linear-gradient(var(--canvas) 55%,transparent)}
.bar .round{box-shadow:var(--float)}.bar h1{grid-column:2;justify-self:center;max-width:100%;min-height:40px;padding:9px 18px;border-radius:999px;background:#fff;box-shadow:var(--float);font-size:16px;font-weight:500;line-height:22px;overflow-wrap:anywhere;text-align:center}
.col{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;padding:0 12px 28px}
.face{position:relative;aspect-ratio:1.586;border-radius:12px;overflow:hidden;background:#e9e9eb;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 8px 24px rgba(0,0,0,.14);margin-bottom:6px}
.box{padding:16px;border:1px solid var(--line);border-radius:24px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.04)}
.stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.stats>div{padding:12px 14px;border-radius:14px;background:linear-gradient(#f6f6f6,#f6f6f6);font-size:13px;line-height:18px;color:var(--muted)}.stats b{display:block;margin:2px 0;font-size:min(26px,6.6vw);line-height:32px;letter-spacing:-.02em;color:var(--text);font-variant-numeric:tabular-nums}
[role=heading]{font-size:15px;font-weight:600;line-height:20px}.box [role=heading]{margin-bottom:4px}
.line{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:8px 0;line-height:20px}.line+.line{border-top:1px solid #f0f0f0}.line b{font-weight:500}.line .ico{width:36px;height:36px}.line .grow>span,.sub{font-size:13px;line-height:18px;color:var(--muted)}.line>b{flex:none;font-size:17px;font-weight:600;font-variant-numeric:tabular-nums}
.small{flex:none;padding:7px 14px;border-radius:999px;background:linear-gradient(#eee,#eee);font-size:13px;font-weight:500;line-height:18px}
.none{padding:10px 0 2px;font-size:14px;color:var(--muted)}
.btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:46px;padding:10px 18px;border-radius:999px;background:linear-gradient(#eee,#eee);font-weight:500;text-align:center;transition:scale .42s var(--press)}.btn:active:not(:disabled){scale:.97}.btn.main{background:linear-gradient(#2e2e2e,#1a1a1a);color:#fff}.btn:disabled{opacity:.5;cursor:default}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}
.veil{position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.36);opacity:0;transition:opacity .3s}
.sheet{position:fixed;z-index:21;left:8px;right:8px;bottom:8px;max-width:464px;margin:0 auto;padding:20px;border-radius:36px;background:#fff;overflow-y:auto;overscroll-behavior:contain;box-shadow:0 0 0 .5px rgba(0,0,0,.06),0 12px 40px rgba(0,0,0,.18);translate:0 calc(100% + 240px);transition:translate .56s var(--up)}
.on.veil{opacity:1}.on.sheet{translate:0 0}
.head{display:flex;align-items:flex-start;gap:12px;margin-bottom:10px}.head>div{flex:1;min-width:0}.head [role=heading]{padding-top:4px;font-size:20px;line-height:26px;overflow-wrap:anywhere}.head p{margin-top:2px;font-size:14px;line-height:20px;color:var(--muted)}.head .round{width:36px;height:36px;background:#f0f0f0;box-shadow:none}
.sheet[data-touch]{left:0;right:0;max-width:none;padding-bottom:max(24px,var(--foot,42px));border-radius:32px 32px 0 0}.sheet[data-touch]::before{content:'';position:absolute;top:7px;left:50%;width:36px;height:5px;margin-left:-18px;border-radius:3px;background:#dcdcdf}.sheet[data-tall]{display:flex;flex-direction:column}
.big{flex:0 1 112px;min-height:72px;display:flex;align-items:center;justify-content:center;gap:2px;margin:0!important;font-size:60px;font-weight:600;line-height:1.1;letter-spacing:-.035em;font-variant-numeric:tabular-nums;white-space:nowrap}.big>i{font-style:normal;color:#b4b4b9}.big[data-on]>i{color:inherit}.big b{display:inline-block;font-weight:inherit}.big b[data-c]{margin-right:.04em}
.big u{flex:none;width:3px;height:.8em;margin-left:3px;border-radius:2px;background:linear-gradient(#1c1c1c,#1c1c1c);animation:blink 1.1s steps(1) infinite}@keyframes blink{50%{opacity:0}}.big input{width:1ch;height:auto;min-width:1ch;max-width:8ch;margin:0;padding:0;border:0;border-radius:0;background:none;font-size:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;outline:none!important}.big input::placeholder{color:#b4b4b9}
.rows{flex:none;border-radius:20px;background:linear-gradient(#f5f5f5,#f5f5f5)}.rows>label{position:relative;display:flex;align-items:center;gap:16px;min-height:52px;margin:0;padding:0 16px;font-size:16px;font-weight:400}.rows>label+label::before{content:'';position:absolute;top:0;left:16px;right:0;height:1px;background:linear-gradient(#e6e6e8,#e6e6e8)}
.rows>label>span{flex:none}.rows>label>input[type=text]{flex:1;min-width:0;height:52px;margin:0;padding:0;border-radius:0;background:none;text-align:right;outline:none}.rows>label:has(:focus-visible){outline:2px solid var(--text);outline-offset:-2px;border-radius:20px}.rows input::placeholder{color:#a4a4a9}
.rows>label>b{flex:1;text-align:right;font-weight:500}.rows>label>svg{flex:none;margin-left:-10px;color:#b0b0b6}.rows>label>input[type=date]{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;opacity:0;cursor:pointer}.rows input::-webkit-calendar-picker-indicator{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;cursor:pointer}
.sheet[data-small]{padding:18px 18px max(16px,var(--foot,16px))}.sheet[data-small] .head{margin:0}.sheet[data-small] .big{min-height:60px;flex-basis:66px}.sheet[data-small] .rows>label,.sheet[data-small] .rows>label>input[type=text]{min-height:44px;height:44px}.sheet[data-small] .keys{padding-top:4px;gap:0}
.sheet:not([data-tall]) .big{height:104px}
.keys{flex:0 1 auto;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(40px,58px);gap:2px;margin-top:auto;padding-top:10px}.keys button{display:grid;place-items:center;border-radius:18px;font-size:26px;font-weight:500;line-height:1;transition:background-color .3s,scale .42s var(--press)}.keys button:active{scale:.9;background-color:#ececee;transition-duration:0s,.42s}
.look{gap:14px}.part{display:flex;align-items:center;gap:7px;padding:14px 6px 0;font-size:20px!important;line-height:26px!important;letter-spacing:-.01em}.part i{min-width:22px;padding:0 7px;border-radius:11px;background:linear-gradient(#e6e6e9,#e6e6e9);font-size:13px;font-style:normal;line-height:22px;text-align:center;color:#55555a}
.reel{display:grid;grid-auto-flow:column;justify-content:start;gap:12px;margin:0 -12px;padding:2px 12px 20px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:12px;scrollbar-width:none}.reel::-webkit-scrollbar{display:none}.reel>*{scroll-snap-align:start}
.look button{position:relative;overflow:hidden;transition:scale .42s var(--press)}.look .reel>button:active,.perk:active{scale:.97}.art{position:absolute;display:block;aspect-ratio:1.586;border-radius:12px;overflow:hidden;background:linear-gradient(120deg,#4a4a4e,#1d1d1f);box-shadow:0 0 0 .5px rgba(255,255,255,.25),0 10px 30px rgba(0,0,0,.35)}.art img{display:block;width:100%;height:100%;object-fit:cover}
.hero{display:flex;flex-direction:column;width:min(calc(100vw - 56px),400px);height:316px;padding:20px;border-radius:32px;background:radial-gradient(120% 80% at 15% 0,#3b3b3e,#121213 75%);box-shadow:0 5px 14px rgba(0,0,0,.16);color:#fff}.reel[data-one]{overflow:visible}[data-one] .hero{width:min(calc(100vw - 24px),456px)}.hero>.art{right:-46px;bottom:-54px;width:270px;rotate:-14deg}
.chips{display:flex;gap:6px}.chips i{padding:5px 11px;border-radius:99px;background:linear-gradient(rgba(255,255,255,.15),rgba(255,255,255,.15));font-size:13px;font-style:normal;font-weight:500;line-height:18px}.chips i[data-on]{background:linear-gradient(#fff,#fff);color:#141414}
.hero .num{margin-top:10px;font-size:88px;font-weight:700;line-height:92px;letter-spacing:-.06em}.hero .what{font-size:16px;font-weight:500;line-height:22px}.fuel{display:block;width:130px;height:6px;margin-top:12px;border-radius:3px;overflow:hidden;background:linear-gradient(rgba(255,255,255,.2),rgba(255,255,255,.2))}.fuel u{display:block;height:100%;border-radius:3px;background:linear-gradient(#fff,#fff)}.rest strong{display:block;font-size:17px;font-weight:600;line-height:23px;color:#fff}.rest{margin-top:7px;max-width:130px;font-size:13px;line-height:18px;color:#b4b4b8}
.news{display:block;width:164px;height:208px;border-radius:26px;background:linear-gradient(#fff,#fff);box-shadow:0 0 0 1px rgba(0,0,0,.05),0 6px 20px rgba(0,0,0,.07)}.news>.art{left:16px;top:18px;width:200px;rotate:-5deg}.news>.in{position:absolute;inset:auto 0 0;display:grid;justify-items:start;gap:1px;padding:34px 16px 15px;background:linear-gradient(rgba(255,255,255,0),#fff 32%)}.news i{margin-bottom:3px;padding:3px 9px;border-radius:99px;background:linear-gradient(#1c1c1c,#1c1c1c);font-size:11.5px;font-style:normal;font-weight:500;line-height:16px;color:#fff}.news b{font-size:36px;font-weight:700;line-height:40px;letter-spacing:-.04em}.news .in>span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;max-width:100%;font-size:14px;line-height:19px;text-align:left;color:#55555a;overflow:hidden;overflow-wrap:anywhere}
.bento{display:grid;grid-template-columns:1fr 1fr;gap:12px}.perk{display:flex;flex-direction:column;height:182px;padding:16px;border-radius:26px;background:linear-gradient(#fff,#fff);box-shadow:0 0 0 1px rgba(0,0,0,.05),0 6px 20px rgba(0,0,0,.05)}.perk .round{position:absolute;top:14px;right:14px;width:36px;height:36px;background:linear-gradient(#f2f2f4,#f2f2f4);box-shadow:none}.perk b{font-size:42px;font-weight:700;line-height:44px;letter-spacing:-.05em}.perk>span:nth-of-type(2){margin-top:3px;font-size:15px;font-weight:500;line-height:20px}.perk small{font-size:12.5px;line-height:17px;color:var(--muted)}.perk>.art{left:16px;right:16px;top:128px;box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 -4px 18px rgba(0,0,0,.16)}
.perk[data-wide]{grid-column:1/-1;height:186px;padding:20px;background:radial-gradient(120% 110% at 0 0,#3b3b3e,#121213 75%);color:#fff}.perk[data-wide] .round{display:none}.perk[data-wide] b{font-size:76px;line-height:78px}.perk[data-wide]>span:nth-of-type(2){font-size:17px;line-height:23px}.perk[data-wide] small{font-size:13px;color:#b4b4b8}.perk[data-wide]>.art{left:auto;right:-40px;top:52px;width:232px;rotate:-12deg}
.tale{display:flex;align-items:center;gap:12px;padding:6px 0 10px}.tale b{font-size:64px;font-weight:700;line-height:68px;letter-spacing:-.05em}.tale i{padding:5px 12px;border-radius:99px;background:linear-gradient(#efeff1,#efeff1);font-size:13px;font-style:normal;font-weight:500;line-height:18px}.say{padding:10px 0;border-top:1px solid #f0f0f0;font-size:15px;line-height:21px}
.cover{position:fixed;inset:0;overflow:hidden;background:radial-gradient(90% 90% at 50% 100%,#fff,#ececee 75%);container-type:size}.cover>svg{position:absolute;top:9cqh;left:50%;width:auto;height:max(18px,6cqh);translate:-50% 0}.cover>div{position:absolute;left:50%;top:23cqh;width:min(60cqw,100cqh);aspect-ratio:1.586;margin-left:calc(min(60cqw,100cqh)/-2);border-radius:4.4cqh;overflow:hidden;background:linear-gradient(120deg,#4a4a4e,#1d1d1f);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.2),0 -.6cqh 3cqh rgba(0,0,0,.22);transform-origin:50% 0}.cover img{display:block;width:100%;height:100%;object-fit:cover}
.h{margin:16px 0 10px}
.offers{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(160px,1fr);gap:10px;overflow-x:auto;scrollbar-width:none}.offers::-webkit-scrollbar{display:none}
.offer{display:flex;flex-direction:column;min-width:0;padding:14px 14px 0;border-radius:22px;overflow:hidden;background:radial-gradient(130% 90% at 50% 0,#343434,#141414 70%);color:#fff;transition:scale .42s var(--press)}.offer:active{scale:.97}
.offer>span:first-child{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}.offer>span>b{font-size:28px;line-height:34px;letter-spacing:-.02em}.offer i{padding:5px 13px;border-radius:999px;background:#fff;font-size:13px;font-style:normal;font-weight:600;line-height:18px;color:#141414;white-space:nowrap}
.offer>b{font-size:14px;font-weight:500;line-height:19px;overflow-wrap:anywhere}.offer>span:nth-of-type(2){margin:2px 0 14px;font-size:13px;line-height:18px;color:#a3a3a3}
.offer>img{display:block;width:100%;height:44px;margin-top:auto;object-fit:cover;object-position:50% 0;border-radius:10px 10px 0 0;box-shadow:0 0 0 .5px rgba(255,255,255,.28),0 -6px 18px rgba(0,0,0,.35)}
.offer[data-on]{background:linear-gradient(#f3f3f3,#f3f3f3);color:var(--text)}.offer[data-on] i{background:#e2e2e2;font-weight:500;color:#444}.offer[data-on]>span:nth-of-type(2){color:var(--muted)}
label{display:block;margin-top:14px;font-size:14px;font-weight:500}label input{display:block;width:100%;height:48px;margin-top:6px;padding:0 14px;border:0;border-radius:14px;background:#f5f5f5;font-size:16px;font-weight:400;appearance:none}
.msg{margin-top:14px;font-size:14px;line-height:20px;color:var(--text)}.msg:empty{display:none}
.find{flex:none;display:flex;align-items:center;gap:10px;height:46px;margin:4px 0 8px;padding:0 14px;border-radius:15px;background:linear-gradient(#f3f3f4,#f3f3f4);color:#8a8a90}.find:has(:focus-visible){outline:1.5px solid #c4c4c9;outline-offset:-1.5px}.find input{flex:1;min-width:0;height:46px;margin:0;padding:0;border-radius:0;background:none;color:var(--text);outline:none}.find input::placeholder{color:#8a8a90}
.pick{flex:1;min-height:0;margin:0 -20px;padding:0 20px 8px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.pick::-webkit-scrollbar{display:none}.pick>div+div{border-top:1px solid #f0f0f0}
.brand{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;padding:10px 0;transition:opacity .2s}.brand:disabled{cursor:default}.brand:disabled>.mini{opacity:.45}.brand b{font-weight:500;font-size:16px;line-height:21px}.brand .grow>span{font-size:13px;line-height:18px;color:var(--muted)}
.mini{flex:none;display:grid;place-items:center;width:66px;aspect-ratio:1.588;border-radius:7px;background:var(--cards,none) 0 0/800% auto no-repeat,linear-gradient(#ececee,#ececee);box-shadow:0 0 0 1px rgba(0,0,0,.06),0 2px 6px rgba(0,0,0,.1);font-weight:600;color:#77777c}
.tick{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #d4d4d8;color:transparent;transition:background-color .2s,scale .42s var(--press)}.brand[data-on] .tick{background:linear-gradient(#1c1c1c,#1c1c1c);box-shadow:none;color:#fff}.brand>svg{flex:none;color:#b0b0b6;transition:rotate .3s var(--ease)}.brand[data-open]>svg{rotate:90deg}.brand[data-more]:not([data-on])>.tick,.brand[data-on]>svg,.brand:disabled>.tick{display:none}
.more{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .36s var(--ease),opacity .24s}.more[data-open]{grid-template-rows:1fr;opacity:1}.more>div{min-height:0;overflow:hidden}.more p{padding:2px 0 8px;font-size:13px;line-height:18px;color:var(--muted)}
.opts{display:flex;flex-wrap:wrap;gap:8px;padding:1px 1px 14px}.opts button{min-height:40px;padding:8px 15px;border-radius:20px;background:linear-gradient(#f3f3f4,#f3f3f4);font-size:15px;line-height:20px;transition:scale .42s var(--press)}.opts button:active:not(:disabled){scale:.95}.opts button[data-on]{background:linear-gradient(#1c1c1c,#1c1c1c);color:#fff}.opts button:disabled{color:#a4a4a9;cursor:default}
.sheet[data-list]{display:flex;flex-direction:column}.sheet[data-list]>.btn{flex:none;min-height:52px;margin-top:10px;font-size:16px}.sheet[data-list]>.msg{flex:none;margin-top:10px}
.lead{padding:16px 0 6px;font-size:13px;line-height:18px;color:var(--muted)}.pick>.lead{border:0}.brand.slim{min-height:52px}.brand.slim+.brand.slim{border-top:1px solid #f0f0f0}.brand.slim:not([data-on])>.tick{visibility:hidden}.brand.slim>.sub{flex:none}
.set{min-height:54px;font-size:16px}.set>span:first-child{flex:none}.set>.grow{color:var(--muted);text-align:right}.set>.grow[data-none]{color:#a4a4a9}.set>svg{flex:none;margin-left:-4px;color:#b0b0b6}
.toast{position:fixed;z-index:30;left:50%;bottom:96px;display:flex;align-items:center;gap:14px;max-width:calc(100% - 32px);width:max-content;padding:12px 18px;border-radius:22px;background:linear-gradient(#222,#222);color:#fff;font-size:14px;line-height:20px;box-shadow:0 8px 24px rgba(0,0,0,.2);transform:translateX(-50%)}.toast button{flex:none;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.full{display:grid;place-content:center;justify-items:center;gap:8px;padding:72px 28px;text-align:center}.full p{color:var(--muted);max-width:300px;text-wrap:balance}.full .btn{width:auto;margin-top:10px}
.sk{border-radius:16px;background:linear-gradient(90deg,#ebebeb 25%,#f3f3f3 50%,#ebebeb 75%);background-size:200% 100%;animation:sk 1.4s linear infinite}@keyframes sk{to{background-position:-200% 0}}
.over{position:fixed;inset:0;z-index:5;overflow:hidden;pointer-events:none}.over>div{position:absolute}
.gain{padding:0;overflow:hidden}.gtop{container-type:inline-size;display:grid;gap:36px;padding:44px 24px 28px;background:linear-gradient(#141414,#141414);color:#fff}
.fig{display:grid;justify-items:center;gap:12px;text-align:center}.fig b{font-weight:700;line-height:.95;letter-spacing:-.05em;font-variant-numeric:tabular-nums;white-space:nowrap;color:#4ade80}.fig span{color:#fff;font-size:17px;line-height:24px;font-weight:500;text-wrap:balance}
.bars{display:grid;gap:18px}.bars>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;font-size:14px;line-height:20px;color:#a3a3a3}.bars b{font-weight:500}.bars>div+div{color:#fff}
.bars p{grid-column:1/-1;display:flex;gap:2px;height:14px;border-radius:7px;overflow:hidden}.bars i{display:block;height:100%;background:linear-gradient(#5c5c5c,#5c5c5c);transition:width .8s cubic-bezier(.2,.8,.2,1)}.bars>div:first-child i{border-radius:0 7px 7px 0}.bars>div+div i{background:linear-gradient(#fff,#fff)}.bars>div+div i+i{background:linear-gradient(#4ade80,#4ade80)}
.soon{display:flex;align-items:center;gap:12px;padding-block:14px}.blank{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:29%;background:#f3f3f3}
.lab{padding:8px 6px 0;font-size:14px;color:var(--muted)}.line a{color:inherit}.danger{color:#8a8a8a}.gone{justify-self:center;padding:10px 16px;font-size:14px;color:var(--muted)}
@media(pointer:coarse){:root{--touch:1}}
@media(prefers-reduced-motion:reduce){:root{--still:1}*,::after{transition:none!important;animation:none!important}}
#app :is(p,h1,ul){margin:0}#app .msg{margin-top:14px}`;

const ISSUERS = ["binance","bingx","bitget-wallet","bybit","cashi","coca","crypto-com","decard","ethena","ether-fi","gate","infini","jupiter","kast","kem","metamask","minipay","morse","nexo","nsave","okx","plasma","pulsar","redotpay","solayer","solid","tangem","tria","tuyo","wirex"]; // also the order of the icons on asset:cards
// Pictures this Page may hold; only those of the owner's cards are uploaded.
const ASSETS = ["asset:none"]; // pictures: the asset names uploaded to this Page, at most 20
// asset:cards holds every card face on one picture, 8 to a row in this order: for the list of cards to add, and for a card without its own picture.
// Its cells icons:1 and icons:2 hold the issuers' icons, 15 to a cell and 5 to a row.
const SHEET = ["binance","bybit","cashi","coca","crypto-com-basic","crypto-com-plus","crypto-com-private-500k","crypto-com-private-50k","crypto-com-pro","decard-luminaries","ethena-pay--pro","ethena-pay--vip","ethena","ether-fi-core","ether-fi-luxe","ether-fi-pinnacle","ether-fi-vip","infini--lite","infini--max","infini--pro","kast-premium","kast-private","kast-standard","kem--digital","kem--gold","kem--onyx","kem--white","metamask","minipay","morse","nexo","nsave-essential","nsave-prestige","nsave-pro","okx","plasma-platinum","plasma-premium","plasma-standard","pulsar-free","pulsar-pro","pulsar-ultra","redotpay","solayer","solid-core","solid-prime","solid-ultra","tangem-basic","tangem-plus","tria-lite","tria-max","tria-pro","tuyo","wirex-one-base","wirex-one-bespoke","wirex-one-elite","wirex-one-premium","wirex-one-private","bingx","bitget-wallet","gate","jupiter","icons:1","icons:2"];

const mount = (dock, askPictures) => {
const zh = LANG === 'zh', T = (a, b) => (zh ? a : b);
let gone = false;
const style = document.createElement('style');
style.textContent = CSS_TEXT; document.head.append(style);

// ── Facto: every figure here comes from these calls ──
const READS = { get_wallet: 'wallet', get_my_cards: 'cards', list_opportunities: 'alerts', get_permissions: 'scopes', store: 'store', food: 'food', ride: 'ride', ai: 'ai' };
const WRITES = { record_event: 'record', save_profile: 'save', acknowledge_opportunity: 'dismiss', manage_access: 'access' };
let old = new Set(), running = 0;
const queue = [];
const facto = async (tool, args = {}) => {
  // A Page may have five calls open at once.
  while (running >= 4) await new Promise((r) => queue.push(r));
  running++;
  try {
    const t = page.tools[READS[tool] || WRITES[tool]];
    const r = !READS[tool] ? await t.call(args) : old.delete(tool) ? await t.refetch() : await t.call();
    if (!r || typeof r !== 'object') throw new Error('empty result');
    if (r.error) throw new Error(String(r.error.message || r.error));
    return r;
  } finally { running--; const next = queue.shift(); if (next) next(); }
};

// ── Which card for what, from Facto's own estimate of four usual payments ──
const KINDS_OF_PAYMENT = [
  { key: 'store', n: 50, label: T('线下日常', 'In stores'), at: '' }, { key: 'food', n: 40, label: T('外卖', 'Food delivery'), at: 'Uber Eats' },
  { key: 'ride', n: 30, label: T('打车', 'Rides'), at: 'Uber' }, { key: 'ai', n: 20, label: T('AI 订阅', 'AI subscriptions'), at: 'OpenAI' },
];
// The most a card gives back in all, and what a campaign can still give back.
const totalCap = (pid) => { const f = Object.values((S.sheet && S.sheet.facts) || {}).find((x) => x.pid === pid && x.kind === 'cap'); return f && limit(f); };
const cash = (c) => (c.max == null ? null : T(`最多返 ${usd(c.max)}`, `Up to ${usd(c.max)} back`) + (c.back != null ? T(`，还能返 ${usd(c.back)}`, `, ${usd(c.back)} left`) : ''));
const every = (m) => (zh ? `${m.every}最多返 ${m.most}` : `Up to ${m.most} back`);
const sheetFrom = (answers, cards) => {
  const usual = (cards.find((c) => c.is_default) || {}).product_id, rules = {}, facts = {}, rows = [];
  KINDS_OF_PAYMENT.forEach((k, i) => {
    const a = answers[i];
    if (!a || !Array.isArray(a.cards)) return;
    for (const c of a.campaigns || []) rules[c.rule_key] = c;
    for (const c of a.cards) for (const x of c.rules || []) facts[x.rule_key] = { ...x, pid: c.product_id };
    const priced = a.cards.filter((c) => c.estimate && c.estimate.net_usd != null);
    if (!priced.length) return;
    const top = Math.max(...priced.map((c) => c.estimate.net_usd)), tied = priced.filter((c) => top - c.estimate.net_usd < 0.005);
    const best = tied.find((c) => c.product_id === usual) || tied.find((c) => c.reward_unit !== 'points') || tied[0];
    const capped = (best.rules || []).filter((x) => x.kind === 'earn' && x.applies === 'yes' && limit(x)), top1 = capped.find((x) => sortOf(x.rule_key)[1] === { food: 'fork', ride: 'plane', ai: 'star' }[k.key]);
    const more = priced.flatMap((c) => (c.estimate.if || []).map((x) => ({ c, x }))).filter(({ x }) => x.net_usd > top + 0.005).sort((p, q) => q.x.net_usd - p.x.net_usd)[0];
    rows.push({ key: k.key, label: k.label, example: T(`按一笔 $${k.n}${k.at ? `（${k.at}）` : ' '}估算`, `Based on a $${k.n} payment${k.at ? ` at ${k.at}` : ''}`), best: { product_id: best.product_id, name: best.name, rate: top / k.n, most: top1 ? every(limit(top1)) : null },
      note: zh && more ? `${more.x.when.split('（')[0]}，${more.c.name} 约 ${pct(more.x.net_usd / k.n)}` : null });
  });
  const everyday = (rows.find((r) => r.key === 'store') || {}).best, switches = [];
  if (everyday) for (const r of rows) {
    if (r.best.product_id === everyday.product_id) continue;
    const same = switches.find((x) => x.product_id === r.best.product_id && pct(x.rate) === pct(r.best.rate));
    if (same) same.labels.push(r.label); else switches.push({ ...r.best, labels: [r.label] });
  }
  const campaigns = cards.flatMap((c) => (c.campaigns || []).map((x) => {
    const rule = rules[x.rule_key] || {}, m = /返现 ([\d.]+)%/.exec((rule.says || []).join(' '));
    const amount = (re, t) => Number(((re.exec(t || '') || [])[1] || '').replace(/,/g, '')) || null, cents = (n) => Math.round(n * 100) / 100;
    const rate = m ? m[1] / 100 : null, cap = amount(/额度：\$([\d,]+)/, (rule.says || []).join(' ')), room = x.state === 'on' ? amount(/\$([\d,.]+)/, x.note) : null;
    return { rule_key: x.rule_key, product_id: c.product_id, card: c.name, name: x.name, state: x.state, left: x.state === 'on' ? x.note : null, rate, cap, max: rate && cap ? cents(rate * cap) : null, back: rate && room && cap ? cents(rate * room) : null, until: rule.effective_to ? new Date(Date.parse(rule.effective_to) - 1).toISOString() : null };
  }));
  return { rows, campaigns, facts, groups: everyday ? { everyday, switches } : {} };
};

// ── The part of the page on the screen: in the phone app the frame is as tall as its content ──
let V = { top: 0, bottom: innerHeight }, tapY = 0, used = false;
// The chat shows a Page as a wide, low picture, and may give it live answers: it gets the cover, not a wallet too small to use. A phone's
// frame is narrower and an opened Page is taller; if a window is really this low, the first tap brings the wallet.
const peek = () => !used && innerWidth > 500 && innerHeight < 420;
const inset = (side) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--cursor-canvas-${side}-inset`)) || 0;
const measure = async () => {
  const seen = await Promise.race([wait(90), new Promise((r) => { const o = new IntersectionObserver(([e]) => { o.disconnect(); r(e.intersectionRect); }); o.observe(document.documentElement); })]);
  let top = inset('top'), bottom = innerHeight - inset('bottom');
  if (seen && seen.height > 200) { top = Math.max(top, seen.top); bottom = Math.min(bottom, seen.bottom); }
  if (innerWidth < 600 && bottom - top > 1000) { top = Math.max(top, Math.min(tapY - 310, bottom - 620)); bottom = top + 620; }
  if (own) { seat(); top = port.getBoundingClientRect().top; bottom = top + own; }
  V = { top, bottom };
};

// ── On a phone the wallet scrolls by itself ──
// There the frame is as tall as its content and the app around it scrolls, so pulling down at the top closes the whole Page. The wallet
// is therefore made exactly as tall as the part on the screen and scrolls inside; pulling down at its top refreshes instead.
const port = document.getElementById('port'), flag = (n) => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim() === '1', touch = flag('touch');
let own = 0, fitted = false, wide = innerWidth;
const top = () => (own ? port.scrollTop : scrollY);
const toY = (y, soft) => (own ? port : window).scrollTo({ top: own ? Math.max(1, y) : y, behavior: soft && !still() ? 'smooth' : 'instant' });
const toTop = () => { toY(0); if (!own && V.top > inset('top') + 1) document.documentElement.scrollIntoView(); };
// The app counts the strip behind its own title bar as visible, so the first measure can be too tall; whatever hangs below the screen can be
// scrolled up and shows as an empty white strip. The bar at the bottom is put on the visible screen by Grok itself, a fixed step above its end,
// so while the page has just opened and nobody has touched it, the bar tells where the screen really ends.
// Opened while the chat's keyboard is still up, the page sees a shorter screen; the bar moves down once the keyboard is gone, and the wallet
// grows with it, or its sheets would end above the bottom of the screen.
let foot = 42, settling = 0, seenTall = 0;
const seat = () => {
  if (!own) return;
  const d = dock.getBoundingClientRect(), low = d.bottom - port.getBoundingClientRect().top;
  if (d.height < 40) return;
  const step = Math.max(screen.height, screen.width) / Math.min(screen.height, screen.width) > 2 ? 50 : 16, end = Math.min(Math.floor(low + step), Math.floor(seenTall - inset('bottom')));
  if (low > 300 && (end > own + 2 || (performance.now() < settling && low <= own))) {
    if (Math.abs(end - own) > 2) { own = end; port.style.height = own + 'px'; const box = $('.sheet.on'); if (box) box.style.bottom = innerHeight - port.getBoundingClientRect().top - own + 'px'; else measure(); }
    foot = own - low;
  }
  for (const [k, v] of [['foot', foot], ['dock', foot + d.height]]) document.documentElement.style.setProperty('--' + k, Math.round(v) + 'px');
};
const fit = async () => {
  if (!touch || fitted) return;
  fitted = true; port.style.minHeight = '1500px';
  // The app needs a moment to make the frame as tall as this; a frame of fixed height stays as it is.
  for (let t = 0; t < 14 && innerHeight < 1400; t++) await wait(40);
  await wait(60);
  const box = await Promise.race([wait(300), new Promise((r) => { const o = new IntersectionObserver(([e]) => { o.disconnect(); r(e.intersectionRect); }); o.observe(port); })]);
  port.style.minHeight = '';
  if (gone || !box || box.height < 380 || box.height > 1300) return;
  seenTall = box.height; own = Math.floor(box.height - inset('bottom')); port.style.height = own + 'px'; port.dataset.own = '';
  settling = performance.now() + 2600; await measure(); toY(0); for (const t of [150, 500, 1100, 2000, 3000, 4500, 7000]) setTimeout(seat, t);
};
const refit = () => { if (Math.abs(innerWidth - wide) < 60) return; wide = innerWidth; own = 0; fitted = false; delete port.dataset.own; port.style.height = ''; fit(); };
const lower = () => { const app = $('#app'); delete app.dataset.back; app.style.translate = ''; for (const k of ['--dim', '--small']) app.style.removeProperty(k); };
const gestures = () => {
  if (!touch) return () => {};
  const off = [], on = (el, t, f, o) => { el.addEventListener(t, f, o); off.push(() => el.removeEventListener(t, f, o)); };
  const app = $('#app'), sign = h('div', { id: 'pull', 'aria-hidden': true }, svg('again'));
  port.prepend(sign);
  let from = null, pulled = 0, busy = false;
  const show = (d) => { app.style.translate = d ? `0 ${d}px` : ''; sign.style.opacity = Math.min(1, d / 56); sign.style.translate = `0 ${d - 38}px`; sign.firstChild.style.rotate = d * 4 + 'deg'; };
  // A card's page follows the finger down and goes back into the wallet, like a card in Apple Wallet.
  const lift = (d) => { app.dataset.back = ''; app.style.translate = `0 ${d}px`; for (const [k, v] of [['dim', 1 - Math.min(1, d / 190)], ['small', 1 - Math.min(0.07, d / 2600)]]) app.style.setProperty('--' + k, v); const b = $('#dock>.dock'); if (b) b.style.opacity = 1 - Math.min(1, d / 120); };
  const settle = () => {
    const parts = [app, ...$$('.bar,.col>*', app), $('#dock>.dock')].filter(Boolean);
    for (const el of parts) el.style.transition = 'translate .5s var(--up),scale .5s var(--up),opacity .3s';
    lift(0); setTimeout(() => { for (const el of parts) el.style.transition = ''; if (!from) lower(); }, 520);
  };
  const ease = (v) => { for (const el of [app, sign]) el.style.transition = v ? 'translate .5s var(--up),opacity .3s' : ''; };
  on(document, 'touchstart', (e) => {
    settling = 0;
    const t = e.touches[0], el = e.target.closest ? e.target : document.body;
    from = e.touches.length > 1 || !own ? null : { x: t.clientX, y: t.clientY, page: port.contains(el) && !over() && !closeSheet, top: port.scrollTop <= 1, end: port.scrollTop >= port.scrollHeight - port.clientHeight - 2, sheet: el.closest('.sheet'), card: S.page === 'card', path: [] };
    // One pixel away from either end the wallet keeps the swipe; at the very end the phone would hand it to the app around the Page.
    if (from && from.page) port.scrollTop = Math.max(1, Math.min(port.scrollTop, port.scrollHeight - port.clientHeight - 1));
  }, { passive: true });
  // The first few pixels are let through: stopping those would also swallow a tap made with a slightly moving finger.
  on(document, 'touchmove', (e) => {
    if (!from) return;
    const t = e.touches[0], y = t.clientY - from.y, down = y > 4 && y > Math.abs(t.clientX - from.x);
    const up = y < -4 && -y > Math.abs(t.clientX - from.x);
    if (from.sheet) {
      let el = e.target; const stop = from.sheet.parentElement, room = (n) => (down ? n.scrollTop > 0 : n.scrollHeight - n.clientHeight - n.scrollTop > 1 && /auto|scroll/.test(getComputedStyle(n).overflowY));
      while (el && el !== stop && !room(el)) el = el.parentElement;
      if ((down || up) && (!el || el === stop) && e.cancelable) e.preventDefault();
      return;
    }
    if (!from.page) { if (Math.hypot(t.clientX - from.x, y) > 4 && e.cancelable) e.preventDefault(); return; }
    if (up && from.end && !from.pull) { if (e.cancelable) e.preventDefault(); return; }
    if (!from.pull && !(from.top && down)) { if (Math.abs(y) > 4) from.top = false; return; }
    if (e.cancelable) e.preventDefault();
    if (from.card) { from.pull = true; from.path = [...from.path.filter((q) => e.timeStamp - q.t < 90), { y, t: e.timeStamp }]; return lift(Math.max(0, y - 4) * 0.86); }
    if (busy) return;
    if (!from.pull) { from.pull = true; ease(false); }
    pulled = Math.max(0, (1 - 1 / ((y * 0.55) / 200 + 1)) * 200); show(pulled);
  }, { passive: false });
  const end = async (e) => {
    const was = from; from = null;
    if (!was) return;
    if (was.page && !was.pull) {
      // Scrolled up to the top and further in one go: the phone has already stretched the page.
      if (port.scrollTop < -56) { if (was.card) closeCard(); else if (!busy && !S.busy) refresh(); }
      return;
    }
    if (was.card && was.pull) {
      const a = was.path[0], b = was.path[was.path.length - 1], speed = e.timeStamp - b.t > 80 ? 0 : (b.y - a.y) / Math.max(1, b.t - a.t);
      if (e.type === 'touchend' && b.y > 24 && (speed > 0.4 || (b.y > 110 && speed > -0.1))) closeCard(); else settle();
      return;
    }
    const far = pulled > 56;
    if (!was.pull || busy) return;
    pulled = 0; ease(true);
    if (far) { busy = true; show(52); sign.dataset.spin = ''; await Promise.all([refresh(), wait(500)]); delete sign.dataset.spin; busy = false; ease(true); }
    show(0); setTimeout(() => { if (!from && !busy) ease(false); }, 520);
  };
  on(document, 'touchend', end); on(document, 'touchcancel', end);
  on(window, 'resize', refit);
  return () => off.forEach((f) => f());
};

// ── Pictures: the kit's Image reads this Page's assets; its picture is used in the wallet ──
const pics = {};
const pictures = async (want) => {
  const upload = (n) => ASSETS.includes(n), faces = want.map((p) => p.face).filter(upload);
  const names = [...new Set([...faces, ...want.map((p) => p.icon).filter(upload)])];
  // Grok drops a picture it has no room for and never asks again, so they come three at a time and lost ones are asked for anew.
  (async () => {
    for (let round = 0; round < 4 && !gone; round++) for (let left = names.filter((n) => !pics[n]); left.length && !gone;) {
      const some = left.splice(0, 3), here = Object.keys(pics).filter((n) => ASSETS.includes(n));
      askPictures(here); await wait(30);
      askPictures([...here, ...some]);
      for (let t = 0; t < 50 && !gone && some.some((n) => !pics[n]); t++) await wait(50);
    }
  })();
  for (let t = 0; t < 24 && !gone && faces.some((n) => !pics[n]); t++) await wait(50);
};
const CARDS = 'asset:cards', hasSheet = ASSETS.includes(CARDS);
let sheetImage;
/** The picture of all cards, once it is here: the list of cards to add draws from it through --cards. */
const allCards = () => (sheetImage = sheetImage || (async () => {
  if (!hasSheet) return null;
  if (!pics[CARDS]) pictures([{ icon: CARDS }]);
  for (let t = 0; t < 400 && !gone && !pics[CARDS]; t++) await wait(50);
  if (!pics[CARDS]) { sheetImage = null; return null; }
  const i = h('img', { src: pics[CARDS] }); await i.decode();
  const root = document.documentElement.style, rows = Math.round(i.naturalHeight / (i.naturalWidth / 8 / 1.588));
  root.setProperty('--cards', `url("${i.src}")`); root.setProperty('--rows', rows);
  return { i, w: i.naturalWidth / 8, h: i.naturalHeight / rows };
})().catch(() => (sheetImage = null)));
/** Without a picture of its own in this Page, a card's face (cut:) and its issuer's icon (ico:) are cut out of that one. */
const cutFaces = async (want) => {
  const left = [...new Set(want.flatMap((p) => [p.face, p.icon]))].filter((n) => /^(cut|ico):/.test(n || '') && !pics[n]);
  if (!left.length) return;
  const all = await allCards();
  if (!all || gone) return;
  for (const n of left) {
    const key = n.slice(4), i = ISSUERS.indexOf(key), icon = n.startsWith('ico:'), at = SHEET.indexOf(icon ? `icons:${1 + Math.floor(i / 15)}` : key), c = document.createElement('canvas');
    const w = icon ? all.w / 5 : all.w, height = icon ? w : all.h; c.width = w; c.height = height;
    c.getContext('2d').drawImage(all.i, (at % 8) * all.w + (icon ? (i % 5) * w : 0), Math.floor(at / 8) * all.h + (icon ? Math.floor((i % 15) / 5) * w : 0), w, height, 0, 0, w, height);
    const b = await new Promise((r) => c.toBlob(r)); if (b) pics[n] = URL.createObjectURL(b);
  }
  if (S.wallet && !S.busy && !over()) draw();
};
const readPictures = () => {
  let fresh = false;
  for (const el of $$('#pics [data-name]')) { const i = $('img', el), src = i && i.src, n = el.dataset.name; if (src && /^(blob|data):/.test(src) && pics[n] !== src) { pics[n] = src; fresh = fresh || n !== CARDS; } }
  if (fresh && (peek() || ((S.wallet || S.preview) && !S.busy && !over()))) draw();
};

// ── Small helpers ──
const NAMES = { class: 'className', 'aria-label': 'ariaLabel', 'aria-hidden': 'ariaHidden', 'aria-current': 'ariaCurrent', 'aria-modal': 'ariaModal', tabindex: 'tabIndex', maxlength: 'maxLength', inputmode: 'inputMode' };
const PLAIN = ['role', 'type', 'value', 'max', 'placeholder', 'autocomplete', 'autocapitalize', 'disabled', 'title', 'src', 'alt', 'href', 'target', 'rel', 'id', 'enterKeyHint'];
const h = (tag, props, ...kids) => {
  const el = document.createElement(tag === 'h2' ? 'div' : tag);
  if (tag === 'h2') { el.role = 'heading'; el.ariaLevel = '2'; }
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v;
    else if (k.startsWith('data-')) el.dataset[k.slice(5)] = v === true ? '' : v;
    else if (NAMES[k]) el[NAMES[k]] = String(v);
    else if (PLAIN.includes(k)) el[k] = v;
  }
  el.append(...kids.flat(9).filter((x) => x != null && x !== false));
  return el;
};
// The icons are drawn once by the page itself (see the end of this file) and copied where they are needed.
const svg = (name, size) => { const e = $(`#icons [data-n=${name}]`).cloneNode(true); if (size) e.style.cssText = `width:${size}px;height:${size}px`; return e; };
const logo = () => svg('logo');
const usd = (n) => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2, maximumFractionDigits: 2 });
const pct = (r) => Math.round(r * 1000) / 10 + '%';
const pad = (n) => String(n).padStart(2, '0');
const dayOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const showDay = (s) => { const [, m, d] = s.slice(0, 10).split('-').map(Number); return zh ? `${m} 月 ${d} 日` : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1] + ' ' + d; };
const newKey = () => 'page-' + (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2));
const why = (e) => {
  const code = e && e.code;
  if (code === 'cancelled' || code === 'declined') return T('没有得到使用 Facto 的允许。', 'Facto was not allowed to do this.');
  if (code === 'not_connected') return T('这个 Bot 还没有连上 Facto。', 'This Bot is not connected to Facto yet.');
  if (code === 'not_allowed') return T('在聊天里只能看预览，点开这个 Page 就能用。', 'This is only a preview. Open the Page to use it.');
  if (code === 'rate_limited') return T('刚才操作太快，等几秒再试。', 'Too many requests. Try again in a few seconds.');
  return T('没有收到 Facto 的回应。', 'Facto did not answer.');
};
/** A write that failed: says it was not saved only when that is certain. */
const lost = (e) => why(e) + (['cancelled', 'declined', 'not_connected', 'not_allowed', 'rate_limited'].includes(e && e.code) ? T('这次没有保存。', ' Nothing was saved.') : T('不确定有没有保存，刷新一下可以核对。', ' It may or may not be saved. Refresh to check.'));

// ── Card pictures ──
// The design they hold, their tier's, the card's own, else the one its issuer uses for every tier. Without a picture, the card shows its name.
const DESIGNS = { kem: 'digital', infini: 'lite' };
const known = (kind, names) => names.map((n) => ASSETS.find((a) => a.slice(6) === kind + '-' + n)).find(Boolean);
const issuerOf = (pid) => ISSUERS.filter((x) => pid.startsWith(x)).sort((a, b) => b.length - a.length)[0];
const faceNames = (pid, hold = {}) => { const issuer = issuerOf(pid); return DESIGNS[issuer] ? [`${issuer}--${hold.design}`, `${issuer}--${DESIGNS[issuer]}`] : [`${pid}--${hold.version}`, pid, issuer]; };
const pictureOf = (pid) => {
  const names = faceNames(pid, S.wallet.holdings.find((x) => x.product_id === pid)), all = hasSheet && names.find((n) => SHEET.includes(n));
  const issuer = issuerOf(pid);
  return { face: known('face', names) || (all && 'cut:' + all), icon: known('icon', [pid, issuer]) || (hasSheet && issuer && 'ico:' + issuer) };
};
/** A small card for a list: its place on the picture of all cards, or the first letter of its name. */
const mini = (pid, name) => {
  const at = hasSheet ? SHEET.indexOf(faceNames(pid).find((n) => SHEET.includes(n))) : -1;
  return h('span', { class: 'mini', 'aria-hidden': true, style: at < 0 ? 'background-image:none,linear-gradient(#ececee,#ececee)' : `background-position:${((at % 8) / 7) * 100}% calc(${Math.floor(at / 8)} * 100% / (var(--rows, 2) - 1)),0 0` }, at < 0 && name[0]);
};
const look = (pid) => { const p = pictureOf(pid); return { face: pics[p.face], icon: pics[p.icon] }; };
const img = (src, alt = '') => h('img', { src, alt });
const icon = (pid, name) => { const i = look(pid).icon; if (!i) return h('span', { class: 'ico', 'aria-hidden': true }, (name || '?')[0]); const e = img(i); e.className = 'ico'; return e; };
const nameOf = (pid) => (S.cards.find((c) => c.product_id === pid) || { name: pid }).name;
const faceIn = (c) => { const f = look(c.product_id).face; return f ? img(f, c.name) : h('span', { class: 'plain' }, icon(c.product_id, c.name), h('b', {}, c.name)); };

// ── State ──
const S = { page: 'home', pid: null, wallet: null, cards: [], brands: [], sheet: null, draft: null, added: [], alerts: null, scopes: null, busy: false, error: null };
const load = async (first) => {
  S.busy = true; S.error = null; S.preview = false; if (first) { if (peek()) pictures(COVER.map((face) => ({ face }))); draw(); } else old = new Set(Object.keys(READS));
  try {
    const more = Promise.all(KINDS_OF_PAYMENT.map((k) => facto(k.key).catch(() => null)));
    const [wallet, cards] = await Promise.all([facto('get_wallet'), facto('get_my_cards')]);
    if (!Array.isArray(wallet.holdings) || !Array.isArray(cards.cards)) throw new Error('unexpected result');
    const sheet = sheetFrom(await more, cards.cards);
    Object.assign(S, { wallet, cards: cards.cards, brands: (cards.cards_to_add || []).filter((b) => b.cards.length), sheet });
    const want = [...cards.cards, ...((wallet.extra_earned || {}).items || [])].map((c) => pictureOf(c.product_id));
    await Promise.all([pictures(want), fit()]); cutFaces(want).then(() => hasSheet && !pics[CARDS] && !gone && pictures([{ icon: CARDS }]));
  } catch (e) { if (!S.wallet) { S.error = why(e); S.preview = !!e && e.code === 'not_allowed'; if (S.preview) pictures(COVER.map((face) => ({ face }))); } else toast(T('没能更新，现在显示的是刚才的数据。', 'Could not refresh. These are the earlier figures.')); }
  S.busy = false; if (over()) { const mine = turn; await wait(MS + 200); if (mine !== turn) return; } if (!gone) draw();
};
const over = () => document.querySelector('.over');
const refresh = async () => { S.alerts = S.scopes = null; const p = load(); draw(); await p; if (S.page === 'look') alerts(); if (S.page === 'settings') access(); };
const go = (page) => {
  const from = TABS.findIndex((t) => t[0] === S.page), to = TABS.findIndex((t) => t[0] === page);
  if (from === to) return toY(0, true);
  stop(); S.page = page; S.rolled = null; draw(); toTop();
  if (!still()) {
    const f = $('#app').animate([{ opacity: 0, transform: `translateX(${to > from ? 26 : -26}px)` }, { opacity: 1, transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' });
    turn++; stop = () => { f.cancel(); stop = () => {}; };
    if (page === 'look') $$('#app [data-pop]').forEach((el, i) => play(el, [{ opacity: 0, translate: '0 34px', scale: 0.94 }, { opacity: 1, translate: '0 0', scale: 1 }], { delay: 40 + 45 * Math.min(i, 9), fill: 'backwards' }));
    for (const el of $$(`nav [data-n=${TABS[to][1]}]`)) el.animate(HOPS[page], { duration: 620, easing: SPRING });
  }
  if (page === 'look' && !S.alerts) alerts();
  if (page === 'settings' && !S.scopes) access();
};
const access = async () => {
  try { S.scopes = (await facto('get_permissions')).scopes || []; } catch (e) { S.scopes = { error: why(e) }; }
  if (S.page === 'settings') draw();
};

// ── Opening a card and going back: the web wallet's own movement (card-nav.ts) ──
// The tapped card slides to the top whole, the cards above it sink away behind it, those below drop off the screen, and its
// details come into focus under it. Going back runs the same thing the other way.
const $ = (sel, from = document) => from.querySelector(sel), $$ = (sel, from = document) => [...from.querySelectorAll(sel)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const MS = 620;
const SPRING = (() => {
  const w = 16.5, z = 0.78, d = w * Math.sqrt(1 - z * z), at = (t) => 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t));
  const css = `linear(${Array.from({ length: 32 }, (_, i) => (i === 31 ? 1 : at((i / 31) * (MS / 1000))).toFixed(4)).join(',')})`;
  return CSS.supports('animation-timing-function', css) ? css : 'cubic-bezier(.22,1,.36,1)';
})();
let turn = 0, stop = () => {}, listY = 0;
const openFace = () => { const f = $('#app .face'); return f && f.getBoundingClientRect(); };
let faceBox = openFace;
const still = () => flag('still');
const play = (el, frames, o = {}, origin = '50% 0') => el.animate(frames.map((f) => ({ transformOrigin: origin, ...f })), { duration: MS, easing: SPRING, fill: 'both', ...o });
const move = (from, to) => `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${from.width / to.width})`;
const onScreen = (r) => r.bottom > V.top - 80 && r.top < V.bottom + 120;
/** The page as it is now, laid over the next one so its parts can leave while the next one is already there. */
const leave = () => {
  const app = $('#app'), box = app.getBoundingClientRect(), over = h('div', { class: 'over', 'aria-hidden': 'true' }), copy = app.cloneNode(true), low = dock.firstElementChild && dock.firstElementChild.cloneNode(true);
  over.inert = true; copy.removeAttribute('id'); copy.style.cssText = `top:${box.top}px;left:${box.left}px;width:${box.width}px`; over.append(copy);
  const lay = () => {
    document.body.append(over);
    if (low) { low.dataset.out = ''; low.inert = true; dock.append(low); play(low, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-out' }).onfinish = () => low.remove(); }
    return over;
  };
  // A copied picture is drawn a frame or two late, and the cards would blink: `ready` is when they all can be drawn.
  return { lay, ready: Promise.all([measure(), Promise.race([wait(120), Promise.allSettled($$('img', over).map((i) => i.decode()))])]) };
};
const away = (r, up, steps, open) => ({ transform: up ? `translateY(${open.top - 6 * Math.min(steps, 4) - r.top}px) scale(${Math.max(0.8, 0.94 - 0.025 * steps)})` : `translateY(${V.bottom + 130 + 30 * steps - r.top}px) scale(.94)`, filter: 'blur(7px)' });
const openCard = async (pid) => {
  const mine = ++turn; stop(); listY = top();
  const old = still() ? null : leave();
  if (old) await old.ready;
  if (mine !== turn) return;
  S.page = 'card'; S.pid = pid; draw(); toTop();
  const back = $('#app .bar button');
  if (back) back.focus({ preventScroll: true });
  if (!old) return;
  const face = $('#app .face'), to = face.getBoundingClientRect(), over = old.lay(), cards = $$('.c', over), at = cards.findIndex((x) => x.dataset.pid === pid), boxes = cards.map((x) => x.getBoundingClientRect()), el = cards[at];
  for (const x of $$('.top,.note,.tip', over)) play(x, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-28px)' }], { duration: 200, easing: 'ease-out' });
  cards.forEach((x, i) => {
    const r = boxes[i];
    if (i === at) return;
    if (!onScreen(r)) { x.style.visibility = 'hidden'; return; }
    play(x, [{ transform: 'none', filter: 'blur(0)' }, away(r, i < at, Math.abs(at - i) - (i < at ? 0 : 1), to)], { duration: i < at ? MS : 520 });
    play(x, [{ opacity: 1 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }], { duration: i < at ? 260 : 420, easing: 'linear' });
  });
  const runs = [play($('#app .bar'), [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 90, easing: 'ease-out' })];
  for (const x of [...$$('#app .col>:not(.face)'), $('#dock>.dock:not([data-out])')].filter(Boolean)) {
    const f = play(x, [{ opacity: 0, filter: 'blur(8px)', transform: 'translateY(26px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 340, delay: 110, easing: 'cubic-bezier(.2,.8,.2,1)' });
    f.onfinish = () => f.cancel(); runs.push(f);
  }
  const fly = play(el, [{ transform: 'none' }, { transform: move(to, boxes[at]) }], {}, '0 0');
  face.style.visibility = 'hidden';
  faceBox = () => el.getBoundingClientRect();
  stop = () => { over.remove(); runs.forEach((f) => f.cancel()); const f = $('#app .face'); if (f) f.style.removeProperty('visibility'); faceBox = openFace; stop = () => {}; };
  const pic = $('img', face);
  // The moving card is taken away only once the picture under it can be drawn, so nothing flashes at the end.
  await Promise.allSettled([fly.finished, pic && pic.decode()]);
  if (mine === turn) stop();
};
const closeCard = async () => {
  const mine = ++turn, open = faceBox(), pid = S.pid, dim = parseFloat($('#app').style.getPropertyValue('--dim')) || ($('#app').dataset.back == null ? 1 : 0), old = still() ? null : leave();
  stop(); lower();
  S.page = 'home'; draw(); toY(listY);
  const cards = $$('#app .c'), at = cards.findIndex((x) => x.dataset.pid === pid), me = cards[at];
  if (me && !onScreen(me.getBoundingClientRect())) toY(top() + me.getBoundingClientRect().top - V.top - 160);
  if (old && me && open) {
    const over = old.lay(), boxes = cards.map((x) => x.getBoundingClientRect()), box = boxes[at], runs = [], gone = $('.face', over);
    if (gone) gone.style.visibility = 'hidden';
    for (const x of $$('.bar,.col>:not(.face)', over)) {
      play(x, [{ opacity: dim, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(8px)' }], { duration: 200, easing: 'ease-out' });
      // The details go down with the card, a little ahead of it.
      if (!x.matches('.bar')) play(x, [{ transform: 'none' }, { transform: `translateY(${Math.max(0, box.top - open.top) + 24}px)` }]);
    }
    cards.forEach((x, i) => {
      const r = boxes[i];
      if (i === at) { runs.push(play(x, [{ transform: move(open, r) }, { transform: 'none' }], {}, '0 0')); return; }
      if (!onScreen(r)) return;
      const o = { delay: i < at ? 50 : 130 };
      runs.push(play(x, [away(r, i < at, Math.abs(at - i) - (i < at ? 0 : 1), open), { transform: 'none', filter: 'blur(0)' }], o), play(x, [{ opacity: 0 }, { opacity: 1 }], { ...o, duration: 220, easing: 'linear' }));
    });
    for (const x of [$('#dock>nav:not([data-out])')]) runs.push(play(x, [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 60, easing: 'ease-out' }));
    for (const x of $$('#app .top,#app .note,#app .tip')) runs.push(play(x, [{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 120, easing: 'ease-out' }));
    faceBox = () => undefined;
    stop = () => { over.remove(); runs.forEach((f) => f.cancel()); faceBox = openFace; stop = () => {}; };
    setTimeout(() => { if (mine === turn) stop(); }, MS + 140);
  }
  if (me) me.focus({ preventScroll: true });
};
const alerts = async () => {
  try { S.alerts = (await facto('list_opportunities')).items || []; } catch (e) { S.alerts = { error: why(e) }; }
  if (S.page === 'look') draw();
};

// ── Sheets and toasts ──
let closeSheet = null;
const sheet = (title, sub, body, tall) => {
  if (closeSheet) closeSheet(true);
  seat();
  if (toastEl) toastEl.remove();
  const from = document.activeElement;
  const veil = h('div', { class: 'veil' }), box = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, tabindex: '-1', 'data-touch': !!own, 'data-tall': !!tall && !!own, 'data-list': tall === 'list', 'data-small': !!own && own < 600 });
  const close = (now) => {
    if (closeSheet !== close) return;
    closeSheet = null; veil.classList.remove('on'); box.classList.remove('on'); removeEventListener('keydown', key, true); document.documentElement.style.overflow = '';
    const drop = () => { veil.remove(); box.remove(); }; now === true ? drop() : setTimeout(drop, 320);
    if (from && from.isConnected) from.focus({ preventScroll: true });
  };
  const key = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return close(); }
    if (e.key !== 'Tab') return;
    const all = [...box.querySelectorAll('button:not(:disabled),input')], a = all[0], z = all[all.length - 1];
    if (e.shiftKey && (document.activeElement === a || document.activeElement === box)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  box.append(h('div', { class: 'head' }, h('div', {}, h('h2', {}, title), sub && h('p', {}, sub)), h('button', { class: 'round', 'aria-label': T('关闭', 'Close'), onclick: () => close() }, svg('x'))), ...body);
  hold(box, veil, close);
  veil.addEventListener('click', () => close()); addEventListener('keydown', key, true);
  document.body.append(veil, box); document.documentElement.style.overflow = 'hidden'; closeSheet = close;
  measure().then(() => { box.style.bottom = innerHeight - V.bottom + (own ? 0 : 8) + 'px'; box.style[tall === 'list' || (tall && own) ? 'height' : 'maxHeight'] = Math.min(V.bottom - V.top - 16, tall === 'list' && !own ? 720 : Infinity) + 'px'; box.offsetHeight; if (closeSheet !== close) return; veil.classList.add('on'); box.classList.add('on'); ($('[data-first]', box) || box).focus({ preventScroll: true }); });
  return close;
};
/** A sheet follows the finger down, leaves with a flick, and springs back when let go too early (the web's sheets.ts). */
const hold = (box, veil, close) => {
  let start, dragging = false, path = [];
  const free = () => { for (const el of [box, veil]) for (const p of ['transition', 'translate', 'opacity']) el.style.removeProperty(p); };
  const scrolled = (el) => { for (; el; el = el.parentElement) { if (el.scrollTop > 0) return true; if (el === box) return false; } return false; };
  box.addEventListener('touchstart', (e) => {
    start = undefined;
    if (e.touches.length > 1 || (e.target.matches && e.target.matches('input:focus')) || scrolled(e.target)) return;
    const t = e.touches[0]; start = { x: t.clientX, y: t.clientY }; path = [{ y: t.clientY, t: e.timeStamp }];
  }, { passive: true });
  box.addEventListener('touchmove', (e) => {
    if (!start || e.touches.length > 1) return;
    const t = e.touches[0], by = t.clientY - start.y;
    if (!dragging) {
      if (Math.abs(by) < 6 && Math.abs(t.clientX - start.x) < 6) return;
      if (by <= Math.abs(t.clientX - start.x)) { start = undefined; return; }
      dragging = true; start.y = t.clientY; box.style.transition = veil.style.transition = 'none';
    }
    if (e.cancelable) e.preventDefault();
    path = [...path.filter((p) => e.timeStamp - p.t < 90), { y: t.clientY, t: e.timeStamp }];
    const d = t.clientY - start.y;
    box.style.translate = `0 ${d < 0 ? -(1 - 1 / ((-d * 0.55) / 120 + 1)) * 40 : d}px`;
    veil.style.opacity = String(1 - Math.min(1, Math.max(0, d / (box.offsetHeight + 24))));
  }, { passive: false });
  const end = (e) => {
    if (!dragging || !start) return;
    const a = path[0], b = path[path.length - 1], by = b.y - start.y, speed = e.timeStamp - b.t > 80 ? 0 : (b.y - a.y) / Math.max(1, b.t - a.t);
    dragging = false; start = undefined;
    if (e.type === 'touchend' && by > 0 && (speed > 0.45 || (by > (box.offsetHeight + 24) * 0.3 && speed > -0.1))) close();
    requestAnimationFrame(free);
  };
  box.addEventListener('touchend', end); box.addEventListener('touchcancel', end);
};
let toastEl, toastT;
const toast = (text, act, run) => {
  if (toastEl) toastEl.remove(); clearTimeout(toastT);
  toastEl = h('div', { class: 'toast', role: 'status' }, h('span', {}, text), act && h('button', { onclick: () => { toastEl.remove(); run(); } }, act));
  toastEl.style.visibility = 'hidden'; document.body.append(toastEl); { const el = toastEl; measure().then(() => { el.style.bottom = innerHeight - V.bottom + (own ? foot + 72 : 96) + 'px'; el.style.visibility = ''; }); } toastT = setTimeout(() => toastEl.remove(), act ? 8000 : 5000);
};

// ── Writes: said to be saved only when Facto says so ──
const enter = (run) => (e) => { if (e.key === 'Enter' && e.target.matches('input') && !e.isComposing) { e.preventDefault(); run(); } };
const buy = (card) => {
  const now = new Date(), key = newKey();
  // On a phone the amount has its own keys: the phone's keyboard would cover half of this sheet.
  const field = own ? null : h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', placeholder: '0', 'data-first': true, 'aria-label': T('金额（USD）', 'Amount (USD)') });
  const big = h('label', { class: 'big' }, h('i', {}, '$'), field), day = h('input', { type: 'date', value: dayOf(now), max: dayOf(now), 'aria-label': T('日期', 'Date') }), shop = h('input', { type: 'text', maxlength: 200, autocomplete: 'off', placeholder: T('可不填', 'Optional'), enterKeyHint: 'done' });
  let typed = '';
  const size = (n) => { big.style.fontSize = Math.min(60, Math.floor((Math.min(innerWidth, 464) - 56) / (Math.max(n, 1) * 0.62))) + 'px'; };
  const no = () => still() || big.animate([0, -7, 6, -4, 2, 0].map((x) => ({ translate: x + 'px 0' })), { duration: 320, easing: 'ease-out' });
  const write = (fresh) => {
    const [a, b] = typed.split('.'), text = Number(a || 0).toLocaleString('en-US') + (b == null ? '' : '.' + b);
    if (typed) big.dataset.on = ''; else delete big.dataset.on;
    big.replaceChildren(h('i', {}, '$'), ...(typed ? [...text].map((c) => h('b', {}, c)) : [h('i', {}, '0')]), h('u', { 'aria-hidden': true }));
    big.ariaLabel = T('金额 ', 'Amount ') + usd(Number(typed || 0)); size(text.length + 1);
    if (fresh && !still()) big.children[big.children.length - 2].animate([{ opacity: 0, translate: '0 .35em', scale: 0.6 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 380, easing: SPRING });
  };
  const press = (k) => {
    msg.textContent = '';
    if (k === 'del') { typed = typed.slice(0, -1); return write(); }
    const [a, b] = typed.split('.');
    if (k === '.' ? b != null : b != null ? b.length > 1 : a.length > 6) return no();
    typed = k === '.' ? (typed || '0') + '.' : typed === '0' ? k : typed + k; write(true);
  };
  const keys = own ? h('div', { class: 'keys' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => h('button', { type: 'button', 'data-key': k, 'aria-label': k === 'del' ? T('删除', 'Delete') : null, onclick: () => press(k) }, k === 'del' ? svg('del', 26) : k))) : null;
  const sayDay = () => { const y = new Date(); y.setDate(y.getDate() - 1); return day.value === dayOf(new Date()) ? T('今天', 'Today') : day.value === dayOf(y) ? T('昨天', 'Yesterday') : day.value ? showDay(day.value) : T('选日期', 'Pick a date'); }, when = h('b', {}, sayDay());
  for (const t of ['input', 'change']) day.addEventListener(t, () => { when.textContent = sayDay(); });
  if (field) { size(4); field.addEventListener('input', () => { field.style.width = Math.max(1, field.value.length) + 'ch'; if (field.value) big.dataset.on = ''; else delete big.dataset.on; size(Math.max(4, field.value.length + 1)); }); }
  const msg = h('p', { class: 'msg', role: 'alert' }), save = h('button', { class: 'btn main' }, T('保存', 'Save purchase'));
  let sent = null;
  const send = async () => {
    if (save.disabled) return;
    const n = Number(own ? typed : field.value.replace(/[,，$\s]/g, ''));
    if (!(n > 0) || !isFinite(n)) { msg.textContent = T('请填一个大于 0 的金额。', 'Enter an amount above 0.'); no(); return field && field.focus(); }
    if (!day.value || day.value > dayOf(new Date())) { msg.textContent = T('日期不能晚于今天。', 'The date cannot be in the future.'); return; }
    const facts = JSON.stringify([n, day.value, shop.value.trim()]);
    // The same purchase sent twice keeps its key, so Facto counts it once; a changed one is a new purchase.
    if (!sent || sent.facts !== facts) sent = { facts, key: sent ? newKey() : key };
    const at = day.value === dayOf(new Date()) ? new Date() : new Date(day.value + 'T12:00:00');
    sent.at = sent.at || at.toISOString();
    save.disabled = true; save.textContent = T('正在保存', 'Saving'); msg.textContent = '';
    try {
      const r = await facto('record_event', { idempotency_key: sent.key, type: 'purchase', product_id: card.product_id, amount: n, currency: 'USD', ...(shop.value.trim() ? { merchant: shop.value.trim() } : {}), occurred_at: sent.at, status: 'settled', source: 'user_confirm' });
      if (r.status === 'recorded') {
        const row = { id: r.event_id, pid: card.product_id, amount: n, shop: shop.value.trim(), day: day.value };
        S.added.unshift(row); close(); toast(T(`已记到 ${card.name}`, `Saved to ${card.name}`), r.event_id && T('撤销', 'Undo'), () => undo(row));
        return load();
      }
      msg.textContent = r.status === 'needs_review' || r.status === 'duplicate'
        ? T('Facto 里已经有一笔日期相近、金额相同的消费，这一笔没有计入。', 'Facto already has a purchase of this amount around that day, so this one was not counted.')
        : T('Facto 没有保存这一笔。', 'Facto did not save this purchase.');
      if (r.status === 'needs_review') load();
    } catch (err) { msg.textContent = why(err) + T('再点一次保存不会重复记账。', ' Saving again will not count it twice.'); }
    save.disabled = false; save.textContent = T('保存', 'Save purchase');
  };
  save.addEventListener('click', send);
  if (own) { write(); shop.addEventListener('keydown', enter(() => shop.blur())); } else big.addEventListener('keydown', enter(send)), shop.addEventListener('keydown', enter(send));
  save.style.cssText = 'flex:none;min-height:52px;margin-top:' + (own ? 10 : 18) + 'px;font-size:16px';
  const close = sheet(T('记一笔消费', 'Add a purchase'), card.name, [big, h('div', { class: 'rows' }, h('label', {}, h('span', {}, T('商户', 'Merchant')), shop), h('label', {}, h('span', {}, T('日期', 'Date')), when, svg('next', 16), day)), msg, keys, save].filter(Boolean), true);
};
const undo = async (row) => {
  if (row.busy) return; row.busy = true; draw();
  try {
    const r = await facto('record_event', { idempotency_key: (row.undoKey = row.undoKey || newKey()), type: 'reversal', original_event_id: row.id, occurred_at: new Date().toISOString(), source: 'user_confirm' });
    if (r.status !== 'recorded') throw new Error('not saved');
    S.added = S.added.filter((x) => x !== row); toast(T('已撤销', 'Undone')); return load();
  } catch (e) { row.busy = false; draw(); toast(T('没能撤销，这一笔还在。', 'Could not undo. The purchase is still saved.')); }
};
const campaign = (c) => {
  const on = c.state === 'on', msg = h('p', { class: 'msg', role: 'alert' });
  const line = (a, b) => h('div', { class: 'line' }, h('span', { class: 'grow' }, a), h('b', {}, b));
  const answer = (joined, btn) => async () => {
    const all = [...btn().parentNode.children]; all.forEach((b) => (b.disabled = true)); msg.textContent = '';
    try {
      const r = await facto('save_profile', { source: 'user_confirm', holdings: [{ product_id: c.product_id, activated_campaigns: [{ rule_key: c.rule_key, joined, ...(joined ? { activated_at: new Date().toISOString() } : {}) }] }] });
      if (r.status !== 'saved') throw new Error('not saved');
      close(); toast(joined ? T('已记为参加，返现按活动重新算过。', 'Marked as joined. Rates now include it.') : T('已记为还没参加。', 'Marked as not joined.')); return load();
    } catch (e) { msg.textContent = lost(e); all.forEach((b) => (b.disabled = false)); }
  };
  const no = h('button', { class: 'btn', onclick: answer(false, () => no) }, on ? T('其实没参加', 'I haven’t joined') : T('还没有', 'Not yet'));
  const yes = h('button', { class: 'btn main', onclick: answer(true, () => yes) }, T('我已参加', 'I’ve joined'));
  const close = sheet(c.name, c.card || nameOf(c.product_id), [
    c.rate != null && line(T('返现', 'Cashback'), pct(c.rate)), c.max != null && line(T('最多返现', 'Cashback up to'), usd(c.max)), c.back != null && line(T('还能返', 'Still to earn'), usd(c.back)), c.cap && line(T('计入活动的消费', 'Spending that counts'), on && c.left ? T(`${c.left}，共 ${usd(c.cap)}`, `${c.left} of ${usd(c.cap)}`) : usd(c.cap)), c.until && line(T('截止', 'Until'), showDay(c.until)),
    totalCap(c.product_id) && line(T('这张卡所有返现合计', 'All cashback on this card'), every(totalCap(c.product_id))),
    h('p', { class: 'sub', style: 'padding-top:12px;border-top:1px solid #f0f0f0' }, on ? T('参加之前的消费不计入活动。', 'Spending before you joined does not count.') : T('先在发卡方的 App 里参加，再回来点「我已参加」。参加之前的消费不计入活动。', 'Join in the card’s own app first, then tap I’ve joined. Spending before that does not count.')),
    msg, h('div', { class: 'two', style: on ? 'grid-template-columns:1fr' : null }, no, !on && yes),
  ].filter(Boolean));
};

const ask = (title, text, yes, run) => {
  const msg = h('p', { class: 'msg', role: 'alert' });
  const no = h('button', { class: 'btn', onclick: () => close() }, T('取消', 'Cancel')), ok = h('button', { class: 'btn main', onclick: async () => {
    ok.disabled = no.disabled = true; msg.textContent = '';
    try { await run(); close(); } catch (e) { msg.textContent = lost(e); ok.disabled = no.disabled = false; }
  } }, yes);
  const close = sheet(title, text, [msg, h('div', { class: 'two' }, no, ok)]);
};

// ── Adding cards: every card Facto knows, brand by brand; a brand with several tiers opens in place, and more than one can be picked ──
const squash = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/** A search field over a list. Each row has its element and the words it is found by; a heading (no words) shows only while nothing is typed. */
const searchList = (rows, label, nothing) => {
  const none = h('p', { class: 'none', style: 'padding:28px 0;text-align:center' }, nothing), list = h('div', { class: 'pick' }, rows.map((x) => x.el), none);
  const find = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', placeholder: label, 'aria-label': label, enterKeyHint: 'search', 'data-first': !own });
  const filter = () => { const q = squash(find.value); let n = 0; for (const x of rows) { const ok = x.words == null ? !q : x.words.includes(q) && !(q && x.again); x.el.style.display = ok ? '' : 'none'; if (ok && x.words != null) n++; } none.style.display = n ? 'none' : ''; list.scrollTop = 0; };
  find.addEventListener('input', filter); find.addEventListener('keydown', enter(() => find.blur())); filter();
  return { field: h('label', { class: 'find' }, svg('find', 18), find), list, clear: () => { find.value = ''; filter(); } };
};
const addCards = () => {
  const title = T('添加新卡', 'Add a card');
  if (!S.brands.length) return sheet(title, T('直接告诉 Bot 你有哪些卡，它会存好，再刷新一下就能看到。', 'Tell your Bot which cards you have. It saves them, and they show here after a refresh.'), []);
  allCards();
  const picks = new Map(), rows = [], save = h('button', { class: 'btn main' }), msg = h('p', { class: 'msg', role: 'alert' });
  const count = () => { const n = picks.size; save.disabled = !n; save.textContent = n > 1 ? T(`添加这 ${n} 张卡`, `Add ${n} cards`) : T('添加', 'Add card'); };
  // One pick per card, by its id: someone can hold several tiers of one brand.
  const waits = (p) => p.card.ask && p.version === undefined;
  let open = null;
  const reveal = (row) => setTimeout(() => open === row && row.el.scrollIntoView({ block: 'nearest', behavior: still() ? 'instant' : 'smooth' }), 260);
  const show = (row) => { const was = open; open = row; for (const r of [was, row]) if (r) r.paint(); if (row && row !== was) reveal(row); };
  for (const b of S.brands) {
    const free = b.cards.filter((c) => !c.saved), one = b.cards.length === 1, asks = !one || b.cards[0].ask, full = (c) => (c.tier && c.tier !== b.brand ? c.tier : '');
    const row = { b, words: squash([b.brand, ...b.cards.map((c) => `${b.brand} ${c.tier}`), ...b.cards.map((c) => c.product_id)].join('|')) };
    const pic = h('span', { style: 'display:contents' }), sub = h('span', {}), body = h('div', {}), more = h('div', { class: 'more' }, body);
    const btn = h('button', { class: 'brand', type: 'button', 'data-more': !!asks, disabled: !free.length, onclick: () => {
      if (document.activeElement && document.activeElement.matches('input') && own) document.activeElement.blur();
      msg.textContent = '';
      if (asks) return show(open === row ? null : row);
      const c = b.cards[0];
      if (picks.has(c.product_id)) picks.delete(c.product_id); else picks.set(c.product_id, { row, card: c });
      row.paint(); count();
    } }, pic, h('span', { class: 'grow' }, h('b', {}, b.brand), sub), h('span', { class: 'tick', 'aria-hidden': true }, svg('check', 14)), asks && free.length > 0 && svg('next', 16));
    const chip = (text, on, run, off) => h('button', { type: 'button', 'data-on': on, disabled: off, onclick: () => { msg.textContent = ''; run(); count(); } }, text);
    row.paint = () => {
      const mine = b.cards.map((c) => picks.get(c.product_id)).filter(Boolean), last = mine.find((p) => p.card.product_id === row.last) || mine[0], shown = last ? last.card : free[0] || b.cards[0], is = open === row, had = b.cards.filter((c) => c.saved);
      const answer = (p) => p.version && p.card.ask.options.find((o) => o.value === p.version).label;
      if (pic.dataset.pid !== shown.product_id) { pic.dataset.pid = shown.product_id; pic.replaceChildren(mini(shown.product_id, b.brand)); }
      sub.textContent = !free.length ? T('已经在钱包里', 'Already in your wallet') : mine.length ? [mine.map((p) => full(p.card)).filter(Boolean).join(T('、', ', ')), mine.length === 1 && answer(mine[0]), mine.some(waits) && T('还要选一项', 'One more choice')].filter(Boolean).join(' · ') : had.length ? T(`已有 ${had.map(full).join('、')}`, `You have ${had.map(full).join(', ')}`) : one ? full(b.cards[0]) : T(`${b.cards.length} 个等级`, `${b.cards.length} tiers`);
      sub.style.display = sub.textContent ? '' : 'none';
      for (const [el, k, v] of [[btn, 'on', mine.length], [btn, 'open', is], [more, 'open', is]]) if (v) el.dataset[k] = ''; else delete el.dataset[k];
      btn.ariaPressed = asks ? null : String(!!mine.length); btn.ariaExpanded = asks ? String(is) : null; more.inert = !is;
      const tier = (c) => chip(c.saved ? T(`${c.tier} 已有`, `${c.tier} saved`) : c.tier, picks.has(c.product_id), () => {
        if (!picks.delete(c.product_id)) { picks.set(c.product_id, { row, card: c }); row.last = c.product_id; if (c.ask) reveal(row); }
        row.paint();
      }, c.saved);
      const question = (c) => {
        const p = picks.get(c.product_id);
        return [h('p', {}, one ? c.ask.question : `${c.tier} · ${c.ask.question}`), h('div', { class: 'opts' }, [...c.ask.options, { value: '', label: T('不确定', 'Not sure') }].map((o) => chip(o.label, p && p.version === o.value, () => {
          if (one && p && p.version === o.value) picks.delete(c.product_id); else picks.set(c.product_id, { row, card: c, version: o.value });
          if (one) show(null); else row.paint();
        })))];
      };
      if (is) body.replaceChildren(...[
        !one && h('p', {}, T('App 里显示的等级，可以多选', 'Your tier, as shown in the card’s app. Pick more than one if you hold them.')),
        !one && h('div', { class: 'opts' }, b.cards.map(tier)),
        ...(one ? b.cards : mine.map((p) => p.card)).filter((c) => c.ask).flatMap(question),
      ].filter(Boolean));
    };
    row.el = h('div', {}, btn, more); row.paint(); rows.push(row);
  }
  const { field, list, clear } = searchList(rows, T('搜索卡或发卡方', 'Search cards'), T('Facto 还没有收录这张卡。', 'Facto does not have this card yet.')); count();
  save.addEventListener('click', async () => {
    if (save.disabled) return;
    const mine = [...picks.values()], left = mine.find(waits);
    if (left) { const name = [left.row.b.brand, left.card.tier === left.row.b.brand ? '' : left.card.tier].filter(Boolean).join(' '); clear(); show(left.row); msg.textContent = T(`${name} 还要选一项。`, `${name} needs one more choice.`); return; }
    const ids = mine.map((p) => p.card.product_id);
    save.disabled = true; save.textContent = T('正在添加', 'Adding'); msg.textContent = '';
    try {
      const r = await facto('save_profile', { source: 'user_confirm', holdings: mine.map((p) => ({ product_id: p.card.product_id, ...(p.version ? { version: p.version } : {}) })) });
      if (r.status !== 'saved') { msg.textContent = T('Facto 没有保存，请刷新一下再试。', 'Facto did not save this. Refresh and try again.'); return count(); }
      close(); await load();
      toast(ids.length > 1 ? T(`已添加 ${ids.length} 张卡`, `${ids.length} cards added`) : T(`已添加 ${nameOf(ids[0])}`, `${nameOf(ids[0])} added`));
      if (S.page !== 'home') return;
      const els = ids.map((id) => $$('#app .c').find((x) => x.dataset.pid === id)).filter(Boolean);
      if (!els.length) return;
      toY(top() + els[0].getBoundingClientRect().top - V.top - 120, true);
      if (!still()) els.forEach((x, i) => { const f = play(x, [{ opacity: 0, translate: '0 60px', scale: 0.94 }, { opacity: 1, translate: '0 0', scale: 1 }], { delay: 80 * i, fill: 'backwards' }); f.onfinish = () => f.cancel(); });
    } catch (e) { msg.textContent = lost(e); count(); }
  });
  const close = sheet(title, null, [field, list, msg, save], 'list');
};

// ── Pages ──
const offers = (list) => h('div', { class: 'offers' }, list.map((c) => {
  const on = c.state === 'on', f = look(c.product_id).face;
  return h('button', { class: 'offer', 'data-on': on, onclick: () => campaign(c) }, h('span', {}, h('b', {}, c.rate != null ? pct(c.rate) : T('活动', 'Offer')), h('i', {}, on ? T('已参加', 'Joined') : T('参加', 'Join'))), h('b', {}, c.name),
    h('span', {}, cash(c) || [c.card, on && c.left].filter(Boolean).join(' · ')), f && img(f));
}));
// The limit behind a rate: the category's own, or that of a joined campaign the rate comes from.
const topUp = (b) => b.most || cash(((S.sheet && S.sheet.campaigns) || []).find((c) => c.product_id === b.product_id && c.state === 'on' && c.rate != null && pct(c.rate) === pct(b.rate)) || {});
const which = () => {
  const s = S.sheet, g = s.groups || {}, line = (pid, name, label, rate, most) => h('div', { class: 'line' }, icon(pid, name), h('span', { class: 'grow' }, h('b', {}, label), h('span', {}, name), most && h('span', {}, most)), rate != null && h('b', {}, pct(rate)));
  const sw = [...(g.switches || [])].sort((a, b) => b.rate - a.rate);
  sheet(T('用哪张卡', 'Which card to use'), null, [
    g.everyday && line(g.everyday.product_id, g.everyday.name, T('平时付款', 'Most payments'), g.everyday.rate, topUp(g.everyday)),
    sw.map((x) => line(x.product_id, x.name, x.labels.join(T('、', ', ')), x.rate, topUp(x))),
    (s.campaigns || []).length > 0 && [h('h2', { class: 'h' }, T('活动', 'Offers')), offers(s.campaigns)],
  ].flat(9).filter(Boolean));
};
const topBar = () => h('header', { class: 'top' }, logo(), h('span', {}, T('钱包', 'Wallet')), 
  // A phone refreshes by pulling down; anywhere else that needs a button.
  S.wallet && !(touch && own) && h('button', { class: 'round', 'aria-label': T('刷新', 'Refresh'), 'data-spin': S.busy, onclick: () => { if (!S.busy) refresh(); } }, svg('again')),
  S.wallet && h('button', { class: 'round', 'aria-label': T('添加新卡', 'Add a card'), onclick: addCards }, svg('plus', 20)));
const TABS = [['home', 'card', T('我的卡', 'My cards')], ['gain', 'pig', T('多赚了多少', 'Extra earned')], ['look', 'star', T('值得一看', 'Worth a look')], ['settings', 'gear', T('设置', 'Settings')]];
const HOPS = { home: [{ rotate: '0deg' }, { rotate: '-14deg', scale: 1.12, offset: 0.3 }, { rotate: '0deg' }], gain: [{ translate: '0 0' }, { translate: '0 -6px', rotate: '-8deg', offset: 0.3 }, { translate: '0 0' }], look: [{ rotate: '0deg', scale: 0.7 }, { rotate: '90deg', scale: 1 }], settings: [{ rotate: '0deg' }, { rotate: '120deg' }] };
// One bar for the whole wallet: a black capsule slides under the chosen tab, and a finger can drag it along the bar.
let bar;
const tabs = () => {
  if (!bar) {
    const inner = h('div', {}, TABS.map(([k, i, t]) => h('button', { 'data-k': k, onclick: () => go(k) }, svg(i, 22), t)), h('div', { class: 'lit', 'aria-hidden': true }, TABS.map(([, i, t]) => h('span', {}, svg(i, 22), t))));
    bar = h('nav', {}, inner);
    let x0 = null, drag = false, at = 0;
    const where = (e) => { const r = inner.getBoundingClientRect(); return Math.min(87.5, Math.max(12.5, ((e.clientX - r.left) / r.width) * 100)); };
    bar.addEventListener('pointerdown', (e) => { x0 = e.clientX; drag = false; });
    bar.addEventListener('pointermove', (e) => {
      if (x0 == null || (!drag && Math.abs(e.clientX - x0) < 8)) return;
      if (!drag) { drag = true; bar.setPointerCapture(e.pointerId); bar.dataset.drag = ''; }
      at = where(e); inner.style.setProperty('--l', at - 13.5 + '%'); inner.style.setProperty('--r', at + 13.5 + '%');
    });
    const up = (e) => { x0 = null; if (!drag) return; drag = false; delete bar.dataset.drag; const k = TABS[Math.floor(at / 25)][0]; if (e.type === 'pointerup' && k !== S.page) go(k); else mark(); };
    bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
  }
  mark(); return bar;
};
const mark = () => {
  const i = Math.max(0, TABS.findIndex((t) => t[0] === S.page)), inner = bar.firstChild, was = parseFloat(inner.style.getPropertyValue('--l')) || 0;
  if (was !== i * 25) inner.dataset.to = i * 25 > was ? 'right' : 'left';
  inner.style.setProperty('--l', i * 25 + '%'); inner.style.setProperty('--r', (i + 1) * 25 + '%');
  $$('button', inner).forEach((b, n) => { b.ariaCurrent = n === i ? 'page' : null; });
};
const home = () => {
  const e = S.sheet && S.sheet.groups && S.sheet.groups.everyday, ask = ((S.sheet && S.sheet.campaigns) || []).some((c) => c.state === 'ask');
  if (!S.cards.length) return [topBar(), h('div', { class: 'full' }, h('h2', {}, T('还没有保存的卡', 'No saved cards yet')), h('p', {}, T('加上你手里的卡，就能看到每笔消费用哪张最划算。', 'Add the cards you hold to see which one to use for what.')), h('button', { class: 'btn main', onclick: addCards }, T('添加新卡', 'Add a card'))), tabs()];
  // The everyday card sits last, whole, as on the web.
  const list = [...S.cards].sort((a, b) => (a.is_default ? 1 : 0) - (b.is_default ? 1 : 0));
  return [topBar(), e && h('button', { class: 'note', onclick: which }, icon(e.product_id, e.name), h('span', { class: 'grow' }, h('b', {}, T(`用 ${e.name}`, `Use ${e.name}`)), h('span', {}, T(`平时付款约返 ${pct(e.rate)}`, `About ${pct(e.rate)} back on most payments`))), ask && h('i', { class: 'dot', title: T('有活动待确认', 'An offer needs an answer') }), svg('next')),
    h('div', { class: 'stack' }, list.map((c) => h('button', { class: 'c', 'aria-label': c.name, 'data-pid': c.product_id, onclick: () => openCard(c.product_id) }, faceIn(c)))),
    h('p', { class: 'tip' }, T('换了等级，直接告诉 Bot。', 'If a card’s tier changes, tell your Bot.')), tabs()];
};
const cardPage = () => {
  const c = S.cards.find((x) => x.product_id === S.pid);
  if (!c) { S.page = 'home'; document.body.dataset.page = 'home'; return home(); }
  const st = S.wallet.benefit_states.find((b) => b.product_id === c.product_id), rows = ((S.sheet && S.sheet.rows) || []).filter((r) => r.best && r.best.product_id === c.product_id);
  const camps = ((S.sheet && S.sheet.campaigns) || []).filter((x) => x.product_id === c.product_id), mine = S.added.filter((x) => x.pid === c.product_id);
  const m = st && /^(\d{4})-(\d\d)$/.exec(st.period || ''), reset = m && `${+m[2] === 12 ? +m[1] + 1 : m[1]}-${pad((+m[2] % 12) + 1)}-01`;
  const tier = [c.tier, c.is_default && T('平时用这张', 'Everyday card')].filter(Boolean).join(' · ');
  return [h('header', { class: 'bar' }, h('button', { class: 'round', 'aria-label': T('返回', 'Back'), onclick: closeCard }, svg('back', 20)), h('h1', {}, c.name)),
    h('main', { class: 'col' }, h('div', { class: 'face' }, faceIn(c)),
      h('section', { class: 'box' }, st ? h('div', { class: 'stats' }, h('div', {}, T('本期已消费', 'Spending this period'), h('b', {}, usd(st.period_spend)), st.pending_spend > 0 ? T(`其中待入账 ${usd(st.pending_spend)}`, `${usd(st.pending_spend)} pending`) : T('按 Facto 的记录', 'As recorded in Facto')), h('div', {}, T('下次重置', 'Next reset'), h('b', {}, reset ? showDay(reset) : '—'))) : h('p', { class: 'none' }, T('这张卡还没有消费记录', 'No spending recorded yet')),
        totalCap(c.product_id) && h('p', { class: 'sub', style: 'margin-top:12px' }, T('这张卡所有返现合计', 'All cashback on this card: ') + every(totalCap(c.product_id))),
        tier && h('p', { class: 'sub', style: 'margin-top:12px' }, tier), st && st.needs_review > 0 && h('p', { class: 'sub', style: 'margin-top:12px' }, T(`有 ${st.needs_review} 笔可能重复，没有计入。`, `${st.needs_review} possible duplicate not counted.`))),
      camps.length > 0 && h('section', { class: 'box' }, h('h2', { style: 'margin-bottom:10px' }, T('活动', 'Offers')), offers(camps)),
      h('section', { class: 'box' }, h('h2', {}, T('这些消费用它最划算', 'Best card for')), rows.length ? rows.map((r) => h('div', { class: 'line' }, h('span', { class: 'grow' }, h('b', {}, r.label), h('span', {}, r.example), topUp(r.best) && h('span', {}, topUp(r.best)), r.note && h('span', {}, r.note)), h('b', {}, pct(r.best.rate)))) : h('p', { class: 'none' }, T('常见消费里，目前都有别的卡更划算。', 'For common payments, another of your cards gives more right now.'))),
      mine.length > 0 && h('section', { class: 'box' }, h('h2', {}, T('刚才记的', 'Just added')), mine.map((x) => h('div', { class: 'line' }, h('span', { class: 'grow' }, h('b', {}, x.shop || T('消费', 'Purchase')), h('span', {}, showDay(x.day))), h('b', {}, usd(x.amount)), x.id && h('button', { class: 'small', disabled: x.busy, onclick: () => undo(x) }, T('撤销', 'Undo'))))),
      h('button', { class: 'gone', onclick: () => ask(T(`把 ${c.name} 移出我的卡？`, `Remove ${c.name}?`), T('Bot 之后不会再把这张卡算进来，消费记录会留着。', 'Your Bot will no longer include this card. Its spending records are kept.'), T('移出', 'Remove'), async () => { const r = await facto('save_profile', { source: 'user_confirm', remove_holdings: [c.product_id] }); if (r.status !== 'saved') throw new Error('not saved'); S.page = 'home'; toast(T(`已移出 ${c.name}`, `${c.name} removed`)); return load(); }) }, T('移出我的卡', 'Remove from my cards'))),
    h('div', { class: 'dock' }, h('button', { class: 'btn main', onclick: () => buy(c) }, T('记一笔消费', 'Add a purchase')))];
};
const KINDS = { order_change: ['订单规则有变', 'Rule changes on your orders'], renewal: ['会员续费', 'Membership renewals'], rule_change: ['卡片规则有变', 'Rule changes on your cards'], campaign_ending: ['活动快结束', 'Campaigns ending soon'], sheet_change: ['常用消费换了最划算的卡', 'A new best card for usual payments'] };
const muted = () => (S.wallet.preferences && S.wallet.preferences.muted_kinds) || [];
const quiet = async (kinds) => { const r = await facto('save_profile', { source: 'user_confirm', preferences: { muted_kinds: [...new Set(kinds)] } }); if (r.status !== 'saved') throw new Error('not saved'); S.wallet.preferences = { ...S.wallet.preferences, muted_kinds: kinds }; };
const mute = async (btn, kinds) => {
  btn.disabled = true;
  try { await quiet(kinds); draw(); } catch (e) { btn.disabled = false; toast(why(e)); }
};
// Worth a look, told with figures and the cards themselves; the words wait behind a tap.
const SORTS = [[/(^|[-/])ai([-/]|$)/, 'star', 'AI tools'], [/food/, 'fork', 'Food delivery'], [/airline|flight|travel|hotel/, 'plane', 'Travel'], [/subscr/, 'play', 'Subscriptions'], [/wellness|health/, 'heart', 'Wellness'], [/fee|fx/, 'coin', 'Fees']];
const sortOf = (key) => SORTS.find(([re]) => re.test((key || '').split('/').slice(1).join('/'))) || [null, 'cut', null];
const figureOf = (f) => { const t = ((f && f.says) || []).filter((x) => !x.includes('「')).join(' '); return (/[\d.]+%/.exec(t) || /\$[\d,]+/.exec(t) || [])[0]; };
const plain = (f) => (f.title || '').split('｜').pop().replace(/（.*?）/g, '').replace(/(类别|\s*credits?)?(返现)?$/, '');
const limit = (f) => { const m = /(每\S*?)最多 (\$[\d,]+)/.exec((f.says || []).join(' ')); return m && { every: m[1], most: m[2] }; };
const daysTo = (t) => Math.max(0, Math.ceil((Date.parse(t) - Date.now()) / 864e5));
const inDays = (n) => T(`${n} 天`, n === 1 ? '1 day' : `${n} days`);
// The kinds of payment Facto names in a sheet_change alert.
const PAYMENTS = { in_person: ['线下日常', 'In stores'], online: ['网购', 'Online shopping'], online_big: ['网购大额', 'Large online purchases'], food_delivery: ['外卖', 'Food delivery'], rideshare: ['打车', 'Rides'], ai_tools: ['AI 订阅', 'AI subscriptions'], airline: ['机票', 'Flights'], fx: ['外币消费', 'Paying abroad'] };
const alertOf = (o) => {
  const p = o.payload || {}, f = ((S.sheet && S.sheet.facts) || {})[p.rule_key], title = (zh ? p.title : p.title_en) || T('你的一项权益有变化', 'One of your benefits changed'), pid = p.product_id || (p.to && p.to.product_id) || (p.advised && p.advised.recommendation);
  const short = title.replace(nameOf(pid), '').replace(/^[\s·的]+/, '').replace(/[：:]\s*(规则|rule).*$/, '').replace(/\s*(即将结束|is ending soon)$/, '').trim(), sort = sortOf(p.rule_key), base = { o, p, f, pid, title, icon: sort[1], label: (zh && f && plain(f)) || short || title };
  if (o.kind === 'rule_change') return { ...base, figure: p.change === 'retired' ? null : figureOf(f), tag: { new: T('新增', 'New'), retired: T('已取消', 'Ended') }[p.change] || T('有更新', 'Updated') };
  if (o.kind === 'campaign_ending') return { ...base, figure: inDays(daysTo(p.ends || o.valid_until)), tag: T('快结束', 'Ending') };
  if (o.kind === 'renewal') return { ...base, icon: 'again', label: T('会员续费', 'Membership'), figure: inDays(daysTo(p.renewal_date || o.valid_until)), tag: T('要续费', 'Renews') };
  if (o.kind === 'sheet_change') { const k = PAYMENTS[p.scenario]; return { ...base, label: k ? k[zh ? 0 : 1] : title, figure: p.to && p.to.rate != null ? pct(p.to.rate) : null, tag: T('换这张', 'Use this') }; }
  if (o.kind === 'order_change') return { ...base, icon: 'bag', label: (p.scenario && p.scenario.merchant) || title, tag: T('订单', 'Order') };
  return { ...base, icon: 'star' };
};
const lines = (f) => (f && zh ? (f.says || []).filter((x) => !x.includes('「')).slice(0, 5).map((x) => h('p', { class: 'say' }, x)) : []);
const tell = (a) => {
  const o = a.o, text = (k) => (zh ? a.p[k] || a.p[k + '_en'] : a.p[k + '_en'] || a.p[k]), msg = h('p', { class: 'msg', role: 'alert' });
  const run = (work) => async (e) => { const all = [...e.currentTarget.parentNode.children]; all.forEach((b) => (b.disabled = true)); try { await work(); close(); draw(); } catch (err) { msg.textContent = lost(err); all.forEach((b) => (b.disabled = false)); } };
  const hide = run(async () => { await facto('acknowledge_opportunity', { opportunity_id: o.id, result: 'dismissed' }); if (Array.isArray(S.alerts)) S.alerts = S.alerts.filter((x) => x !== o); });
  const close = sheet(a.label, nameOf(a.pid) || null, [h('div', { class: 'tale' }, h('b', {}, a.figure || svg(a.icon, 44)), a.tag && h('i', {}, a.tag)), lines(a.f), !lines(a.f).length && o.kind !== 'campaign_ending' && a.title !== a.label && h('p', { class: 'say' }, a.title), text('condition') && h('p', { class: 'say' }, text('condition')), text('advice') && h('p', { class: 'say' }, text('advice')),
    h('p', { class: 'sub', style: 'margin-top:12px' }, (o.kind === 'campaign_ending' ? T('活动截止 ', 'Ends ') : T('这条提醒保留到 ', 'This alert stays until ')) + showDay(new Date(Date.parse(o.valid_until) - 1).toISOString())), msg,
    h('div', { class: 'two' }, !muted().includes(o.kind) && h('button', { class: 'btn', onclick: run(() => quiet([...muted(), o.kind])) }, T('暂停这类', 'Pause these')), h('button', { class: 'btn main', onclick: hide }, T('不再显示', 'Dismiss')))].flat(9).filter(Boolean));
};
const perks = () => Object.values((S.sheet && S.sheet.facts) || {}).filter((f) => f.kind === 'earn' && !/\/base/.test(f.rule_key) && f.applies !== 'no' && S.cards.some((c) => c.product_id === f.pid)).map((f) => {
  const t = (f.says || []).join(' '), m = /返现 ([\d.]+)%/.exec(t), cap = limit(f), sort = sortOf(f.rule_key), label = zh ? plain(f) : sort[2];
  return label && (m || cap) && { f, pid: f.pid, icon: sort[1], label, n: m ? +m[1] : 0, figure: m ? m[1] + '%' : cap.most, sub: m ? cap && every(cap) : T(cap.every + '最多', 'At most') };
}).filter(Boolean).sort((a, b) => b.n - a.n).filter((x, i, all) => all.findIndex((y) => y.pid === x.pid && y.label === x.label) === i).slice(0, 7);
const art = (pid) => { const f = look(pid).face; return h('span', { class: 'art' }, f ? img(f) : null); };
const hero = (c) => {
  const on = c.state === 'on', left = on && Number(((/\$([\d,.]+)/.exec(c.left || '') || [])[1] || '').replace(/,/g, '')), part = left && c.cap ? Math.min(1, left / c.cap) : null;
  return h('button', { class: 'hero', 'data-pop': true, onclick: () => campaign(c) }, h('span', { class: 'chips' }, h('i', { 'data-on': !on }, on ? T('已参加', 'Joined') : T('可以参加', 'Open to join')), c.until && h('i', {}, T(`还有 ${daysTo(c.until)} 天`, `${inDays(daysTo(c.until))} left`))),
    h('b', { class: 'num' }, c.rate != null ? pct(c.rate) : T('活动', 'Offer')), h('span', { class: 'what' }, c.name), part != null && h('span', { class: 'fuel' }, h('u', { style: `width:${part * 100}%` })), c.max != null ? h('span', { class: 'rest' }, c.back != null && h('strong', {}, T(`还能返 ${usd(c.back)}`, `${usd(c.back)} left`)), T(`最多返 ${usd(c.max)}`, `Up to ${usd(c.max)} back`)) : on && c.left && h('span', { class: 'rest' }, c.left), art(c.product_id));
};
const lookPage = () => {
  const a = S.alerts, camps = [...((S.sheet && S.sheet.campaigns) || [])].sort((x, y) => (x.state === 'on') - (y.state === 'on')), all = Array.isArray(a) ? a.map(alertOf) : [], list = perks(), wide = list.length % 2 === 1;
  const head = (t, n) => h('h2', { class: 'part' }, t, n > 0 && h('i', {}, n));
  const news = !a ? h('div', { class: 'sk', style: 'height:196px;border-radius:26px' }) : a.error ? h('div', { class: 'full', style: 'padding:24px' }, h('p', {}, a.error), h('button', { class: 'btn', onclick: () => { S.alerts = null; draw(); alerts(); } }, T('再试一次', 'Try again'))) : all.length > 0 && h('div', { class: 'reel' }, all.map((x) => h('button', { class: 'news', 'data-pop': true, onclick: () => tell(x) }, art(x.pid), h('span', { class: 'in' }, x.tag && h('i', {}, x.tag), x.figure ? h('b', {}, x.figure) : svg(x.icon, 34), h('span', {}, x.label)))));
  const body = [camps.length > 0 && h('div', { class: 'reel', 'data-one': camps.length === 1 }, camps.map(hero)), news && [head(T('有变化', 'What changed'), all.length), news],
    list.length > 0 && [head(T('你的卡，这些地方返得多', 'Where your cards pay more')), h('div', { class: 'bento' }, list.map((x, i) => h('button', { class: 'perk', 'data-wide': wide && i === 0, 'data-pop': true, onclick: () => sheet(x.label, nameOf(x.pid), [h('div', { class: 'tale' }, h('b', {}, x.figure)), lines(x.f), !zh && x.sub && h('p', { class: 'say' }, x.sub)].flat(9).filter(Boolean)) }, h('span', { class: 'round' }, svg(x.icon, 20)), h('b', {}, x.figure), h('span', {}, x.label), x.sub && h('small', {}, x.sub), art(x.pid))))]].flat(9).filter(Boolean);
  const paused = muted().length > 0 && h('section', { class: 'box' }, h('h2', {}, T('已暂停的提醒', 'Paused alerts')), muted().map((k) => h('div', { class: 'line' }, h('span', { class: 'grow' }, (KINDS[k] || [k, k])[zh ? 0 : 1]), h('button', { class: 'small', onclick: (e) => mute(e.currentTarget, muted().filter((x) => x !== k)) }, T('恢复', 'Resume')))));
  return [h('header', { class: 'bar' }, h('h1', {}, T('值得一看', 'Worth a look'))), h('main', { class: 'col look', style: 'flex:1;align-content:start' }, body.length ? body : h('div', { class: 'full' }, h('h2', {}, T('现在没有要看的', 'Nothing right now')), h('p', {}, T('规则变了、会员快到期或活动快结束时，会出现在这里。', 'Rule changes, renewals and campaigns about to end show up here.'))), paused), tabs()];
};
const plainBar = (t) => h('header', { class: 'bar' }, h('h1', {}, t));
/** One big figure rolling up, and the two totals behind it as bars, like the web's Extra earned. */
const gainBox = (n, sign, caption, a, b) => {
  const cents = n % 1 ? 2 : 0, show = (x) => sign + '$' + x.toLocaleString('en-US', { minimumFractionDigits: cents, maximumFractionDigits: cents }), done = still() || S.rolled === n, fig = h('b', { style: `font-size:min(104px,${Math.floor(100 / (show(n).length * 0.62))}cqw)` }, show(done ? n : 0));
  const bar = a && b, top = bar ? Math.max(a.n, b.n, 0.01) : 1, bars = [h('i', { style: 'width:0' }), h('i', { style: 'width:0' }), h('i', { style: 'width:0' })];
  const fill = () => bar && [a.n, Math.min(a.n, b.n), Math.max(0, b.n - a.n)].forEach((x, i) => (bars[i].style.width = (100 * x) / top + '%'));
  if (done) fill();
  setTimeout(() => {
    if (done) return; fill(); S.rolled = n;
    const t0 = performance.now(), step = (t) => { const k = Math.min(1, (t - t0) / 900); fig.textContent = show(n * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); setTimeout(() => (fig.textContent = show(n)), 1000);
  }, 60);
  return h('section', { class: 'box gain' }, h('div', { class: 'gtop' }, h('p', { class: 'fig' }, fig, h('span', {}, caption)), bar && h('div', { class: 'bars' }, h('div', {}, h('span', {}, a.label), h('b', {}, a.value), h('p', {}, bars[0])), h('div', {}, h('span', {}, b.label), h('b', {}, b.value), h('p', {}, bars[1], bars[2])))));
};
const gainPage = () => {
  const x = S.wallet.extra_earned, body = [], signed = (n) => (n < 0 ? '−' : '+') + usd(Math.abs(n));
  const empty = (t, d) => h('section', { class: 'full' }, h('span', { class: 'blank' }, svg('pig', 26)), h('h2', {}, t), h('p', {}, d));
  if (!x) body.push(empty(T('多赚的钱还没接到这里', 'This figure is not connected yet'), T('Facto 目前只在网页版“我的卡”里算这笔钱。', 'For now Facto works it out only on the web page My cards.')));
  else if (x.expected == null) body.push(empty(T('这个月还没有算出来的钱', 'Nothing to count this month'), T('付款前问 Bot 用哪张卡，付完说一声实际用了哪张。比平时那张卡多出来的返现，都会记在这里。', 'Ask your Bot which card to use, then tell it which one you paid with. The cashback beyond your usual card adds up here.')));
  else {
    const month = zh ? +x.month.slice(5) + ' 月' : new Date(x.month + '-15T00:00:00Z').toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' }), n = x.extra, usual = x.against.length === 1 ? x.against[0].name : T('平时的卡', 'your usual card');
    body.push(n == null ? gainBox(x.expected, '', T(`${month}预计拿到的返现`, `expected cashback in ${month}`))
      : gainBox(Math.abs(n), n > 0 ? '+' : n < 0 ? '−' : '', n < 0 ? T(`${month}比用${usual}少拿的返现`, `less cashback than ${usual} in ${month}`) : T(`${month}多赚的返现`, `extra cashback in ${month}`), { label: T(`如果都用 ${usual}`, `With ${usual}`), value: usd(x.baseline), n: x.baseline }, { label: T('你实际用的卡', 'With the cards you used'), value: usd(x.counted), n: x.counted }));
    body.push(h('section', { class: 'box' }, h('div', { class: 'stats' }, h('div', {}, T('已到账', 'Received'), h('b', {}, x.received == null ? '—' : usd(x.received)), T(`预计 ${usd(x.expected)}`, `of ${usd(x.expected)} expected`)), h('div', {}, T('照建议付款', 'Paid as advised'), h('b', {}, `${x.followed}/${x.confirmed}`), T('笔', 'purchases')))));
    if (x.items.length) body.push(h('section', { class: 'box' }, h('h2', {}, T('每一笔多赚了多少', 'Purchase by purchase')), x.items.map((i) => h('div', { class: 'line' }, icon(i.product_id, i.name), h('span', { class: 'grow' }, h('b', {}, i.merchant || T('一笔消费', 'A purchase')), h('span', { class: 'sub' }, [i.amount != null && usd(i.amount), i.name].filter(Boolean).join(' · '))), h('b', {}, i.gain == null ? '—' : signed(i.gain))))));
    body.push(h('p', { class: 'lab' }, T('按预计返现算，和你原本打算用的卡或平时那张卡比。', 'Expected cashback, compared with the card you planned to use or your usual one.')));
  }
  return [plainBar(T('多赚了多少', 'Extra earned')), h('main', { class: 'col', style: x && x.expected != null ? '' : 'flex:1' }, body), tabs()];
};
const SCOPES = { 'wallet:read': ['读取你保存的卡、会员和消费记录', 'Read your saved cards, memberships and spending records'], 'wallet:write': ['保存和修改你的卡、会员和消费记录', 'Save and change your cards, memberships and spending records'], alerts: ['提醒你该用哪张卡', 'Send you alerts about which card to use'], background: ['你不在时查找更划算的选择', 'Check for better options while you are away'], email: ['读取你另外授权的扣款邮件', 'Read the charge emails you authorize separately'], contribute: ['把返现差异交给团队核对，不带你的身份', 'Send cashback differences, without your identity, to the team to check'], conversion: ['记录你申请或开始使用新卡', 'Record when you apply for or start using a new card'] };
// ── Region, currency and time zone: picked from a list, never typed ──
const REGIONS = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
const CURRENCIES = 'AED AFN ALL AMD AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BRL BSD BTN BWP BYN BZD CAD CDF CHF CLP CNY COP CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SOS SRD SSP STN SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD UYU UZS VES VND VUV WST XAF XCD XOF XPF YER ZAR ZMW'.split(' ');
// Zones people look for by city; every other zone the device knows follows under its own name, without the old names of these.
const CITIES = [['Asia/Shanghai', '上海、北京', 'Shanghai, Beijing'], ['Asia/Hong_Kong', '香港', 'Hong Kong'], ['Asia/Taipei', '台北', 'Taipei'], ['Asia/Singapore', '新加坡', 'Singapore'], ['Asia/Tokyo', '东京', 'Tokyo'], ['Asia/Seoul', '首尔', 'Seoul'], ['Asia/Bangkok', '曼谷', 'Bangkok'], ['Asia/Ho_Chi_Minh', '胡志明市', 'Ho Chi Minh City'], ['Asia/Jakarta', '雅加达', 'Jakarta'], ['Asia/Kuala_Lumpur', '吉隆坡', 'Kuala Lumpur'], ['Asia/Manila', '马尼拉', 'Manila'], ['Asia/Kolkata', '孟买、新德里', 'Mumbai, New Delhi'], ['Asia/Dubai', '迪拜', 'Dubai'], ['Asia/Riyadh', '利雅得', 'Riyadh'], ['Europe/Istanbul', '伊斯坦布尔', 'Istanbul'], ['Europe/Moscow', '莫斯科', 'Moscow'], ['Europe/Athens', '雅典', 'Athens'], ['Europe/Kyiv', '基辅', 'Kyiv'], ['Africa/Cairo', '开罗', 'Cairo'], ['Africa/Johannesburg', '约翰内斯堡', 'Johannesburg'], ['Europe/Berlin', '柏林', 'Berlin'], ['Europe/Paris', '巴黎', 'Paris'], ['Europe/Madrid', '马德里', 'Madrid'], ['Europe/Rome', '罗马', 'Rome'], ['Europe/Zurich', '苏黎世', 'Zurich'], ['Europe/Amsterdam', '阿姆斯特丹', 'Amsterdam'], ['Africa/Lagos', '拉各斯', 'Lagos'], ['Europe/London', '伦敦', 'London'], ['Europe/Lisbon', '里斯本', 'Lisbon'], ['America/Sao_Paulo', '圣保罗', 'São Paulo'], ['America/Argentina/Buenos_Aires', '布宜诺斯艾利斯', 'Buenos Aires'], ['America/New_York', '纽约', 'New York'], ['America/Toronto', '多伦多', 'Toronto'], ['America/Bogota', '波哥大', 'Bogotá'], ['America/Chicago', '芝加哥', 'Chicago'], ['America/Mexico_City', '墨西哥城', 'Mexico City'], ['America/Denver', '丹佛', 'Denver'], ['America/Phoenix', '凤凰城', 'Phoenix'], ['America/Los_Angeles', '洛杉矶、旧金山', 'Los Angeles, San Francisco'], ['America/Vancouver', '温哥华', 'Vancouver'], ['America/Anchorage', '安克雷奇', 'Anchorage'], ['Pacific/Honolulu', '檀香山', 'Honolulu'], ['Australia/Perth', '珀斯', 'Perth'], ['Australia/Sydney', '悉尼、墨尔本', 'Sydney, Melbourne'], ['Pacific/Auckland', '奥克兰', 'Auckland']];
const USUAL = { region: ['CN', 'HK', 'SG', 'US', 'GB', 'JP', 'AE'], settlement_currency: ['USD', 'EUR', 'GBP', 'CNY', 'HKD', 'SGD', 'JPY'] };
const inWords = (type, lang) => { try { const d = new Intl.DisplayNames([lang], { type }); return (c) => { try { return d.of(c) || c; } catch (e) { return c; } }; } catch (e) { return (c) => c; } };
const offsetOf = (zone) => { try { return new Intl.DateTimeFormat('en', { timeZone: zone, timeZoneName: 'shortOffset' }).formatToParts(new Date()).find((x) => x.type === 'timeZoneName').value; } catch (e) { return ''; } };
const cityOf = (zone) => { const c = CITIES.find((x) => x[0] === zone); return c ? c[zh ? 1 : 2] : zone.split('/').pop().replace(/_/g, ' '); };
/** The choices for one setting: a value, its name, the small text beside it, and more words to find it by. */
const choicesOf = (key) => {
  if (key === 'timezone') {
    let all = []; try { all = Intl.supportedValuesOf('timeZone'); } catch (e) { /* an older phone has the cities only */ }
    const mine = Intl.DateTimeFormat().resolvedOptions().timeZone, one = (z) => ({ v: z, name: cityOf(z), sub: offsetOf(z), more: z + ((CITIES.find((x) => x[0] === z) || []).slice(1).join(' ')) });
    return [[T('这台设备的时区', 'This device'), mine ? [one(mine)] : []], [T('常用城市', 'Cities'), CITIES.map((x) => one(x[0]))], [T('其他时区', 'Other time zones'), all.filter((z) => z.includes('/') && !/^Etc|Calcutta|Saigon|Kiev|^America\/Buenos_Aires/.test(z) && !CITIES.some((x) => x[0] === z)).map((z) => ({ v: z, name: cityOf(z), sub: z.split('/')[0], more: z }))]];
  }
  const type = key === 'region' ? 'region' : 'currency', name = inWords(type, LANG), en = inWords(type, 'en'), one = (c) => ({ v: c, name: name(c), sub: c, more: en(c) });
  return [[T('常用', 'Common'), USUAL[key].map(one)], [T('全部', 'All'), (key === 'region' ? REGIONS : CURRENCIES).map(one).sort((a, b) => a.name.localeCompare(b.name, LANG))]];
};
const nameFor = (key, v) => !v ? T('请选择', 'Choose') : key === 'timezone' ? [cityOf(v), offsetOf(v)].filter(Boolean).join(' ') : key === 'region' ? inWords('region', LANG)(v) : `${inWords('currency', LANG)(v)} ${v}`;
const choose = (title, key, now, done) => {
  const seen = new Set(), rows = [];
  for (const [head, list] of choicesOf(key)) {
    if (list.length) rows.push({ el: h('p', { class: 'lead' }, head) });
    for (const c of list) {
      // Shown again under its own heading, a choice is found once.
      const again = seen.has(c.v); seen.add(c.v);
      rows.push({ again, words: squash(`${c.name}|${c.v}|${c.more}`), el: h('button', { class: 'brand slim', type: 'button', 'data-on': c.v === now, 'aria-pressed': String(c.v === now), onclick: () => { close(); if (c.v !== now) done(c.v); } }, h('span', { class: 'grow' }, h('b', {}, c.name)), h('span', { class: 'sub' }, c.sub), h('span', { class: 'tick', 'aria-hidden': true }, svg('check', 14))) });
    }
  }
  const { field, list } = searchList(rows, T('搜索', 'Search'), T('没有找到。', 'Nothing found.')), close = sheet(title, null, [field, list], 'list');
};
const settingsPage = () => {
  const saved = S.wallet.profile || {}, p = { ...saved, ...S.draft }, a = S.scopes, msg = h('p', { class: 'msg', role: 'alert' });
  const row = (key, label) => h('button', { class: 'line set', type: 'button', onclick: () => choose(label, key, p[key], (v) => { S.draft = { ...S.draft, [key]: v }; if (saved[key] === v) delete S.draft[key]; draw(); }) }, h('span', {}, label), h('span', { class: 'grow', 'data-none': !p[key] }, nameFor(key, p[key])), svg('next', 16));
  const changed = Object.keys(S.draft || {}).length > 0, save = h('button', { class: 'btn main', style: 'margin-top:12px' }, T('保存', 'Save'));
  save.addEventListener('click', async () => {
    if (save.disabled) return; msg.textContent = ''; save.disabled = true;
    try { const r = await facto('save_profile', { source: 'user_confirm', profile: S.draft }); if (r.status !== 'saved') throw new Error('not saved'); S.draft = null; toast(T('已保存', 'Saved')); await load(); } catch (e) { msg.textContent = lost(e); }
    save.disabled = false;
  });
  const form = [row('region', T('地区', 'Region')), row('settlement_currency', T('结算货币', 'Settlement currency')), row('timezone', T('时区', 'Time zone')), msg, changed && save];
  const off = (scope, name) => ask(scope === 'all' ? T('断开这个 Bot？', 'Disconnect this Bot?') : T('关闭这项权限？', 'Turn off this permission?'), scope === 'all' || scope === 'wallet:read' ? T('关闭后这个页面也读不到你的卡。要恢复，需要重新连接 Facto。', 'This page will no longer see your cards. To undo it, connect Facto again.') : T(`${name}。要恢复，需要重新连接 Facto。`, `${name}. To undo it, connect Facto again.`), scope === 'all' ? T('断开', 'Disconnect') : T('关闭', 'Turn off'), async () => { await facto('manage_access', { action: 'revoke', scope }); S.scopes = null; draw(); access(); toast(T('已关闭', 'Turned off')); });
  const pages = (S.wallet.web_pages && S.wallet.web_pages.pages) || [], web = (pages.find((x) => x.name === 'Settings') || {}).url;
  return [plainBar(T('设置', 'Settings')), h('main', { class: 'col' },
    h('section', { class: 'box' }, h('h2', {}, T('地区和时区', 'Region and time zone')), h('p', { class: 'sub' }, T('时区决定提醒的发送时间和日期显示。', 'The time zone decides when alerts are sent and how dates are shown.')), form),
    h('section', { class: 'box' }, h('h2', {}, T('这个 Bot 的权限', 'What this Bot may do')), !a ? h('div', { class: 'sk', style: 'height:120px;margin-top:10px' }) : a.error ? [h('p', { class: 'none' }, a.error), h('button', { class: 'small', style: 'margin-top:10px', onclick: () => { S.scopes = null; draw(); access(); } }, T('再试一次', 'Try again'))]
      : !a.length ? h('p', { class: 'none' }, T('没有开着的权限。', 'No permissions are on.')) : [Object.keys(SCOPES).filter((k) => a.includes(k)).concat(a.filter((k) => !SCOPES[k])).map((k) => { const n = SCOPES[k] ? SCOPES[k][zh ? 0 : 1] : k; return h('div', { class: 'line' }, h('span', { class: 'grow' }, n), h('button', { class: 'small', 'aria-label': T('关闭：', 'Turn off: ') + n, onclick: () => off(k, n) }, T('关闭', 'Turn off'))); }), h('button', { class: 'btn', style: 'margin-top:10px', onclick: () => off('all') }, T('断开这个 Bot', 'Disconnect this Bot'))]),
    h('section', { class: 'box' }, h('h2', {}, T('你的数据', 'Your data')), h('p', { class: 'sub' }, T('导出记录、删除账户和管理其他 Bot，在 Facto 网页的设置里。', 'Exporting records, deleting your account and managing other Bots are in Settings on the Facto website.')), /^https:\/\//.test(web || '') && h('p', { class: 'sub', style: 'margin-top:8px' }, h('a', { href: web, target: '_blank', rel: 'noopener' }, T('打开网页设置', 'Open web settings'))))), tabs()];
};
// What the chat shows before the Page is opened: the owner's own cards, fanned out. No tool answers there, but pictures do load.
const COVER = ASSETS.filter((a) => a.startsWith('asset:face-')).slice(0, 4);
const cover = () => {
  const list = COVER.length ? COVER : ['', '', ''], back = list.length - 1;
  return [h('div', { class: 'cover', role: 'img', 'aria-label': T('Facto 钱包，点开查看你的卡', 'Facto wallet. Open it to see your cards.') }, logo(), list.map((n, i) => h('div', { style: `transform:translateY(${i * 14.5}cqh) scale(${1 - 0.055 * (back - i)})` }, pics[n] && img(pics[n]))))];
};
const waiting = () => [topBar(), h('div', { class: 'sk', style: 'height:68px;margin:4px 16px 14px;border-radius:20px' }), h('div', { class: 'sk', style: 'aspect-ratio:1.586;margin:4px 16px;border-radius:12px' })];
let shown = false;
const draw = () => {
  document.body.dataset.page = S.wallet ? S.page : 'home';
  const small = S.preview || peek(); shown = small;
  const parts = small ? cover()
    : S.error ? [topBar(), h('div', { class: 'full' }, h('h2', {}, T('钱包没能打开', 'The wallet could not open')), h('p', {}, S.error), h('button', { class: 'btn main', onclick: () => load(true) }, T('再试一次', 'Try again')))]
    : !S.wallet ? waiting() : S.page === 'card' ? cardPage() : S.page === 'look' ? lookPage() : S.page === 'gain' ? gainPage() : S.page === 'settings' ? settingsPage() : home();
  const app = document.getElementById('app'), had = new Map(), all = parts.filter(Boolean), low = all.filter((p) => p.matches('nav,.dock'));
  for (const i of $$('img', app)) had.set(i.src, [...(had.get(i.src) || []), i]);
  // A picture already on the screen is used again: a new one is drawn a frame late, which shows as a flash.
  for (const p of parts.filter(Boolean)) for (const i of $$('img', p)) { const was = (had.get(i.src) || []).pop(); if (was) { was.className = i.className; was.alt = i.alt; i.replaceWith(was); } }
  app.replaceChildren(...all.filter((p) => !low.includes(p)));
  if (own) requestAnimationFrame(seat);
  if (low.length !== dock.children.length || low.some((p, i) => p !== dock.children[i])) dock.replaceChildren(...low); dock.parentElement.style.display = low.length ? '' : 'none'; dock.parentElement.style.zIndex = 6;
};

document.documentElement.lang = LANG;
const turned = () => { if (shown !== (S.preview || peek()) && !over()) draw(); };
const tap = (e) => { tapY = e.clientY; used = true; turned(); };
document.addEventListener('pointerdown', tap, true); addEventListener('resize', turned);
const watch = new MutationObserver(readPictures);
watch.observe($('#pics'), { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
const drop = gestures();
// The kit's bar keeps the dock on the screen; its own white box is not needed.
for (let el = dock.parentElement; el && !el.contains(port); el = el.parentElement) for (const [k, v] of [['background', 'none'], ['border', '0'], ['box-shadow', 'none'], ['padding', '0'], ['backdrop-filter', 'none'], ['overflow', 'visible']]) el.style.setProperty(k, v, 'important');
load(true);
return () => { gone = true; drop(); stop(); if (closeSheet) closeSheet(true); if (toastEl) toastEl.remove(); watch.disconnect(); document.removeEventListener('pointerdown', tap, true); removeEventListener('resize', turned); style.remove(); };
};

const Icon = ({ n, children }) => <svg data-n={n} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;

export default function FactoWallet() {
  const dock = useRef(null), [names, setNames] = useState([]);
  useEffect(() => mount(dock.current, setNames), []);
  return (
    <div>
      <div id="port"><div id="app" /></div>
      <Floating edge="bottom" align="center" bar><div id="dock" ref={dock} /></Floating>
      <div id="pics" aria-hidden="true">{names.map((n) => <div key={n} data-name={n}><Image src={n} alt="" width={40} /></div>)}</div>
      <div id="icons" hidden>
<svg data-n="logo" viewBox="0 0 720 206" width="63" height="18" fill="currentColor" role="img" aria-label="Facto"><path d="M606.436 198.562C606.436 202.172 603.509 205.099 599.899 205.1H569.293C565.683 205.1 562.756 202.173 562.756 198.562V167.957C562.756 164.347 565.683 161.419 569.293 161.419H606.436V198.562Z"/><path d="M133.709 45.649C155.072 45.6493 169.746 50.4666 176.459 61.9363V47.9026H206.686V161.218H176.459V146.946C169.995 157.443 153.03 163.482 134.171 163.482C100.98 163.481 74.6073 141.277 74.607 104.564C74.6084 65.834 101.212 45.65 133.709 45.649ZM138.252 69.8906C118.932 69.8922 103.291 82.1043 103.291 104.549C103.291 126.994 118.932 139.228 138.252 139.23H141.436C161.219 139.229 176.459 126.977 176.459 104.549C176.459 82.1209 161.22 69.8911 141.436 69.8906H138.252Z" fillRule="evenodd" clipRule="evenodd"/><path d="M281.181 45.649C315.19 45.6491 340.341 62.9116 346.54 90.7392H315.159C310.186 77.5517 297.859 69.8911 282.782 69.8906H279.602C257.316 69.8913 243.037 83.0401 243.036 104.564C243.036 126.089 257.316 139.229 279.602 139.23H282.782C297.859 139.229 310.168 131.579 315.159 118.392H346.54C340.341 146.201 315.19 163.482 281.181 163.482C241.633 163.481 214.353 140.375 214.352 104.564C214.354 68.7542 241.634 45.6496 281.181 45.649Z"/><path d="M495.927 45.6022C535.246 45.6023 562.756 68.7051 562.756 104.517C562.755 140.327 535.475 163.428 495.927 163.428C456.379 163.427 429.106 140.309 429.105 104.517C429.105 68.7234 456.378 45.6031 495.927 45.6022ZM494.333 69.8546C474.336 69.8546 459.559 82.9908 459.559 104.517C459.56 126.041 474.337 139.19 494.333 139.19H497.528C517.293 139.19 532.297 126.041 532.298 104.517C532.298 82.991 517.293 69.8548 497.528 69.8546H494.333Z" fillRule="evenodd" clipRule="evenodd"/><path d="M386.603 58.9255H421.605V83.1923H386.603V111.224C386.603 116.22 386.612 131.418 411.285 131.419H426.613V161.513H411.285C377.955 161.511 356.415 141.773 356.412 111.224V72.2019H356.376V11.2392H386.603V58.9255Z"/><path d="M710.441 47.8558C715.72 47.8566 719.999 52.1358 720 57.4147V151.861C720 157.14 715.72 161.419 710.441 161.419H606.436V57.4147C606.437 52.1354 610.716 47.8559 615.995 47.8558H710.441Z"/><path d="M70.3774 30.4471H55.0529C48.3554 30.4475 30.5445 31.7649 30.5445 50.4736V60.2236H70.3774V84.476H30.5445V161.203H0V50.4736C0 17.0879 21.6138 0.000998818 55.0529 0H70.3774V30.4471Z"/></svg>
      <Icon n="card"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/><path d="M6 14h2"/></Icon>
      <Icon n="pig"><path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"/><path d="M16 10h.01"/><path d="M2 8v1a2 2 0 0 0 2 2h1"/></Icon>
      <Icon n="star"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></Icon>
      <Icon n="gear"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></Icon>
      <Icon n="back"><path d="M15 18l-6-6 6-6"/></Icon>
      <Icon n="next"><path d="M9 18l6-6-6-6"/></Icon>
      <Icon n="x"><path d="M18 6L6 18M6 6l12 12"/></Icon>
      <Icon n="plane"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></Icon>
      <Icon n="fork"><path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/></Icon>
      <Icon n="heart"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7z"/></Icon>
      <Icon n="play"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/></Icon>
      <Icon n="coin"><circle cx="12" cy="12" r="10"/><path d="M15.500 8.500H10a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8M12 6.500v11"/></Icon>
      <Icon n="cut"><path d="M19 5L5 19"/><circle cx="6.500" cy="6.500" r="2.500"/><circle cx="17.500" cy="17.500" r="2.500"/></Icon>
      <Icon n="bag"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/></Icon>
      <Icon n="del"><path d="M21 5H9.5a2 2 0 0 0-1.5.7L3 12l5 6.3a2 2 0 0 0 1.5.7H21a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="M17.5 9.5l-5 5M12.5 9.5l5 5"/></Icon>
      <Icon n="plus"><path d="M12 5v14M5 12h14"/></Icon>
      <Icon n="check"><path d="M20 6L9 17l-5-5"/></Icon>
      <Icon n="find"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.500-3.500"/></Icon>
      <Icon n="again"><path d="M21 12a9 9 0 11-2.6-6.4L21 8M21 3v5h-5"/></Icon>
      </div>
    </div>
  );
}
