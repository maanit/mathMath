const CIRCLE_PAGES = [
  { href: "index.html", tab: "1. פאי", footer: "1. מהו פיי? (π)" },
  { href: "page1-area.html", tab: "2. שטח", footer: "2. איך מחשבים שטח מעגל?" },
  { href: "page2-formulas.html", tab: "3. הצבה", footer: "3. הנוסחאות ותרגול הצבה" },
  { href: "page3-diagrams.html", tab: "4. שרטוטים", footer: "4. תרגול שרטוטי מעגל" },
  { href: "page4-quiz.html", tab: "5. סיכום", footer: "5. שאלות בקיאות מסכמות" },
  { href: "page5-submit.html", tab: "6. הגשה", footer: "6. סיום והעתקת תשובות" }
];

const STORAGE_KEY = "circle_app_state_v1";

function loadCircleState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { picks: { 0: {}, 1: {}, 4: {} }, name: "", cls: "" };
    const parsed = JSON.parse(raw);
    return {
      picks: Object.assign({ 0: {}, 1: {}, 4: {} }, parsed.picks || {}),
      name: parsed.name || "",
      cls: parsed.cls || ""
    };
  } catch (e) {
    return { picks: { 0: {}, 1: {}, 4: {} }, name: "", cls: "" };
  }
}

function saveCircleState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

let circleState = loadCircleState();

function parseDecimalInput(raw) {
  if (raw === null || raw === undefined) return NaN;
  const cleaned = String(raw).trim().replace(/,/g, ".");
  if (cleaned === "") return NaN;
  return Number(cleaned);
}

function fmtNum(n) {
  return Number(Number(n).toFixed(4)).toString();
}

