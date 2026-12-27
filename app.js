/* ตรวจว่าไฟล์ครบ: ถ้า styles.css ไม่ถูกโหลด จะขึ้นข้อความบอกแทนหน้าพัง */
(function () {
  var b = document.getElementById('boot');
  if (!b) return;
  if (getComputedStyle(document.documentElement).getPropertyValue('--navy')) b.remove();
  else b.textContent = 'ไม่พบไฟล์ styles.css — ตรวจชื่อไฟล์ใน GitHub ให้ตรงกับที่ index.html เรียก';
})();
console.log('NICC Robot UI v9 (split app.js + quest.js)');
/* ===== ตั้งค่า ===== */
const GAS = 'https://script.google.com/macros/s/AKfycbwg8wCAuusSyHotm3-QYCLZvxX8R-E0R2H0t2P7w7uG2Pjw1JTxFOxigtsAGWAP4Ho/exec';
const ROBOT_API = 'http://192.168.1.45';
const IDLE_MS = 90000;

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

const emo = t => { try { fetch(ROBOT_API + '/emotion?type=' + encodeURIComponent(t), { mode: 'no-cors' }).catch(() => {}); } catch (e) {} };
const setFace = f => { nick.dataset.f = f; };
const touch = () => { lastAct = Date.now(); };
const post = (action, args) => fetch(GAS, {
  method: 'POST',
  headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  body: JSON.stringify({ action, args })
}).then(r => {
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
});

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
  bnw.classList.remove('pop'); void bnw.offsetWidth; bnw.classList.add('pop'); bn.classList.toggle('ctr', show.length < 70);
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
  } else { spT = setTimeout(done, dur); }
}
const showUser = (t, interim) => { bu.hidden = false; buT.textContent = t; bu.classList.toggle('interim', !!interim); };

/* ----- ถาม AI ----- */
async function ask(q) {
  q = (q || '').trim(); if (!q || busy) return;
  touch(); stopSay(); closePanel(); busy = true; showUser(q);
  bnw.hidden = false; bnw.classList.add('dots'); bn.textContent = ''; setFace('think'); whoT.textContent = 'น้องนิก · กำลังคิด';
  let ans, ok = false;
  try {
    const res = await post('askAI', [q, sid, hist]); ok = !!(res && res.ok && res.answer);
    ans = ok ? res.answer : 'ขออภัยครับ ตอนนี้ระบบตอบคำถามขัดข้อง ลองถามใหม่อีกครั้งนะครับ';
  } catch (e) { ans = 'ตอนนี้ผมเชื่อมต่อข้อมูลไม่ได้ครับ ลองใหม่อีกครั้งนะครับ'; }
  if (ok) { hist.push({ role: 'user', text: q }, { role: 'model', text: ans }); hist = hist.slice(-6); }
  busy = false; say(ans, { emo: ok ? 'happy' : 'sad', face: ok ? 'joy' : 'normal' });
}

/* ----- ไมค์ (พูดสั่งงาน) ----- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen() {
  touch();
  if (listening) { rec && rec.stop(); return; }
  if (!SR) { say('ไมค์ยังไม่พร้อมครับ พิมพ์คำถามแทนได้เลยนะครับ', { face: 'normal' }); openType(); return; }
  stopSay(); closePanel(); let fin = '';
  rec = new SR(); rec.lang = 'th-TH'; rec.interimResults = true; rec.continuous = false;
  rec.onstart = () => { listening = true; talkBtn.classList.add('on'); document.body.classList.add('listening'); showUser('กำลังฟังอยู่ครับ…', true); bnw.hidden = true; setFace('think'); emo('wow'); };
  rec.onresult = e => {
    let t = ''; for (const r of e.results) { t += r[0].transcript; if (r.isFinal) fin = t; }
    showUser(t, !e.results[e.results.length - 1].isFinal);
  };
  rec.onerror = () => {};
  rec.onend = () => {
    listening = false; talkBtn.classList.remove('on'); document.body.classList.remove('listening');
    if (fin) ask(fin); else { bu.hidden = true; say('ผมไม่ได้ยินเลยครับ ลองพูดอีกครั้งนะครับ', { face: 'normal' }); }
  };
  try { rec.start(); } catch (e) {}
}

/* ===== แผงเนื้อหาจริงจาก Google Sheets ===== */
let DATA = null, dataP = null, pKind = '';
function loadData() {
  if (!dataP) dataP = post('getBootstrap', []).then(r => { if (!r || !r.ok) throw 0; DATA = r.data || {}; return DATA; }).catch(e => { dataP = null; throw e; });
  return dataP;
}
loadData().catch(() => {});
const fmtD = x => { const d = new Date(x); return isNaN(d) ? esc(x || '') : d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }); };
const split = s => String(s || '').split(/[,\n;、]+/).map(x => x.trim()).filter(Boolean);
const TITLES = { programs: 'หลักสูตร', admission: 'สมัครเรียน', career: 'แนะแนวอาชีพ', news: 'ข่าวสาร', parent: 'สำหรับผู้ปกครอง', contact: 'ติดต่อเรา' };
const askBtn = (q, label) => '<button class="btn" data-ask="' + esc(q) + '">' + esc(label || 'ให้น้องช่วยอธิบาย') + '</button>';
const P = $('#panel'), PB = $('#pB');

