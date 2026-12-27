/* ตรวจว่าไฟล์ครบ: ถ้า styles.css ไม่ถูกโหลด จะขึ้นข้อความบอกแทนหน้าพัง */
(function () {
  var b = document.getElementById('boot');
  if (!b) return;
  if (getComputedStyle(document.documentElement).getPropertyValue('--navy')) b.remove();
  else b.textContent = 'ไม่พบไฟล์ styles.css — ตรวจชื่อไฟล์ใน GitHub ให้ตรงกับที่ index.html เรียก';
})();
console.log('NICC Robot UI v13');
/* ===== ตั้งค่า ===== */
const GAS = 'https://script.google.com/macros/s/AKfycbwg8wCAuusSyHotm3-QYCLZvxX8R-E0R2H0t2P7w7uG2Pjw1JTxFOxigtsAGWAP4Ho/exec';                       // Google Apps Script Web App (askAI / getBootstrap)
const ROBOT_API = 'http://192.168.1.45';     // ที่อยู่ตัวควบคุมหุ่น — เปลี่ยนให้ตรงของจริง
const IDLE_MS = 60000;                       // ไม่มีใครแตะนานเท่านี้ -> น้องนิกหลับ

const $ = s => document.querySelector(s);
/* โทนสี: ค่าเริ่มต้น = ฟ้า/น้ำเงินกรม/เทาขาว ; ?theme=ai = ม่วง-น้ำเงิน-เข้ม (จำไว้ในเครื่อง) */
(function () {
  let t = (location.search.match(/[?&]theme=(\w+)/) || [])[1];
  try { if (t) localStorage.setItem('nick_theme', t); else t = localStorage.getItem('nick_theme'); } catch (e) {}
  document.body.classList.toggle('theme-ai', t === 'ai');
})();
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const whoT = $('#whoT'), nick = $('#nick'), bn = $('#bn'), bnw = $('#bnw'), bu = $('#bu'), buT = $('#buT'), mouth = $('#nk-m'), talkBtn = $('#talk');
let sid = 'R' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
let hist = [], muted = false, speaking = false, busy = false, listening = false, asleep = false, rec = null, typer = null, spT = null, lastAct = Date.now(), cur = 0;

const emo = t => { try { fetch(ROBOT_API + '/emotion?type=' + t, { mode: 'no-cors' }).catch(() => {}); } catch (e) {} };
const setFace = f => {
  const prev = nick.dataset.f; nick.dataset.f = f;
  if (f === 'listen') { mouth.setAttribute('d', 'M96 113 Q100 121 104 113 Q100 109 96 113Z'); mouth.setAttribute('fill', 'none'); }
  else if (prev === 'listen') drawMouth(0);
};
const touch = () => { lastAct = Date.now(); };
const post = (action, args) => fetch(GAS, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, args }) }).then(r => r.json());

/* ----- ปากน้องนิกขยับ + คลื่นเสียง + นาฬิกา ----- */
function drawMouth(o) {
  if (o < .06) { mouth.setAttribute('d', 'M90 113 Q100 122 110 113'); mouth.setAttribute('fill', 'none'); return; }
  mouth.setAttribute('d', 'M88 112 Q100 ' + (112 + o * 17) + ' 112 112 Z'); mouth.setAttribute('fill', '#2FD0FF');
}
const eqBars = []; for (let i = 0; i < 15; i++) { const b = document.createElement('i'); $('#eq').appendChild(b); eqBars.push(b); }
const tick = () => { $('#clock').textContent = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }); }; tick(); setInterval(tick, 10000);
setInterval(() => {
  const act = speaking || listening;
  eqBars.forEach((b, i) => { b.style.height = act ? (0.7 + Math.random() * 3.3 * (1 - Math.abs(i - 7) / 9)) + 'vh' : '.7vh'; });
  if (speaking) { const t = Math.random() < .22 ? .1 : .35 + Math.random() * .65; cur += (t - cur) * .65; drawMouth(cur); }
  else if (cur) { cur = 0; drawMouth(0); }
}, 90);

