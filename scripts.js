(() => {
  "use strict";

  const IDLE_MS = 60000;
  const STORAGE_KEYS = {
    theme: "nicc_theme",
    history: "nicc_history",
    gasUrl: "nicc_gas_url",
    robotApi: "nicc_robot_api",
    adminPin: "nicc_admin_pin"
  };

  const NAV_MAP = {
    office: { label: "ห้องอำนวยการ", hint: "อาคารอำนวยการ ชั้น 1" },
    it: { label: "แผนกวิชาเทคโนโลยีสารสนเทศ", hint: "อาคารปฏิบัติการ IT" },
    fixit: { label: "Fix it Center ถาวร", hint: "จุดบริการซ่อมบำรุงชุมชน" },
    library: { label: "ห้องสมุด", hint: "อาคารศูนย์วิทยบริการ" }
  };

  const COURSES = [
    { dept: "it", name: "ปวช./ปวส. เทคโนโลยีสารสนเทศ", desc: "พัฒนาเว็บ แอปมือถือ เครือข่าย และระบบ AI" },
    { dept: "mech", name: "ปวช./ปวส. เทคนิคยานยนต์", desc: "ตรวจเช็กเครื่องยนต์ ระบบไฟฟ้า และยานยนต์สมัยใหม่" },
    { dept: "food", name: "ปวช./ปวส. อาหารและโภชนาการ", desc: "การประกอบอาหาร เบเกอรี และมาตรฐานความปลอดภัย" },
    { dept: "biz", name: "ปวช./ปวส. การบัญชีและการตลาด", desc: "บัญชีดิจิทัล การบริหารจัดการ และพาณิชย์อิเล็กทรอนิกส์" }
  ];

  const CAREERS = [
    { title: "นักพัฒนาซอฟต์แวร์ / IoT", tone: "#4F7CFF", note: "เหมาะกับสายโค้ด ระบบสมาร์ต และหุ่นยนต์" },
    { title: "ช่างเทคนิคระบบควบคุม", tone: "#6D5BFF", note: "เหมาะกับสายโรงงาน เซ็นเซอร์ และระบบอัตโนมัติ" },
    { title: "ผู้ประกอบการอาหาร / เชฟ", tone: "#7A7CFF", note: "เหมาะกับงานสร้างสรรค์เมนูและธุรกิจบริการ" },
    { title: "นักวิเคราะห์การตลาดดิจิทัล", tone: "#3C5BFF", note: "เหมาะกับงานสื่อสารแบรนด์และข้อมูลลูกค้า" }
  ];

  const state = {
    view: "home",
    dept: "all",
    history: loadHistory(),
    navLockUntil: 0,
    idleTimer: null,
    gasUrl: localStorage.getItem(STORAGE_KEYS.gasUrl) || "",
    robotApi: localStorage.getItem(STORAGE_KEYS.robotApi) || "http://192.168.1.45"
  };

  const els = {
    themeBtn: document.getElementById("theme"),
    histBtn: document.getElementById("histBtn"),
    admBtn: document.getElementById("adm"),
    speechBubble: document.getElementById("speechBubble"),
    nick: document.getElementById("nick"),
    mouth: document.getElementById("mouth"),
    talkLbl: document.getElementById("talkLbl"),
    presenceLbl: document.getElementById("presenceLbl"),
    navStatus: document.getElementById("navStatus"),
    chatLog: document.getElementById("chatLog"),
    askForm: document.getElementById("askForm"),
    askInput: document.getElementById("askInput"),
    courseGrid: document.getElementById("courseGrid"),
    careerCards: document.getElementById("careerCards"),
    careerResult: document.getElementById("careerResult"),
    startQuizBtn: document.getElementById("startQuizBtn"),
    startExploreBtn: document.getElementById("startExploreBtn"),
    histDialog: document.getElementById("histDialog"),
    closeHist: document.getElementById("closeHist"),
    histList: document.getElementById("histList"),
    admDialog: document.getElementById("admDialog"),
    closeAdm: document.getElementById("closeAdm"),
    admPass: document.getElementById("admPass"),
    gasUrlInput: document.getElementById("gasUrlInput"),
    robotApiInput: document.getElementById("robotApiInput"),
    saveAdm: document.getElementById("saveAdm"),
    clearHist: document.getElementById("clearHist"),
    admMsg: document.getElementById("admMsg")
  };

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.history);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history.slice(-100)));
    } catch {
      // ignore quota errors
    }
  }

  function setTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.body.dataset.theme = next;
    localStorage.setItem(STORAGE_KEYS.theme, next);
    if (els.themeBtn) {
      els.themeBtn.textContent = next === "dark" ? "ไลท์" : "ดาร์ก";
    }
  }

  function switchView(viewName) {
    const valid = ["home", "courses", "career"].includes(viewName) ? viewName : "home";
    state.view = valid;
    document.body.dataset.view = valid;

    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view${valid.charAt(0).toUpperCase()}${valid.slice(1)}`);
    });
    document.querySelectorAll(".nav-pill, .dock-btn[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === valid);
    });
    resetIdleTimer();
  }

  function renderCourses() {
    const filtered = state.dept === "all"
      ? COURSES
      : COURSES.filter((c) => c.dept === state.dept);
    els.courseGrid.innerHTML = filtered.map((c) => `
      <article class="course-card">
        <h3>${c.name}</h3>
        <p class="muted">${c.desc}</p>
      </article>
    `).join("");
  }

  function renderCareers() {
    els.careerCards.innerHTML = CAREERS.map((c) => `
      <article class="career-card" style="--card-tone: ${c.tone}">
        <h3>${c.title}</h3>
        <p class="muted">${c.note}</p>
      </article>
    `).join("");
  }

  function drawMouth(mode = 0) {
    if (!els.mouth) return;
    els.mouth.setAttribute(
      "d",
      mode === 1 ? "M 140 164 Q 170 194 200 164 Z" : "M 132 164 Q 170 190 208 164"
    );
  }

  function setFace(face = "idle") {
    if (!els.nick) return;
    els.nick.dataset.f = face;
    if (face === "talk") {
      els.talkLbl.textContent = "กำลังตอบ";
      drawMouth(1);
    } else if (face === "sleep") {
      els.talkLbl.textContent = "โหมดพักหน้าจอ";
      drawMouth(0);
    } else {
      els.talkLbl.textContent = "พร้อมให้บริการ";
      drawMouth(0);
    }
  }

  function resetIdleTimer() {
    clearTimeout(state.idleTimer);
    if (els.nick && els.nick.dataset.f === "sleep") setFace("idle");
    state.idleTimer = setTimeout(() => goSleep(), IDLE_MS);
  }

  function goSleep() {
    setFace("sleep");
    pollRobotPresence();
  }

  function appendChatBubble(role, text) {
    const div = document.createElement("div");
    div.className = `msg ${role}`;
    div.textContent = text;
    els.chatLog.appendChild(div);
    els.chatLog.scrollTop = els.chatLog.scrollHeight;
    if (role === "bot" && els.speechBubble) {
      els.speechBubble.textContent = text;
    }
  }

  function renderHistory() {
    els.chatLog.innerHTML = "";
    if (!state.history.length) {
      appendChatBubble("bot", "สวัสดีค่ะ น้องนิกพร้อมแนะนำข้อมูลวิทยาลัยการอาชีพนครศรีธรรมราชค่ะ");
      return;
    }
    for (const item of state.history) {
      appendChatBubble(item.role, item.text);
    }
  }

  function navLocked() {
    return Date.now() < state.navLockUntil;
  }

  function navAct(label, hint) {
    state.navLockUntil = Date.now() + 3000;
    els.navStatus.textContent = `กำลังนำทางไป: ${label} (${hint})`;
    sendRobotCommand("/nav", { target: label });
  }

  function startNav(roomKey) {
    const info = NAV_MAP[roomKey];
    if (!info || navLocked()) return;
    switchView("home");
    navAct(info.label, info.hint);
    const msg = `พาไป${info.label} — ${info.hint}`;
    state.history.push({ role: "bot", text: msg, ts: Date.now() });
    saveHistory();
    appendChatBubble("bot", msg);
  }

  async function sendRobotCommand(path, payload) {
    if (!state.robotApi) return;
    try {
      await fetch(`${state.robotApi.replace(/\/+$/, "")}${path}`, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload || {})
      });
    } catch {
      // keep UI resilient when offline
    }
  }

  async function pollRobotPresence() {
    if (!state.robotApi) return;
    try {
      const res = await fetch(`${state.robotApi.replace(/\/+$/, "")}/presence`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      els.presenceLbl.textContent = data && data.detected ? "ตรวจพบผู้ใช้งาน" : "ไม่พบผู้ใช้งาน";
      if (data && data.detected) setFace("idle");
    } catch {
      els.presenceLbl.textContent = "รอสัญญาณ Pi 5";
    }
  }

  async function ask(question) {
    const q = String(question || "").trim();
    if (!q) return;
    resetIdleTimer();

    state.history.push({ role: "user", text: q, ts: Date.now() });
    appendChatBubble("user", q);
    setFace("talk");

    let answer = "รับทราบคำถามแล้วค่ะ กรุณาตั้งค่า Google Apps Script URL ในโหมดผู้ดูแลเพื่อเชื่อมต่อฐานข้อมูลจริง";
    if (state.gasUrl) {
      try {
        const res = await fetch(state.gasUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "ask", question: q })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.answer) answer = data.answer;
        }
      } catch {
        answer = "ไม่สามารถเชื่อมต่อ GAS ได้ชั่วคราว แต่บันทึกคำถามไว้ในประวัติเรียบร้อยแล้วค่ะ";
      }
    }

    state.history.push({ role: "bot", text: answer, ts: Date.now() });
    saveHistory();
    appendChatBubble("bot", answer);
    setFace("idle");
  }

  function openHistoryModal() {
    els.histList.innerHTML = "";
    if (!state.history.length) {
      els.histList.textContent = "ยังไม่มีประวัติการสนทนา";
    } else {
      for (const item of state.history.slice().reverse()) {
        const row = document.createElement("div");
        row.className = "msg " + (item.role === "user" ? "user" : "bot");
        row.textContent = item.text;
        els.histList.appendChild(row);
      }
    }
    if (typeof els.histDialog.showModal === "function") els.histDialog.showModal();
  }

  function openAdminModal() {
    els.admMsg.textContent = "";
    els.admPass.value = "";
    els.gasUrlInput.value = state.gasUrl;
    els.robotApiInput.value = state.robotApi;
    if (typeof els.admDialog.showModal === "function") els.admDialog.showModal();
  }

  function bindEvents() {
    els.themeBtn.addEventListener("click", () => {
      const next = document.body.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
    });

    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.querySelectorAll("#deptChips .chip[data-dept]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dept = btn.dataset.dept;
        document.querySelectorAll("#deptChips .chip").forEach((c) => c.classList.toggle("active", c === btn));
        renderCourses();
      });
    });

    els.startQuizBtn.addEventListener("click", () => {
      els.careerResult.textContent = "โหมดทำแบบทดสอบ: แนะนำสายเทคโนโลยีสารสนเทศและระบบควบคุมอัตโนมัติ (เข้ากับทักษะ IT + IoT)";
    });
    els.startExploreBtn.addEventListener("click", () => {
      els.careerResult.textContent = "โหมดสำรวจสายงาน: ดูการ์ดด้านบนเพื่อเปรียบเทียบสายอาชีพของ NICC";
    });

    els.histBtn.addEventListener("click", openHistoryModal);
    els.closeHist.addEventListener("click", () => els.histDialog.close());

    els.admBtn.addEventListener("click", openAdminModal);
    els.closeAdm.addEventListener("click", () => els.admDialog.close());

    els.saveAdm.addEventListener("click", () => {
      const savedPin = localStorage.getItem(STORAGE_KEYS.adminPin) || "1234";
      if (els.admPass.value && els.admPass.value !== savedPin) {
        els.admMsg.textContent = "รหัสผ่านไม่ถูกต้อง";
        return;
      }
      state.gasUrl = els.gasUrlInput.value.trim();
      state.robotApi = els.robotApiInput.value.trim();
      localStorage.setItem(STORAGE_KEYS.gasUrl, state.gasUrl);
      localStorage.setItem(STORAGE_KEYS.robotApi, state.robotApi);
      els.admMsg.textContent = "บันทึกการตั้งค่าเรียบร้อยแล้ว";
    });

    els.clearHist.addEventListener("click", () => {
      state.history = [];
      saveHistory();
      renderHistory();
      els.histList.textContent = "ล้างประวัติแล้ว";
    });

    document.querySelectorAll("[data-room]").forEach((btn) => {
      btn.addEventListener("click", () => startNav(btn.dataset.room));
    });

    els.askForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = els.askInput.value;
      els.askInput.value = "";
      ask(text);
    });

    ["pointerdown", "keydown"].forEach((evt) => {
      window.addEventListener(evt, resetIdleTimer, { passive: true });
    });
  }

  function boot() {
    setTheme(localStorage.getItem(STORAGE_KEYS.theme) || "dark");
    renderCourses();
    renderCareers();
    renderHistory();
    bindEvents();
    setFace("idle");
    resetIdleTimer();
  }

  window.NICC = { ask, startNav, switchView, setFace, goSleep };
  boot();
})();
