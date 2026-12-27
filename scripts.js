(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "nicc_theme",
    sound: "nicc_sound",
    history: "nicc_chat_history"
  };

  const PANELS = {
    courses: {
      title: "หลักสูตรที่เปิดสอน (NICC)",
      items: [
        { h: "ปวช. / ปวส. เทคโนโลยีสารสนเทศ", p: "พัฒนาเว็บ แอปมือถือ เครือข่าย และระบบ AI" },
        { h: "ปวช. / ปวส. เทคนิคยานยนต์", p: "ระบบเครื่องยนต์ ไฟฟ้า และยานยนต์สมัยใหม่" },
        { h: "ปวช. / ปวส. อาหารและโภชนาการ", p: "การประกอบอาหาร เบเกอรี และมาตรฐานความปลอดภัย" },
        { h: "ปวช. / ปวส. การบัญชีและการตลาด", p: "บัญชีดิจิทัล การบริหารจัดการ และพาณิชย์อิเล็กทรอนิกส์" }
      ]
    },
    apply: {
      title: "สมัครเรียน",
      items: [
        { h: "รอบรับสมัครนักเรียน/นักศึกษาใหม่", p: "ตรวจสอบเอกสารและกรอกใบสมัครได้ที่งานทะเบียน" },
        { h: "ทุนการศึกษาและทวิศึกษา", p: "ฝึกปฏิบัติงานจริงร่วมกับสถานประกอบการ" }
      ]
    },
    career: {
      title: "แนะแนวอาชีพ",
      items: [
        { h: "สายดิจิทัล & หุ่นยนต์", p: "เหมาะกับผู้สนใจ IoT, Web App, AI และการควบคุม" },
        { h: "สายช่าง & โรงงาน", p: "เหมาะกับงานซ่อมบำรุง เครื่องกล และระบบอัตโนมัติ" }
      ]
    },
    news: {
      title: "ข่าวสารประชาสัมพันธ์",
      items: [
        { h: "Fix it Center ถาวร", p: "ให้บริการตรวจเช็กอุปกรณ์และซ่อมบำรุงเบื้องต้น" },
        { h: "NICC Smart Guild", p: "ระบบผู้ช่วยแนะนำข้อมูลและนำทางภายในวิทยาลัย" }
      ]
    },
    contact: {
      title: "ติดต่อวิทยาลัย",
      items: [
        { h: "ที่ตั้ง", p: "วิทยาลัยการอาชีพนครศรีธรรมราช จ.นครศรีธรรมราช" },
        { h: "เวลาทำการ", p: "จันทร์–ศุกร์ 08:30 – 16:30 น." }
      ]
    },
    navigate: {
      title: "พาไปจุดบริการ",
      items: [
        { h: "ห้องอำนวยการ", p: "อาคารอำนวยการ ชั้น 1" },
        { h: "แผนกเทคโนโลยีสารสนเทศ", p: "อาคารปฏิบัติการ IT" },
        { h: "ห้องสมุด", p: "อาคารศูนย์วิทยบริการ" }
      ]
    }
  };

  const state = {
    theme: localStorage.getItem(STORAGE_KEYS.theme) || "light",
    sound: localStorage.getItem(STORAGE_KEYS.sound) !== "false",
    activeIdx: 0,
    panelOpen: false,
    history: loadHistory()
  };

  const els = {
    clockPill: document.getElementById("clockPill"),
    themeBtn: document.getElementById("themeBtn"),
    soundBtn: document.getElementById("soundBtn"),
    speechCard: document.getElementById("speechCard"),
    presenceStatus: document.getElementById("presenceStatus"),
    viewHome: document.getElementById("viewHome"),
    panelView: document.getElementById("panelView"),
    panelTitle: document.getElementById("panelTitle"),
    panelBody: document.getElementById("panelBody"),
    closePanelBtn: document.getElementById("closePanelBtn"),
    dockItems: Array.from(document.querySelectorAll(".dock-item")),
    dots: Array.from(document.querySelectorAll(".dot")),
    chatDrawer: document.getElementById("chatDrawer"),
    chatMessages: document.getElementById("chatMessages"),
    chatForm: document.getElementById("chatForm"),
    chatInput: document.getElementById("chatInput"),
    closeChatBtn: document.getElementById("closeChatBtn")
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
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history.slice(-60)));
    } catch {}
  }

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    if (els.clockPill) els.clockPill.textContent = `${hh}:${mm}`;
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.body.dataset.theme = state.theme;
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
    if (els.themeBtn) {
      els.themeBtn.textContent = state.theme === "dark" ? "☀️" : "🌙";
    }
  }

  function applySound(enabled) {
    state.sound = Boolean(enabled);
    localStorage.setItem(STORAGE_KEYS.sound, String(state.sound));
    if (els.soundBtn) {
      els.soundBtn.textContent = state.sound ? "🔊" : "🔇";
      els.soundBtn.setAttribute("aria-pressed", String(state.sound));
    }
  }

  function setDot(idx) {
    state.activeIdx = idx;
    els.dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    els.dockItems.forEach((btn, i) => btn.classList.toggle("active", i === idx));
  }

  function showHome() {
    state.panelOpen = false;
    els.panelView.classList.remove("active");
    els.viewHome.classList.add("active");
  }

  function openPanel(key) {
    const spec = PANELS[key];
    if (!spec) return;
    els.chatDrawer.classList.add("hidden");
    state.panelOpen = true;
    els.panelTitle.textContent = spec.title;
    els.panelBody.innerHTML = spec.items
      .map((item) => `<article class="info-card"><h3>${item.h}</h3><p>${item.p}</p></article>`)
      .join("");
    els.viewHome.classList.remove("active");
    els.panelView.classList.add("active");
    els.speechCard.textContent = `กำลังแสดงข้อมูล: ${spec.title}`;
  }

  function appendBubble(role, text) {
    const div = document.createElement("div");
    div.className = `bubble ${role}`;
    div.textContent = text;
    els.chatMessages.appendChild(div);
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
  }

  function renderChat() {
    els.chatMessages.innerHTML = "";
    if (!state.history.length) {
      appendBubble("bot", "สวัสดีครับ พิมพ์ถามเรื่องหลักสูตร สมัครเรียน หรือจุดบริการได้เลยครับ");
      return;
    }
    state.history.forEach((m) => appendBubble(m.role, m.text));
  }

  function handleAction(action, idx) {
    setDot(idx);
    if (action === "voice") {
      showHome();
      els.chatDrawer.classList.add("hidden");
      els.speechCard.textContent = "น้องนิกพร้อมรับฟังคำถามแล้วครับ กดปุ่มพิมพ์หรือเลือกเมนูได้เลย";
      els.presenceStatus.textContent = "โหมดพูดคุย";
      return;
    }
    if (action === "chat") {
      showHome();
      els.chatDrawer.classList.toggle("hidden");
      if (!els.chatDrawer.classList.contains("hidden")) {
        els.chatInput.focus();
      }
      return;
    }
    openPanel(action);
  }

  function replyFor(question) {
    const q = question.toLowerCase();
    if (q.includes("it") || q.includes("คอม") || q.includes("สารสนเทศ")) {
      return "แผนกเทคโนโลยีสารสนเทศเปิดสอนระดับ ปวช. และ ปวส. อยู่ที่อาคารปฏิบัติการ IT ครับ";
    }
    if (q.includes("สมัคร") || q.includes("ทุน")) {
      return "สามารถดูรายละเอียดการรับสมัครได้ที่เมนู สมัครเรียน หรือติดต่อฝ่ายทะเบียนได้เลยครับ";
    }
    return "รับทราบคำถามครับ หากต้องการดูรายละเอียดเพิ่มเติม กดที่เมนูหลักสูตร สมัครเรียน หรือพาไปด้านล่างได้เลยครับ";
  }

  function bindEvents() {
    els.themeBtn.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.soundBtn.addEventListener("click", () => {
      applySound(!state.sound);
    });

    els.closePanelBtn.addEventListener("click", () => {
      showHome();
      setDot(0);
    });

    els.dockItems.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        const itemIdx = Number(btn.dataset.idx ?? idx);
        handleAction(action, itemIdx);
      });
    });

    els.closeChatBtn.addEventListener("click", () => {
      els.chatDrawer.classList.add("hidden");
      setDot(0);
    });

    els.chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = els.chatInput.value.trim();
      if (!text) return;
      els.chatInput.value = "";

      state.history.push({ role: "user", text });
      appendBubble("user", text);

      const ans = replyFor(text);
      state.history.push({ role: "bot", text: ans });
      saveHistory();
      appendBubble("bot", ans);
      els.speechCard.textContent = ans;
    });
  }

  updateClock();
  setInterval(updateClock, 30000);
  applyTheme(state.theme);
  applySound(state.sound);
  renderChat();
  setDot(0);
  bindEvents();
})();