/* ----- แสดงข้อความ + พูด ----- */
function stopSay() {
  try { speechSynthesis.cancel(); } catch (e) {}
  clearInterval(typer); clearTimeout(spT); speaking = false; document.body.classList.remove('talking'); whoT.textContent = 'น้องนิก';
}
function say(text, o) {
  o = o || {}; stopSay(); touch(); closePanel();
  const show = String(text).replace(/\*\*/g, '').replace(/^\s*[-*•]\s+/gm, '• ');
  bnw.hidden = false; bnw.classList.remove('dots'); bn.textContent = '';
  bnw.classList.remove('pop'); void bnw.offsetWidth; bnw.classList.add('pop'); bn.classList.toggle('ctr', show.length < 70);   // เด้งขึ้นเบาๆ ทุกครั้งที่ข้อความเปลี่ยน
  const clean = show.replace(/[•*_`#>]/g, '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, '').replace(/\s+/g, ' ').trim();
  const dur = Math.max(1600, clean.length * 80), t0 = performance.now();
  speaking = true; document.body.classList.add('talking'); whoT.textContent = 'น้องนิก · กำลังพูด'; setFace(o.face || 'joy'); if (o.emo) emo(o.emo);
  typer = setInterval(() => {
    const k = Math.min(show.length, Math.ceil(show.length * (performance.now() - t0) / (dur * .85)));
    bn.textContent = show.slice(0, k); bn.scrollTop = bn.scrollHeight; if (k >= show.length) clearInterval(typer);
  }, 50);
  const done = () => { if (!speaking) return; stopSay(); bn.textContent = show; setFace('normal'); emo('normal'); };
  let voice = null;
  try { voice = muted ? null : speechSynthesis.getVoices().find(v => /^th/i.test(v.lang)); } catch (e) {}
  if (voice) {
    const u = new SpeechSynthesisUtterance(clean); u.lang = 'th-TH'; u.voice = voice;
    u.onend = done; u.onerror = done; u.onboundary = () => { cur = 1; };
    speechSynthesis.speak(u); spT = setTimeout(done, dur + 8000);
  } else { spT = setTimeout(done, dur); }       // ไม่มีเสียงไทย/ปิดเสียง: ขยับปากและพิมพ์ข้อความตามเวลา
}
const showUser = (t, interim) => { bu.hidden = false; buT.textContent = t; bu.classList.toggle('interim', !!interim); };

/* ----- ถาม AI ----- */
async function ask(q) {
  q = (q || '').trim(); if (!q || busy || navLocked()) return;
  touch(); stopSay(); closePanel(); busy = true; showUser(q); chatLog.push({ role: 'user', text: q });
  bnw.hidden = false; bnw.classList.add('dots'); bn.textContent = ''; setFace('think'); whoT.textContent = 'น้องนิก · กำลังคิด';
  let ans, ok = false;
  try {
    const res = await post('askAI', [q, sid, hist]); ok = !!(res && res.ok && res.answer);
    ans = ok ? res.answer : 'ขออภัยครับ ตอนนี้ระบบตอบคำถามขัดข้อง ลองถามใหม่อีกครั้งนะครับ';
  } catch (e) { ans = 'ตอนนี้ผมเชื่อมต่อข้อมูลไม่ได้ครับ ลองใหม่อีกครั้งนะครับ'; }
  if (ok) { hist.push({ role: 'user', text: q }, { role: 'model', text: ans }); hist = hist.slice(-6); }
  chatLog.push({ role: 'nick', text: ans }); busy = false; say(ans, { emo: ok ? 'happy' : 'sad', face: ok ? 'joy' : 'normal' });
}

/* ----- ไมค์ (พูดสั่งงาน) ----- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen() {
  if (navLocked()) return;
  touch();
  if (listening) { rec && rec.stop(); return; }
  if (!SR) { say('ไมค์ยังไม่พร้อมครับ พิมพ์คำถามแทนได้เลยนะครับ', { face: 'normal' }); openType(); return; }
  stopSay(); closePanel(); let fin = '';
  rec = new SR(); rec.lang = 'th-TH'; rec.interimResults = true; rec.continuous = false;
  rec.onstart = () => { listening = true; talkBtn.classList.add('on'); document.body.classList.add('listening'); showUser('กำลังฟังอยู่ครับ…', true); bnw.hidden = true; setFace('listen'); emo('wow'); bu.classList.add('live'); talkLbl.textContent = 'กำลังฟัง…'; };
  rec.onresult = e => {
    let t = ''; for (const r of e.results) { t += r[0].transcript; if (r.isFinal) fin = t; }
    showUser(t, !e.results[e.results.length - 1].isFinal);
  };
  rec.onerror = () => {};
  rec.onend = () => {
    listening = false; talkBtn.classList.remove('on'); document.body.classList.remove('listening'); bu.classList.remove('live'); talkLbl.textContent = 'คุยกับน้อง'; if (nick.dataset.f === 'listen') setFace('normal');
    if (fin) ask(fin); else { bu.hidden = true; say('ผมไม่ได้ยินเลยครับ ลองพูดอีกครั้งนะครับ', { face: 'normal' }); }
  };
  try { rec.start(); } catch (e) {}
}


/* ===== เกมการ์ดแนะแนว "NICC Card Quest v2" — ใช้ตรรกะ/การ์ด/มาสคอตชุดเดิมของเว็บ NICC ===== */
const state = { page: '', quest: null };
const $$ = (s, r) => [].slice.call((r || document).querySelectorAll(s));
const EMPTY = { programs: [], departments: [], careerQuestions: [] };
function D() { return DATA || EMPTY; }
function icon(name, cls) { return '<svg class="ico ' + esc(cls || '') + '" aria-hidden="true" focusable="false"><use href="#i-' + esc(name) + '"/></svg>'; }
function safeUrl(u) { var s = String(u || '').trim(); if (!s) return ''; try { var x = new URL(s); return (x.protocol === 'http:' || x.protocol === 'https:') ? x.href : ''; } catch (e) { return ''; } }
function imgSrc(u) {   /* ลิงก์รูปจาก Google Drive (แบบแชร์) → ลิงก์ที่ใช้เป็นรูปได้ */
  var s = safeUrl(u), m; if (!s) return '';
  m = /drive\.google\.com\/file\/d\/([\w-]+)/.exec(s) || /drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([\w-]+)/.exec(s);
  return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1600' : s;
}
function uniq(arr) { var seen = {}, out = []; arr.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } }); return out; }
function deptById(id) { var l = D().departments || []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
function programById(id) { var l = D().programs || []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
function sampleBadge() { return ''; }
function navBtn(page, label, cls) { return '<button type="button" class="btn ' + (cls || 'btn-primary') + '" data-open="' + esc(page) + '">' + esc(label) + '</button>'; }
function resetQuest() { questClearTimers(); state.quest = null; }
function renderCareerClassic() {
  $('#career-body').innerHTML = '<div class="empty">ยังไม่มีเกมการ์ดในชีต CareerQuestions<br>ให้น้องนิกช่วยแนะนำสายอาชีพแทนนะครับ<br><button class="btn" data-ask="ช่วยแนะนำสายอาชีพหน่อย">ให้น้องแนะนำ</button></div>';
}

  var POSE_LABEL = {
    welcome: 'น้อง NICC ยกมือทักทาย', assistant: 'น้อง NICC ผู้ช่วยตอบคำถาม', learning: 'น้อง NICC แนะนำหลักสูตร',
    career: 'น้อง NICC ถือหลอดไฟแนะแนวอาชีพ', success: 'น้อง NICC แสดงความยินดี', thinking: 'น้อง NICC กำลังคิด',
    empty: 'น้อง NICC ไม่พบข้อมูล', error: 'น้อง NICC แจ้งข้อผิดพลาด', head: 'โลโก้น้อง NICC'
  };
  function mArm(d) {
    return '<path d="' + d + '" fill="none" stroke="#9DB9EC" stroke-width="17" stroke-linecap="round"/>' +
           '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="13" stroke-linecap="round"/>';
  }
  function mHand(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="10.5" fill="#1655FF"/><circle cx="' + x + '" cy="' + y + '" r="8" fill="#FFFFFF" stroke="#9DB9EC" stroke-width="1.5"/>';
  }
  function mEye(cx, ry, hx, hy) {
    return '<g class="m-eye"><ellipse cx="' + cx + '" cy="102" rx="14" ry="' + (ry + 3) + '" fill="#3EB7F7" opacity=".5" filter="url(#mgGlow)"/>' +
           '<ellipse cx="' + cx + '" cy="102" rx="10" ry="' + ry + '" fill="#2FD0FF"/>' +
           '<ellipse cx="' + (cx + hx) + '" cy="' + (102 + hy) + '" rx="3.5" ry="4.5" fill="#FFFFFF" opacity=".92"/></g>';
  }
  function mEyes(kind) {
    var s = 'fill="none" stroke="#2FD0FF" stroke-width="5" stroke-linecap="round"';
    if (kind === 'joy') return '<path d="M66 107 Q78 90 90 107" ' + s + '/><path d="M110 107 Q122 90 134 107" ' + s + '/>';
    if (kind === 'think') return mEye(78, 13, 3, -5) + mEye(122, 13, 3, -5);
    if (kind === 'worried') return mEye(78, 10, -3, -2) + mEye(122, 10, -3, -2) +
      '<path d="M66 91 L89 85" stroke="#2FD0FF" stroke-width="3" stroke-linecap="round"/><path d="M134 91 L111 85" stroke="#2FD0FF" stroke-width="3" stroke-linecap="round"/>';
    if (kind === 'empty') return mEye(78, 13, -3, -4) + mEye(122, 13, -3, -4) +
      '<path d="M110 84 Q122 78 134 84" fill="none" stroke="#2FD0FF" stroke-width="3" stroke-linecap="round"/>';
    return mEye(78, 13, -3, -4) + mEye(122, 13, -3, -4);
  }
  function mMouth(kind) {
    var s = 'fill="none" stroke="#2FD0FF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"';
    if (kind === 'open') return '<path d="M86 118 Q100 137 114 118 Z" fill="#2FD0FF"/>';
    if (kind === 'flat') return '<path d="M92 124 H108" ' + s + '/>';
    if (kind === 'wavy') return '<path d="M88 124 q4 -5 8 0 t8 0 t8 0" ' + s + '/>';
    if (kind === 'meh') return '<path d="M92 122 q8 4 16 0" ' + s + '/>';
    return '<path d="M88 120 Q100 130 112 120" ' + s + '/>';
  }
  function mConfetti() {
    var c = ['#FFC629', '#3EB7F7', '#1655FF', '#FF6B8A'], out = '', pts = [[4, 58, 25], [14, 28, 70], [190, 52, 40], [186, 24, 100], [30, 12, 10], [168, 8, 130], [-2, 90, 60], [200, 86, 20]];
    pts.forEach(function (p, i) {
      out += '<rect x="' + p[0] + '" y="' + p[1] + '" width="8" height="3.5" rx="1.5" fill="' + c[i % 4] + '" transform="rotate(' + p[2] + ' ' + (p[0] + 4) + ' ' + (p[1] + 2) + ')"/>';
    });
    return out + '<circle cx="22" cy="48" r="2.5" fill="#FFC629"/><circle cx="178" cy="34" r="2.5" fill="#3EB7F7"/>';
  }
  var POSES = {
    welcome: { eyes: 'happy', mouth: 'smile',
      L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208),
      R: mArm('M154 172 Q194 164 188 122') + mHand(188, 114) +
         '<path d="M195 96 l6 -5 M197 110 h6 M194 126 l6 5" stroke="#FFC629" stroke-width="3" stroke-linecap="round" fill="none"/>' },
    assistant: { eyes: 'happy', mouth: 'smile',
      back: '<g transform="rotate(-8 60 202)"><rect x="42" y="188" width="38" height="28" rx="5" fill="#0B2E8A" stroke="#FFFFFF" stroke-width="2"/><rect x="46" y="192" width="30" height="20" rx="3" fill="#2FD0FF" opacity=".85"/></g>',
      L: mArm('M46 172 Q32 196 50 205') + mHand(52, 205),
      R: mArm('M154 172 Q176 178 190 164') + mHand(192, 162),
      front: '<rect x="2" y="4" width="42" height="30" rx="13" fill="#FFFFFF" stroke="#3EB7F7" stroke-width="2"/><path d="M14 32 l-4 9 l13 -8z" fill="#FFFFFF" stroke="#3EB7F7" stroke-width="2" stroke-linejoin="round"/><path d="M13 19h.01M23 19h.01M33 19h.01" stroke="#1655FF" stroke-width="4.5" stroke-linecap="round"/>' },
    learning: { eyes: 'happy', mouth: 'smile',
      back: '<path d="M100 190 q-18 -9 -40 -6 v28 q22 -3 40 6z" fill="#FFFFFF" stroke="#1655FF" stroke-width="2.5" stroke-linejoin="round"/><path d="M100 190 q18 -9 40 -6 v28 q-22 -3 -40 6z" fill="#FFF3C4" stroke="#1655FF" stroke-width="2.5" stroke-linejoin="round"/><path d="M70 194 h20 M70 201 h16 M110 194 h20 M110 201 h16" stroke="#9DB9EC" stroke-width="2" stroke-linecap="round"/>',
      L: mArm('M46 172 Q38 200 62 207') + mHand(62, 207),
      R: mArm('M154 172 Q162 200 138 207') + mHand(138, 207) },
    career: { eyes: 'happy', mouth: 'open',
      L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208),
      R: mArm('M154 172 Q194 164 188 132') + mHand(188, 124),
      front: '<path d="M188 74 a14 14 0 0 1 8 26 v6 h-16 v-6 a14 14 0 0 1 8 -26z" fill="#FFC629" stroke="#E8A800" stroke-width="2" stroke-linejoin="round"/><path d="M182 111 h12" stroke="#9DB9EC" stroke-width="3" stroke-linecap="round"/><path d="M188 58 v-8 M174 64 l-5 -5 M202 64 l5 -5" stroke="#FFC629" stroke-width="3" stroke-linecap="round"/>' },
    success: { eyes: 'joy', mouth: 'open',
      L: mArm('M46 172 Q8 164 12 118') + mHand(12, 110),
      R: mArm('M154 172 Q192 164 188 118') + mHand(188, 110),
      front: mConfetti() },
    thinking: { eyes: 'think', mouth: 'flat',
      L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208),
      R: mArm('M154 172 Q172 158 138 143') + mHand(131, 140),
      front: '<ellipse cx="174" cy="20" rx="27" ry="14" fill="#FFFFFF" stroke="#3EB7F7" stroke-width="2"/><path d="M164 20h.01M174 20h.01M184 20h.01" stroke="#1655FF" stroke-width="4.5" stroke-linecap="round"/>' },
    empty: { eyes: 'empty', mouth: 'meh',
      L: mArm('M46 172 Q18 180 16 154') + mHand(16, 146),
      R: mArm('M154 172 Q182 180 184 154') + mHand(184, 146),
      front: '<text x="2" y="128" font-family="Noto Sans Thai, sans-serif" font-size="28" font-weight="900" fill="#FFC629">?</text><text x="184" y="124" font-family="Noto Sans Thai, sans-serif" font-size="24" font-weight="900" fill="#3EB7F7">?</text>' },
    error: { eyes: 'worried', mouth: 'wavy',
      back: '<polygon points="182,112 204,152 160,152" fill="#FFC629" stroke="#E8A800" stroke-width="3" stroke-linejoin="round"/><text x="182" y="146" text-anchor="middle" font-family="Noto Sans Thai, sans-serif" font-size="26" font-weight="900" fill="#0B2E8A">!</text>',
      L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208),
      R: mArm('M154 172 Q178 176 182 162') + mHand(182, 160) },
    head: { eyes: 'happy', mouth: 'smile' }
  };

  /* ============================================================
   * ท่าทางน้อง NICC ตามแผนก (ใช้กับ NICC Card Quest)
   * pose: auto, ev, electric, machine, build, it, account, hotel, chef, market, fish, farm, robot
   * pose ที่มี hat จะใช้หมวกอาชีพแทนหมวกรับปริญญา
   * ============================================================ */
  function mGear(cx, cy, r, fill, stroke) {
    var n = 8, pts = [], i, a, w = Math.PI / n * 0.55;
    function pt(ang, rad) { return (cx + Math.cos(ang) * rad).toFixed(1) + ',' + (cy + Math.sin(ang) * rad).toFixed(1); }
    for (i = 0; i < n; i++) {
      a = (i / n) * Math.PI * 2;
      pts.push(pt(a - w, r * 0.8), pt(a - w * 0.7, r), pt(a + w * 0.7, r), pt(a + w, r * 0.8));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.34).toFixed(1) + '" fill="#FFFFFF" stroke="' + stroke + '" stroke-width="2"/>';
  }
  function mRaiseR() { return mArm('M154 172 Q194 164 188 132') + mHand(188, 124); }
  function mTwoHands(xl, xr) {
    return { L: mArm('M46 172 Q38 200 ' + xl + ' 207') + mHand(xl, 207), R: mArm('M154 172 Q162 200 ' + xr + ' 207') + mHand(xr, 207) };
  }
  function mHardHat(main, dark, light, emblem) {
    return '<path d="M46 66 Q46 22 100 22 Q154 22 154 66Z" fill="' + main + '" stroke="' + dark + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="92" y="22" width="16" height="42" fill="' + light + '" stroke="' + dark + '" stroke-width="2"/>' +
      '<rect x="36" y="62" width="128" height="10" rx="5" fill="' + main + '" stroke="' + dark + '" stroke-width="2.5"/>' + (emblem || '');
  }
  var mGoggles = '<g fill="#FFFFFF" fill-opacity=".14" stroke="#FFC629" stroke-width="4"><rect x="61" y="86" width="36" height="31" rx="13"/><rect x="103" y="86" width="36" height="31" rx="13"/></g>' +
    '<path d="M97 101 H103" stroke="#FFC629" stroke-width="4" stroke-linecap="round"/>';
  var mChefHat = (function () {
    var shapes = '<circle cx="68" cy="42" r="17"/><circle cx="132" cy="42" r="17"/><circle cx="100" cy="30" r="22"/><rect x="54" y="44" width="92" height="22" rx="8"/>';
    return '<g fill="#BFD3F5" stroke="#BFD3F5" stroke-width="5" stroke-linejoin="round">' + shapes + '</g><g fill="#FFFFFF">' + shapes + '</g>' +
      '<path d="M62 58 H138" stroke="#FFC629" stroke-width="3.5" stroke-linecap="round"/>';
  })();
  var mHotelHat = '<path d="M58 64 L65 34 H135 L142 64Z" fill="#0B2E8A" stroke="#071F63" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<ellipse cx="100" cy="34" rx="35" ry="6" fill="#17358F" stroke="#071F63" stroke-width="2"/>' +
    '<rect x="60" y="50" width="80" height="7" fill="#FFC629"/><circle cx="100" cy="34" r="5" fill="#FFC629" stroke="#E8A800" stroke-width="1.5"/>';
  var mBucketHat = '<path d="M62 54 Q62 28 100 28 Q138 28 138 54Z" fill="#3EB7F7" stroke="#1688D9" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M38 66 Q100 78 162 66 Q154 54 138 52 H62 Q46 54 38 66Z" fill="#3EB7F7" stroke="#1688D9" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M63 49 Q100 56 137 49" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>';
  var mStrawHat = '<ellipse cx="100" cy="63" rx="64" ry="12" fill="#F2D27A" stroke="#C99A2E" stroke-width="2.5"/>' +
    '<path d="M66 62 Q66 28 100 28 Q134 28 134 62Z" fill="#F2D27A" stroke="#C99A2E" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M67 52 Q100 60 133 52" fill="none" stroke="#C62F43" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M82 38 q-4 8 -3 14 M100 33 v18 M118 38 q4 8 3 14" fill="none" stroke="#C99A2E" stroke-width="1.6" opacity=".6"/>';

  (function () {
    var calc = '', r, c, keyCols = ['#9DB9EC', '#9DB9EC', '#FFC629'];
    for (r = 0; r < 3; r++) for (c = 0; c < 3; c++) calc += '<circle cx="' + (86 + c * 14) + '" cy="' + (198 + r * 8.5) + '" r="3.2" fill="' + keyCols[c] + '"/>';
    var th = mTwoHands(62, 138), tc = mTwoHands(74, 126), tb = mTwoHands(70, 130);

    POSES.auto = { eyes: 'happy', mouth: 'smile', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(),
      back: '<g transform="translate(188 88) rotate(20)"><rect x="-5" y="-6" width="10" height="46" rx="5" fill="#C9D6EE" stroke="#6F8CC9" stroke-width="2"/>' +
        '<circle cx="0" cy="-14" r="14" fill="#C9D6EE" stroke="#6F8CC9" stroke-width="2"/><rect x="-6" y="-34" width="12" height="16" fill="#FFFFFF" stroke="#6F8CC9" stroke-width="2"/></g>' +
        '<path d="M170 60 l4 -7 M182 52 v-8 M158 70 l-7 -3" stroke="#FFC629" stroke-width="3" stroke-linecap="round" fill="none"/>' };
    POSES.ev = { eyes: 'happy', mouth: 'open', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(),
      back: '<g transform="translate(188 86)"><rect x="-8" y="-20" width="5" height="13" rx="2" fill="#FFC629" stroke="#E8A800" stroke-width="1.5"/><rect x="3" y="-20" width="5" height="13" rx="2" fill="#FFC629" stroke="#E8A800" stroke-width="1.5"/>' +
        '<rect x="-14" y="-8" width="28" height="30" rx="8" fill="#FFFFFF" stroke="#1655FF" stroke-width="2.5"/><polygon points="3,-2 -7,10 0,10 -4,19 8,6 1,6" fill="#16B890" stroke="#0C8A5E" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M0 22 q0 12 -2 20" fill="none" stroke="#0B2E8A" stroke-width="5" stroke-linecap="round"/></g>' +
        '<path d="M164 70 q-10 -4 -14 -14 M212 70 q8 -4 10 -12" stroke="#16B890" stroke-width="3" fill="none" stroke-linecap="round"/>' },
    POSES.electric = { eyes: 'happy', mouth: 'open', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(),
      hat: mHardHat('#2A6BFF', '#0B2E8A', '#5C8CFF', '<polygon points="70,34 62,50 69,50 65,60 77,45 70,45 74,34" fill="#FFC629" stroke="#E8A800" stroke-width="1"/>'),
      back: '<circle cx="188" cy="92" r="27" fill="#FFF4D1"/><polygon points="196,64 172,96 186,96 180,122 206,88 191,88 199,64" fill="#FFC629" stroke="#E8A800" stroke-width="2.5" stroke-linejoin="round"/>' };
    POSES.machine = { eyes: 'happy', mouth: 'smile', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(),
      hat: mHardHat('#FFFFFF', '#6F8CC9', '#D9E6FA') + mGoggles,
      back: mGear(188, 100, 21, '#9DB9EC', '#0B2E8A') + mGear(166, 76, 11, '#FFC629', '#E8A800') };
    POSES.build = { eyes: 'happy', mouth: 'smile', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(),
      hat: mHardHat('#FFC629', '#E8A800', '#FFD65C'),
      back: '<g transform="translate(188 100) rotate(-16)"><rect x="-24" y="-15" width="48" height="30" rx="4" fill="#E3F3FE" stroke="#1655FF" stroke-width="2.5"/>' +
        '<path d="M-15 -6 H15 M-15 2 H5 M-15 9 H12" stroke="#3EB7F7" stroke-width="2" stroke-linecap="round"/><rect x="-27" y="-17" width="6" height="34" rx="3" fill="#BFD3F5" stroke="#1655FF" stroke-width="2"/></g>' };
    POSES.it = { eyes: 'happy', mouth: 'smile', L: th.L, R: th.R,
      back: '<rect x="64" y="175" width="72" height="31" rx="5" fill="#0B2E8A" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<text x="100" y="196" text-anchor="middle" font-family="Noto Sans Thai, sans-serif" font-weight="900" font-size="15" fill="#2FD0FF">&lt;/&gt;</text>' +
        '<path d="M54 208 H146 L140 217 H60Z" fill="#D9E6FA" stroke="#9DB9EC" stroke-width="2" stroke-linejoin="round"/>' };
    POSES.account = { eyes: 'happy', mouth: 'smile', L: tc.L, R: tc.R,
      back: '<rect x="74" y="171" width="52" height="48" rx="8" fill="#FFFFFF" stroke="#1655FF" stroke-width="2.5"/><rect x="80" y="177" width="40" height="13" rx="3" fill="#0B2E8A"/>' +
        '<text x="116" y="187.5" text-anchor="end" font-family="Noto Sans Thai, sans-serif" font-weight="900" font-size="9" fill="#2FD0FF">1,250</text>' + calc,
      front: '<circle cx="180" cy="150" r="12" fill="#FFC629" stroke="#E8A800" stroke-width="2.5"/><text x="180" y="155" text-anchor="middle" font-family="Noto Sans Thai, sans-serif" font-weight="900" font-size="14" fill="#0B2E8A">฿</text>' };
    POSES.hotel = { eyes: 'happy', mouth: 'smile', L: tb.L, R: tb.R, hat: mHotelHat,
      back: '<rect x="66" y="209" width="68" height="8" rx="4" fill="#E8A800"/><path d="M74 210 a26 25 0 0 1 52 0z" fill="#FFC629" stroke="#E8A800" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<rect x="96" y="181" width="8" height="6" rx="2" fill="#E8A800"/><path d="M82 202 a20 18 0 0 1 11 -13" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".75"/>',
      front: '<path d="M164 160 l6 -8 M176 150 l1 -10 M186 162 l9 -4" stroke="#FFC629" stroke-width="3" stroke-linecap="round" fill="none"/>' };
    POSES.chef = { eyes: 'happy', mouth: 'open', L: mArm('M46 172 Q24 184 34 196') + mHand(34, 196), R: mRaiseR(), hat: mChefHat,
      back: '<rect x="4" y="204" width="7" height="6" rx="2" fill="#6F8CC9"/><rect x="59" y="204" width="7" height="6" rx="2" fill="#6F8CC9"/>' +
        '<path d="M10 200 H60 V214 a6 6 0 0 1 -6 6 H16 a6 6 0 0 1 -6 -6z" fill="#9DB9EC" stroke="#0B2E8A" stroke-width="2"/><rect x="7" y="196" width="56" height="7" rx="3.5" fill="#D9E6FA" stroke="#6F8CC9" stroke-width="2"/>' +
        '<path d="M24 190 q-5 -6 0 -11 t0 -11 M38 190 q-5 -6 0 -11 t0 -11 M52 190 q-5 -6 0 -11 t0 -11" fill="none" stroke="#9DB9EC" stroke-width="3" stroke-linecap="round" opacity=".85"/>' +
        '<path d="M188 124 V74" stroke="#6F8CC9" stroke-width="8" stroke-linecap="round"/><path d="M188 124 V74" stroke="#D9E6FA" stroke-width="4.5" stroke-linecap="round"/>' +
        '<circle cx="188" cy="64" r="13" fill="#D9E6FA" stroke="#6F8CC9" stroke-width="2.5"/><ellipse cx="188" cy="66" rx="8" ry="5" fill="#9DB9EC"/>' };
    POSES.market = { eyes: 'happy', mouth: 'open', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(),
      back: '<g transform="translate(176 96) rotate(-24)"><rect x="-13" y="-8" width="13" height="16" rx="3" fill="#FFC629" stroke="#E8A800" stroke-width="2"/>' +
        '<polygon points="0,-9 28,-23 28,23 0,9" fill="#FF6B8A" stroke="#C62F43" stroke-width="2.5" stroke-linejoin="round"/><rect x="26" y="-25" width="6" height="50" rx="3" fill="#C62F43"/>' +
        '<path d="M40 -12 q8 12 0 24" fill="none" stroke="#FFC629" stroke-width="3" stroke-linecap="round"/></g>' };
    POSES.fish = { eyes: 'happy', mouth: 'open', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(), hat: mBucketHat,
      back: '<g transform="translate(188 100) rotate(-80)"><polygon points="-14,0 -31,-11 -31,11" fill="#1688D9" stroke="#1655FF" stroke-width="2" stroke-linejoin="round"/>' +
        '<ellipse cx="0" cy="0" rx="19" ry="11" fill="#3EB7F7" stroke="#1655FF" stroke-width="2.5"/><ellipse cx="2" cy="4" rx="12" ry="4" fill="#E3F3FE"/>' +
        '<circle cx="10" cy="-3" r="3" fill="#0B2E8A"/><path d="M-2 -10 q4 -8 10 -6" fill="none" stroke="#1655FF" stroke-width="2.5" stroke-linecap="round"/></g>' +
        '<circle cx="168" cy="62" r="3.5" fill="#2FD0FF"/><circle cx="204" cy="72" r="3" fill="#2FD0FF"/><circle cx="174" cy="48" r="2.5" fill="#3EB7F7"/>' };
    POSES.farm = { eyes: 'happy', mouth: 'smile', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(), hat: mStrawHat,
      back: '<path d="M188 108 V82" stroke="#0C8A5E" stroke-width="3.5" stroke-linecap="round"/>' +
        '<ellipse cx="177" cy="84" rx="12" ry="6" transform="rotate(-28 177 84)" fill="#3BD3A6" stroke="#0C8A5E" stroke-width="2"/>' +
        '<ellipse cx="199" cy="76" rx="12" ry="6" transform="rotate(28 199 76)" fill="#3BD3A6" stroke="#0C8A5E" stroke-width="2"/>' +
        '<ellipse cx="188" cy="68" rx="5" ry="9" fill="#3BD3A6" stroke="#0C8A5E" stroke-width="2"/>' +
        '<path d="M175 108 H201 L197 126 H179Z" fill="#C97B3D" stroke="#8A4F1F" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="188" cy="108" rx="13" ry="3.5" fill="#8A4F1F"/>' };
    POSES.robot = { eyes: 'happy', mouth: 'smile', L: mArm('M46 172 Q30 192 38 208') + mHand(38, 208), R: mRaiseR(),
      back: '<g transform="translate(188 92)"><path d="M0 -15 V-25" stroke="#6F8CC9" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-28" r="4" fill="#FFC629" stroke="#E8A800" stroke-width="1.5"/>' +
        '<rect x="-22" y="-6" width="5" height="12" rx="2" fill="#9DB9EC"/><rect x="17" y="-6" width="5" height="12" rx="2" fill="#9DB9EC"/>' +
        '<rect x="-18" y="-15" width="36" height="30" rx="9" fill="#FFFFFF" stroke="#3EB7F7" stroke-width="2.5"/><rect x="-13" y="-10" width="26" height="15" rx="6" fill="#071F63"/>' +
        '<circle cx="-5" cy="-2.5" r="3.2" fill="#2FD0FF"/><circle cx="5" cy="-2.5" r="3.2" fill="#2FD0FF"/><path d="M-5 9 H5" stroke="#9DB9EC" stroke-width="2.5" stroke-linecap="round"/>' +
        '<rect x="-7" y="15" width="14" height="22" rx="4" fill="#BFD3F5" stroke="#6F8CC9" stroke-width="2"/></g>' };

    POSE_LABEL.auto = 'น้อง NICC ถือประแจ แผนกช่างยนต์'; POSE_LABEL.ev = 'น้อง NICC ถือหัวชาร์จ ยานยนต์ไฟฟ้า';
    POSE_LABEL.electric = 'น้อง NICC สวมหมวกนิรภัยถือสายฟ้า แผนกช่างไฟ'; POSE_LABEL.machine = 'น้อง NICC ถือเฟือง แผนกช่างกลโรงงาน';
    POSE_LABEL.build = 'น้อง NICC สวมหมวกนิรภัยถือแบบก่อสร้าง'; POSE_LABEL.it = 'น้อง NICC ถือแล็ปท็อป แผนกเทคโนโลยีสารสนเทศ';
    POSE_LABEL.account = 'น้อง NICC ถือเครื่องคิดเลข แผนกการบัญชี'; POSE_LABEL.hotel = 'น้อง NICC ใส่หมวกพนักงานโรงแรมข้างกระดิ่งบริการ';
    POSE_LABEL.chef = 'น้อง NICC สวมหมวกเชฟถือทัพพีข้างหม้อ'; POSE_LABEL.market = 'น้อง NICC ถือโทรโข่ง แผนกการตลาด';
    POSE_LABEL.fish = 'น้อง NICC ถือปลา แผนกเพาะเลี้ยงสัตว์น้ำ'; POSE_LABEL.farm = 'น้อง NICC สวมหมวกฟางถือต้นกล้า';
    POSE_LABEL.robot = 'น้อง NICC ถือหุ่นยนต์ตัวเล็ก แผนกเมคคาทรอนิกส์';
  })();

  function mascot(pose, size, opts) {
    opts = opts || {};
    var key = POSES[pose] ? pose : 'welcome';
    var P = POSES[key], isHead = key === 'head';
    var vb = isHead ? '28 12 144 142' : '-5 0 210 230';
    var ratio = isHead ? 142 / 144 : 230 / 210;
    var w = size || 160, h = Math.round(w * ratio);
    var a11y = opts.deco ? 'aria-hidden="true"' : 'role="img" aria-label="' + esc(POSE_LABEL[key]) + '"';
    var s = '<svg class="mascot' + (opts.float ? ' mascot-float' : '') + '" viewBox="' + vb + '" width="' + w + '" height="' + h + '" ' + a11y + ' focusable="false" xmlns="http://www.w3.org/2000/svg">';
    if (!isHead) {
      s += '<ellipse cx="100" cy="224" rx="46" ry="5" fill="#0B2E8A" opacity=".12"/>';
      s += '<path d="M62 150h76a14 14 0 0 1 14 14v38a16 16 0 0 1-16 16H64a16 16 0 0 1-16-16v-38a14 14 0 0 1 14-14z" fill="url(#mgBody)" stroke="#BFD3F5" stroke-width="2"/>';
      s += '<rect x="68" y="158" width="64" height="42" rx="14" fill="url(#mgBlue)"/>';
      s += '<circle cx="100" cy="178" r="17" fill="none" stroke="#FFC629" stroke-width="6" stroke-dasharray="4.6 4.3"/>';
      s += '<circle cx="100" cy="178" r="14" fill="#0B2E8A" stroke="#FFC629" stroke-width="2"/>';
      s += '<text x="100" y="181.5" text-anchor="middle" font-family="Noto Sans Thai, sans-serif" font-weight="900" font-size="9.5" fill="#FFFFFF">NICC</text>';
      s += '<circle cx="46" cy="170" r="12" fill="url(#mgBlue)" stroke="#FFC629" stroke-width="3"/><circle cx="154" cy="170" r="12" fill="url(#mgBlue)" stroke="#FFC629" stroke-width="3"/>';
      s += P.back || '';
    }
    // head
    s += '<rect x="40" y="58" width="120" height="90" rx="40" fill="url(#mgBody)" stroke="#BFD3F5" stroke-width="2"/>';
    s += '<rect x="52" y="76" width="96" height="58" rx="26" fill="url(#mgFace)"/>';
    s += '<path d="M66 85 Q100 76 134 85" fill="none" stroke="#FFFFFF" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="38" cy="104" r="13" fill="url(#mgBlue)" stroke="#FFC629" stroke-width="3"/><circle cx="38" cy="104" r="5" fill="#3EB7F7"/>';
    s += '<circle cx="162" cy="104" r="13" fill="url(#mgBlue)" stroke="#FFC629" stroke-width="3"/><circle cx="162" cy="104" r="5" fill="#3EB7F7"/>';
    s += '<path d="M36 117 Q34 141 62 143" fill="none" stroke="#0B2E8A" stroke-width="3" stroke-linecap="round"/><circle cx="64" cy="143" r="4.5" fill="#FFC629"/>';
    s += mEyes(P.eyes) + mMouth(P.mouth);
    // หมวก: pose ที่กำหนด hat ใช้หมวกอาชีพ ไม่งั้นใช้หมวกรับปริญญา
    if (P.hat && !isHead) {
      s += P.hat;
    } else {
      s += '<polygon points="30,42 100,68 170,42 170,47 100,73 30,47" fill="#071F63"/>';
      s += '<path d="M64 50 v16 c0 7 16 10 36 10 s36 -3 36 -10 V50 z" fill="#0B2E8A"/>';
      s += '<polygon points="100,16 170,42 100,68 30,42" fill="url(#mgBlue)" stroke="#071F63" stroke-width="1.5" stroke-linejoin="round"/>';
      s += '<circle cx="100" cy="42" r="8" fill="none" stroke="#FFC629" stroke-width="4" stroke-dasharray="3.1 3.1"/><circle cx="100" cy="42" r="6" fill="#FFC629"/><circle cx="100" cy="42" r="2.3" fill="#0B2E8A"/>';
      s += '<path d="M100 42 L156 49 V68" fill="none" stroke="#FFC629" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M152 66 h8 l2.5 13 h-13z" fill="#FFC629"/>';
    }
    if (!isHead) {
      s += P.L || '';
      s += P.R || '';
      s += P.front || '';
      if (opts.confetti) s += mConfetti();
    }
    return s + '</svg>';
  }

  var QUEST_MAX_ROUNDS = 12;    // จำนวนรอบสูงสุดต่อเกม
  var QUEST_PICK_DELAY = 700;   // ms ค้างให้เห็นการ์ดที่เลือกก่อนไปรอบถัดไป
  var QUEST_THINK_MS = 2600;    // ms หน้าประมวลผล
  var QUEST_ALTS = 3;           // จำนวนสาขารองที่แสดง
  var QUEST_SECOND = 0.6;       // น้ำหนักการ์ดใบที่ 2 (โหมดเลือกหลายใบ)
  var QUEST_AVOID = 0.6;        // น้ำหนักลบของการ์ดที่ตัดทิ้ง
  var QUEST_W_DIRECT = 0.55, QUEST_W_FIT = 0.45;

  var QUEST_THEMES = [
    { key: 'blue',   pose: 'learning' },
    { key: 'sky',    pose: 'assistant' },
    { key: 'gold',   pose: 'career' },
    { key: 'mint',   pose: 'success' },
    { key: 'rose',   pose: 'welcome' },
    { key: 'violet', pose: 'thinking' }
  ];
  var QUEST_LETTERS = ['R', 'I', 'A', 'S', 'E', 'C'];
  var QUEST_TYPES = {
    R: { name: 'ลงมือปฏิบัติ', short: 'นักลงมือ', theme: 'blue', desc: 'ชอบลงมือทำ ใช้เครื่องมือ และเห็นผลงานเป็นชิ้นเป็นอัน' },
    I: { name: 'ค้นคว้า วิเคราะห์', short: 'นักค้นหา', theme: 'violet', desc: 'ชอบสงสัย หาเหตุผล และแก้ปัญหาด้วยข้อมูลและระบบ' },
    A: { name: 'สร้างสรรค์', short: 'นักสร้างสรรค์', theme: 'rose', desc: 'ชอบคิดต่าง ใส่ไอเดียและความสวยงามลงในงาน' },
    S: { name: 'ดูแลผู้คน', short: 'นักดูแล', theme: 'mint', desc: 'ชอบช่วยเหลือ ดูแล และทำงานร่วมกับผู้คน' },
    E: { name: 'นำและโน้มน้าว', short: 'นักขับเคลื่อน', theme: 'gold', desc: 'ชอบเป็นผู้นำ วางแผน และขับเคลื่อนให้งานสำเร็จ' },
    C: { name: 'เป็นระบบ ละเอียด', short: 'นักจัดระบบ', theme: 'sky', desc: 'ชอบความเป็นระเบียบ ละเอียด และทำตามขั้นตอน' }
  };
  /* รหัส Holland (เรียงจากเด่นสุด) ของแต่ละสาขา — จับจากชื่อสาขา/แผนก; ใส่ชื่อคอลัมน์ holland ในชีต Programs เพื่อกำหนดเองได้ */
  var QUEST_HOLLAND = [
    [/บริการยานยนต์/, 'RES'], [/ยานยนต์ไฟฟ้า/, 'RIC'], [/ช่างยนต์|เครื่องกล|จักรกล/, 'RIC'],
    [/กลโรงงาน|การผลิต/, 'RCI'], [/ไฟฟ้า|ช่างไฟ/, 'RIC'], [/ก่อสร้าง/, 'RCE'],
    [/สารสนเทศ|คอมพิวเตอร์/, 'ICR'], [/เมคคาทรอนิกส์|หุ่นยนต์/, 'IRC'], [/บัญชี/, 'CEI'],
    [/โรงแรม/, 'SEC'], [/อาหาร|โภชนาการ/, 'RAE'], [/การตลาด/, 'EAS'],
    [/สัตว์น้ำ|ประมง/, 'RIE'], [/เกษตร/, 'RIE']
  ];
  var QUEST_POSE_RULES = [
    [/ยานยนต์ไฟฟ้า|รถยนต์ไฟฟ้า|รถไฟฟ้า|EV/, 'ev'],
    [/ช่างยนต์|ยานยนต์|เครื่องยนต์|จักรกลหนัก|เครื่องกล|ซ่อมรถ|รถ/, 'auto'],
    [/ไฟฟ้า|ช่างไฟ|วงจร|ไฟดับ/, 'electric'],
    [/กลโรงงาน|เทคนิคการผลิต|กลึง|เชื่อม|เครื่องมือกล|ช่างกล|เครื่องจักร/, 'machine'],
    [/ก่อสร้าง|ช่างปูน|อาคาร|บ้าน/, 'build'],
    [/สารสนเทศ|คอมพิวเตอร์|โปรแกรม|ไอที|เว็บ|ดิจิทัล/, 'it'],
    [/บัญชี|การเงิน|ตัวเลข|เอกสาร/, 'account'],
    [/โรงแรม|ต้อนรับ|ท่องเที่ยว|รีสอร์ท|แขก/, 'hotel'],
    [/อาหาร|โภชนาการ|ทำอาหาร|ครัว|เชฟ|ขนม/, 'chef'],
    [/การตลาด|ขาย|ร้านค้า|ธุรกิจ/, 'market'],
    [/สัตว์น้ำ|ประมง|ปลา|กุ้ง/, 'fish'],
    [/เกษตร|พืช|ฟาร์ม|ธรรมชาติ/, 'farm'],
    [/เมคคาทรอนิกส์|หุ่นยนต์|อัตโนมัติ/, 'robot']
  ];
  var QUEST_CHEERS = [
    'ใบนี้น่าสนใจมาก! น้องนิกจดไว้แล้ว', 'เลือกได้ใจจริงๆ ไปต่อกัน!', 'เริ่มเห็นตัวตนของคุณแล้วนะ', 'ว้าว ตรงกับที่น้องนิกเดาเลย!'
  ];
  var QUEST_CHEERS_AVOID = [
    'โอเค ตัดใบนี้ออก! การรู้ว่าไม่ชอบก็สำคัญ', 'ตัดสินใจได้เด็ดขาดมาก', 'ข้อมูลนี้ช่วยให้ผลแม่นขึ้นเยอะเลย'
  ];
  var QUEST_TIPS = [
    'ผลนี้มาจากความสนใจที่คุณเลือก ยังไม่ได้วัดความสามารถหรือผลการเรียน',
    'ลองเข้าชมโรงฝึกงานหรือกิจกรรมเปิดบ้านของสาขาที่ได้ เพื่อดูของจริงก่อนตัดสินใจ',
    'คุยกับครูแนะแนวหรือรุ่นพี่ที่เรียนสาขานั้น แล้วเทียบกับผลที่ได้'
  ];

  function freshQuest(mode, step, level) {
    return { mode: mode || 'quest', step: step || 'intro', level: level || '', round: 0, picks: [], lock: false, pickTimer: 0, thinkTimer: 0 };
  }
  function questState() { if (!state.quest) state.quest = freshQuest(); return state.quest; }
  function questClearTimers() {
    var s = state.quest;
    if (!s) return;
    clearTimeout(s.pickTimer); clearTimeout(s.thinkTimer);
    s.pickTimer = 0; s.thinkTimer = 0; s.lock = false;
  }
  function qArr(x) { return Array.isArray(x) ? x.map(String) : []; }
  function qPicks(s, qi) { var a = s.picks[qi]; return Array.isArray(a) ? a : []; }
  function questDeck() {
    return (D().careerQuestions || []).filter(function (q) { return q && Array.isArray(q.options) && q.options.length; }).slice(0, QUEST_MAX_ROUNDS);
  }
  function qAvoid(q) { return q.mode === 'avoid'; }
  function qNeed(q) {
    var n = Math.floor(Number(q.pick)) || 1;
    return Math.max(1, Math.min(n, 3, Math.max(1, q.options.length - 1)));
  }
  function qFactor(q, order) { return qAvoid(q) ? -QUEST_AVOID : (order === 0 ? 1 : QUEST_SECOND); }
  function qWeight(o) { return Number(o.weight) > 0 ? Number(o.weight) : 1; }
  function qLvl(p) { var t = String((p && p.level) || ''); return /ปวช/.test(t) ? 'ปวช.' : (/ปวส/.test(t) ? 'ปวส.' : ''); }
  function qLevels() {
    var seen = {}, out = [];
    (D().programs || []).forEach(function (p) { var l = qLvl(p); if (l && !seen[l]) { seen[l] = 1; out.push(l); } });
    return out;
  }
  function qDeptName(p) { var d = deptById(p && p.department_id); return d ? d.name : ''; }

  function themeIndex(key) {
    for (var i = 0; i < QUEST_THEMES.length; i++) if (QUEST_THEMES[i].key === key) return i;
    return -1;
  }
  function qZero() { return { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }; }
  function qCode(p) {
    if (!p) return '';
    var c = String(p.holland || '').toUpperCase().replace(/[^RIASEC]/g, '');
    if (c) return c.slice(0, 3);
    var text = String(p.name || '') + ' ' + qDeptName(p);
    for (var i = 0; i < QUEST_HOLLAND.length; i++) if (QUEST_HOLLAND[i][0].test(text)) return QUEST_HOLLAND[i][1];
    return '';
  }
  function qCodeVec(code) {
    var v = qZero(), w = [3, 2, 1];
    code.split('').forEach(function (ch, i) { if (v[ch] !== undefined) v[ch] = w[i]; });
    return v;
  }
  function qCos(a, b) {
    var d = 0, na = 0, nb = 0;
    QUEST_LETTERS.forEach(function (L) { d += a[L] * b[L]; na += a[L] * a[L]; nb += b[L] * b[L]; });
    return (na && nb) ? d / Math.sqrt(na * nb) : 0;
  }
  function qHits(o) {
    var hit = {}, progs = D().programs || [];
    qArr(o.programs).forEach(function (id) { var p = programById(id); if (p) hit[p.id] = 1; });
    qArr(o.departments).forEach(function (did) { progs.forEach(function (p) { if (String(p.department_id) === did) hit[p.id] = 1; }); });
    return Object.keys(hit);
  }
  /* แปลงสาขาที่การ์ดชี้ไป ให้เป็นสาขาในระดับที่ผู้เล่นเลือก (เช่น ช่างยนต์ ปวช. → เทคนิคเครื่องกล ปวส. ของแผนกเดียวกัน) */
  function qTargets(o, level) {
    var progs = D().programs || [], out = {};
    qHits(o).forEach(function (id) {
      var p = programById(id);
      if (!p) return;
      var lv = qLvl(p);
      if (!level || !lv || lv === level) { out[p.id] = 1; return; }
      var same = progs.filter(function (x) { return x.department_id === p.department_id && qLvl(x) === level; });
      var named = same.filter(function (x) { return x.name === p.name; });
      (named.length ? named : same).forEach(function (x) { out[x.id] = 1; });
    });
    return Object.keys(out);
  }
  /* เวกเตอร์ความสนใจของการ์ด: ใช้ riasec ในการ์ด ถ้าไม่มีให้เฉลี่ยจากรหัส Holland ของสาขาที่การ์ดชี้ไป */
  function qOptVec(o) {
    var v = qZero(), tags = o && o.riasec, any = false;
    if (tags && typeof tags === 'object') {
      QUEST_LETTERS.forEach(function (L) { var n = Number(tags[L]); if (n > 0) { v[L] = Math.min(n, 3); any = true; } });
    }
    if (any) return v;
    var cnt = 0;
    qHits(o).forEach(function (id) {
      var c = qCode(programById(id));
      if (!c) return;
      var cv = qCodeVec(c);
      QUEST_LETTERS.forEach(function (L) { v[L] += cv[L]; });
      cnt++;
    });
    if (cnt) QUEST_LETTERS.forEach(function (L) { v[L] = v[L] / cnt; });
    return v;
  }
  function questProfile() {
    var deck = questDeck(), s = questState(), vec = qZero();
    deck.forEach(function (q, qi) {
      qPicks(s, qi).forEach(function (idx, order) {
        var o = q.options[idx];
        if (!o) return;
        var f = qFactor(q, order), ov = qOptVec(o);
        if (f < 0) f = f * 0.5;
        QUEST_LETTERS.forEach(function (L) { vec[L] += f * ov[L]; });
      });
    });
    QUEST_LETTERS.forEach(function (L) { if (vec[L] < 0) vec[L] = 0; });
    var order = QUEST_LETTERS.slice().sort(function (a, b) { return vec[b] - vec[a] || QUEST_LETTERS.indexOf(a) - QUEST_LETTERS.indexOf(b); });
    var sum = 0;
    QUEST_LETTERS.forEach(function (L) { sum += vec[L]; });
    return { vec: vec, order: order, max: vec[order[0]] || 0, sum: sum, top: order.filter(function (L) { return vec[L] > 0; }).slice(0, 3) };
  }

  /* ---------- คำนวณผล ---------- */
  function questScore() {
    var deck = questDeck(), s = questState(), level = s.level, progs = D().programs || [];
    var direct = {}, rounds = {}, why = {}, dumped = {}, ideal = 0, answered = 0;
    deck.forEach(function (q, qi) {
      var picks = qPicks(s, qi);
      if (picks.length) answered++;
      if (!qAvoid(q)) {
        var mw = 0, i;
        q.options.forEach(function (o) { mw = Math.max(mw, qWeight(o)); });
        for (i = 0; i < qNeed(q); i++) ideal += mw * qFactor(q, i);
      }
      picks.forEach(function (idx, order) {
        var o = q.options[idx];
        if (!o) return;
        var f = qFactor(q, order), w = qWeight(o), label = o.title || o.label;
        qTargets(o, level).forEach(function (id) {
          direct[id] = (direct[id] || 0) + f * w;
          if (f > 0) { rounds[id] = (rounds[id] || 0) + 1; (why[id] = why[id] || []).push(label); }
          else { (dumped[id] = dumped[id] || []).push(label); }
        });
      });
    });
    var profile = questProfile(), ids = Object.keys(direct).filter(function (id) { return direct[id] > 0; });
    if (!ids.length) {   // ข้อมูลการ์ดไม่ได้ผูกสาขา → ใช้ความสอดคล้อง RIASEC อย่างเดียว
      ids = progs.filter(function (p) { var l = qLvl(p); return qCode(p) && (!level || !l || l === level); }).map(function (p) { return p.id; });
    }
    var ranked = ids.map(function (id) {
      var p = programById(id), code = qCode(p);
      var fit = (profile.sum && code) ? qCos(profile.vec, qCodeVec(code)) : 0;
      var dir = ideal ? Math.max(0, Math.min(1, (direct[id] || 0) / (0.7 * ideal))) : 0;
      var pct = Math.min(98, Math.round(100 * (QUEST_W_DIRECT * dir + QUEST_W_FIT * fit)));
      return { p: p, pct: pct, direct: direct[id] || 0, fit: fit, code: code, rounds: rounds[id] || 0, why: uniq(why[id] || []), dumped: uniq(dumped[id] || []) };
    }).filter(function (r) { return r.p; }).sort(function (a, b) {
      return b.pct - a.pct || b.direct - a.direct || String(a.p.name).localeCompare(String(b.p.name));
    });
    return { ranked: ranked, profile: profile, answered: answered, total: deck.length, level: level };
  }

  /* ---------- ธีม / ท่าทางของการ์ด ---------- */
  function questOptTheme(o, idx) {   // คืน [ดัชนีธีม, ล็อกสีหรือไม่]
    var k = themeIndex(String((o && o.theme) || '').toLowerCase());
    if (k >= 0) return [k, true];
    var v = qOptVec(o), best = '', max = 0;
    QUEST_LETTERS.forEach(function (L) { if (v[L] > max) { max = v[L]; best = L; } });
    if (o && o.riasec && best) return [themeIndex(QUEST_TYPES[best].theme), true];
    var text = String((o && o.title) || '') + ' ' + String((o && o.label) || '');
    var i, rules = [[/ไฟฟ้า|อิเล็ก|วงจร/, 'gold'], [/คอมพิวเตอร์|โปรแกรม|ดิจิทัล|ไอที|เทคโนโลยี/, 'sky'], [/บัญชี|ตัวเลข|เอกสาร|ธุรกิจ|ขาย/, 'mint'], [/ซ่อม|เครื่องยนต์|เครื่องจักร|ช่างกล|เชื่อม/, 'blue'], [/ออกแบบ|ศิลป|สร้างสรรค์|อาหาร|โรงแรม/, 'rose'], [/วิทยาศาสตร์|วิเคราะห์|ทดลอง/, 'violet']];
    for (i = 0; i < rules.length; i++) if (rules[i][0].test(text)) return [themeIndex(rules[i][1]), false];
    return [idx % QUEST_THEMES.length, false];
  }
  function questRoundThemes(q) {   // การ์ดที่สีไม่ล็อก จะเลี่ยงสีซ้ำกันในรอบเดียวกัน
    var used = {}, L = QUEST_THEMES.length, info = q.options.map(function (o, i) { return questOptTheme(o, i); });
    info.forEach(function (x) { if (x[1]) used[x[0]] = 1; });
    return info.map(function (x) {
      var t = x[0], n = 0;
      if (!x[1]) { while (used[t] && n < L) { t = (t + 1) % L; n++; } used[t] = 1; }
      return t;
    });
  }
  function questPoseFor(text) {
    for (var i = 0; i < QUEST_POSE_RULES.length; i++) if (QUEST_POSE_RULES[i][0].test(text)) return QUEST_POSE_RULES[i][1];
    return '';
  }
  function questProgPose(p) { return questPoseFor(String((p && p.name) || '') + ' ' + qDeptName(p)); }
  function questCardPose(o, t) {
    if (o.pose && POSES[o.pose]) return o.pose;
    var k = questPoseFor(String(o.title || '') + ' ' + String(o.label || ''));
    if (k) return k;
    var cnt = {}, best = '', n = 0, tot = 0;
    qHits(o).forEach(function (id) {
      var kk = questProgPose(programById(id));
      if (!kk) return;
      cnt[kk] = (cnt[kk] || 0) + 1; tot++;
      if (cnt[kk] > n) { n = cnt[kk]; best = kk; }
    });
    return (best && n * 2 >= tot) ? best : QUEST_THEMES[t].pose;
  }
  function questLinked(o) {
    var names = [];
    qArr(o.programs).forEach(function (id) { var p = programById(id); if (p && p.name) names.push(p.name + (p.level ? ' (' + p.level + ')' : '')); });
    qArr(o.departments).forEach(function (id) { var d = deptById(id); if (d && d.name) names.push(d.name); });
    names = uniq(names).slice(0, 2);
    return names.length ? 'แนวทาง: ' + names.join(' • ') : '';
  }
  function questStages(deck) {
    var names = [], idx = [];
    deck.forEach(function (q) {
      var nm = q.stage || '';
      if (!names.length || names[names.length - 1] !== nm) names.push(nm);
      idx.push(names.length - 1);
    });
    return { names: names, idx: idx };
  }

  /* ---------- Render ---------- */
  function questSwitchBar(toQuest) {
    return '<div class="quest-switch">' + (toQuest
      ? '<button type="button" class="btn btn-accent btn-sm" data-action="quest-mode">' + icon('chat', 'sm') + 'สลับไปเล่นโหมดจั่วการ์ด</button>'
      : '') + '</div>';
  }
  function questBadgeHtml(q, rank) {
    if (qAvoid(q)) return icon('close', 'md');
    return qNeed(q) > 1 ? '<b class="qc-rank">' + (rank + 1) + '</b>' : icon('check', 'md');
  }
  function questMeterHtml() {
    var pf = questProfile();
    return QUEST_LETTERS.map(function (L) {
      var T = QUEST_TYPES[L], pct = pf.max ? Math.round(pf.vec[L] / pf.max * 100) : 0;
      return '<span class="qm t-' + T.theme + (pf.top[0] === L && pf.max ? ' is-top' : '') + '"><b>' + L + '</b><span class="qm-name">' + esc(T.short.replace('นัก', '')) + '</span><i style="--v:' + pct + '%"></i></span>';
    }).join('');
  }
  function questIntroHtml(n, deck) {
    var st = questStages(deck), levels = qLevels(), mins = Math.max(2, Math.round(n * 0.4)), btns;
    if (levels.length > 1) {
      btns = '<button type="button" class="btn btn-accent btn-lg" data-action="quest-start" data-level="ปวช.">' + icon('forward', 'sm') + 'เริ่มเลย: กำลังจบ ม.3 (ปวช.)</button>' +
        '<button type="button" class="btn btn-accent btn-lg" data-action="quest-start" data-level="ปวส.">' + icon('forward', 'sm') + 'เริ่มเลย: จบ ม.6 / ปวช. (ปวส.)</button>';
    } else {
      btns = '<button type="button" class="btn btn-accent btn-lg" data-action="quest-start" data-level="' + esc(levels[0] || '') + '">' + icon('forward', 'sm') + 'เริ่มจั่วการ์ด</button>';
    }
    return '<section class="quest quest-intro" aria-labelledby="qh">' +
      '<div class="qi-art"><div class="qi-deck" aria-hidden="true"><i class="t-sky"></i><i class="t-gold"></i><i class="t-blue"></i></div>' + mascot('career', 170, { float: true, deco: true }) + '</div>' +
      '<div class="qi-text"><span class="qbadge">NICC Card Quest</span>' +
      '<h2 id="qh" tabindex="-1">จั่วการ์ด ค้นหาสาขาที่ใช่</h2>' +
      '<p>ผจญภัย ' + st.names.length + ' ด่าน รวม ' + n + ' รอบ ใช้เวลาประมาณ ' + mins + ' นาที น้องนิกจะวิเคราะห์ความสนใจของคุณตามหลัก Holland (RIASEC) แล้วจับคู่กับสาขาของวิทยาลัย</p>' +
      '<ul class="qi-points"><li>เลือกการ์ดที่ใช่</li><li>ตัดการ์ดที่ไม่ใช่</li><li>ลองสถานการณ์จริง</li></ul>' +
      '<div class="btn-row">' + btns + '<button type="button" class="btn btn-ghost" data-action="quest-classic">ตอบแบบคำถามปกติ</button></div></div></section>';
  }
  function questCardHtml(q, o, i, t, rank) {
    var T = QUEST_THEMES[t], picked = rank >= 0, title = o.title || o.label || ('การ์ดใบที่ ' + (i + 1));
    var desc = o.desc || o.description || ((o.title && o.label && o.title !== o.label) ? o.label : questLinked(o));
    var img = safeUrl(o.image_url || o.image);
    return '<button type="button" class="qcard t-' + T.key + (picked ? ' is-picked' : '') + '" role="checkbox" aria-checked="' + (picked ? 'true' : 'false') + '" data-action="quest-pick" data-idx="' + i + '" style="--i:' + i + '">' +
      '<span class="qc-frame">' +
      '<span class="qc-art">' + mascot(questCardPose(o, t), 104, { deco: true }) +
      (img ? '<img src="' + esc(img) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '') +
      '<span class="qc-tag">NICC</span></span>' +
      '<span class="qc-body"><span class="qc-title">' + esc(title) + '</span>' + (desc ? '<span class="qc-desc">' + esc(desc) + '</span>' : '') + '</span>' +
      '<span class="qc-check" aria-hidden="true">' + (picked ? questBadgeHtml(q, rank) : '') + '</span></span></button>';
  }
  function questHintText(q) {
    var n = qNeed(q);
    if (qAvoid(q)) return 'ตัดทิ้ง ' + n + ' ใบที่ “ไม่ใช่” คุณที่สุด';
    return n > 1 ? 'เลือก ' + n + ' ใบที่ใช่ที่สุด — ใบแรกคือใบโปรด' : 'แตะการ์ดที่ใช่ตัวคุณที่สุด 1 ใบ';
  }
  function questPickHtml(deck) {
    var s = questState(), n = deck.length, q = deck[s.round], cur = qPicks(s, s.round), need = qNeed(q);
    var pct = Math.round(((s.round + (cur.length >= need ? 1 : 0)) / n) * 100), themes = questRoundThemes(q), st = questStages(deck);
    var stageNo = st.idx[s.round], stageName = st.names[stageNo], pips = '', i;
    for (i = 0; i < n; i++) pips += '<i class="' + (i < s.round ? 'done' : (i === s.round ? 'now' : '')) + '"></i>';
    var chip = (st.names.length > 1 || stageName)
      ? '<span class="q-stage' + (qAvoid(q) ? ' is-avoid' : '') + '">ด่านที่ ' + (stageNo + 1) + '/' + st.names.length + (stageName ? ' • ' + esc(stageName) : '') + '</span>' : '';
    return '<section class="quest quest-pick" aria-labelledby="qh">' +
      '<div class="q-top">' + chip + '<b class="q-round">รอบที่ ' + (s.round + 1) + ' จาก ' + n + '</b><span class="q-pips" aria-hidden="true">' + pips + '</span>' + sampleBadge(q) + '</div>' +
      '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
      '<div class="q-meter" id="qmeter" aria-label="โปรไฟล์ความสนใจของคุณ ณ ตอนนี้">' + questMeterHtml() + '</div>' +
      '<h2 id="qh" tabindex="-1">' + esc(q.question) + '</h2>' +
      '<div class="q-coach"><span class="qco-face">' + mascot('head', 44, { deco: true }) + '</span><p class="qco-say" id="qsay">' + esc(questHintText(q)) + '</p></div>' +
      '<div class="qgrid' + (qAvoid(q) ? ' is-avoid' : '') + (cur.length ? ' has-pick' : '') + (cur.length >= need ? ' is-done' : '') + '" id="qgrid" role="group" aria-labelledby="qh">' +
      q.options.map(function (o, idx) { return questCardHtml(q, o, idx, themes[idx], cur.indexOf(idx)); }).join('') + '</div>' +
      '<div class="q-foot">' +
      (s.round > 0 ? '<button type="button" class="btn btn-ghost" data-action="quest-prev">' + icon('back', 'sm') + 'ย้อนกลับ</button>' : '<span></span>') +
      '<button type="button" class="btn btn-quiet q-reset" data-action="quest-restart">เริ่มใหม่</button></div></section>';
  }
  function questThinkHtml(n) {
    return '<section class="quest quest-think" role="status" aria-live="polite">' + mascot('thinking', 150, { float: true, deco: true }) +
      '<h2>น้องนิกกำลังวิเคราะห์ให้คุณ…</h2>' +
      '<ul class="qsteps"><li style="--d:0s">รวมคะแนนจากการ์ดทั้ง ' + n + ' รอบ</li><li style="--d:.8s">เทียบกับรหัสความสนใจ (RIASEC) ของแต่ละสาขา</li><li style="--d:1.6s">จัดอันดับและเตรียมการ์ดผลลัพธ์</li></ul>' +
      '<span class="qdots" aria-hidden="true"><i></i><i></i><i></i></span></section>';
  }
  function questBandText(pct) { return pct >= 80 ? 'ตรงมาก' : pct >= 65 ? 'ตรง' : pct >= 50 ? 'พอไปได้' : 'ลองพิจารณา'; }
  function questConfidence(r) {
    var a = r.ranked[0], b = r.ranked[1];
    if (!b) return { k: 'high', t: 'ผลชี้ไปที่สาขานี้ค่อนข้างชัดเจน' };
    var gap = a.pct - b.pct;
    if (gap >= 8) return { k: 'high', t: 'ผลชี้ไปที่สาขานี้ค่อนข้างชัดเจน (นำสาขารองอยู่ ' + gap + ' คะแนน)' };
    if (gap >= 3) return { k: 'mid', t: 'สาขานี้นำอยู่เล็กน้อย ควรดู “' + b.p.name + '” ประกอบด้วย' };
    return { k: 'low', t: 'สาขานี้กับ “' + b.p.name + '” คะแนนสูสีกันมาก แนะนำให้ลองเรียนรู้ทั้งสองสาขา (เข้าชมหรือลองทำจริง) ก่อนตัดสินใจ' };
  }
  function questPersonaHtml(r) {
    var pf = r.profile, top = pf.top;
    if (!top.length) return '';
    var title = QUEST_TYPES[top[0]].short + (top[1] ? ' × ' + QUEST_TYPES[top[1]].short : '');
    var clear = pf.sum && (pf.vec[top[0]] / pf.sum >= 0.3);
    var bars = pf.order.map(function (L) {
      var T = QUEST_TYPES[L], w = pf.max ? Math.round(pf.vec[L] / pf.max * 100) : 0;
      return '<div class="qbar t-' + T.theme + '"><span class="qb-l"><b>' + L + '</b> ' + esc(T.name) + '</span><span class="qb-track"><i style="width:' + w + '%"></i></span><span class="qb-v">' + w + '</span></div>';
    }).join('');
    return '<article class="qpersona"><div class="qp-art">' + mascot('assistant', 120, { float: true, deco: true }) + '</div>' +
      '<div class="qp-body"><span class="qbadge">ไทป์ความสนใจของคุณ</span><h3>' + esc(title) + '</h3>' +
      '<div class="qp-code" aria-label="รหัสความสนใจ">' + top.join(' · ') + '</div>' +
      '<p>' + esc(QUEST_TYPES[top[0]].desc) + (top[1] ? ' และ' + esc(QUEST_TYPES[top[1]].desc.replace(/^ชอบ/, 'ชอบ')) : '') + '</p>' +
      '<p class="qp-note">โปรไฟล์ของคุณ' + (clear ? 'ค่อนข้างชัดเจน' : 'หลากหลาย ผสมผสานหลายด้าน') + '</p>' +
      '<div class="qbars" role="img" aria-label="คะแนนความสนใจ 6 ด้าน">' + bars + '</div></div></article>';
  }
  function questResultHtml() {
    var r = questScore(), deck = questDeck();
    if (!r.ranked.length) {
      return '<section class="quest quest-result" aria-labelledby="qh"><div class="q-empty">' + mascot('empty', 120, { deco: true }) +
        '<h2 id="qh" tabindex="-1">ยังไม่พบสาขาที่ผูกกับการ์ดที่เลือก</h2><p>ข้อมูลการจับคู่อาจยังไม่ครบ ลองเล่นอีกครั้ง ดูหลักสูตรทั้งหมด หรือสอบถามน้องนิกได้เลย</p>' +
        '<div class="btn-row" style="justify-content:center">' +
        '<button type="button" class="btn btn-accent" data-action="quest-replay">' + icon('back', 'sm') + 'เล่นใหม่</button>' +
        navBtn('programs', 'ดูหลักสูตรทั้งหมด', 'btn-ghost', 'programs') + '</div></div></section>';
    }
    var top = r.ranked[0], p = top.p, dept = deptById(p.department_id), pose = questProgPose(p) || 'success';
    var T = QUEST_THEMES[0], dIdx = (D().departments || []).indexOf(dept);
    T = QUEST_THEMES[dIdx >= 0 ? dIdx % QUEST_THEMES.length : 0];
    var img = safeUrl(dept && dept.image_url), conf = questConfidence(r);
    var ask = 'อยากรู้เรื่องสาขา ' + p.name + (p.level ? ' (' + p.level + ')' : '') + ' เรียนอะไรบ้าง จบแล้วทำงานอะไรได้ และสมัครอย่างไร';
    var userTop = r.profile.top, match = (top.code || '').split('').filter(function (L) { return userTop.indexOf(L) >= 0; });
    var reasons = [];
    if (match.length) reasons.push('รหัสความสนใจของสาขา (' + top.code.split('').join('·') + ') ตรงกับไทป์ของคุณด้าน ' + match.map(function (L) { return QUEST_TYPES[L].name; }).join(' และ '));
    if (top.rounds) reasons.push('มีการ์ดที่คุณเลือกชี้มาสาขานี้ ' + top.rounds + ' ใบ เช่น “' + top.why.slice(0, 3).map(esc).join('” “') + '”');
    var warn = top.dumped.length ? '<div class="q-warn">' + icon('warning', 'sm') + '<span><b>ข้อควรคิด:</b> คุณตัดการ์ด “' + top.dumped.slice(0, 2).map(esc).join('” “') + '” ซึ่งเกี่ยวข้องกับสาขานี้ ลองทบทวนก่อนตัดสินใจ</span></div>' : '';
    var hero = '<article class="qhero t-' + T.key + '"><div class="qh-frame">' +
      '<div class="qh-art">' + mascot(pose, 150, { deco: true, confetti: true }) + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '') + '<span class="qc-tag">อันดับ 1</span></div>' +
      '<div class="qh-body"><span class="qbadge qbadge-gold">สาขาที่แนะนำสำหรับคุณ</span>' +
      '<div class="meta-row">' + (dept ? '<span class="badge">' + esc(dept.name) + '</span>' : '') + (p.level ? '<span class="badge badge-muted">' + esc(p.level) + '</span>' : '') + sampleBadge(p) + '</div>' +
      '<div class="qh-title"><h2 id="qh" tabindex="-1">' + esc(p.name) + '</h2>' +
      '<div class="qring" style="--p:' + top.pct + '" role="img" aria-label="ความสอดคล้อง ' + top.pct + ' เปอร์เซ็นต์"><b>' + top.pct + '%</b><small>' + questBandText(top.pct) + '</small></div></div>' +
      (p.description ? '<p class="qh-desc">' + esc(p.description) + '</p>' : '') +
      '<div class="reason"><b>ทำไมจึงแนะนำ:</b><ul>' + reasons.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<div class="q-conf is-' + conf.k + '">' + icon(conf.k === 'low' ? 'warning' : 'success', 'sm') + '<span>' + esc(conf.t) + '</span></div>' + warn +
      '<div class="btn-row">' +
      '<button type="button" class="btn btn-primary" data-action="program" data-id="' + esc(p.id) + '">' + icon('programs', 'sm') + 'ดูหลักสูตร</button>' +
      '<button type="button" class="btn btn-accent" data-action="ask-about" data-text="' + esc(ask) + '">' + icon('chat', 'sm') + 'ถามน้องนิกเรื่องสาขานี้</button>' +
      '<button type="button" class="btn btn-ghost" data-action="quest-replay">' + icon('back', 'sm') + 'เล่นใหม่</button></div></div></div></article>';
    var rest = r.ranked.slice(1, 1 + QUEST_ALTS), alts = '';
    if (rest.length) {
      alts = '<h3 class="q-sub">สาขารองที่น่าสนใจ</h3><div class="qminis">' + rest.map(function (x) {
        var d = deptById(x.p.department_id), di = (D().departments || []).indexOf(d), t = QUEST_THEMES[di >= 0 ? di % QUEST_THEMES.length : 0];
        return '<article class="qmini t-' + t.key + '"><span class="qm-ico">' + mascot(questProgPose(x.p) || 'welcome', 64, { deco: true }) + '</span><div class="qm-body">' +
          '<div class="meta-row">' + (d ? '<span class="badge">' + esc(d.name) + '</span>' : '') + (x.p.level ? '<span class="badge badge-muted">' + esc(x.p.level) + '</span>' : '') + '</div><h4>' + esc(x.p.name) + '</h4>' +
          '<div class="qm-pct"><span class="qb-track"><i style="width:' + x.pct + '%"></i></span><b>' + x.pct + '%</b></div></div>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="program" data-id="' + esc(x.p.id) + '">ดูหลักสูตร' + icon('forward', 'sm') + '</button></article>';
      }).join('') + '</div>';
    }
    var tips = '<div class="q-tips"><h3>ก่อนตัดสินใจ</h3><ol>' + QUEST_TIPS.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>';
    return '<section class="quest quest-result" aria-labelledby="qh">' + questPersonaHtml(r) + hero + alts + tips +
      '<p class="q-note">ตอบ ' + r.answered + ' จาก ' + r.total + ' รอบ' + (r.level ? ' • ระดับ ' + esc(r.level) : '') + ' • ผลเป็นข้อเสนอแนะเบื้องต้นจากความสนใจ ไม่ใช่การประเมินความสามารถ</p></section>';
  }

  /* ---------- ตัวควบคุมหลัก (แทนชื่อเดิม renderCareerBody; ของเดิมคือ renderCareerClassic) ---------- */
  function renderCareerBody() {
    var box = $('#career-body');
    if (!box) return;
    var s = questState(), deck = questDeck();
    if (s.mode !== 'quest' || !deck.length) {
      renderCareerClassic();
      if (deck.length) box.insertAdjacentHTML('afterbegin', questSwitchBar(true));
      return;
    }
    if (s.round >= deck.length || s.round < 0) { s.round = 0; s.picks = []; }
    if (s.step === 'processing' && !s.thinkTimer) questThink();
    if (s.step === 'result' && !s.picks.length) s.step = 'intro';
    box.innerHTML = s.step === 'pick' ? questPickHtml(deck)
      : s.step === 'processing' ? questThinkHtml(deck.length)
      : s.step === 'result' ? questResultHtml()
      : questIntroHtml(deck.length, deck);
  }
  function questFocus(scrollTop) {
    var h = $('#qh'), box = $('#career-body');
    try { if (h) h.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    if (scrollTop && box) {
      var top = box.getBoundingClientRect().top;
      if (top < 0) { try { window.scrollTo(0, window.pageYOffset + top - 80); } catch (e) { /* ignore */ } }
    }
  }
  function questShow(scrollTop) {
    if (state.page !== 'career') return;
    renderCareerBody();
    questFocus(scrollTop);
  }
  function questThink() {
    var s = questState();
    clearTimeout(s.thinkTimer);
    s.thinkTimer = setTimeout(function () {
      if (state.quest !== s) return;
      s.thinkTimer = 0;
      if (s.step === 'processing') { s.step = 'result'; questShow(true); }
    }, QUEST_THINK_MS);
  }
  function questStart(level) {
    questClearTimers();
    state.quest = freshQuest('quest', 'pick', level);
    questShow(true);
  }
  /* อัปเดตการ์ด/มิเตอร์/คำพูดน้องนิกทันทีที่แตะ โดยไม่วาดหน้าใหม่ (ลื่นบน iPad) */
  function questPaint(q, cur, cheer) {
    var grid = $('#qgrid'), need = qNeed(q);
    if (grid) {
      grid.classList.toggle('has-pick', cur.length > 0);
      grid.classList.toggle('is-done', cur.length >= need);
      $$('.qcard', grid).forEach(function (c, i) {
        var rank = cur.indexOf(i), on = rank >= 0, chk = c.querySelector('.qc-check');
        c.classList.toggle('is-picked', on);
        c.setAttribute('aria-checked', on ? 'true' : 'false');
        if (chk) chk.innerHTML = on ? questBadgeHtml(q, rank) : '';
      });
    }
    var m = $('#qmeter'); if (m) m.innerHTML = questMeterHtml();
    var say = $('#qsay');
    if (say) say.textContent = cheer ? cheer : (cur.length ? 'เลือกแล้ว ' + cur.length + ' จาก ' + need + ' ใบ' : questHintText(q));
  }
  function questPick(idx) {
    var s = questState(), q = questDeck()[s.round];
    if (s.step !== 'pick' || s.lock || !q || !q.options[idx]) return;
    var need = qNeed(q), cur = s.picks[s.round] = qPicks(s, s.round), pos = cur.indexOf(idx), cheer = '';
    if (pos >= 0) { cur.splice(pos, 1); }
    else {
      if (cur.length >= need) cur.shift();
      cur.push(idx);
      var pool = qAvoid(q) ? QUEST_CHEERS_AVOID : QUEST_CHEERS;
      cheer = cur.length >= need ? pool[(s.round + idx) % pool.length] : '';
    }
    s.picks.length = s.round + 1;
    questPaint(q, cur, cheer);
    clearTimeout(s.pickTimer);
    if (cur.length >= need) {
      s.lock = true;
      s.pickTimer = setTimeout(function () {
        if (state.quest !== s) return;
        s.pickTimer = 0; s.lock = false;
        if (s.round + 1 >= questDeck().length) { s.step = 'processing'; questThink(); } else { s.round++; }
        questShow(true);
      }, QUEST_PICK_DELAY);
    }
  }
  function questPrev() {
    var s = questState();
    if (s.step !== 'pick' || s.round <= 0) return;
    clearTimeout(s.pickTimer); s.pickTimer = 0; s.lock = false;
    s.round--;
    s.picks.length = s.round + 1;
    questShow(false);
  }
  function questRestart(step) {
    var lv = (step === 'pick' && state.quest) ? state.quest.level : '';
    questClearTimers();
    state.quest = freshQuest('quest', step || 'intro', lv);
    questShow(true);
  }

/* ---------- ตัวควบคุมเกม (ดัดแปลงเฉพาะการเลื่อนหน้าให้เข้ากับแผงบนจอหุ่น) ---------- */
function questFocus(scrollTop) { var h = $('#qh'); try { if (h) h.focus({ preventScroll: true }); } catch (e) {} if (scrollTop) PB.scrollTop = 0; }
function openCareer() { questClearTimers(); state.quest = freshQuest(); state.page = 'career'; PB.innerHTML = '<div id="career-body" class="qroot"></div>'; renderCareerBody(); }
function questAct(el) {
  const a = el.getAttribute('data-action');
  if (a === 'quest-start') questStart(el.getAttribute('data-level') || '');
  else if (a === 'quest-pick') questPick(Number(el.getAttribute('data-idx')));
  else if (a === 'quest-prev') questPrev();
  else if (a === 'quest-restart') questRestart('intro');
  else if (a === 'quest-replay') questRestart('pick');
  else if (a === 'quest-classic') { questClearTimers(); questState().mode = 'classic'; renderCareerBody(); }
  else if (a === 'quest-mode') { questClearTimers(); state.quest = freshQuest('quest', 'intro'); renderCareerBody(); }
  else if (a === 'program') { pKind = 'programs'; $('#pT').textContent = TITLES.programs; state.page = ''; questClearTimers(); document.querySelectorAll('.dock [data-p]').forEach(b => b.classList.toggle('act', b.dataset.p === 'programs')); V.programs(null, el.getAttribute('data-id')); }
  else if (a === 'ask-about') ask(el.getAttribute('data-text') || '');
}

/* ===== แผงเนื้อหาจริงจาก Google Sheets (หลักสูตร / สมัครเรียน / แนะแนว / ข่าว / ติดต่อ) ===== */
let DATA = null, dataP = null, pKind = '';
function loadData() {
  if (!dataP) dataP = post('getBootstrap', []).then(r => { if (!r || !r.ok) throw 0; DATA = r.data || {}; return DATA; }).catch(e => { dataP = null; throw e; });
  return dataP;
}
loadData().catch(() => {});
const fmtD = x => { const d = new Date(x); return isNaN(d) ? esc(x || '') : d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }); };
const split = s => String(s || '').split(/[,\n;、]+/).map(x => x.trim()).filter(Boolean);
const TITLES = { programs: 'หลักสูตร', admission: 'สมัครเรียน', career: 'แนะแนวอาชีพ', news: 'ข่าวสาร', contact: 'ติดต่อเรา', history: 'ประวัติการคุย' };
const askBtn = (q, label) => '<button class="btn" data-ask="' + esc(q) + '">' + esc(label || 'ให้น้องช่วยอธิบาย') + '</button>';
const P = $('#panel'), PB = $('#pB');

function closePanel() { if (P.hidden || NAV.active) return; try { questClearTimers(); } catch (e) {} state.page = ''; P.hidden = true; document.body.classList.remove('pan'); pKind = ''; document.querySelectorAll('.dock .act').forEach(b => b.classList.remove('act')); }
function openPanel(kind) {
  if (navLocked()) return;
  touch(); stopSay(); bnw.hidden = true; bu.hidden = true; try { questClearTimers(); } catch (e) {} state.page = ''; pKind = kind;
  document.querySelectorAll('.dock [data-p]').forEach(b => b.classList.toggle('act', b.dataset.p === kind));
  $('#pT').textContent = TITLES[kind];
  if (!$('#pN').firstChild) { const c = nick.cloneNode(true); c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); c.setAttribute('class', 'pn'); $('#pN').appendChild(c); }
  P.hidden = false; document.body.classList.add('pan'); emo('happy');
  PB.innerHTML = '<div class="empty">กำลังโหลดข้อมูล…</div>';
  if (kind === 'history') { V.history(); return; }
  loadData().then(() => V[kind](), () => { PB.innerHTML = '<div class="empty">ตอนนี้ยังเชื่อมต่อข้อมูลไม่ได้ครับ<br><button class="btn" data-retry="1">ลองอีกครั้ง</button></div>'; });
}
const V = {
  programs(dep, id) {
    const ps = DATA.programs || [], ds = DATA.departments || [];
    if (id) {
      const p = ps.find(x => x.id === id); if (!p) return V.programs();
      PB.innerHTML = '<div class="det"><button class="btn sec" data-back="1" style="margin:0 0 2vh">← กลับ</button>' + nimg(p.image_url, 1) + '<div class="row"><span class="chip lv">' + esc(p.level) + '</span> <span class="lbl">ปีการศึกษา ' + esc(p.academic_year) + '</span></div><h3>' + esc(p.name) + '</h3>' + esc(p.description) +
        (p.career_paths ? '<h3>อาชีพที่ทำได้</h3><div class="chips">' + split(p.career_paths).map(c => '<span class="chip">' + esc(c) + '</span>').join('') + '</div>' : '') + askBtn('ช่วยอธิบายสาขา ' + p.name + ' ให้หน่อย') + '</div>'; return;
    }
    const list = dep ? ps.filter(p => p.department_id === dep) : ps;
    PB.innerHTML = '<div class="chips"><button class="chip' + (dep ? '' : ' on') + '" data-dep="">ทั้งหมด</button>' + ds.map(d => '<button class="chip' + (dep === d.id ? ' on' : '') + '" data-dep="' + esc(d.id) + '">' + esc(d.name || d.title || d.id) + '</button>').join('') + '</div>' +
      (list.length ? '<div class="grid3">' + list.map(p => '<button class="card ncard" data-prog="' + esc(p.id) + '">' + nimg(p.image_url) + '<div class="row"><span class="chip lv">' + esc(p.level) + '</span></div><b>' + esc(p.name) + '</b><small>' + esc(p.description) + '</small></button>').join('') + '</div>' : '<div class="empty">ยังไม่มีข้อมูลหลักสูตร</div>');
  },
  admission() {
    const rs = DATA.admissions || [], ds = DATA.admissionDocs || [], lv = [...new Set(ds.map(d => d.level))];
    PB.innerHTML = (rs.length ? '<div class="grid3">' + rs.map(r => '<div class="card ncard" style="cursor:default">' + nimg(r.image_url) + '<div class="row"><span class="chip lv">' + esc(r.level) + '</span></div><b>' + esc(r.title) + '</b><small style="-webkit-line-clamp:5">เปิดรับ ' + fmtD(r.start_date) + ' – ' + fmtD(r.end_date) + '<br>' + esc(r.requirements) + '</small></div>').join('') + '</div>' : '<div class="empty">ตอนนี้ยังไม่มีรอบรับสมัครที่เปิดอยู่ครับ</div>') +
      (lv.length ? '<div class="det"><h3>เอกสารที่ต้องเตรียม</h3>' + lv.map(l => '<div class="kv"><b>' + esc(l) + '</b><br>' + ds.filter(d => d.level === l).map(d => '✓ ' + esc(d.item)).join('<br>') + '</div>').join('') + '</div>' : '') + askBtn('สมัครเรียนต้องทำอย่างไร', 'ให้น้องอธิบายขั้นตอนสมัคร');
  },
  news(id) {
    const ns = DATA.news || [];
    const img = (u, big) => { const s = imgSrc(u); return '<div class="nimg' + (big ? ' big' : '') + '">' + icon('news', 'xl') + (s ? '<img src="' + esc(s) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">' : '') + '</div>'; };
    if (id) {
      const n = ns.find(x => x.id === id); if (!n) return V.news();
      PB.innerHTML = '<div class="det"><button class="btn sec" data-back="1" style="margin:0 0 2vh">← กลับ</button>' + img(n.image_url, 1) + '<div class="row"><span class="chip lv">' + esc(n.category) + '</span> <span class="lbl">' + fmtD(n.published_at) + '</span></div><h3>' + esc(n.title) + '</h3>' + esc(n.body || n.summary) + '</div>'; return;
    }
    PB.innerHTML = ns.length ? '<div class="grid3">' + ns.slice(0, 12).map(n => '<button class="card ncard" data-news="' + esc(n.id) + '">' + img(n.image_url) + '<div class="row"><span class="chip lv">' + esc(n.category) + '</span><span class="lbl">' + fmtD(n.published_at) + '</span></div><b>' + esc(n.title) + '</b><small>' + esc(n.summary) + '</small></button>').join('') + '</div>' : '<div class="empty">ยังไม่มีข่าวสารใหม่ครับ</div>';
  },
  contact() {
    const s = DATA.settings || {}, cs = DATA.contacts || [];
    const kv = (l, v, big) => v ? '<div class="kv"><div class="lbl">' + l + '</div><div class="' + (big ? 'big' : '') + '">' + esc(v) + '</div></div>' : '';
    PB.innerHTML = '<div class="det">' + kv('โทรศัพท์', s.phone, 1) + kv('เวลาทำการ', s.office_hours) + kv('ที่อยู่', s.address) + kv('อีเมล', s.email) +
      (cs.length ? '<h3>ติดต่อแต่ละฝ่าย</h3>' + cs.map(c => '<div class="kv"><b>' + esc(c.department) + '</b> ' + esc(c.description) + '<div class="big" style="font-size:3.4vh">' + esc(c.phone) + '</div></div>').join('') : '') + '</div>';
  },
  career() { openCareer(); }
};
PB.onclick = e => {
  const act = e.target.closest('[data-action]'); if (act) { touch(); return questAct(act); }
  const t = e.target.closest('button'); if (!t) return; touch();
  if (t.dataset.open) return openPanel(t.dataset.open);
  const d = t.dataset;
  if (d.ask) return ask(d.ask);
  if (d.clearhist) { chatLog.length = 0; hist = []; return V.history(); }
  if (d.nav) return navAct(d.nav);
  if (d.retry) return openPanel(pKind);
  if (d.back) return V[pKind]();
  if ('dep' in d) return V.programs(d.dep);
  if (d.prog) return V.programs(null, d.prog);
  if (d.news) return V.news(d.news);
  if ('quiz' in d) return V.career(0, {});
  if (d.opt) {
    const [qi, oi] = d.opt.split(',').map(Number), o = DATA.careerQuestions[qi].options[oi], sc = JSON.parse(PB.dataset.score || '{}');
    (o.programs || []).forEach(p => { sc[p] = (sc[p] || 0) + (o.weight || 1); });
    V.career(qi + 1, sc);
  }
};
$('#pX').onclick = closePanel;

/* ----- พิมพ์ / เลือกห้อง ----- */
function openType() {
  if (navLocked()) return; $('#typebar').hidden = false; $('#typeIn').focus(); }
function closeType() { $('#typebar').hidden = true; $('#typeIn').value = ''; }
function sendType() { const v = $('#typeIn').value; closeType(); ask(v); }
function go(room, name) {
  $('#rooms').hidden = true; touch(); startNav(room, name);
}

/* ----- หลับ / ตื่น (แตะจอ หรือมีคนเข้าใกล้เซนเซอร์ของหุ่น) ----- */
function goSleep() {
  asleep = true; closePanel(); setFace('sleep'); bnw.hidden = true; bu.hidden = true; document.body.classList.add('dim', 'asleep'); emo('sleep');
  if (CLEAR_HISTORY_ON_SLEEP) { chatLog.length = 0; hist = []; }
}
function wake(msg) {
  if (!asleep) return;
  asleep = false; document.body.classList.remove('dim', 'asleep'); setFace('normal'); touch();
  say(msg || 'สวัสดีครับ! มีอะไรให้ช่วยไหมครับ', { emo: 'happy' });
}
setInterval(() => {
  if (navLocked() || ADM.open) { touch(); return; }
  if (!asleep && !busy && !speaking && !listening && Date.now() - lastAct > IDLE_MS) goSleep();
}, 5000);
addEventListener('pointerdown', e => {
  if (asleep) { e.stopPropagation(); e.preventDefault(); wake(); }
  else touch();
}, true);
// ตอนหลับ: ถามหุ่นทุก 2 วินาทีว่ามีคนยืนอยู่ในระยะเซนเซอร์ไหม (ESP32 ส่งฟิลด์ presence ใน GET /)
setInterval(async () => {
  if (!asleep) return;
  try {
    const r = await fetch(ROBOT_API + '/', { cache: 'no-store' }); const j = await r.json();
    if (j.presence === true || (j.presence === undefined && j.emotion && j.emotion !== 'sleep')) wake('สวัสดีครับ ยินดีต้อนรับครับ มีอะไรให้ช่วยไหมครับ');
  } catch (e) { /* หุ่นไม่ตอบ: ข้าม */ }
}, 2000);

/* ----- ผูกปุ่ม ----- */
talkBtn.onclick = listen;
document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => (pKind === b.dataset.p ? closePanel() : openPanel(b.dataset.p)));
$('#goBtn').onclick = () => { $('#rooms').hidden = false; };
$('#roomsX').onclick = () => { $('#rooms').hidden = true; };
document.querySelectorAll('[data-room]').forEach(b => b.onclick = () => go(b.dataset.room, b.dataset.name));
$('#typeBtn').onclick = openType; $('#typeX').onclick = closeType; $('#typeGo').onclick = sendType;
$('#typeIn').onkeydown = e => { if (e.key === 'Enter') sendType(); };
$('#mute').onclick = () => {
  muted = !muted; stopSay();
  $('#mute').innerHTML = '<svg class="ico"><use href="#' + (muted ? 'i-mute' : 'i-volume') + '"/></svg>';
};
nick.onclick = () => { if (!busy && !navLocked()) say(speaking ? 'ว่าไงครับ' : 'สวัสดีครับ มีอะไรให้ช่วยไหมครับ', { emo: 'happy' }); };

/* เริ่มต้น: ทักทาย */
setTimeout(() => say('สวัสดีครับ ผมน้องนิก ผู้ช่วยของวิทยาลัยการอาชีพนครศรีธรรมราช กดเมนูด้านล่าง หรือคุยกับผมได้เลยครับ', { emo: 'happy' }), 700);

/* ===== น้องนิก 3 มิติ: เอียงตามนิ้ว/เมาส์ และแกว่งเบาๆ ตอนไม่มีใครแตะ ===== */
(function () {
  const w = document.querySelector('.nk3d');
  if (!w || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  let tx = 0, ty = 0, cx = 0, cy = 0, last = -9999;
  addEventListener('pointermove', e => {
    const r = nick.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
    ty = Math.max(-1, Math.min(1, dx * 2.2)) * 12; tx = -Math.max(-1, Math.min(1, dy * 2.2)) * 8; last = performance.now();
  });
  (function loop(t) {
    if (t - last > 3000) { ty = Math.sin(t / 2600) * 5; tx = Math.cos(t / 3100) * 2.5; }
    cx += (tx - cx) * .06; cy += (ty - cy) * .06;
    w.style.transform = 'rotateX(' + cx.toFixed(2) + 'deg) rotateY(' + cy.toFixed(2) + 'deg)';
    requestAnimationFrame(loop);
  })(0);
})();


/* ============================================================
 * v13: ฟังเสียง / รูปหลักสูตร-สมัครเรียน-ข่าว+Facebook / นำทางบนแผนที่ / ประวัติแชต / หลับ-ตื่นด้วยเซนเซอร์ / โหมดผู้ดูแล
 * ============================================================ */
const CLEAR_HISTORY_ON_SLEEP = true;      // ล้างประวัติแชตตอนน้องหลับ (กันคนถัดไปเห็นบทสนทนาของคนก่อน)
const NAV_SECONDS = 16;                   // เวลาที่น้องเดินจากจุดเริ่มต้นไปถึงห้อง (วินาที)
const chatLog = [];
const talkLbl = talkBtn.querySelector('.dl');
const NAV = { active: false, state: '', room: '', name: '', p: 0, dir: 1, raf: 0, last: 0, path: null, len: 0 };
const ADM = { open: false, token: '', speed: 2, hold: 0, last: 0, free: false };
function navLocked() { return NAV.active; }
function speakOnly(t) {
  if (muted) return;
  try { const v = speechSynthesis.getVoices().find(x => /^th/i.test(x.lang)); if (!v) return; const u = new SpeechSynthesisUtterance(t); u.lang = 'th-TH'; u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
}
const robotCall = (path) => { try { fetch(ROBOT_API + path, { mode: 'no-cors' }).catch(() => {}); } catch (e) {} };

/* ----- รูปประกอบ (รองรับลิงก์ Google Drive) ----- */
function nimg(u, big, ph) {
  const s = imgSrc(u); if (!s && !ph) return '';
  return '<div class="nimg' + (big ? ' big' : '') + '">' + icon('news', 'xl') +
    (s ? '<img src="' + esc(s) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="' + (ph ? 'this.remove()' : 'this.parentNode.remove()') + '">' : '') + '</div>';
}

/* ----- ข่าว: รูป + อ่านต่อที่ Facebook (ปุ่ม + QR ให้สแกนด้วยมือถือ) ----- */
V.news = function (id) {
  const ns = DATA.news || [];
  if (id) {
    const n = ns.find(x => x.id === id); if (!n) return V.news();
    const link = safeUrl(n.link_url);
    PB.innerHTML = '<div class="det"><button class="btn sec" data-back="1" style="margin:0 0 2vh">← กลับ</button>' + nimg(n.image_url, 1, 1) +
      '<div class="row"><span class="chip lv">' + esc(n.category) + '</span> <span class="lbl">' + fmtD(n.published_at) + '</span></div><h3>' + esc(n.title) + '</h3>' + esc(n.body || n.summary) +
      (link ? '<div class="fb"><div><a class="btn" href="' + esc(link) + '" target="_blank" rel="noopener" style="margin:0">อ่านเพิ่มที่ Facebook</a><div class="lbl" style="margin-top:1.2vh">หรือสแกน QR ด้วยมือถือเพื่ออ่านต่อ</div></div>' +
        '<img class="qr" alt="QR" src="https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=6&data=' + encodeURIComponent(link) + '" onerror="this.remove()"></div>' : '') + '</div>';
    return;
  }
  PB.innerHTML = ns.length ? '<div class="grid3">' + ns.slice(0, 12).map(n =>
    '<button class="card ncard" data-news="' + esc(n.id) + '">' + nimg(n.image_url, 0, 1) + '<div class="row"><span class="chip lv">' + esc(n.category) + '</span><span class="lbl">' + fmtD(n.published_at) + '</span>' +
    (safeUrl(n.link_url) ? '<span class="fbtag">Facebook</span>' : '') + '</div><b>' + esc(n.title) + '</b><small>' + esc(n.summary) + '</small></button>').join('') + '</div>' : '<div class="empty">ยังไม่มีข่าวสารใหม่ครับ</div>';
};

/* ----- ประวัติการคุย ----- */
V.history = function () {
  PB.innerHTML = chatLog.length
    ? '<div class="hist">' + chatLog.map(m => '<div class="hm ' + m.role + '"><div class="hb">' + esc(m.text) + '</div></div>').join('') + '</div><div style="text-align:center"><button class="btn sec" data-clearhist="1">ล้างประวัติ</button></div>'
    : '<div class="empty">ยังไม่มีบทสนทนาครับ<br>ลองถามน้องนิกดูนะครับ</div>';
  PB.scrollTop = PB.scrollHeight;
};
$('#histBtn').onclick = () => { closeType(); openPanel('history'); };

/* ----- นำทางบนแผนที่ (ปรับพิกัดห้อง/เส้นทางได้ตรงนี้) ----- */
const NAV_MAP = {
  start: [110, 440],
  rooms: {
    registrar: { x: 250, y: 60, w: 190, h: 120, door: [345, 180], name: 'ห้องทะเบียน' },
    finance:   { x: 480, y: 60, w: 190, h: 120, door: [575, 180], name: 'ห้องการเงิน' },
    activity:  { x: 710, y: 60, w: 190, h: 120, door: [805, 180], name: 'ห้องกิจกรรม' }
  }
};
function navPathD(room) { const r = NAV_MAP.rooms[room], s = NAV_MAP.start; return 'M' + s[0] + ' ' + s[1] + ' V300 H' + r.door[0] + ' V' + (r.door[1] + 52); }
function navHtml() {
  const R = NAV_MAP.rooms, s = NAV_MAP.start;
  const inner = nick.innerHTML.replace(/ id="[^"]*"/g, '');
  return '<div class="nv"><svg class="map" viewBox="0 0 1000 520" aria-label="แผนที่นำทาง">' +
    '<rect x="20" y="20" width="960" height="480" rx="30" fill="#fff" stroke="#cfe3ff" stroke-width="4"/>' +
    '<path d="M' + s[0] + ' ' + s[1] + ' V300 H890" fill="none" stroke="#eaf4ff" stroke-width="70" stroke-linecap="round" stroke-linejoin="round"/>' +
    Object.keys(R).map(k => { const r = R[k], on = k === NAV.room;
      return '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="20" fill="' + (on ? '#dff2ff' : '#f3f6fa') + '" stroke="' + (on ? '#1f80ff' : '#d6dde8') + '" stroke-width="' + (on ? 5 : 3) + '"/>' +
        '<text x="' + (r.x + r.w / 2) + '" y="' + (r.y + 40) + '" text-anchor="middle" font-size="30" font-weight="600" fill="' + (on ? '#16407f' : '#677184') + '" font-family="IBM Plex Sans Thai,Noto Sans Thai,sans-serif">' + r.name + '</text>'; }).join('') +
    '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="16" fill="#1f80ff" opacity=".18"/><circle cx="' + s[0] + '" cy="' + s[1] + '" r="7" fill="#1f80ff"/>' +
    '<text x="' + (s[0] + 28) + '" y="' + (s[1] + 8) + '" font-size="26" fill="#677184" font-family="IBM Plex Sans Thai,Noto Sans Thai,sans-serif">จุดเริ่มต้น</text>' +
    '<path id="nvRoute" d="' + navPathD(NAV.room) + '" fill="none" stroke="#bcd9ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 20"/>' +
    '<path id="nvDone" d="' + navPathD(NAV.room) + '" fill="none" stroke="#1f80ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9999"/>' +
    '<g id="navm"><g class="bobg"><svg x="-50" y="-120" width="100" height="108" viewBox="-8 0 222 236">' + inner + '</svg></g></g></svg>' +
    '<div class="st"><div class="stx" id="nvTx"></div><div class="acts" id="nvBtn"></div></div></div>';
}
function navUi() {
  const tx = $('#nvTx'), bt = $('#nvBtn'); if (!tx) return;
  const cancel = '<button class="btn danger" data-nav="cancel">ยกเลิก</button>';
  if (NAV.state === 'going') { tx.innerHTML = 'น้องนิกกำลังพาไป' + esc(NAV.name) + '…<small>ตามน้องมาได้เลยครับ</small>'; bt.innerHTML = cancel; }
  else if (NAV.state === 'arrived') { tx.innerHTML = 'ถึง' + esc(NAV.name) + 'แล้วครับ!<small>กด “เสร็จสิ้น” เมื่อเรียบร้อย น้องจะเดินกลับที่เดิม</small>'; bt.innerHTML = '<button class="btn" data-nav="done">เสร็จสิ้น</button>' + cancel; }
  else { tx.innerHTML = 'น้องกำลังเดินกลับจุดเดิม…<small>เกือบเสร็จแล้วครับ</small>'; bt.innerHTML = cancel; }
}
function navDraw() {
  if (!NAV.path) return;
  const pt = NAV.path.getPointAtLength(NAV.p * NAV.len), m = $('#navm'), d = $('#nvDone');
  if (m) m.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
  if (d) d.setAttribute('stroke-dasharray', (NAV.p * NAV.len).toFixed(1) + ' 9999');
}
function navLoop(t) {
  if (!NAV.active) return;
  const dt = Math.min(0.06, (t - NAV.last) / 1000 || 0.016); NAV.last = t;
  NAV.p = Math.max(0, Math.min(1, NAV.p + NAV.dir * dt / NAV_SECONDS));
  navDraw();
  if (NAV.dir > 0 && NAV.p >= 1) { NAV.state = 'arrived'; navUi(); setFace('joy'); const bob = document.querySelector('#navm .bobg'); if (bob) bob.style.animation = 'none'; speakOnly('ถึง' + NAV.name + 'แล้วครับ'); return; }
  if (NAV.dir < 0 && NAV.p <= 0) { navExit('home'); return; }
  NAV.raf = requestAnimationFrame(navLoop);
}
function startNav(room, name) {
  const R = NAV_MAP.rooms[room]; if (!R || NAV.active) return;
  stopSay(); bnw.hidden = true; bu.hidden = true; closeType();
  Object.assign(NAV, { active: true, state: 'going', room, name: R.name || name, p: 0, dir: 1, last: 0 });
  document.querySelectorAll('.dock .act').forEach(b => b.classList.remove('act'));
  pKind = 'nav'; $('#pT').textContent = 'นำทาง · ' + NAV.name;
  if (!$('#pN').firstChild) { const c = nick.cloneNode(true); c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); c.setAttribute('class', 'pn'); $('#pN').appendChild(c); }
  P.hidden = false; document.body.classList.add('pan', 'navlock');
  PB.innerHTML = navHtml(); NAV.path = $('#nvRoute'); NAV.len = NAV.path.getTotalLength();
  navUi(); navDraw(); emo('love'); robotCall('/navigate?to=' + encodeURIComponent(room));
  speakOnly('ได้เลยครับ ตามผมมาที่' + NAV.name + 'ได้เลยนะครับ');
  NAV.raf = requestAnimationFrame(navLoop);
}
function navAct(a) {
  touch();
  if (a === 'done') { NAV.state = 'returning'; NAV.dir = -1; NAV.last = 0; navUi(); robotCall('/navigate?back=1'); const bob = document.querySelector('#navm .bobg'); if (bob) bob.style.animation = ''; setFace('normal'); NAV.raf = requestAnimationFrame(navLoop); }
  else if (a === 'cancel') { robotCall('/navigate?cancel=1'); navExit('cancel'); }
}
function navExit(kind) {
  cancelAnimationFrame(NAV.raf); NAV.active = false; NAV.path = null;
  document.body.classList.remove('navlock'); closePanel(); setFace('normal');
  say(kind === 'home' ? 'ยินดีที่ได้ช่วยนะครับ มีอะไรให้ช่วยอีกไหมครับ' : 'ยกเลิกแล้วครับ น้องกำลังกลับจุดเดิมนะครับ', { emo: 'happy' });
}

/* ----- โหมดผู้ดูแล: กดค้างที่ป้าย "NICC Smart Guild" 3 วินาที -> ใส่รหัส (ตรวจรหัสที่ Apps Script ไม่เก็บรหัสไว้ในหน้าเว็บ) ----- */
const adm = $('#adm');
function admMsg(t) { const m = $('#pmsg'); if (m) m.textContent = t || ''; }
function admOpen() {
  if (NAV.active || ADM.open) return;
  ADM.open = true; ADM.token = ''; ADM.last = Date.now(); touch();
  let pin = '';
  adm.hidden = false;
  adm.innerHTML = '<div class="admc"><div class="admh">โหมดผู้ดูแลระบบ<small>ใส่รหัสเพื่อเข้าใช้งาน</small></div><div class="pdots" id="pdots"></div><div class="ppad">' +
    [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '<button data-k="' + n + '">' + n + '</button>').join('') + '<button data-k="del">ลบ</button><button data-k="0">0</button><button class="ok" data-k="ok">ตกลง</button></div><div class="pmsg" id="pmsg"></div><button class="btn sec" data-adm="out" style="margin:0">ยกเลิก</button></div>';
  const dots = () => { $('#pdots').innerHTML = '<i></i>'.repeat(pin.length); };
  adm.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; ADM.last = Date.now();
    if (b.dataset.k !== undefined) {
      const k = b.dataset.k;
      if (k === 'del') pin = pin.slice(0, -1);
      else if (k === 'ok') {
        if (pin.length < 4) { admMsg('ใส่รหัสอย่างน้อย 4 หลัก'); return; }
        admMsg('กำลังตรวจสอบ…');
        try {
          const r = await post('adminLogin', [pin]); pin = ''; dots();
          if (r && r.ok && r.data && r.data.token) { ADM.token = r.data.token; admCtl(); }
          else admMsg((r && r.error) || 'รหัสไม่ถูกต้อง หรือถูกล็อกชั่วคราว');
        } catch (err) { pin = ''; dots(); admMsg('เชื่อมต่อไม่ได้'); }
        return;
      } else if (pin.length < 8) pin += k;
      dots(); admMsg('');
    } else if (b.dataset.adm === 'out') admClose();
  };
}
function admClose() { clearInterval(ADM.hold); ADM.hold = 0; if (ADM.token) admDrive('stop'); ADM.open = false; ADM.token = ''; adm.hidden = true; adm.innerHTML = ''; adm.onclick = null; touch(); }
function admDrive(dir) { if (!ADM.token) return; robotCall('/drive?dir=' + dir + '&speed=' + [0, 40, 60, 85][ADM.speed] + '&token=' + encodeURIComponent(ADM.token)); }
function admCtl() {
  adm.innerHTML = '<div class="admc"><div class="admh">ควบคุมหุ่นยนต์<small>โหมดผู้ดูแล · ออกอัตโนมัติถ้าไม่มีการใช้งาน 5 นาที</small></div><div class="ctlgrid">' +
    '<div class="dpad"><button data-mv="fwd">▲</button><button data-mv="left">◀</button><button class="stop" data-adm="stop">หยุด</button><button data-mv="right">▶</button><button data-mv="back">▼</button></div>' +
    '<div class="opts"><div class="lbl">ความเร็ว</div><div class="seg" id="spd"><button data-spd="1">ช้า</button><button data-spd="2" class="on">กลาง</button><button data-spd="3">เร็ว</button></div>' +
    '<div class="lbl">อารมณ์ / สีไฟ</div><div class="emo">' + [['normal', 'ปกติ'], ['happy', 'ยิ้ม'], ['love', 'รัก'], ['wow', 'ว้าว'], ['sad', 'เศร้า'], ['angry', 'โกรธ'], ['sleep', 'หลับ']].map(e => '<button data-emo="' + e[0] + '">' + e[1] + '</button>').join('') + '</div>' +
    '<button class="btn sec" data-adm="home">กลับจุดเดิม</button><button class="btn sec" data-adm="free" id="admFree">ปล่อยล้อ (เข็นได้)</button></div></div>' +
    '<div class="admfoot"><span>กดค้างเพื่อเคลื่อนที่ ปล่อยแล้วหยุดทันที</span><button class="btn danger" data-adm="out">ออกจากโหมดผู้ดูแล</button></div></div>';
  const stopHold = () => { if (ADM.hold) { clearInterval(ADM.hold); ADM.hold = 0; admDrive('stop'); } document.querySelectorAll('.dpad .on').forEach(x => x.classList.remove('on')); };
  adm.onpointerdown = e => {
    const b = e.target.closest('[data-mv]'); ADM.last = Date.now(); if (!b) return;
    try { b.setPointerCapture(e.pointerId); } catch (x) {}
    b.classList.add('on'); admDrive(b.dataset.mv); clearInterval(ADM.hold); ADM.hold = setInterval(() => admDrive(b.dataset.mv), 200);
  };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => adm.addEventListener(ev, e => { if (e.target.closest && e.target.closest('[data-mv]')) stopHold(); }));
  adm.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; ADM.last = Date.now();
    const a = b.dataset.adm;
    if (a === 'stop') { stopHold(); admDrive('stop'); }
    else if (a === 'out') admClose();
    else if (a === 'home') robotCall('/navigate?back=1&token=' + encodeURIComponent(ADM.token));
    else if (a === 'free') { ADM.free = !ADM.free; robotCall('/free?on=' + (ADM.free ? 1 : 0) + '&token=' + encodeURIComponent(ADM.token)); b.textContent = ADM.free ? 'ล็อกล้อกลับ' : 'ปล่อยล้อ (เข็นได้)'; }
    else if (b.dataset.spd) { ADM.speed = Number(b.dataset.spd); document.querySelectorAll('#spd button').forEach(x => x.classList.toggle('on', x === b)); }
    else if (b.dataset.emo) { robotCall('/emotion?type=' + b.dataset.emo + '&token=' + encodeURIComponent(ADM.token)); }
  };
}
setInterval(() => { if (ADM.open && ADM.token && Date.now() - ADM.last > 300000) admClose(); }, 10000);
(function () {
  const pill = document.querySelector('.brandpill'); if (!pill) return;
  let t = 0; const clr = () => { clearTimeout(t); t = 0; };
  pill.addEventListener('pointerdown', () => { clr(); t = setTimeout(() => { t = 0; admOpen(); }, 3000); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => pill.addEventListener(ev, clr));
})();

/* ===== Dock แบบ macOS: ไอคอนขยายตามนิ้ว/เมาส์ (ทำด้วย JS ล้วน ไม่ต้องใช้ React) ===== */
(function () {
  const dock = document.querySelector('.dock-in');
  if (!dock) return;
  const items = [].slice.call(dock.querySelectorAll('.di'));
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAX = 1.6;
  let px = null, centers = [], cur = items.map(() => 1), raf = 0;
  const baseW = () => innerHeight * 0.086;
  function measure() {
    items.forEach(it => it.style.setProperty('--w', baseW() + 'px'));
    centers = items.map(it => { const r = it.getBoundingClientRect(); return r.left + r.width / 2; });
  }
  function frame() {
    const sg = innerHeight * 0.085;
    let moving = false;
    items.forEach((it, i) => {
      const t = px === null ? 1 : 1 + (MAX - 1) * Math.exp(-Math.pow(px - centers[i], 2) / (2 * sg * sg));
      cur[i] += (t - cur[i]) * 0.28;
      if (Math.abs(t - cur[i]) > 0.004) moving = true; else cur[i] = t;
      it.style.setProperty('--w', (baseW() * cur[i]).toFixed(2) + 'px');
    });
    raf = moving || px !== null ? requestAnimationFrame(frame) : 0;
  }
  const go = () => { if (!raf && !reduce) raf = requestAnimationFrame(frame); };
  dock.addEventListener('pointerenter', () => { if (px === null) measure(); });
  dock.addEventListener('pointermove', e => { if (reduce) return; if (px === null) measure(); px = e.clientX; go(); });
  dock.addEventListener('pointerdown', e => { if (reduce) return; if (px === null) measure(); px = e.clientX; go(); });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(ev => dock.addEventListener(ev, () => { px = null; go(); }));
  dock.addEventListener('click', e => {
    const ic = e.target.closest('.di') && e.target.closest('.di').querySelector('.dic');
    if (!ic) return;
    ic.classList.remove('bounce'); void ic.offsetWidth; ic.classList.add('bounce');
    setTimeout(() => ic.classList.remove('bounce'), 750);
  });
})();

/* ===== เกมการ์ด: ป้ายห้อยสายคล้อง แกว่งตามนิ้ว/เมาส์ (Lanyard Rail แบบ JS ล้วน) ===== */
(function () {
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let grid = null, sims = [], raf = 0, last = 0, lx = 0, lt = 0;
  function kick(s, amt) {
    const a = Math.max(-170, Math.min(170, amt)); s.v += a;
    const i = sims.indexOf(s);
    [i - 1, i + 1].forEach((j, k) => { if (sims[j]) sims[j].v += (k ? -1 : 1) * a * 0.35; });
  }
  function attach(g) {
    grid = g;
    sims = [].slice.call(g.querySelectorAll('.qcard')).map((el, i) => ({ el, a: 0, v: 0, ph: i * 1.37 }));
    if (reduce) return;
    g.addEventListener('pointermove', e => {
      const now = performance.now(), vx = (e.clientX - lx) / Math.max(8, now - lt);
      lx = e.clientX; lt = now;
      const hit = sims.find(s => { const r = s.el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
      if (hit && hit !== g._hover) kick(hit, -vx * 90);
      g._hover = hit || null;
    });
    g.addEventListener('pointerdown', e => {
      const card = e.target.closest('.qcard'), s = sims.find(x => x.el === card);
      if (s) kick(s, (Math.random() < 0.5 ? -1 : 1) * 70);
    });
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function loop(t) {
    if (!grid || !grid.isConnected) { raf = 0; grid = null; return; }
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    sims.forEach(s => {
      const acc = -30 * s.a - 1.7 * s.v + 60 * Math.sin(t / 1800 + s.ph);   // แกว่งเบาๆ ตลอดเวลา
      s.v += acc * dt; s.a += s.v * dt;
      if (s.a > 22) s.a = 22; if (s.a < -22) s.a = -22;
      s.el.style.setProperty('--sw', s.a.toFixed(2));
    });
    raf = requestAnimationFrame(loop);
  }
  const host = document.getElementById('pB');
  if (host) new MutationObserver(() => { const g = document.getElementById('qgrid'); if (g && g !== grid) attach(g); }).observe(host, { childList: true, subtree: true });
})();

/* ===== อัปเดตตัวเอง: เช็กเวอร์ชันใหม่ทุก 60 วินาที ถ้ามีและน้องว่างอยู่ จะรีโหลดให้เอง (ไม่ต้องกด Ctrl+Shift+R) ===== */
(function () {
  if (!/^https?:$/.test(location.protocol)) return;
  const meta = document.querySelector('meta[name="app-version"]');
  const mine = meta ? meta.content : '';
  if (!mine) return;
  async function check() {
    try {
      const r = await fetch(location.origin + location.pathname + '?_=' + Date.now(), { cache: 'no-store' });
      const m = (await r.text()).match(/<meta name="app-version" content="([^"]+)"/);
      if (!m || m[1] === mine) return;
      const idle = Date.now() - lastAct > 20000 && !busy && !speaking && !listening;   // ไม่รีโหลดตอนกำลังคุยกับคน
      if (!idle) return;
      const u = new URL(location.href); u.searchParams.set('v', m[1]); location.replace(u.toString());
    } catch (e) { /* ออฟไลน์: ข้าม */ }
  }
  setTimeout(check, 15000); setInterval(check, 60000);
})();