function closePanel() { if (P.hidden) return; try { questClearTimers(); } catch (e) {} state.page = ''; P.hidden = true; document.body.classList.remove('pan'); pKind = ''; document.querySelectorAll('.menu .act').forEach(b => b.classList.remove('act')); }
function openPanel(kind) {
  touch(); stopSay(); bnw.hidden = true; bu.hidden = true; try { questClearTimers(); } catch (e) {} state.page = ''; pKind = kind;
  document.querySelectorAll('.menu [data-p]').forEach(b => b.classList.toggle('act', b.dataset.p === kind));
  $('#pT').textContent = TITLES[kind];
  if (!$('#pN').firstChild) { const c = nick.cloneNode(true); c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); c.setAttribute('class', 'pn'); $('#pN').appendChild(c); }
  P.hidden = false; document.body.classList.add('pan'); emo('happy');
  PB.innerHTML = '<div class="empty">กำลังโหลดข้อมูล…</div>';
  loadData().then(() => V[kind](), () => { PB.innerHTML = '<div class="empty">ตอนนี้ยังเชื่อมต่อข้อมูลไม่ได้ครับ<br><button class="btn" data-retry="1">ลองอีกครั้ง</button></div>'; });
}
const V = {
  programs(dep, id) {
    const ps = DATA.programs || [], ds = DATA.departments || [];
    if (id) {
      const p = ps.find(x => x.id === id); if (!p) return V.programs();
      PB.innerHTML = '<div class="det"><button class="btn sec" data-back="1" style="margin:0 0 2vh">← กลับ</button><div class="row"><span class="chip lv">' + esc(p.level) + '</span> <span class="lbl">ปีการศึกษา ' + esc(p.academic_year) + '</span></div><h3>' + esc(p.name) + '</h3>' + esc(p.description) +
        (p.career_paths ? '<h3>อาชีพที่ทำได้</h3><div class="chips">' + split(p.career_paths).map(c => '<span class="chip">' + esc(c) + '</span>').join('') + '</div>' : '') + askBtn('ช่วยอธิบายสาขา ' + p.name + ' ให้หน่อย') + '</div>'; return;
    }
    const list = dep ? ps.filter(p => p.department_id === dep) : ps;
    PB.innerHTML = '<div class="chips"><button class="chip' + (dep ? '' : ' on') + '" data-dep="">ทั้งหมด</button>' + ds.map(d => '<button class="chip' + (dep === d.id ? ' on' : '') + '" data-dep="' + esc(d.id) + '">' + esc(d.name || d.title || d.id) + '</button>').join('') + '</div>' +
      (list.length ? '<div class="grid3">' + list.map(p => '<button class="card" data-prog="' + esc(p.id) + '"><div class="row"><span class="chip lv">' + esc(p.level) + '</span></div><b>' + esc(p.name) + '</b><small>' + esc(p.description) + '</small></button>').join('') + '</div>' : '<div class="empty">ยังไม่มีข้อมูลหลักสูตร</div>');
  },
  admission() {
    const rs = DATA.admissions || [], ds = DATA.admissionDocs || [], lv = [...new Set(ds.map(d => d.level))];
    PB.innerHTML = (rs.length ? '<div class="grid3">' + rs.map(r => '<div class="card" style="cursor:default"><div class="row"><span class="chip lv">' + esc(r.level) + '</span></div><b>' + esc(r.title) + '</b><small style="-webkit-line-clamp:5">เปิดรับ ' + fmtD(r.start_date) + ' – ' + fmtD(r.end_date) + '<br>' + esc(r.requirements) + '</small></div>').join('') + '</div>' : '<div class="empty">ตอนนี้ยังไม่มีรอบรับสมัครที่เปิดอยู่ครับ</div>') +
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
  parent() {
    const ps = (DATA && DATA.parentInfo) || [], fq = (DATA && DATA.faqs) || [];
    PB.innerHTML = (ps.length ? ps.map(p => '<details><summary>' + esc(p.title) + '</summary><p>' + esc(p.content) + '</p></details>').join('') : '') +
      (fq.length ? '<div class="det"><h3>คำถามที่พบบ่อย</h3></div>' + fq.slice(0, 12).map(f => '<details><summary>' + esc(f.question) + '</summary><p>' + esc(f.answer) + '</p></details>').join('') : '') || '<div class="empty">ยังไม่มีข้อมูลครับ</div>';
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
  if (d.retry) return openPanel(pKind);
  if (d.back) return V[pKind]();
  if ('dep' in d) return V.programs(d.dep);
  if (d.prog) return V.programs(null, d.prog);
  if (d.news) return V.news(d.news);
  if ('quiz' in d) return V.career(0, {});
  if (d.opt && DATA && Array.isArray(DATA.careerQuestions)) {
    const [qi, oi] = d.opt.split(',').map(Number);
    const q = DATA.careerQuestions[qi];
    if (q && Array.isArray(q.options) && q.options[oi]) {
      const o = q.options[oi], sc = JSON.parse(PB.dataset.score || '{}');
      (o.programs || []).forEach(p => { sc[p] = (sc[p] || 0) + (o.weight || 1); });
      V.career(qi + 1, sc);
    }
  }
};
$('#pX').onclick = closePanel;

/* ----- พิมพ์ / เลือกห้อง ----- */
function openType() { $('#typebar').hidden = false; $('#typeIn').focus(); }
function closeType() { $('#typebar').hidden = true; $('#typeIn').value = ''; }
function sendType() { const v = $('#typeIn').value; closeType(); ask(v); }
function go(room, name) {
  $('#rooms').hidden = true; touch();
  try { fetch(ROBOT_API + '/navigate?to=' + encodeURIComponent(room), { mode: 'no-cors' }).catch(() => {}); } catch (e) {}
  say('ได้เลยครับ ตามผมมาที่' + name + 'ได้เลยนะครับ', { emo: 'love' });
}

/* ----- หลับ / ตื่น ----- */
setInterval(() => {
  if (!asleep && !busy && !speaking && !listening && Date.now() - lastAct > IDLE_MS) {
    asleep = true; closePanel(); setFace('sleep'); bnw.hidden = true; bu.hidden = true; document.body.classList.add('dim'); emo('sleep');
  }
}, 5000);
addEventListener('pointerdown', e => {
  if (asleep) {
    e.stopPropagation(); e.preventDefault(); asleep = false; document.body.classList.remove('dim'); setFace('normal'); touch();
    say('สวัสดีครับ! มีอะไรให้ช่วยไหมครับ', { emo: 'happy' });
  } else touch();
}, true);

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
nick.onclick = () => { if (!busy) say(speaking ? 'ว่าไงครับ' : 'สวัสดีครับ มีอะไรให้ช่วยไหมครับ', { emo: 'happy' }); };

/* เริ่มต้น: ทักทาย */
setTimeout(() => say('สวัสดีครับ ผมน้องนิก ผู้ช่วยของวิทยาลัยการอาชีพนครศรีธรรมราช กดปุ่มทางซ้าย หรือคุยกับผมได้เลยครับ', { emo: 'happy' }), 700);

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
