/* ============================================================
   NICC Smart Guild — Design System
   ============================================================ */
:root {
  /* Brand colors */
  --navy: #0B2E8A;
  --navy-900: #071F63;
  --royal: #1655FF;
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

  /* Typography */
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

  /* Spacing */
  --sp-1: 4px; --sp-2: 8px; --sp-3: 12px; --sp-4: 16px;
  --sp-5: 24px; --sp-6: 32px; --sp-7: 48px; --sp-8: 72px;

  /* Radius & shadow */
  --r-sm: 10px; --r-md: 16px; --r-lg: 24px; --r-pill: 999px;
  --sh-1: 0 2px 8px rgba(11, 46, 138, .08);
  --sh-2: 0 8px 24px rgba(11, 46, 138, .12);
  --sh-3: 0 18px 48px rgba(11, 46, 138, .2);

  /* Layout */
  --hdr-h: 64px;
  --bnav-h: 68px;
  --maxw: 1180px;
  --safe-t: env(safe-area-inset-top, 0px);
  --safe-b: env(safe-area-inset-bottom, 0px);
  --focus: 0 0 0 3px #fff, 0 0 0 6px var(--royal);
  --ease: cubic-bezier(.2, .7, .2, 1);
}

*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }
body {
  margin: 0; min-height: 100vh;
  font-family: var(--font-body); font-size: var(--fs-base); line-height: var(--lh-body);
  color: var(--text); background: var(--bg);
  overflow-x: hidden; overflow-wrap: break-word; word-break: normal;
  -webkit-tap-highlight-color: transparent;
}
h1, h2, h3, h4 { font-family: var(--font-head); line-height: var(--lh-tight); margin: 0 0 var(--sp-3); color: var(--navy); font-weight: 800; }
h1 { font-size: var(--fs-xl); }
h2 { font-size: var(--fs-lg); }
h3 { font-size: var(--fs-md); }
p { margin: 0 0 var(--sp-3); }
a { color: var(--royal); }
img { max-width: 100%; display: block; }
ul { padding-left: 1.25em; margin: 0 0 var(--sp-3); }
button, input, select, textarea { font: inherit; color: inherit; }
button { cursor: pointer; }
[hidden] { display: none !important; }
:focus { outline: none; }
:focus-visible { box-shadow: var(--focus); border-radius: var(--r-sm); }
.sr-only { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.skip-link { position: fixed; left: 12px; top: -80px; z-index: 300; background: var(--navy); color: #fff; padding: 10px 16px; border-radius: var(--r-sm); text-decoration: none; }
.skip-link:focus { top: calc(var(--safe-t) + 8px); }
.svg-sprite { position: absolute; width: 0; height: 0; overflow: hidden; }

/* ---------- Icon system ---------- */
.ico {
  --s: 24px;
  width: var(--s); height: var(--s); flex: none;
  fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
  --ico-accent: var(--sky);
  transition: transform .18s var(--ease);
}
.ico.sm { --s: 18px; } .ico.md { --s: 28px; } .ico.lg { --s: 36px; } .ico.xl { --s: 48px; }
.ico.thin { stroke-width: 1.4; } .ico.bold { stroke-width: 2.2; }
symbol .ac { stroke: var(--ico-accent, #3EB7F7); }
a:hover > .ico, button:hover > .ico, .tile:hover .ico { --ico-accent: var(--warm); }
.is-active > .ico, .is-active .ico { --ico-accent: var(--warm); }
.btn-primary .ico, .btn-danger .ico { --ico-accent: #fff; }
.btn-accent .ico { --ico-accent: var(--royal); }
.ico.ok { color: var(--ok); --ico-accent: var(--ok); }
.ico.warn { color: #B7791F; --ico-accent: #B7791F; }
.ico.err { color: var(--danger); --ico-accent: var(--danger); }

/* ---------- Mascot ---------- */
.mascot { display: block; height: auto; max-width: 100%; overflow: visible; }
.mascot-float { animation: mfloat 4.5s ease-in-out infinite; }
@keyframes mfloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--sp-2);
  min-height: 48px; padding: 10px 22px; border-radius: var(--r-pill); border: 2px solid transparent;
  font-family: var(--font-head); font-weight: 700; font-size: var(--fs-sm); line-height: 1.2;
  text-decoration: none; text-align: center; background: #fff; color: var(--navy);
  transition: transform .15s var(--ease), box-shadow .15s var(--ease), background .15s;
}
.btn:hover { transform: translateY(-1px); box-shadow: var(--sh-2); }
.btn:active { transform: translateY(1px) scale(.98); box-shadow: none; }
.btn[disabled], .btn[aria-disabled="true"] { opacity: .5; cursor: not-allowed; transform: none; box-shadow: none; }
.btn-primary { background: linear-gradient(135deg, var(--royal), var(--navy)); color: #fff; box-shadow: 0 6px 16px rgba(22, 85, 255, .3); }
.btn-accent { background: var(--warm); color: var(--navy-900); }
.btn-accent:hover { background: #FFD24F; }
.btn-ghost { background: #fff; border-color: var(--royal); color: var(--royal); }
.btn-ghost:hover { background: var(--royal-100); }
.btn-quiet { background: transparent; color: var(--text-2); }
.btn-danger { background: var(--danger); color: #fff; }
.btn-sm { min-height: 40px; padding: 6px 16px; }
.btn-icon { width: 48px; min-width: 48px; padding: 0; }
.btn-block { width: 100%; }
.btn-row { display: flex; flex-wrap: wrap; gap: var(--sp-3); }

/* ---------- Chips & badges ---------- */
.chips { display: flex; flex-wrap: wrap; gap: var(--sp-2); }
.chip {
  display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 6px 16px;
  border-radius: var(--r-pill); border: 1.5px solid var(--line); background: #fff; color: var(--text);
  font-family: var(--font-head); font-size: var(--fs-sm); font-weight: 500; transition: .15s;
}
.chip:hover { border-color: var(--sky); background: var(--sky-100); }
.chip.is-active, .chip[aria-pressed="true"] { background: var(--royal); border-color: var(--royal); color: #fff; }
.chip.static { cursor: default; min-height: 32px; padding: 2px 12px; font-size: var(--fs-xs); background: var(--sky-100); border-color: transparent; color: var(--navy); }
.badge { display: inline-block; padding: 2px 10px; border-radius: var(--r-pill); font-family: var(--font-head); font-size: var(--fs-xs); font-weight: 700; line-height: 1.6; background: var(--royal-100); color: var(--navy); }
.badge-sample { background: var(--warm-100); color: #7A5600; }
.badge-ok { background: var(--ok-100); color: var(--ok); }
.badge-muted { background: #EEF2F8; color: var(--text-2); }

/* ---------- Header ---------- */
.site-header {
  position: sticky; top: 0; z-index: 100; padding-top: var(--safe-t);
  background: rgba(255, 255, 255, .94); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}
.header-in { max-width: var(--maxw); margin: 0 auto; height: var(--hdr-h); padding: 0 var(--sp-4); display: flex; align-items: center; gap: var(--sp-4); }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--navy); min-width: 0; flex: none; }
.brand-mark { display: block; width: 46px; flex: none; }
.brand-text { display: flex; flex-direction: column; line-height: 1.1; min-width: 0; }
.brand-name { font-family: var(--font-head); font-weight: 900; font-size: 1.35rem; letter-spacing: .5px; color: var(--navy); white-space: nowrap; }
.brand-name em { font-style: italic; color: #E8A800; margin-left: 4px; }
.brand-sub { font-size: var(--fs-xs); color: var(--text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.top-nav { display: none; margin-left: auto; gap: 0; flex: none; }
.top-nav a {
  display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border-radius: var(--r-pill);
  white-space: nowrap; flex: none; line-height: 1.2;
  text-decoration: none; color: var(--text); font-family: var(--font-head); font-size: var(--fs-sm); font-weight: 500;
}
.top-nav a:hover { background: var(--sky-100); }
.top-nav a.is-active { background: var(--royal); color: #fff; }
.header-tools { display: flex; align-items: center; gap: 4px; margin-left: auto; }
.top-nav + .header-tools { margin-left: var(--sp-3); }
.icon-btn {
  position: relative; display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; border-radius: 50%; border: 0; background: transparent; color: var(--navy); text-decoration: none;
}
.icon-btn:hover { background: var(--sky-100); }
.dot { position: absolute; top: 9px; right: 10px; width: 10px; height: 10px; border-radius: 50%; background: var(--warm); border: 2px solid #fff; }

/* ---------- Voice (เสียงพูด / สั่งงานด้วยเสียง) ---------- */
.icon-btn.is-on { background: var(--royal-100); color: var(--royal); }
.icon-btn.is-on .ico { --ico-accent: var(--warm); }
.msg-tools { margin-top: 6px; }
.msg-tools .btn { min-height: 34px; padding: 2px 12px; font-size: var(--fs-xs); }
.voice-status { margin: 0; padding: 8px var(--sp-4); background: var(--danger-100); color: var(--danger); font-family: var(--font-head); font-size: var(--fs-sm); font-weight: 700; display: flex; justify-content: center; align-items: center; gap: 8px; text-align: center; }
.voice-status::before { content: ''; flex: none; width: 10px; height: 10px; border-radius: 50%; background: var(--danger); animation: blink 1s infinite; }
.btn-mic.is-listening { background: var(--danger-100); border-color: var(--danger); color: var(--danger); animation: micpulse 1.2s infinite; }
.btn-mic.is-listening .ico { --ico-accent: var(--danger); }
.btn-mic.is-unsupported { opacity: .5; }
@keyframes micpulse { 0% { box-shadow: 0 0 0 0 rgba(198, 47, 67, .45); } 100% { box-shadow: 0 0 0 14px rgba(198, 47, 67, 0); } }

/* ---------- Feedback reactions & popular questions ---------- */
.react-wrap { margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--line); }
.react-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.react-q { font-family: var(--font-head); font-size: var(--fs-xs); font-weight: 700; color: var(--text-2); margin-right: 4px; }
.react-btn { width: 40px; height: 40px; border-radius: 50%; border: 1.5px solid var(--line); background: #fff; display: grid; place-items: center; color: var(--text-2); padding: 0; transition: transform .15s var(--ease), background .15s, border-color .15s; }
.react-btn:hover { transform: translateY(-2px) scale(1.08); border-color: var(--sky); background: var(--sky-100); }
.react-btn[aria-busy="true"] { opacity: .6; pointer-events: none; }
.react-btn.is-picked { transform: scale(1.08); }
.react-btn[data-r="like"].is-picked { color: var(--royal); border-color: var(--royal); background: var(--royal-100); }
.react-btn[data-r="love"].is-picked { color: #D81B60; border-color: #D81B60; background: #FFE6EE; }
.react-btn[data-r="happy"].is-picked { color: #8A6400; border-color: var(--warm); background: var(--warm-100); }
.react-btn[data-r="cry"].is-picked { color: #1C7FB8; border-color: var(--sky); background: var(--sky-100); }
.react-btn[data-r="angry"].is-picked { color: var(--danger); border-color: var(--danger); background: var(--danger-100); }
.react-btn.is-picked .ico { --ico-accent: currentColor; }
.react-note { margin: 6px 0 0; font-size: var(--fs-xs); color: var(--text-2); }
.suggest-label { flex: none; align-self: center; font-family: var(--font-head); font-size: var(--fs-xs); font-weight: 700; color: var(--text-2); padding-right: 4px; }
.chip-n { font-family: var(--font-head); font-size: .7rem; font-weight: 700; background: var(--royal-100); color: var(--navy); border-radius: var(--r-pill); padding: 0 8px; line-height: 1.6; }
.chip.is-active .chip-n { background: rgba(255, 255, 255, .25); color: #fff; }
.voice-help .banner { margin: 0; border-radius: 0; }
.voice-help p { margin: 4px 0 8px; }

/* ---------- Bottom navigation ---------- */
.bottom-nav {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 100;
  height: calc(var(--bnav-h) + var(--safe-b)); padding: 6px 6px var(--safe-b);
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px;
  background: rgba(255, 255, 255, .96); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid var(--line); box-shadow: 0 -6px 20px rgba(11, 46, 138, .08);
}
.bottom-nav a {
  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  border-radius: var(--r-md); text-decoration: none; color: var(--text-2);
  font-family: var(--font-head); font-size: .75rem; font-weight: 500; min-width: 0;
}
.bottom-nav a.is-active { color: var(--royal); font-weight: 700; background: var(--royal-100); }
.bottom-nav a.is-active::before { content: ''; position: absolute; top: -7px; width: 28px; height: 4px; border-radius: 4px; background: var(--warm); }

/* ---------- Layout ---------- */
main { display: block; padding-bottom: calc(var(--bnav-h) + var(--safe-b) + var(--sp-5)); min-height: 70vh; }
.wrap { max-width: var(--maxw); margin: 0 auto; padding: 0 var(--sp-4); }
.section { padding: var(--sp-6) 0 0; }
.section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--sp-3); margin-bottom: var(--sp-4); flex-wrap: wrap; }
.section-head h2 { margin: 0; }
.section-head p { margin: 4px 0 0; color: var(--text-2); font-size: var(--fs-sm); }
.page-head { padding: var(--sp-5) 0 var(--sp-2); display: flex; gap: var(--sp-4); align-items: center; }
.page-head h1 { margin: 0 0 4px; }
.page-head p { margin: 0; color: var(--text-2); }
.page-head .ph-art { flex: none; width: 96px; display: none; }
.grid { display: grid; gap: var(--sp-4); }
.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cards { grid-template-columns: 1fr; }
.stack { display: grid; gap: var(--sp-4); }
.muted { color: var(--text-2); }
.small { font-size: var(--fs-sm); }
.center { text-align: center; }

/* ---------- Banners ---------- */
.banner { display: flex; gap: var(--sp-3); align-items: flex-start; padding: var(--sp-3) var(--sp-4); border-radius: var(--r-md); font-size: var(--fs-sm); margin-top: var(--sp-4); }
.banner .ico { margin-top: 2px; }
.banner-info { background: var(--sky-100); color: var(--navy); }
.banner-sample { background: var(--warm-100); color: #6B4A00; }
.banner-err { background: var(--danger-100); color: var(--danger); }

/* ---------- Hero ---------- */
.hero {
  position: relative; overflow: hidden; color: var(--text);
  background:
    radial-gradient(circle at 85% 10%, rgba(62, 183, 247, .35), transparent 45%),
    radial-gradient(circle at 5% 90%, rgba(255, 198, 41, .22), transparent 40%),
    linear-gradient(180deg, #DDF0FF 0%, #F2F7FD 100%);
}
.hero-deco { position: absolute; right: -40px; top: -30px; width: 260px; opacity: .14; color: var(--royal); pointer-events: none; }
.hero-in { position: relative; max-width: var(--maxw); margin: 0 auto; padding: var(--sp-5) var(--sp-4) var(--sp-6); display: grid; gap: var(--sp-4); }
.hero h1 { font-size: var(--fs-2xl); font-weight: 900; margin-bottom: var(--sp-3); }
.hero h1 .y { color: #E8A800; display: block; }
.hero-art { display: flex; justify-content: center; order: -1; }
.hero-art .mascot { width: min(210px, 56vw); filter: drop-shadow(0 14px 18px rgba(11, 46, 138, .2)); }
.hero p.lead { font-size: var(--fs-md); color: var(--text-2); max-width: 34em; }
.pillars { display: flex; flex-wrap: wrap; gap: var(--sp-2); margin-top: var(--sp-4); }
.pillars span { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px 4px 8px; background: #fff; border-radius: var(--r-pill); font-family: var(--font-head); font-size: var(--fs-xs); font-weight: 700; color: var(--navy); box-shadow: var(--sh-1); }

/* ---------- Search ---------- */
.search {
  display: flex; align-items: center; gap: var(--sp-2); background: #fff; border: 2px solid var(--line);
  border-radius: var(--r-pill); padding: 4px 4px 4px 16px; box-shadow: var(--sh-1);
}
.search:focus-within { border-color: var(--royal); box-shadow: var(--focus); }
.search input { flex: 1; min-width: 0; border: 0; background: transparent; min-height: 44px; outline: 0; }
.search .ico { color: var(--royal); }

/* ---------- Cards & tiles ---------- */
.card { background: #fff; border-radius: var(--r-lg); box-shadow: var(--sh-1); border: 1px solid var(--line); overflow: hidden; display: flex; flex-direction: column; }
.card-body { padding: var(--sp-4); display: flex; flex-direction: column; gap: var(--sp-2); flex: 1; }
.card-body h3 { margin: 0; font-size: 1.125rem; }
.card-body p { margin: 0; color: var(--text-2); font-size: var(--fs-sm); }
.card-body .clamp { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.card-foot { padding: 0 var(--sp-4) var(--sp-4); margin-top: auto; }
.card-flat { padding: var(--sp-4); }
.card.is-click { cursor: pointer; transition: transform .18s var(--ease), box-shadow .18s var(--ease); }
.card.is-click:hover { transform: translateY(-3px); box-shadow: var(--sh-2); }
.meta-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.thumb { position: relative; aspect-ratio: 16 / 9; background: linear-gradient(135deg, var(--royal-100), var(--sky-100)); display: grid; place-items: center; color: var(--royal); overflow: hidden; }
.thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.thumb img.img-broken { visibility: hidden; }
.tiles { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--sp-3); }
.tile {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center;
  min-height: 108px; padding: var(--sp-3); border-radius: var(--r-lg); background: #fff; border: 1px solid var(--line);
  box-shadow: var(--sh-1); text-decoration: none; color: var(--navy); font-family: var(--font-head); font-weight: 700; font-size: var(--fs-sm);
  transition: transform .18s var(--ease), box-shadow .18s var(--ease), border-color .18s;
}
.tiles-more { grid-template-columns: repeat(2, 1fr); }
.tile:hover { transform: translateY(-3px); box-shadow: var(--sh-2); border-color: var(--sky); }
.tile .ico { color: var(--royal); }
.tile small { display: block; font-weight: 400; color: var(--text-2); font-size: var(--fs-xs); font-family: var(--font-body); }
.feature {
  display: grid; gap: var(--sp-4); padding: var(--sp-5); border-radius: var(--r-lg); color: #fff;
  background: linear-gradient(135deg, var(--navy) 0%, var(--royal) 100%); position: relative; overflow: hidden;
}
.feature h2, .feature h3 { color: #fff; }
.feature p { color: rgba(255, 255, 255, .88); }
.feature .mascot { width: 150px; margin: 0 auto; }
.feature-warm { background: linear-gradient(135deg, #FFD65C, var(--warm)); color: var(--navy-900); }
.feature-warm h2, .feature-warm h3 { color: var(--navy-900); }
.feature-warm p { color: var(--navy-900); }
.list-plain { list-style: none; padding: 0; margin: 0; display: grid; gap: var(--sp-2); }
.list-plain li { display: flex; gap: var(--sp-2); align-items: flex-start; }
.list-plain .ico { color: var(--ok); margin-top: 3px; }
details.acc { background: #fff; border: 1px solid var(--line); border-radius: var(--r-md); overflow: hidden; }
details.acc + details.acc { margin-top: var(--sp-2); }
details.acc summary { list-style: none; cursor: pointer; padding: var(--sp-3) var(--sp-4); font-family: var(--font-head); font-weight: 700; color: var(--navy); display: flex; justify-content: space-between; align-items: center; gap: var(--sp-3); min-height: 52px; }
details.acc summary::-webkit-details-marker { display: none; }
details.acc summary::after { content: ''; width: 10px; height: 10px; border-right: 2.5px solid var(--royal); border-bottom: 2.5px solid var(--royal); transform: rotate(45deg); transition: transform .2s; flex: none; margin-right: 4px; }
details.acc[open] summary::after { transform: rotate(-135deg); }
details.acc .acc-body { padding: 0 var(--sp-4) var(--sp-4); color: var(--text-2); }

/* ---------- Forms ---------- */
.field { display: grid; gap: 6px; }
.field label { font-family: var(--font-head); font-weight: 700; font-size: var(--fs-sm); color: var(--navy); }
.input, select.input {
  width: 100%; min-height: 48px; padding: 10px 16px; border-radius: var(--r-md); border: 2px solid var(--line); background: #fff;
}
.input:focus { border-color: var(--royal); outline: 0; box-shadow: var(--focus); }
.filters { display: grid; gap: var(--sp-3); margin: var(--sp-4) 0; }

/* ---------- Empty / loading / error ---------- */
.empty { text-align: center; padding: var(--sp-6) var(--sp-4); background: #fff; border: 2px dashed var(--line); border-radius: var(--r-lg); display: grid; justify-items: center; gap: var(--sp-2); }
.empty .mascot { width: 120px; }
.empty h3 { margin: 0; }
.empty p { color: var(--text-2); margin: 0; max-width: 32em; }
.skeleton { background: linear-gradient(90deg, #E6EEF9 25%, #F4F8FD 50%, #E6EEF9 75%); background-size: 200% 100%; animation: shimmer 1.3s infinite; border-radius: var(--r-md); }
@keyframes shimmer { to { background-position: -200% 0; } }
.sk-card { height: 190px; }
.sk-line { height: 18px; margin-bottom: 10px; }
.loading-box { display: grid; justify-items: center; gap: var(--sp-3); padding: var(--sp-6) 0; color: var(--text-2); }
.loading-box .mascot { width: 110px; }

/* ---------- Toast ---------- */
.toasts { position: fixed; left: 50%; transform: translateX(-50%); bottom: calc(var(--bnav-h) + var(--safe-b) + 14px); z-index: 400; display: grid; gap: 8px; width: min(92vw, 420px); pointer-events: none; }
.toast { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: var(--r-md); background: var(--navy-900); color: #fff; box-shadow: var(--sh-3); font-size: var(--fs-sm); animation: toastin .25s var(--ease); }
.toast.ok .ico { color: #5BE3B0; } .toast.err { background: var(--danger); }
@keyframes toastin { from { opacity: 0; transform: translateY(10px); } }

/* ---------- Modal ---------- */
.modal-back { position: fixed; inset: 0; z-index: 500; background: rgba(7, 31, 99, .55); display: flex; align-items: flex-end; justify-content: center; padding: 0; }
.modal { background: #fff; width: 100%; max-width: 720px; max-height: 92vh; overflow-y: auto; border-radius: var(--r-lg) var(--r-lg) 0 0; padding: var(--sp-5) var(--sp-4) calc(var(--sp-5) + var(--safe-b)); position: relative; animation: modalin .25s var(--ease); }
@keyframes modalin { from { transform: translateY(40px); opacity: 0; } }
.modal-close { position: absolute; top: 10px; right: 10px; background: var(--bg); }
.modal .thumb { margin: calc(var(--sp-5) * -1) calc(var(--sp-4) * -1) var(--sp-4); border-radius: var(--r-lg) var(--r-lg) 0 0; }
.modal h2 { padding-right: 44px; }
.modal-body p, .modal-body ul { color: var(--text); }

/* ---------- Chat ---------- */
.chat-shell { max-width: 860px; margin: 0 auto; display: flex; flex-direction: column; height: calc(100dvh - var(--hdr-h) - var(--bnav-h) - var(--safe-b) - var(--safe-t)); min-height: 420px; background: #fff; }
.chat-head { display: flex; align-items: center; gap: var(--sp-3); padding: var(--sp-3) var(--sp-4); border-bottom: 1px solid var(--line); background: linear-gradient(180deg, var(--sky-100), #fff); }
.chat-head .mascot { width: 54px; flex: none; }
.chat-head h1 { font-size: 1.125rem; margin: 0; }
.chat-head p { margin: 0; font-size: var(--fs-xs); color: var(--text-2); }
.chat-head .btn { margin-left: auto; }
.chat-log { flex: 1; overflow-y: auto; padding: var(--sp-4); display: flex; flex-direction: column; gap: var(--sp-3); background: var(--bg); scroll-behavior: smooth; }
.msg { display: flex; gap: var(--sp-2); max-width: 92%; align-items: flex-end; }
.msg .av { width: 38px; flex: none; }
.msg.user { align-self: flex-end; flex-direction: row-reverse; }
.bubble { padding: 10px 16px; border-radius: 20px; background: #fff; border: 1px solid var(--line); box-shadow: var(--sh-1); min-width: 0; }
.bubble p { margin-bottom: 6px; } .bubble p:last-child { margin: 0; } .bubble ul { margin-bottom: 6px; }
.msg.ai .bubble { border-bottom-left-radius: 6px; }
.msg.user .bubble { background: linear-gradient(135deg, var(--royal), var(--navy)); color: #fff; border: 0; border-bottom-right-radius: 6px; white-space: pre-wrap; }
.bubble.is-warn { background: var(--warm-100); border-color: #F1D27A; }
.bubble.is-err { background: var(--danger-100); border-color: #F2B5BF; }
.bubble-tag { display: inline-flex; align-items: center; gap: 4px; font-family: var(--font-head); font-size: .75rem; font-weight: 700; color: var(--text-2); margin-bottom: 4px; }
.sources { margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--line); display: grid; gap: 4px; font-size: var(--fs-xs); color: var(--text-2); }
.sources a, .sources span.src { display: inline-flex; align-items: center; gap: 4px; }
.typing { display: inline-flex; gap: 5px; padding: 6px 2px; }
.typing i { width: 8px; height: 8px; border-radius: 50%; background: var(--sky); animation: blink 1.2s infinite; }
.typing i:nth-child(2) { animation-delay: .2s; } .typing i:nth-child(3) { animation-delay: .4s; }
@keyframes blink { 0%, 80%, 100% { opacity: .25; transform: scale(.8); } 40% { opacity: 1; transform: scale(1.1); } }
.chat-suggest { padding: var(--sp-2) var(--sp-4); border-top: 1px solid var(--line); display: flex; gap: var(--sp-2); overflow-x: auto; scrollbar-width: none; background: #fff; }
.chat-suggest::-webkit-scrollbar { display: none; }
.chat-suggest .chip { flex: none; white-space: nowrap; }
.chat-form { display: flex; gap: var(--sp-2); align-items: flex-end; padding: var(--sp-3) var(--sp-4); border-top: 1px solid var(--line); background: #fff; }
.chat-form textarea { flex: 1; resize: none; min-height: 48px; max-height: 130px; padding: 12px 18px; border-radius: 24px; border: 2px solid var(--line); background: var(--bg); line-height: 1.4; }
.chat-form textarea:focus { border-color: var(--royal); outline: 0; background: #fff; }
.chat-note { margin: 0; padding: 0 var(--sp-4) var(--sp-2); background: #fff; font-size: .75rem; color: var(--text-2); text-align: center; }

/* ---------- Career ---------- */
.progress { height: 10px; border-radius: 10px; background: var(--royal-100); overflow: hidden; }
.progress > i { display: block; height: 100%; background: linear-gradient(90deg, var(--sky), var(--royal)); border-radius: 10px; transition: width .3s var(--ease); }
.opt-list { display: grid; gap: var(--sp-3); margin: var(--sp-4) 0; }
.opt { display: flex; align-items: center; gap: var(--sp-3); width: 100%; text-align: left; padding: var(--sp-3) var(--sp-4); min-height: 56px; border-radius: var(--r-md); background: #fff; border: 2px solid var(--line); font-family: var(--font-head); font-weight: 500; }
.opt:hover { border-color: var(--sky); background: var(--sky-100); }
.opt[aria-checked="true"] { border-color: var(--royal); background: var(--royal-100); font-weight: 700; color: var(--navy); }
.opt .radio { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--line); flex: none; display: grid; place-items: center; }
.opt[aria-checked="true"] .radio { border-color: var(--royal); }
.opt[aria-checked="true"] .radio::after { content: ''; width: 10px; height: 10px; border-radius: 50%; background: var(--royal); }
.reason { background: var(--warm-100); border-radius: var(--r-sm); padding: 8px 12px; font-size: var(--fs-sm); color: #5C4200; }

/* ---------- Admission ---------- */
.kv { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; font-size: var(--fs-sm); }
.kv dt { color: var(--text-2); } .kv dd { margin: 0; font-weight: 700; color: var(--navy); }

/* ---------- Design page ---------- */
.swatches { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--sp-3); }
.swatch { border-radius: var(--r-md); overflow: hidden; border: 1px solid var(--line); background: #fff; }
.swatch i { display: block; height: 64px; }
.swatch b { display: block; padding: 8px 12px 0; font-family: var(--font-head); font-size: var(--fs-sm); }
.swatch span { display: block; padding: 0 12px 8px; font-size: var(--fs-xs); color: var(--text-2); }
.pose-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--sp-3); }
.pose { background: #fff; border: 1px solid var(--line); border-radius: var(--r-md); padding: var(--sp-3); text-align: center; font-size: var(--fs-xs); color: var(--text-2); }
.pose .mascot { width: 100%; max-width: 130px; margin: 0 auto 6px; }
.pose b { display: block; font-family: var(--font-head); color: var(--navy); font-size: var(--fs-sm); }
.icon-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--sp-2); }
.icon-cell { display: grid; justify-items: center; gap: 6px; padding: var(--sp-3) 4px; border-radius: var(--r-md); background: #fff; border: 1px solid var(--line); font-size: .75rem; color: var(--text-2); text-align: center; color: var(--navy); }
.icon-cell .ico { color: var(--royal); }

/* ---------- Footer ---------- */
.site-footer { background: linear-gradient(180deg, var(--navy), var(--navy-900)); color: #DCE7FF; padding: var(--sp-6) 0 calc(var(--bnav-h) + var(--safe-b) + var(--sp-5)); margin-top: var(--sp-7); }
.footer-in { max-width: var(--maxw); margin: 0 auto; padding: 0 var(--sp-4); display: grid; gap: var(--sp-5); }
.site-footer h3 { color: #fff; font-size: 1rem; margin-bottom: var(--sp-2); }
.site-footer a { color: #fff; }
.site-footer p { margin: 0 0 6px; font-size: var(--fs-sm); }
.site-footer .brand-name { color: #fff; }
.footer-links { display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: var(--fs-sm); }
.footer-bottom { font-size: var(--fs-xs); opacity: .8; }
.footer-quote { font-family: var(--font-head); font-style: italic; color: var(--warm); font-weight: 700; }

/* ============================================================
   Responsive
   ============================================================ */
@media (min-width: 560px) {
  .tiles { grid-template-columns: repeat(4, 1fr); }
  .tiles.tiles-more { grid-template-columns: repeat(3, 1fr); }
  .grid-cards { grid-template-columns: repeat(2, 1fr); }
  .swatches { grid-template-columns: repeat(3, 1fr); }
  .pose-grid { grid-template-columns: repeat(4, 1fr); }
  .icon-grid { grid-template-columns: repeat(4, 1fr); }
  .modal-back { align-items: center; padding: var(--sp-4); }
  .modal { border-radius: var(--r-lg); padding: var(--sp-5); }
  .modal .thumb { margin: calc(var(--sp-5) * -1) calc(var(--sp-5) * -1) var(--sp-4); }
}
@media (min-width: 900px) {
  :root { --hdr-h: 72px; }
  .top-nav { display: flex; }
  .bottom-nav { display: none; }
  .brand-mark { width: 54px; }
  main { padding-bottom: var(--sp-6); }
  .toasts { bottom: 24px; }
  .site-footer { padding-bottom: var(--sp-6); }
  .footer-in { grid-template-columns: 1.4fr 1fr 1fr; }
  .hero-in { grid-template-columns: 1.15fr .85fr; align-items: center; padding: var(--sp-7) var(--sp-4); gap: var(--sp-6); }
  .hero-art { order: 0; }
  .hero-art .mascot { width: min(380px, 100%); }
  .hero-deco { width: 420px; }
  .tiles { grid-template-columns: repeat(8, 1fr); }
  .tiles.tiles-more { grid-template-columns: repeat(5, 1fr); }
  .tile { min-height: 124px; }
  .grid-cards { grid-template-columns: repeat(3, 1fr); }
  .grid-2 { grid-template-columns: repeat(2, 1fr); }
  .filters { grid-template-columns: 2fr 1fr 1fr; align-items: end; }
  .feature { grid-template-columns: auto 1fr auto; align-items: center; padding: var(--sp-6); }
  .feature .mascot { width: 190px; }
  .page-head .ph-art { display: block; }
  .chat-shell { height: calc(100dvh - var(--hdr-h) - var(--safe-t) - 32px); margin: 16px auto; border-radius: var(--r-lg); border: 1px solid var(--line); box-shadow: var(--sh-2); overflow: hidden; }
  .pose-grid { grid-template-columns: repeat(4, 1fr); }
  .icon-grid { grid-template-columns: repeat(8, 1fr); }
  .swatches { grid-template-columns: repeat(6, 1fr); }
  .msg { max-width: 80%; }
}
@media (min-width: 900px) and (max-width: 1099px) {
  /* จอแคบกว่า 1100px: ซ่อนไอคอนในเมนูและชื่อวิทยาลัยใต้โลโก้ เพื่อให้พอดีบรรทัดเดียว */
  .top-nav a { padding: 8px 10px; font-size: .9rem; }
  .top-nav a .ico { display: none; }
  .brand-sub { display: none; }
  .header-in { gap: var(--sp-3); }
}
@media (max-width: 380px) {
  .brand-sub { display: none; }
  .btn { padding-left: 16px; padding-right: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}


/* ============================================================
 * โหมดหน้าจอหุ่นยนต์ (body.robot / body.robot-home) — เพิ่มท้ายไฟล์ ไม่กระทบหน้าเว็บปกติ
 * ============================================================ */
.m-eye { transform-box: fill-box; transform-origin: center; }
.mascot-live .m-eye { animation: mblink 5s infinite; }
@keyframes mblink { 0%, 92%, 100% { transform: scaleY(1); } 95.5% { transform: scaleY(.08); } }
@keyframes mpoke { 0% { transform: scale(1); } 30% { transform: scale(1.07) rotate(-3deg); } 60% { transform: scale(.98) rotate(2deg); } 100% { transform: scale(1); } }


/* ---------- เปลือกแอปหุ่นยนต์ (ทุกหน้า): ไม่มีเมนูเว็บ/ท้ายเว็บ มีแถบเมนูล่างปุ่มใหญ่ ---------- */
html:has(body.robot) { font-size: clamp(18px, 2.1vh, 26px); }
body.robot { user-select: none; -webkit-user-select: none; overscroll-behavior: none; -webkit-tap-highlight-color: transparent; background: #EAF1FF; }
body.robot .site-footer, body.robot .bottom-nav, body.robot .skip-link, body.robot .top-nav, body.robot .brand-text,
body.robot .header-tools a, body.robot #news-dot { display: none !important; }
body.robot .site-header { position: fixed; top: 0; left: 0; right: 0; z-index: 30; background: transparent; border: 0; box-shadow: none; backdrop-filter: none; pointer-events: none; }
body.robot .header-in { display: flex; justify-content: space-between; align-items: center; padding: 1.8vh 2.2vw; max-width: none; }
body.robot .brand, body.robot .header-tools button { pointer-events: auto; }
body.robot .brand-mark { display: grid; place-items: center; width: 9vh; height: 9vh; border-radius: 50%; background: #fff; box-shadow: 0 .8vh 2.4vh rgba(11,46,138,.25); }
body.robot .site-header .header-in { height: auto; min-height: 0; align-items: flex-start; }
body.robot .brand { margin-top: .4vh; }
body.robot .brand-mark { overflow: hidden; margin: 0; }
body.robot .brand-mark svg { width: 8vh; height: 8vh; margin-top: .6vh; }
body.robot .header-tools button { width: 8vh; height: 8vh; border-radius: 50%; background: #fff; border: 0; box-shadow: 0 .8vh 2.4vh rgba(11,46,138,.25); display: grid; place-items: center; }
body.robot .header-tools .ico { width: 4vh; height: 4vh; }
body.robot-home .brand { display: none; }
body.robot-home .header-tools button { background: rgba(255,255,255,.14); box-shadow: none; color: #fff; }
body.robot #app { padding: 12vh 3vw 21vh; max-width: none; }
body.robot .wrap { max-width: 1500px; }
body.robot .btn { min-height: 7vh; border-radius: 3.5vh; font-weight: 800; }
body.robot .card { border-radius: 3vh; }
body.robot-chat { overflow: hidden; }
body.robot-chat #app { padding: 11vh 3vw 2.5vh; }
body.robot-chat #rb-dock { display: none; }
body.robot-chat .chat-shell { height: calc(100vh - 14vh); min-height: 0; max-width: 1400px; width: 100%; margin: 0 auto; }
body.robot-chat .chat-log { font-size: 1.1rem; }
body.robot-chat .chat-head p, body.robot .chat-note { display: none; }
body.robot-home { overflow: hidden; }
body.robot-home #app { padding: 0; }

.rb-shell-dock { position: fixed; left: 50%; bottom: 2.4vh; transform: translateX(-50%); z-index: 40; display: flex; gap: 1.4vh; padding: 1.3vh;
  background: rgba(7,31,99,.92); backdrop-filter: blur(10px); border-radius: 5vh; box-shadow: 0 1.2vh 4vh rgba(7,31,99,.4); }
.rb-shell-dock .rb-btn { width: 13.5vh; height: 13.5vh; border-radius: 3.6vh; font-size: 2.3vh; gap: .8vh; background: rgba(255,255,255,.08); border-color: transparent; backdrop-filter: none; }
.rb-shell-dock .rb-btn .ico { width: 5.6vh; height: 5.6vh; }
.rb-shell-dock .rb-btn.on { background: var(--warm); color: var(--navy-900); }
.rb-shell-dock .rb-btn.on .ico { color: var(--navy-900); --ico-accent: var(--navy); }
.rb-shell-dock .rb-btn-go { border: .3vh solid var(--warm); }

.rb { position: fixed; inset: 0; z-index: 5; display: flex; flex-direction: column; align-items: center; justify-content: space-between;
  padding: 11vh 3vw 20vh; color: #fff; overflow: hidden; user-select: none; -webkit-tap-highlight-color: transparent;
  background: radial-gradient(70vh 58vh at 50% 44%, #2A6BFF33 0%, transparent 70%), radial-gradient(120vh 90vh at 50% 40%, #123fb5 0%, var(--navy) 55%, var(--navy-900) 100%); }
.rb-bubble { background: #fff; color: var(--navy); font-weight: 800; font-size: 3.4vh; padding: 1.6vh 3.4vh; border-radius: 4vh;
  position: relative; box-shadow: 0 1vh 3vh rgba(0,0,0,.25); }
.rb-bubble::after { content: ""; position: absolute; left: 50%; bottom: -1.5vh; width: 3vh; height: 3vh; background: #fff; transform: translateX(-50%) rotate(45deg); border-radius: .5vh; }
.rb-mascot { background: none; border: 0; padding: 0; cursor: pointer; line-height: 0; filter: drop-shadow(0 2vh 3vh rgba(0,0,0,.3)); }
.rb-mascot .mascot { height: 42vh; width: auto; }
.rb-mascot.poked .mascot { animation: mpoke .8s; }
.rb-talk { display: inline-flex; align-items: center; gap: 2vh; background: var(--warm); color: var(--navy-900); text-decoration: none;
  font-weight: 900; font-size: 4vh; padding: 0 5vh; height: 11vh; border-radius: 6vh; box-shadow: 0 1vh 3vh rgba(255,198,41,.35); animation: rbpulse 2.8s ease-in-out infinite; }
.rb-talk .ico { width: 5.6vh; height: 5.6vh; --ico-accent: var(--navy-900); }
@keyframes rbpulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(255,198,41,.45); } 50% { box-shadow: 0 0 0 2.4vh rgba(255,198,41,0); } }
.rb-rooms { display: flex; gap: 2.4vh; justify-content: center; }
.rb-btn { width: 17vh; height: 17vh; display: grid; place-items: center; align-content: center; gap: 1.2vh; text-decoration: none; cursor: pointer; font: inherit;
  font-size: 2.8vh; font-weight: 700; color: #fff; background: rgba(255,255,255,.1); border: .3vh solid rgba(255,255,255,.22); border-radius: 4vh; backdrop-filter: blur(6px); }
.rb-btn:active { transform: scale(.95); background: rgba(255,255,255,.22); }
.rb-btn .ico { width: 7vh; height: 7vh; color: #fff; --ico-accent: var(--warm); }
.rb-btn-go { background: rgba(255,198,41,.18); border-color: var(--warm); }
.rb-guide { text-align: center; }
.rb-guide h2 { color: var(--navy); margin-bottom: 2.4vh; font-size: 3.6vh; }
.rb-guide .rb-btn { background: var(--royal-100); border-color: var(--line); color: var(--navy); backdrop-filter: none; }
.rb-guide .rb-btn .ico { color: var(--navy); --ico-accent: var(--royal); }
@media (prefers-reduced-motion: reduce) { .mascot-live .m-eye, .rb-talk, .rb-mascot.poked .mascot { animation: none; } }
