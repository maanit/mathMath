function renderStatusGrid() {
  const grid = document.getElementById("statusGrid");
  if (!grid || !QUIZZES[4]) return;

  const items = Array.from({ length: 8 }, (_, qIdx) => ({
    label: `שאלה ${qIdx + 1}`,
    href: "page4-quiz.html",
    qIdx
  }));

  grid.innerHTML = items.map(it => {
    const chosen = circleState.picks[4] && circleState.picks[4][it.qIdx];
    const isRight = chosen === QUIZZES[4][it.qIdx].correct;
    let style = "bg-slate-100 text-slate-700 border-slate-300";
    let mark = "לא נענתה";

    if (chosen !== undefined) {
      if (isRight) {
        style = "bg-emerald-100 text-emerald-950 border-emerald-400";
        mark = "נכון ✓";
      } else {
        style = "bg-amber-100 text-amber-950 border-amber-400";
        mark = "לתיקון ✎";
      }
    }

    return `
      <a href="${it.href}"
        class="block border ${style} rounded-xl py-1.5 px-1 text-center transition-all hover:opacity-85">
        <div class="text-[11px] font-extrabold">${it.label}</div>
        <div class="text-[10px] font-bold">${mark}</div>
      </a>
    `;
  }).join("");
}

function onStudentDetailsChange() {
  circleState.name = document.getElementById("stName").value;
  circleState.cls = document.getElementById("stClass").value;
  saveCircleState(circleState);
  updateSubmissionText();
}

function updateSubmissionText() {
  const nm = (document.getElementById("stName").value || "").trim() || "לא הוזן שם";
  const cl = (document.getElementById("stClass").value || "").trim() || "לא הוזנה כיתה";
  const letters = ["א", "ב", "ג"];

  const b1 = circleState.picks[0]?.[0] === undefined ? "-" : letters[circleState.picks[0][0]];
  const b2 = circleState.picks[1]?.[0] === undefined ? "-" : letters[circleState.picks[1][0]];

  let sumStr = "";
  for (let i = 0; i < 8; i++) {
    const ans = circleState.picks[4]?.[i];
    sumStr += `${i + 1}:${ans === undefined ? "-" : letters[ans]} | `;
  }

  const msg = `הגשת משימה: היקף ושטח מעגל\nשם: ${nm}\nכיתה: ${cl}\nבקיאות (דפים 1–2): 1:${b1} | 2:${b2}\nסיכום (1–8):\n${sumStr.trim()}`;
  document.getElementById("resTxt").value = msg;
  return msg;
}

function showCopiedFeedback() {
  document.getElementById("copiedToast").classList.remove("hidden");
  document.getElementById("copyBtnLabel").textContent = "הסיכום הועתק בהצלחה! ✅";
  setTimeout(() => {
    document.getElementById("copyBtnLabel").textContent = "העתק סיכום תשובות 📋";
  }, 3000);
}

function copySubmissionText() {
  const msg = updateSubmissionText();
  const ta = document.getElementById("resTxt");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(msg).then(showCopiedFeedback).catch(() => {
      ta.select();
      ta.setSelectionRange(0, 99999);
      try { document.execCommand("copy"); showCopiedFeedback(); } catch (e) {}
    });
  } else {
    ta.select();
    ta.setSelectionRange(0, 99999);
    try { document.execCommand("copy"); showCopiedFeedback(); } catch (e) {}
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initShell(5);
  document.getElementById("stName").value = circleState.name || "";
  document.getElementById("stClass").value = circleState.cls || "";
  renderStatusGrid();
  updateSubmissionText();
});