function initShell(pageIndex) {
  const total = CIRCLE_PAGES.length;
  const badge = document.getElementById("pageBadge");
  const footerLabel = document.getElementById("footerStepLabel");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const nav = document.getElementById("topNavPills");

  if (badge) badge.textContent = `דף ${pageIndex + 1} מתוך ${total}`;
  if (footerLabel) footerLabel.textContent = CIRCLE_PAGES[pageIndex].footer;

  if (prevBtn) {
    prevBtn.disabled = pageIndex === 0;
    prevBtn.onclick = () => {
      if (pageIndex > 0) window.location.href = CIRCLE_PAGES[pageIndex - 1].href;
    };
  }

  if (nextBtn) {
    nextBtn.disabled = pageIndex === total - 1;
    nextBtn.onclick = () => {
      if (pageIndex < total - 1) window.location.href = CIRCLE_PAGES[pageIndex + 1].href;
    };
  }

  if (nav) {
    nav.innerHTML = CIRCLE_PAGES.map((p, idx) => {
      const active = idx === pageIndex;
      const cls = active
        ? "shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all bg-white text-indigo-950 shadow-2xs"
        : "shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all bg-white/15 text-blue-100 hover:bg-white/25";
      return `<a href="${p.href}" class="${cls}" ${active ? 'aria-current="page"' : ""}>${p.tab}</a>`;
    }).join("");

    const activeEl = nav.querySelector('[aria-current="page"]');
    if (activeEl) activeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  updateGlobalProgress();
}

function updateGlobalProgress() {
  const c0 = Object.keys(circleState.picks[0] || {}).length;
  const c1 = Object.keys(circleState.picks[1] || {}).length;
  const c4 = Object.keys(circleState.picks[4] || {}).length;
  const totalDone = c0 + c1 + c4;

  const totalBadge = document.getElementById("totalProgressBadge");
  const bar = document.getElementById("topProgressBar");
  if (totalBadge) totalBadge.textContent = `${totalDone}/10`;
  if (bar) bar.style.width = Math.max(16, Math.round((totalDone / 10) * 100)) + "%";
}

function renderQuizBlock(containerId, pageIdx, onSelectCallback) {
  const container = document.getElementById(containerId);
  if (!container || !QUIZZES[pageIdx]) return;
  const letters = ["א", "ב", "ג"];

  container.innerHTML = QUIZZES[pageIdx].map((item, qIdx) => `
    <div class="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
      <div class="font-bold text-slate-800 text-xs leading-snug mb-2">${item.q}</div>
      <div class="space-y-1.5">
        ${item.opts.map((optText, oIdx) => `
          <button type="button" id="qbtn_${pageIdx}_${qIdx}_${oIdx}"
            onclick="handleQuizPick(${pageIdx}, ${qIdx}, ${oIdx}, '${containerId}')"
            class="w-full text-right bg-white hover:bg-indigo-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs transition-all flex items-center justify-between gap-1.5 cursor-pointer">
            <span><strong class="text-indigo-700 ml-1">${letters[oIdx]}.</strong>${optText}</span>
            <span id="qico_${pageIdx}_${qIdx}_${oIdx}" class="font-bold text-xs shrink-0"></span>
          </button>
        `).join("")}
      </div>
      <div id="qexp_${pageIdx}_${qIdx}" class="hidden mt-2 px-2.5 py-1.5 rounded-lg text-[11px] leading-relaxed whitespace-pre-line"></div>
    </div>
  `).join("");

  window.__quizCallbacks = window.__quizCallbacks || {};
  if (onSelectCallback) window.__quizCallbacks[containerId] = onSelectCallback;

  QUIZZES[pageIdx].forEach((_, qIdx) => {
    const saved = circleState.picks[pageIdx] && circleState.picks[pageIdx][qIdx];
    if (saved !== undefined) applyQuizVisual(pageIdx, qIdx, saved);
  });
}

function applyQuizVisual(pageIdx, qIdx, oIdx) {
  const item = QUIZZES[pageIdx][qIdx];
  const isRight = oIdx === item.correct;

  for (let j = 0; j < item.opts.length; j++) {
    const btn = document.getElementById(`qbtn_${pageIdx}_${qIdx}_${j}`);
    const ico = document.getElementById(`qico_${pageIdx}_${qIdx}_${j}`);
    if (!btn || !ico) continue;

    if (j === oIdx && isRight) {
      btn.className = "w-full text-right bg-emerald-50 border-2 border-emerald-500 text-emerald-950 font-bold rounded-lg px-2.5 py-1.5 text-xs transition-all flex items-center justify-between gap-1.5 cursor-pointer";
      ico.textContent = "✓";
    } else if (j === oIdx && !isRight) {
      btn.className = "w-full text-right bg-rose-50 border-2 border-rose-400 text-rose-950 font-bold rounded-lg px-2.5 py-1.5 text-xs transition-all flex items-center justify-between gap-1.5 cursor-pointer";
      ico.textContent = "✗";
    } else {
      btn.className = "w-full text-right bg-white hover:bg-indigo-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs transition-all flex items-center justify-between gap-1.5 cursor-pointer";
      ico.textContent = "";
    }
  }

  const expBox = document.getElementById(`qexp_${pageIdx}_${qIdx}`);
  if (expBox) {
    expBox.classList.remove("hidden");
    expBox.className = `mt-2 px-2.5 py-1.5 rounded-lg text-[11px] leading-relaxed whitespace-pre-line ${
      isRight
        ? "bg-emerald-100 text-emerald-950 border border-emerald-300"
        : "bg-amber-50 text-amber-950 border border-amber-300"
    }`;
    expBox.innerHTML = `<strong>${isRight ? "נכון מאוד!" : "לא מדויק (ניתן ללחוץ על תשובה אחרת לתיקון):"}</strong>\n${item.exp}`;
  }
}

function handleQuizPick(pageIdx, qIdx, oIdx, containerId) {
  circleState.picks[pageIdx] = circleState.picks[pageIdx] || {};
  circleState.picks[pageIdx][qIdx] = oIdx;
  saveCircleState(circleState);
  applyQuizVisual(pageIdx, qIdx, oIdx);
  updateGlobalProgress();

  if (window.__quizCallbacks && window.__quizCallbacks[containerId]) {
    window.__quizCallbacks[containerId]();
  }
}
