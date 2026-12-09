:root{--navy:#2B209E;--navy9:#1B1470;--royal:#1445E5;--sky:#5B9BF3;--cyan:#5B9BF3;--violet:#4335CB;--warm:#FFC629;--ink:#16154A;--mut:#5C6396;--line:#CFE0F8;--bg:#DCEDFA;--hc:20,69,229;--tint:#E6EFFE;--tint2:#F1F6FE;--bd:#B9D2F6;--accent:#4335CB;--sh1:0 .9vh 2.2vh rgba(43,32,158,.10),0 .2vh .6vh rgba(43,32,158,.07);--sh2:0 2.2vh 5.4vh rgba(43,32,158,.16),0 .4vh 1.2vh rgba(43,32,158,.08)}
*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent;user-select:none}
[hidden]{display:none!important}
html,body{height:100%;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;color:var(--ink);background:var(--bg);
  font-family:"Kanit","Prompt","Noto Sans Thai",system-ui,sans-serif;line-height:1.5}
body.listening{--hc:14,165,233}
.ico{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.ico .ac{stroke:rgba(255,255,255,.78)}
/* ---------- ฉากหลัง: โทนสว่างสะอาด + กริดบาง ---------- */
.bg{position:fixed;inset:0;overflow:hidden;background:radial-gradient(90vh 70vh at 62% 52%,#FFFFFF 0%,rgba(255,255,255,0) 70%),var(--bg)}
.bg::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(30,58,138,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(30,58,138,.055) 1px,transparent 1px);background-size:4.4vh 4.4vh;
  -webkit-mask-image:radial-gradient(75vh 62vh at 62% 50%,#000 20%,transparent 78%);mask-image:radial-gradient(75vh 62vh at 62% 50%,#000 20%,transparent 78%)}
.bg::after{content:"";position:absolute;left:-14vh;bottom:-22vh;width:62vh;height:62vh;border-radius:50%;background:radial-gradient(circle,rgba(14,165,233,.14),transparent 70%)}
.app{position:fixed;inset:0;display:grid;grid-template-columns:31vw 1fr}
/* ---------- เมนูซ้าย (แผงเดียว จัดกลุ่มเป็นระเบียบ) ---------- */
.menu{align-self:center;margin:2.6vh 0 2.6vh 1.8vw;padding:1.7vh;display:grid;grid-template-columns:1fr 1fr;gap:1.5vh;
  background:rgba(255,255,255,.78);border:1.5px solid rgba(255,255,255,.95);border-radius:4.4vh;box-shadow:var(--sh2);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.menu button{border:0;font:inherit;font-weight:600;font-size:2.35vh;color:var(--ink);cursor:pointer;border-radius:3.2vh;background:#fff;height:12.4vh;
  display:grid;place-items:center;align-content:center;gap:.8vh;box-shadow:var(--sh1);transition:transform .15s,box-shadow .15s;animation:rise .55s both}
.menu button:nth-child(n+2){animation-delay:calc(.05s*var(--i,1))}
@keyframes rise{from{opacity:0;transform:translateX(-3vh)}}
.menu button:active,.menu button.act{transform:scale(.95);box-shadow:0 0 0 .45vh var(--royal),var(--sh1)}
.menu .ic{display:block;width:6.4vh;height:6.4vh;padding:1.45vh;border-radius:2.1vh;color:#fff;background:linear-gradient(145deg,var(--sky,#0EA5E9),var(--royal,#1D4ED8));box-shadow:0 .7vh 1.6vh rgba(var(--hc),.28),inset 0 .2vh 0 rgba(255,255,255,.35)}
.menu .talk{grid-column:1/3;grid-auto-flow:column;gap:2vh;height:14vh;border-radius:7vh;color:#fff;font-size:3.9vh;font-weight:600;
  background:linear-gradient(120deg,var(--navy),var(--royal) 55%,var(--sky));box-shadow:0 1.4vh 3.4vh rgba(29,78,216,.38),inset 0 .25vh 0 rgba(255,255,255,.3)}
.menu .talk .ic{width:9.2vh;height:9.2vh;padding:2.1vh;border-radius:50%;background:#fff;color:var(--royal);box-shadow:0 .6vh 1.6vh rgba(0,0,0,.2)}
.menu .talk .ico .ac{stroke:var(--sky)}
.menu .talk.on{background:linear-gradient(120deg,var(--navy9),var(--royal));animation:ring 1.2s infinite}.menu .talk.on .ic{color:var(--navy)}
@keyframes ring{0%{box-shadow:0 0 0 0 rgba(14,165,233,.6)}100%{box-shadow:0 0 0 3.2vh rgba(14,165,233,0)}}
/* ---------- เวที: น้องนิกกึ่งกลาง ข้อความอยู่ด้านบน ---------- */
.stage{position:relative;transition:filter .6s}
body.dim .stage{filter:brightness(.82) saturate(.85)}
.top{position:absolute;top:2.4vh;right:2vw;z-index:9;display:flex;align-items:center;gap:1.3vh;padding:.7vh .8vh .7vh 2.4vh;background:rgba(255,255,255,.88);backdrop-filter:blur(10px);border:1.5px solid #E1ECFF;border-radius:6vh;box-shadow:var(--sh1)}
.clock{font-size:3vh;font-weight:600;color:var(--navy);letter-spacing:.1vh}
.top .sep{width:.2vh;height:3.4vh;background:var(--line)}
.top button{width:6.2vh;height:6.2vh;border-radius:50%;border:0;background:var(--tint);color:var(--royal);padding:1.5vh;cursor:pointer}
.rings{position:absolute;left:50%;top:56%;width:92vh;height:92vh;transform:translate(-50%,-50%);border-radius:50%;border:1px solid rgba(29,78,216,.14);pointer-events:none}
.rings::before{content:"";position:absolute;inset:9%;border-radius:50%;border:1px solid rgba(14,165,233,.2)}
.rings::after{content:"";position:absolute;inset:-7%;border-radius:50%;border:1px dashed rgba(29,78,216,.14);animation:spin 90s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.sp{position:absolute;border-radius:50%;animation:float 5s ease-in-out infinite}
.s1{width:2vh;height:2vh;left:12%;top:34%;background:rgba(29,78,216,.35)}.s2{width:1.5vh;height:1.5vh;right:15%;bottom:36%;background:rgba(14,165,233,.5);animation-delay:-2s}.s3{width:1.8vh;height:1.8vh;right:22%;top:24%;background:rgba(30,58,138,.35);animation-delay:-3s}
.hero{position:absolute;inset:11vh 2vw 2.4vh;display:flex;flex-direction:column;align-items:center}
.nickwrap{position:relative;flex:1 1 0;min-height:24vh;width:100%;display:flex;justify-content:center;align-items:flex-end;margin-top:-.8vh}
.disc{position:absolute;left:50%;bottom:1.2vh;height:88%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle at 42% 32%,#fff,#E7F0FF 72%);box-shadow:0 0 0 1.8vh rgba(255,255,255,.7),0 3vh 8vh rgba(29,78,216,.14)}
body.talking .disc::after,body.listening .disc::after{content:"";position:absolute;inset:0;border-radius:50%;border:.35vh solid rgba(var(--hc),.4);animation:hp 1.1s ease-out infinite}
@keyframes hp{0%{transform:scale(1);opacity:1}100%{transform:scale(1.13);opacity:0}}
#nick{position:relative;height:calc(100% - 3.6vh);max-height:68vh;width:auto;margin-bottom:3.6vh;filter:drop-shadow(0 2.4vh 2.2vh rgba(30,58,138,.26));animation:float 4s ease-in-out infinite,pop .8s cubic-bezier(.2,1.3,.4,1) both}
body.talking #nick{animation:bob .45s ease-in-out infinite}
@keyframes pop{from{opacity:0;transform:scale(.88) translateY(4vh)}}
@keyframes float{50%{transform:translateY(-1.3vh)}}
@keyframes bob{50%{transform:translateY(-.8vh) rotate(-.6deg)}}
.eq{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:30vh;height:3.4vh;display:flex;gap:.7vh;align-items:flex-end;justify-content:center}
.eq i{flex:1;height:.6vh;border-radius:1vh;background:rgb(var(--hc));opacity:.8;transition:height .1s}
.m-eye{transform-box:fill-box;transform-origin:center;animation:blink 5s infinite}
@keyframes blink{0%,92%,100%{transform:scaleY(1)}95.5%{transform:scaleY(.08)}}
.nk-joy{display:none}
#nick[data-f=joy] .nk-eyes{display:none}#nick[data-f=joy] .nk-joy{display:inline}
#nick[data-f=think] .nk-eyes{transform:translate(2px,-4px)}
#nick[data-f=sleep] .m-eye{animation:none;transform:scaleY(.08)}
/* ---------- กล่องข้อความ (โค้งมน หางมน เด้งขึ้นเบาๆ) ---------- */
.bubbles{position:relative;z-index:3;flex:0 0 auto;width:min(76%,920px);display:flex;flex-direction:column;align-items:center;gap:1.8vh}
.bu{max-width:100%;background:linear-gradient(135deg,var(--royal),var(--sky));color:#fff;border-radius:24px;padding:1.2vh 2.6vh;font-size:2.6vh;font-weight:500;display:flex;gap:1.3vh;align-items:center;box-shadow:0 1vh 2.6vh rgba(29,78,216,.28);animation:fadeup .35s both}
@keyframes fadeup{from{opacity:0;transform:translateY(1.6vh)}}
.bu.interim{opacity:.85;font-style:italic}.bu .ic{flex:none;width:3.4vh;height:3.4vh;color:#FFE08A}
.bnw{position:relative;width:100%}
.bnw.pop{animation:popin .45s cubic-bezier(.2,1.4,.4,1)}
@keyframes popin{from{opacity:0;transform:translateY(2.2vh) scale(.92)}}
.bn{position:relative;background:#fff;border:2px solid var(--bd);border-radius:clamp(24px,2.7vh,28px);padding:3.4vh 3.6vh 2.6vh;font-size:3.1vh;font-weight:400;line-height:1.65;color:var(--ink);
  max-height:30vh;overflow:auto;white-space:pre-line;text-align:left;scrollbar-width:none;box-shadow:0 1.2vh 3.8vh rgba(14,165,233,.2),0 .3vh 1vh rgba(30,58,138,.08);transition:box-shadow .3s}
.bn::-webkit-scrollbar{display:none}.bn.ctr{text-align:center}
body.talking .bn{box-shadow:0 1.2vh 3.8vh rgba(14,165,233,.28),0 0 0 .6vh rgba(14,165,233,.14)}
.who{position:absolute;left:3.2vh;top:-2vh;z-index:2;display:flex;align-items:center;gap:1vh;background:linear-gradient(135deg,var(--royal),var(--sky));color:#fff;font-size:2.1vh;font-weight:600;padding:.5vh 1.8vh .5vh 1.3vh;border-radius:3vh;box-shadow:0 .8vh 1.8vh rgba(29,78,216,.3)}
.who>i{width:1.3vh;height:1.3vh;border-radius:50%;background:#4ade80;box-shadow:0 0 1vh #4ade80}
.spk{display:none;align-items:flex-end;gap:.35vh;height:2vh}.spk b{width:.45vh;height:.8vh;border-radius:1vh;background:#fff;animation:spk .6s ease-in-out infinite}.spk b:nth-child(2){animation-delay:.15s}.spk b:nth-child(3){animation-delay:.3s}
@keyframes spk{50%{height:2vh}}
body.talking .spk{display:inline-flex}body.talking .who>i{animation:pulse .5s infinite}
.tail{position:absolute;left:50%;bottom:-1.55vh;width:3.2vh;height:3.2vh;margin-left:-1.6vh;background:#fff;border-right:2px solid var(--bd);border-bottom:2px solid var(--bd);border-radius:0 0 1.2vh 0;transform:rotate(45deg)}
.bnw.dots .bn::after{content:"● ● ●";letter-spacing:.8vh;color:#9DB9EC;animation:pulse 1s infinite}
@keyframes pulse{50%{opacity:.25}}
.ver{position:fixed;left:1.8vw;bottom:1vh;font-size:1.35vh;color:rgba(30,58,138,.4);z-index:2;pointer-events:none;letter-spacing:.1vh}
/* ---------- แผงเนื้อหา ---------- */
.panel{position:absolute;inset:11vh 1.6vw 2.6vh .6vw;z-index:8;background:#fff;border-radius:5vh;box-shadow:0 2vh 7vh rgba(11,46,138,.22);display:flex;flex-direction:column;overflow:hidden;animation:slide .4s cubic-bezier(.2,1,.3,1) both}
@keyframes slide{from{opacity:0;transform:translateX(6vh)}}
body.pan .hero,body.pan .rings,body.pan .sp{visibility:hidden}
.ph{display:flex;align-items:center;gap:2vh;padding:2.2vh 3vh 1.8vh;border-bottom:.25vh solid var(--tint)}
.ph h2{flex:1;font-size:4.2vh;font-weight:900;color:var(--navy)}
.ph .pn{height:9vh;width:auto;margin:-1vh 0}
.ph button{width:7.6vh;height:7.6vh;border-radius:50%;border:0;background:var(--tint);color:var(--navy);padding:1.9vh;cursor:pointer}
.pb{flex:1;overflow:auto;padding:2.4vh 3vh 4vh;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.pb::-webkit-scrollbar{display:none}
.chips{display:flex;gap:1.2vh;flex-wrap:wrap;margin-bottom:2.2vh}
.chip{border:0;font:inherit;font-weight:700;font-size:2.3vh;padding:1.1vh 2.4vh;border-radius:5vh;background:var(--tint);color:var(--navy);cursor:pointer}
.chip.on{background:var(--royal);color:#fff}
.chip.lv{background:var(--tint);color:var(--navy);font-size:2vh;padding:.5vh 1.5vh;cursor:default}
.grid3{display:grid;grid-template-columns:repeat(auto-fill,minmax(36vh,1fr));gap:2vh}
.card{background:var(--tint2);border:.25vh solid #E1ECFF;border-radius:3vh;padding:2.4vh;display:flex;flex-direction:column;gap:1vh;cursor:pointer;text-align:left;font:inherit;color:var(--ink)}
.card:active{transform:scale(.97);background:#E8F0FF}
.card b{font-size:2.9vh;line-height:1.3}.card small{font-size:2.3vh;color:var(--mut);line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.card .row{display:flex;gap:1vh;align-items:center;flex-wrap:wrap}
.det{font-size:2.8vh;line-height:1.7;white-space:pre-line}.det h3{font-size:3.4vh;color:var(--navy);margin:2vh 0 1vh}
.det img{max-width:100%;max-height:34vh;border-radius:2.4vh;margin-bottom:2vh}
.btn{border:0;font:inherit;font-weight:800;font-size:2.7vh;padding:1.6vh 3.4vh;border-radius:5vh;background:linear-gradient(120deg,var(--royal),#2FA8FF);color:#fff;cursor:pointer;box-shadow:0 1vh 2.4vh rgba(22,85,255,.3);margin:1.6vh 1.2vh 0 0}
.btn.sec{background:var(--tint);color:var(--navy);box-shadow:none}
.opt{display:block;width:100%;text-align:left;border:.3vh solid var(--line);background:#fff;font:inherit;font-weight:700;font-size:3vh;color:var(--ink);padding:2.2vh 3vh;border-radius:3vh;margin-bottom:1.6vh;cursor:pointer}
.opt:active{background:var(--tint);border-color:var(--royal)}
.q{font-size:3.6vh;font-weight:800;color:var(--navy);margin-bottom:2.2vh}.step{color:var(--mut);font-size:2.2vh;margin-bottom:1vh}
.big{font-size:4.4vh;font-weight:900;color:var(--royal)}.lbl{font-size:2.2vh;color:var(--mut)}
.kv{padding:2vh 0;border-bottom:.2vh solid var(--tint)}
details{background:var(--tint2);border-radius:3vh;padding:2vh 2.6vh;margin-bottom:1.4vh}summary{font-weight:800;font-size:2.8vh;cursor:pointer}details p{margin-top:1.2vh;font-size:2.5vh;line-height:1.6;white-space:pre-line}
.empty{text-align:center;color:var(--mut);font-size:2.8vh;padding:8vh 0}
/* ---------- พิมพ์ / เลือกห้อง ---------- */
.typebar{position:fixed;left:2vw;right:2vw;bottom:2.4vh;display:flex;gap:1.6vh;z-index:40;background:#fff;padding:1.6vh;border-radius:6vh;box-shadow:0 1vh 5vh rgba(11,46,138,.3)}
.typebar input{flex:1;border:.3vh solid var(--line);border-radius:5vh;padding:0 3vh;height:9vh;font:inherit;font-size:3.4vh;color:var(--ink);user-select:text;outline:0}
.typebar button{width:9vh;height:9vh;border:0;border-radius:50%;background:var(--royal);color:#fff;padding:2.2vh}
.typebar .x{background:var(--tint);color:var(--navy)}
.rooms{position:fixed;inset:0;z-index:50;background:rgba(7,31,99,.45);display:grid;place-items:center;backdrop-filter:blur(8px)}
.rooms>div{background:#fff;border-radius:5vh;padding:4vh 4vw;text-align:center;box-shadow:0 3vh 8vh rgba(0,0,0,.35);animation:rise2 .3s both}
.rooms h2{font-size:4vh;margin-bottom:3vh;color:var(--navy)}
.rooms .row{display:flex;gap:2.4vh}
.rooms .row button{width:22vh;height:24vh;border-radius:4vh;border:.25vh solid var(--line);background:var(--tint2);color:var(--navy);font:inherit;font-weight:800;font-size:3.2vh;display:grid;place-items:center;align-content:center;gap:1.6vh}
.rooms .row button:active{transform:scale(.95)}
.rooms .row .ic{display:block;width:9vh;height:9vh;padding:2vh;border-radius:3vh;color:#fff;background:linear-gradient(145deg,var(--sky,#0EA5E9),var(--royal,#1D4ED8))}
.rooms .close{margin-top:3vh;border:0;background:none;font:inherit;font-size:2.8vh;color:var(--mut)}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}

/* ===== เกมการ์ดแนะแนว (สไตล์เดิมจากเว็บ NICC ครอบด้วย .qroot) ===== */
.qroot{
  
  --navy: var(--navy);
  --navy-900: var(--navy9);
  --royal: var(--royal);
  --royal-100: #E6EEFF;
  --sky: #3EB7F7;
  --sky-100: #E3F3FE;
  --warm: #FFC629;
  --warm-100: #FFF4D1;
  --white: #FFFFFF;
  --bg: #F2F7FD;
  --text: #0F2150;
  --text-2: #4A5B80;
  --line: #D9E5F7;
  --danger: #C62F43;
  --danger-100: #FDECEF;
  --ok: #0C8A5E;
  --ok-100: #E3F6EE;

  
  --font-head: 'Noto Sans Thai', 'Sarabun', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-body: 'Sarabun', 'Noto Sans Thai', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --fs-xs: .8125rem;
  --fs-sm: .9375rem;
  --fs-base: 1.0625rem;
  --fs-md: 1.1875rem;
  --fs-lg: 1.5rem;
  --fs-xl: 2rem;
  --fs-2xl: clamp(2rem, 6.2vw, 3.5rem);
  --lh-tight: 1.3;
  --lh-body: 1.7;

  
  --sp-1: 4px; --sp-2: 8px; --sp-3: 12px; --sp-4: 16px;
  --sp-5: 24px; --sp-6: 32px; --sp-7: 48px; --sp-8: 72px;

  
  --r-sm: 10px; --r-md: 16px; --r-lg: 24px; --r-pill: 999px;
  --sh-1: 0 2px 8px rgba(11, 46, 138, .08);
  --sh-2: 0 8px 24px rgba(11, 46, 138, .12);
  --sh-3: 0 18px 48px rgba(11, 46, 138, .2);

  
  --hdr-h: 64px;
  --bnav-h: 68px;
  --maxw: 1180px;
  --safe-t: env(safe-area-inset-top, 0px);
  --safe-b: env(safe-area-inset-bottom, 0px);
  --focus: 0 0 0 3px #fff, 0 0 0 6px var(--royal);
  --ease: cubic-bezier(.2, .7, .2, 1);


  margin: 0; min-height: 100vh;
  font-family: var(--font-body); font-size: var(--fs-base); line-height: var(--lh-body);
  color: var(--text); background: var(--bg);
  overflow-x: hidden; overflow-wrap: break-word; word-break: normal;
  -webkit-tap-highlight-color: transparent;

zoom:1.45;font-size:16px;line-height:1.55;-webkit-user-select:none}
.qroot .ico{flex:none}
.qroot .ico{--s: 24px;
  width: var(--s); height: var(--s); flex: none;
  fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
  --ico-accent: var(--sky);
  transition: transform .18s var(--ease);}
.qroot .ico.sm{--s: 18px;}
.qroot .ico.md{--s: 28px;}
.qroot .ico.lg{--s: 36px;}
.qroot .ico.xl{--s: 48px;}
.qroot a:hover > .ico,.qroot button:hover > .ico{--ico-accent: var(--warm);}
.qroot .btn-primary .ico{--ico-accent: #fff;}
.qroot .btn-accent .ico{--ico-accent: var(--royal);}
.qroot .ico.warn{color: #B7791F; --ico-accent: #B7791F;}
.qroot .mascot{display: block; height: auto; max-width: 100%; overflow: visible;}
.qroot .mascot-float{animation: mfloat 4.5s ease-in-out infinite;}
@keyframes mfloat{ 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
.qroot .btn{display: inline-flex; align-items: center; justify-content: center; gap: var(--sp-2);
  min-height: 48px; padding: 10px 22px; border-radius: var(--r-pill); border: 2px solid transparent;
  font-family: var(--font-head); font-weight: 700; font-size: var(--fs-sm); line-height: 1.2;
  text-decoration: none; text-align: center; background: #fff; color: var(--navy);
  transition: transform .15s var(--ease), box-shadow .15s var(--ease), background .15s;}
.qroot .btn:hover{transform: translateY(-1px); box-shadow: var(--sh-2);}
.qroot .btn:active{transform: translateY(1px) scale(.98); box-shadow: none;}
.qroot .btn[disabled],.qroot .btn[aria-disabled="true"]{opacity: .5; cursor: not-allowed; transform: none; box-shadow: none;}
.qroot .btn-primary{background: linear-gradient(135deg, var(--royal), var(--navy)); color: #fff; box-shadow: 0 6px 16px rgba(22, 85, 255, .3);}
.qroot .btn-accent{background: var(--warm); color: var(--navy-900);}
.qroot .btn-accent:hover{background: #FFD24F;}
.qroot .btn-ghost{background: #fff; border-color: var(--royal); color: var(--royal);}
.qroot .btn-ghost:hover{background: var(--royal-100);}
.qroot .btn-quiet{background: transparent; color: var(--text-2);}
.qroot .btn-sm{min-height: 40px; padding: 6px 16px;}
.qroot .btn-row{display: flex; flex-wrap: wrap; gap: var(--sp-3);}
.qroot .chip{display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 6px 16px;
  border-radius: var(--r-pill); border: 1.5px solid var(--line); background: #fff; color: var(--text);
  font-family: var(--font-head); font-size: var(--fs-sm); font-weight: 500; transition: .15s;}
.qroot .chip:hover{border-color: var(--sky); background: var(--sky-100);}
.qroot .chip[aria-pressed="true"]{background: var(--royal); border-color: var(--royal); color: #fff;}
.qroot .badge{display: inline-block; padding: 2px 10px; border-radius: var(--r-pill); font-family: var(--font-head); font-size: var(--fs-xs); font-weight: 700; line-height: 1.6; background: var(--royal-100); color: var(--navy);}
.qroot .badge-muted{background: #EEF2F8; color: var(--text-2);}
@keyframes micpulse{ 0% { box-shadow: 0 0 0 0 rgba(198, 47, 67, .45); } 100% { box-shadow: 0 0 0 14px rgba(198, 47, 67, 0); } }
.qroot .section{padding: var(--sp-6) 0 0;}
.qroot .grid{display: grid; gap: var(--sp-4);}
.qroot .small{font-size: var(--fs-sm);}
.qroot .center{text-align: center;}
.qroot .hero{position: relative; overflow: hidden; color: var(--text);
  background:
    radial-gradient(circle at 85% 10%, rgba(62, 183, 247, .35), transparent 45%),
    radial-gradient(circle at 5% 90%, rgba(255, 198, 41, .22), transparent 40%),
    linear-gradient(180deg, #DDF0FF 0%, #F2F7FD 100%);}
.qroot .hero h1{font-size: var(--fs-2xl); font-weight: 900; margin-bottom: var(--sp-3);}
.qroot .hero h1 .y{color: #E8A800; display: block;}
.qroot .meta-row{display: flex; flex-wrap: wrap; gap: 6px; align-items: center;}
.qroot .empty{text-align: center; padding: var(--sp-6) var(--sp-4); background: #fff; border: 2px dashed var(--line); border-radius: var(--r-lg); display: grid; justify-items: center; gap: var(--sp-2);}
.qroot .empty .mascot{width: 120px;}
.qroot .empty h3{margin: 0;}
.qroot .empty p{color: var(--text-2); margin: 0; max-width: 32em;}
@keyframes shimmer{ to { background-position: -200% 0; } }
@keyframes toastin{ from { opacity: 0; transform: translateY(10px); } }
@keyframes modalin{ from { transform: translateY(40px); opacity: 0; } }
@keyframes blink{ 0%, 80%, 100% { opacity: .25; transform: scale(.8); } 40% { opacity: 1; transform: scale(1.1); } }
.qroot .progress{height: 10px; border-radius: 10px; background: var(--royal-100); overflow: hidden;}
.qroot .progress > i{display: block; height: 100%; background: linear-gradient(90deg, var(--sky), var(--royal)); border-radius: 10px; transition: width .3s var(--ease);}
.qroot .reason{background: var(--warm-100); border-radius: var(--r-sm); padding: 8px 12px; font-size: var(--fs-sm); color: #5C4200;}
.qroot .pose{background: #fff; border: 1px solid var(--line); border-radius: var(--r-md); padding: var(--sp-3); text-align: center; font-size: var(--fs-xs); color: var(--text-2);}
.qroot .pose .mascot{width: 100%; max-width: 130px; margin: 0 auto 6px;}
.qroot .pose b{display: block; font-family: var(--font-head); color: var(--navy); font-size: var(--fs-sm);}
@media (max-width: 380px){.qroot .btn{padding-left: 16px; padding-right: 16px;}}

.nimg{position:relative;aspect-ratio:16/9;border-radius:2.2vh;overflow:hidden;background:linear-gradient(135deg,#DDE8FF,var(--tint2));display:grid;place-items:center;color:#9DB9EC;margin-bottom:.6vh}
.nimg .ico{width:7vh;height:7vh}.nimg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.nimg.big{max-height:42vh;aspect-ratio:auto;height:38vh;margin-bottom:2vh}
.ncard{padding:1.6vh!important}

/* ===== การ์ดเกม: ดีไซน์การ์ด/ผลลัพธ์ (ครอบด้วย .qroot) ===== */
.qroot .t-blue{--tc:var(--royal);--tc2:#60A5FA;--tbg:#E6EEFF}.qroot .t-sky{--tc:#0284C7;--tc2:#38BDF8;--tbg:#E0F2FE}
.qroot .t-gold{--tc:#4338CA;--tc2:#818CF8;--tbg:#E8EAFE}.qroot .t-mint{--tc:#0F766E;--tc2:#5EEAD4;--tbg:#DDF7F3}
.qroot .t-rose{--tc:#7C3AED;--tc2:#A78BFA;--tbg:#EEE7FF}.qroot .t-violet{--tc:#334155;--tc2:#94A3B8;--tbg:#E8EDF3}
.qroot{color:var(--ink)}
.qroot .btn{display:inline-flex;align-items:center;gap:.5rem;border:0;border-radius:99px;padding:.8rem 1.4rem;font:inherit;font-weight:800;cursor:pointer;box-shadow:none;margin:0;font-size:1rem}
.qroot .btn-accent{background:linear-gradient(120deg,var(--royal),var(--sky));color:#fff}.qroot .btn-primary{background:var(--royal);color:#fff}
.qroot .btn-ghost{background:var(--tint);color:var(--navy)}.qroot .btn-quiet{background:transparent;color:#5B6B99}
.qroot .btn-lg{font-size:1.15rem;padding:1rem 1.8rem}.qroot .btn-sm{font-size:.9rem;padding:.5rem 1rem}
.qroot .btn-row{display:flex;gap:.8rem;flex-wrap:wrap;margin-top:1rem}
.qroot .ico{width:1.2em;height:1.2em;stroke:currentColor}.qroot .ico.md{width:1.6em;height:1.6em}.qroot .ico.sm{width:1.1em;height:1.1em}
.qroot .badge{display:inline-block;background:var(--tint);color:var(--navy);font-weight:800;font-size:.8rem;padding:.2rem .7rem;border-radius:99px}.qroot .badge-muted{background:var(--tint);color:var(--navy)}
.qroot .meta-row{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin-bottom:.4rem}
.quest h2{font-size:1.7rem;font-weight:900;color:var(--navy);margin:.4rem 0 .8rem;outline:0;line-height:1.3}
.quest h3,.quest h4{color:var(--navy);margin:0}
.qbadge{display:inline-block;background:#E6EEFF;color:var(--royal);font-weight:800;font-size:.85rem;padding:.25rem .9rem;border-radius:99px}.qbadge-gold{background:var(--tint);color:var(--navy)}
/* เริ่มเกม */
.quest-intro{display:flex;gap:2rem;align-items:center;padding:.6rem 0}
.qi-art{position:relative;flex:none;width:250px;height:260px;display:grid;place-items:center}
.qi-deck i{position:absolute;width:120px;height:168px;border-radius:18px;background:linear-gradient(145deg,var(--tc2),var(--tc));box-shadow:0 10px 24px rgba(11,46,138,.22)}
.qi-deck i:nth-child(1){left:6px;top:40px;transform:rotate(-16deg)}.qi-deck i:nth-child(2){right:6px;top:34px;transform:rotate(14deg)}.qi-deck i:nth-child(3){left:60px;top:18px;transform:rotate(-2deg)}
.qi-art .mascot{position:relative;z-index:1;height:200px;width:auto}
.qi-text p{font-size:1.05rem;color:#4b5b88;line-height:1.6}
.qi-points{display:flex;gap:.6rem;flex-wrap:wrap;list-style:none;padding:0;margin:.8rem 0 .2rem}.qi-points li{background:var(--tint);color:var(--navy);font-weight:800;padding:.4rem 1rem;border-radius:99px}
/* จั่วการ์ด */
.q-top{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap}
.q-stage{background:var(--tint);color:var(--navy);font-weight:800;font-size:.9rem;padding:.3rem .9rem;border-radius:99px}.q-stage.is-avoid{background:#FFE4EA;color:#B4123A}
.q-pips{display:flex;gap:5px;margin-left:auto}.q-pips i{width:10px;height:10px;border-radius:50%;background:var(--line)}.q-pips i.done{background:var(--royal)}.q-pips i.now{background:var(--sky);transform:scale(1.4)}
.qroot .progress{height:8px;border-radius:99px;background:#E4EDFF;overflow:hidden;margin:.7rem 0}.qroot .progress i{display:block;height:100%;background:linear-gradient(90deg,var(--royal),var(--sky));border-radius:99px;transition:width .4s}
.q-meter{display:flex;gap:.5rem;margin:.2rem 0 .4rem}
.qm{flex:1;position:relative;background:var(--tint2);border-radius:12px;padding:.35rem .4rem .6rem;text-align:center;font-size:.75rem;overflow:hidden;display:flex;flex-direction:column;align-items:center;transition:background .3s}
.qm b{font-size:1rem;color:var(--tc)}.qm i{position:absolute;left:0;bottom:0;height:5px;width:var(--v);background:linear-gradient(90deg,var(--tc2),var(--tc));transition:width .4s}.qm.is-top{background:var(--tbg);box-shadow:0 0 0 2px var(--tc)}
.q-coach{display:flex;gap:.7rem;align-items:center;margin:.2rem 0 .8rem}.qco-face .mascot{height:48px;width:auto}
.qco-say{background:var(--tint);border-radius:14px 14px 14px 4px;padding:.5rem .9rem;font-weight:700;color:var(--navy);margin:0}
.qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem}
.qcard{border:0;background:none;padding:0;cursor:pointer;font:inherit;text-align:left;animation:deal .5s both;animation-delay:calc(var(--i)*.08s)}
@keyframes deal{from{opacity:0;transform:translateY(26px) rotate(-3deg)}}
.qc-frame{position:relative;display:flex;flex-direction:column;height:100%;background:#fff;border:3px solid transparent;border-radius:20px;overflow:hidden;box-shadow:0 8px 22px rgba(11,46,138,.14);transition:transform .15s,box-shadow .15s,opacity .2s}
.qc-art{position:relative;display:grid;place-items:center;height:128px;background:linear-gradient(145deg,var(--tc2),var(--tc))}
.qc-art .mascot{height:108px;width:auto}.qc-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.qc-tag{position:absolute;left:8px;top:8px;font-size:.7rem;font-weight:900;color:#fff;background:rgba(0,0,0,.28);padding:.1rem .6rem;border-radius:99px}
.qc-body{padding:.7rem .9rem 1rem;display:flex;flex-direction:column;gap:.3rem}
.qc-title{font-weight:900;font-size:1.05rem;color:var(--navy);line-height:1.3}.qc-desc{font-size:.88rem;color:#5B6B99;line-height:1.45}
.qc-check{position:absolute;right:8px;top:8px;width:34px;height:34px;border-radius:50%;background:var(--tc);color:#fff;display:none;place-items:center;font-size:1rem}
.qcard.is-picked .qc-check{display:grid}.qc-check .ico{width:20px;height:20px}.qc-rank{font-weight:900}
.qcard:active .qc-frame{transform:scale(.97)}
.qcard.is-picked .qc-frame{border-color:var(--tc);transform:translateY(-6px);box-shadow:0 14px 30px color-mix(in srgb,var(--tc) 40%,transparent)}
.qgrid.has-pick .qcard:not(.is-picked) .qc-frame{opacity:.5}
.qgrid.is-avoid .qcard.is-picked .qc-frame{border-color:#E11D48;filter:grayscale(.5)}.qgrid.is-avoid .qc-check{background:#E11D48}
.q-foot{display:flex;justify-content:space-between;margin-top:1rem}
/* วิเคราะห์ */
.quest-think{text-align:center;padding:1.4rem 0}.quest-think .mascot{height:170px;width:auto}
.qsteps{list-style:none;padding:0;margin:1rem auto;max-width:440px;text-align:left}
.qsteps li{opacity:0;animation:fadein .5s var(--d) forwards;padding:.4rem 0;font-weight:700;color:#4b5b88}.qsteps li::before{content:"✓ ";color:#059669}
@keyframes fadein{to{opacity:1}}
.qdots{display:inline-flex;gap:.4rem}.qdots i{width:12px;height:12px;border-radius:50%;background:var(--royal);animation:qd 1s infinite}.qdots i:nth-child(2){animation-delay:.2s}.qdots i:nth-child(3){animation-delay:.4s}
@keyframes qd{50%{transform:translateY(-8px);opacity:.4}}
/* ผลลัพธ์ */
.qpersona{display:flex;gap:1.2rem;background:linear-gradient(135deg,var(--tint2),#E6EEFF);border-radius:24px;padding:1.2rem;margin-bottom:1rem;align-items:center}
.qp-art .mascot{height:130px;width:auto}.qp-body{flex:1}.qp-body h3{font-size:1.6rem;margin:.3rem 0}
.qp-code{font-size:1.7rem;font-weight:900;letter-spacing:.3rem;color:var(--royal)}.qp-note{color:#5B6B99;font-size:.9rem}
.qbars{display:grid;gap:.35rem;margin-top:.6rem}.qbar{display:grid;grid-template-columns:150px 1fr 30px;align-items:center;gap:.6rem;font-size:.85rem}
.qb-track{height:10px;background:#DCE7FF;border-radius:99px;overflow:hidden}.qb-track i{display:block;height:100%;background:linear-gradient(90deg,var(--tc2,#4F8BFF),var(--tc,var(--royal)));border-radius:99px}
.qhero{background:var(--tbg);border-radius:26px;padding:1.2rem;margin:1rem 0}
.qh-frame{display:flex;gap:1.4rem;align-items:center}
.qh-art{position:relative;flex:none;width:190px;height:240px;border-radius:22px;background:linear-gradient(145deg,var(--tc2),var(--tc));display:grid;place-items:center;overflow:hidden}
.qh-art .mascot{height:160px;width:auto}.qh-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.qh-body{flex:1}.qh-title{display:flex;gap:1rem;align-items:center;justify-content:space-between}.qh-title h2{margin:.2rem 0}
.qring{--p:80;position:relative;flex:none;width:96px;height:96px;border-radius:50%;background:conic-gradient(var(--tc) calc(var(--p)*1%),#fff 0);display:flex;flex-direction:column;align-items:center;justify-content:center}
.qring::before{content:"";position:absolute;inset:9px;background:var(--tbg);border-radius:50%}.qring b,.qring small{position:relative;line-height:1.1}.qring b{font-size:1.4rem;color:var(--tc)}.qring small{font-size:.7rem}
.qh-desc{color:#4b5b88;line-height:1.55}.qroot .reason{background:#fff;border-radius:14px;padding:.7rem 1rem;margin:.6rem 0;font-size:.95rem}.qroot .reason ul{margin:.3rem 0 0 1.2rem}
.q-conf,.q-warn{display:flex;gap:.5rem;align-items:center;padding:.6rem .9rem;border-radius:12px;margin:.5rem 0;font-weight:700;font-size:.92rem}
.q-conf.is-high{background:var(--tint);color:var(--navy)}.q-conf.is-mid{background:#E8EDF3;color:#334155}.q-conf.is-low{background:#FFF1E2;color:#9A4B00}.q-warn{background:#FFF1E2;color:#9A4B00}
.q-sub{margin:1.2rem 0 .6rem!important}
.qminis{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1rem}
.qmini{background:var(--tbg);border-radius:20px;padding:1rem;display:flex;flex-direction:column;gap:.5rem}
.qm-ico .mascot{height:62px;width:auto}.qm-pct{display:flex;gap:.6rem;align-items:center}.qm-pct .qb-track{flex:1}
.q-tips{background:var(--tint2);border-radius:18px;padding:1rem 1.4rem;margin:1rem 0}.q-tips ol{margin:.4rem 0 0 1.2rem;line-height:1.6;color:#4b5b88}
.q-note{color:#7a88b0;font-size:.85rem}.q-empty{text-align:center;padding:2rem}.q-empty .mascot{height:120px;width:auto}

/* ===== v7: ฟ้า-น้ำเงิน #DCEDFA #5B9BF3 #1445E5 + น้ำเงินเข้ม-ม่วง #2B209E #4335CB, การ์ดแยกชั้นชัด ===== */
.bg{background:radial-gradient(80vh 70vh at 64% 48%,#F4F9FF 0%,rgba(244,249,255,0) 70%),linear-gradient(160deg,#E6F1FC 0%,#DCEDFA 55%,#CFE4F8 100%)}
.bg::before{background-image:linear-gradient(rgba(43,32,158,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(43,32,158,.05) 1px,transparent 1px)}
.bg::after{left:auto;right:-16vh;bottom:-24vh;background:radial-gradient(circle,rgba(67,53,203,.18),transparent 68%)}
.menu{background:rgba(255,255,255,.92);border-color:#fff;box-shadow:0 2.4vh 6vh rgba(43,32,158,.18),0 .5vh 1.4vh rgba(43,32,158,.08)}
.menu button{box-shadow:0 .9vh 2.2vh rgba(43,32,158,.10),inset 0 .15vh 0 #fff,0 0 0 1px #E3EDFB}
.menu button:active,.menu button.act{box-shadow:0 0 0 .45vh var(--royal),0 .9vh 2.2vh rgba(43,32,158,.12)}
.menu .ic{box-shadow:0 .8vh 1.8vh rgba(20,69,229,.30),inset 0 .2vh 0 rgba(255,255,255,.4)}
.menu .talk{background:linear-gradient(120deg,#2B209E,#4335CB 48%,#1445E5);box-shadow:0 1.6vh 3.8vh rgba(67,53,203,.42),inset 0 .25vh 0 rgba(255,255,255,.28)}
.menu .talk .ico .ac{stroke:var(--violet)}
.menu .talk.on{background:linear-gradient(120deg,#1B1470,#4335CB);animation:ring 1.2s infinite}
@keyframes ring{0%{box-shadow:0 0 0 0 rgba(67,53,203,.55)}100%{box-shadow:0 0 0 3.2vh rgba(67,53,203,0)}}
.top{border-color:#fff;box-shadow:var(--sh2)}
.herocard{position:absolute;inset:11vh 2vw 2.4vh;overflow:hidden;border-radius:4.6vh;background:linear-gradient(180deg,rgba(255,255,255,.94),rgba(255,255,255,.66));
  border:1.5px solid #fff;box-shadow:var(--sh2),inset 0 -9vh 10vh -9vh rgba(67,53,203,.12)}
.herocard .rings{top:54%}
.herocard::before{content:"";position:absolute;left:-8vh;top:-8vh;width:30vh;height:30vh;border-radius:50%;background:radial-gradient(circle,rgba(91,155,243,.22),transparent 70%)}
.hero{inset:11vh 2vw 2.4vh;padding:2.4vh 1vw 0}
.disc{background:radial-gradient(circle at 42% 30%,#fff,#E4EEFF 70%);box-shadow:0 0 0 1.8vh rgba(255,255,255,.8),0 3vh 8vh rgba(43,32,158,.16)}
.bn{border-radius:28px;border-color:var(--bd);box-shadow:0 1.2vh 3.6vh rgba(91,155,243,.28),0 .3vh 1vh rgba(43,32,158,.08)}
body.talking .bn{box-shadow:0 1.2vh 3.8vh rgba(67,53,203,.24),0 0 0 .6vh rgba(67,53,203,.12)}
.who{background:linear-gradient(135deg,var(--violet),var(--royal));box-shadow:0 .8vh 1.8vh rgba(67,53,203,.32)}
.bu{background:linear-gradient(135deg,var(--navy),var(--royal));box-shadow:0 1vh 2.6vh rgba(43,32,158,.3)}
.btn{background:linear-gradient(120deg,var(--violet),var(--royal))}
.qroot .btn-accent{background:linear-gradient(120deg,var(--violet),var(--royal));color:#fff}
.qroot .t-blue{--tc:#1445E5;--tc2:#5B9BF3;--tbg:#E3EBFE}.qroot .t-sky{--tc:#0284C7;--tc2:#7DD3FC;--tbg:#E0F2FE}
.qroot .t-gold{--tc:#2B209E;--tc2:#7B72E6;--tbg:#E9E7FB}.qroot .t-mint{--tc:#0369A1;--tc2:#38BDF8;--tbg:#DDF1FB}
.qroot .t-rose{--tc:#4335CB;--tc2:#8B80F5;--tbg:#ECEAFD}.qroot .t-violet{--tc:#334155;--tc2:#94A3B8;--tbg:#E8EDF3}
body.pan .hero,body.pan .herocard{visibility:hidden}
.ver::after{content:' · css v9'}

/* ===== v8: น้องนิก 3 มิติ (ไวนิลเงานุ่ม) + การเคลื่อนไหวนุ่มนวล ===== */
.nickwrap{perspective:1100px}
.nk3d{position:relative;height:calc(100% - 3.6vh);max-height:68vh;margin-bottom:3.6vh;display:flex;justify-content:center;align-items:flex-end;transform-style:preserve-3d;will-change:transform}
#nick{height:100%;max-height:none;margin:0;filter:drop-shadow(0 2.6vh 2.4vh rgba(43,32,158,.22)) drop-shadow(0 .4vh .8vh rgba(43,32,158,.12))}
.n3-body,.n3-head,.n3-armL,.n3-armR{transform-box:view-box}
.n3-body{transform-origin:100px 214px;animation:n3breath 4s ease-in-out infinite}
.n3-head{transform-origin:100px 148px;animation:n3head 6s ease-in-out infinite}
.n3-armR{transform-origin:154px 172px;animation:n3wave 2.6s ease-in-out infinite}
.n3-armL{transform-origin:46px 172px;animation:n3armL 5s ease-in-out infinite}
@keyframes n3breath{50%{transform:scaleY(1.012)}}
@keyframes n3head{0%,100%{transform:rotate(0)}30%{transform:rotate(1.7deg) translateY(-.6px)}65%{transform:rotate(-1.5deg)}}
@keyframes n3wave{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg)}}
@keyframes n3armL{50%{transform:rotate(2.5deg)}}
body.talking .n3-head{animation:n3talk .55s ease-in-out infinite}
@keyframes n3talk{50%{transform:translateY(-1.8px) rotate(.9deg)}}
#nick[data-f=sleep] .n3-armR,#nick[data-f=sleep] .n3-head{animation:none}
/* ===== v9: น้องนิกทรงการ์ตูน 3 มิติ หัวโต ตัวป้อม ===== */
.n3-body{transform-origin:100px 198px}
.n3-head{transform-origin:100px 152px}
.n3-armR{transform-origin:142px 169px}
.n3-armL{transform-origin:58px 169px}
.n3-legs{transform-box:view-box;transform-origin:100px 192px;animation:n3legs 3.2s ease-in-out infinite}
@keyframes n3legs{0%,100%{transform:rotate(0)}50%{transform:rotate(1.6deg)}}
#nick{filter:drop-shadow(0 2.8vh 2.4vh rgba(43,79,208,.24)) drop-shadow(0 .4vh .8vh rgba(43,32,158,.12))}
.disc{background:radial-gradient(circle at 42% 30%,#EAF2FF,#D2E1FA 72%)}
.n3-armR{transform-origin:142px 169px}
/* ===== โทนทางเลือก: AI Application (ม่วง · น้ำเงิน · เข้ม) — เปิดด้วย ?theme=ai , ปิดด้วย ?theme=blue ===== */
body.theme-ai{--royal:#6D28D9;--sky:#3B82F6;--navy:#312E81;--navy9:#1E1B4B;--ink:#1E1B4B;--mut:#6B6B99;--tint:#EEE9FF;--tint2:#F6F3FF;--line:#DDD6FE;--bd:#D4C8FF;--bg:#F6F4FC;--hc:109,40,217}
body.theme-ai .bg::before{background-image:linear-gradient(rgba(49,46,129,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(49,46,129,.055) 1px,transparent 1px)}
