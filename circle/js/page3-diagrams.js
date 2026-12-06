const diagramPools = {
  0: [3, 5, 2.5, 4, 6, 3.5, 10],
  1: [4, 8, 10, 6, 5, 12, 7]
};
let currentDiagType = 0;
const diagIndices = { 0: 0, 1: 0 };

function selectDiagramType(typeIdx) {
  currentDiagType = typeIdx;
  renderDiagramExercise();
}

function nextDiagramProblem() {
  const poolLen = diagramPools[currentDiagType].length;
  diagIndices[currentDiagType] = (diagIndices[currentDiagType] + 1) % poolLen;
  renderDiagramExercise();
}

function renderDiagramExercise() {
  for (let t = 0; t < 2; t++) {
    const btn = document.getElementById("diagTab_" + t);
    if (!btn) continue;
    if (t === currentDiagType) {
      btn.className = "py-1.5 px-2 rounded-lg text-xs font-bold border-2 border-teal-600 bg-teal-600 text-white shadow-2xs transition-all text-center cursor-pointer";
    } else {
      btn.className = "py-1.5 px-2 rounded-lg text-xs font-bold border border-slate-300 bg-slate-50 hover:bg-teal-50 text-slate-700 transition-all text-center cursor-pointer";
    }
  }

  const givenVal = diagramPools[currentDiagType][diagIndices[currentDiagType]];
  const svg = document.getElementById("diagSvg");
  const qTxt = document.getElementById("diagQuestionText");
  const lbl1 = document.getElementById("diagLabel1");
  const lbl2 = document.getElementById("diagLabel2");

  document.getElementById("diagInput1").value = "";
  document.getElementById("diagInput2").value = "";
  document.getElementById("diagFeedbackBox").classList.add("hidden");

  const cx = 140, cy = 78, R = 52;

  if (currentDiagType === 0) {
    svg.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5" />
      <line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#e11d48" stroke-width="3" />
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#1e3a8a" />
      <rect x="${cx + 4}" y="${cy - 22}" width="54" height="17" rx="4" fill="#ffffff" stroke="#fda4af" stroke-width="1" />
      <text x="${cx + 31}" y="${cy - 10}" text-anchor="middle" fill="#be123c" font-weight="bold" font-size="11" direction="ltr">r = ${givenVal} ס"מ</text>
    `;
    qTxt.innerHTML = `בשרטוט נתון מעגל שרדיוסו <span class="math-ltr font-extrabold text-rose-700">r = ${givenVal} ס"מ</span>. חשבו את ההיקף (P) ואת השטח (S):`;
  } else {
    svg.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.5" />
      <line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#d97706" stroke-width="3" />
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#0f766e" />
      <rect x="${cx - 32}" y="${cy - 23}" width="64" height="17" rx="4" fill="#ffffff" stroke="#fcd34d" stroke-width="1" />
      <text x="${cx}" y="${cy - 11}" text-anchor="middle" fill="#b45309" font-weight="bold" font-size="11" direction="ltr">d = ${givenVal} ס"מ</text>
    `;
    qTxt.innerHTML = `בשרטוט נתון מעגל שקוטרו <span class="math-ltr font-extrabold text-amber-800">d = ${givenVal} ס"מ</span>. חשבו את ההיקף (P) ואת השטח (S):`;
  }

  lbl1.innerHTML = `היקף המעגל (<span class="math-ltr">P</span>):`;
  lbl2.innerHTML = `שטח המעגל (<span class="math-ltr">S</span>):`;
}

function checkDiagramExercise() {
  const givenVal = diagramPools[currentDiagType][diagIndices[currentDiagType]];
  const u1 = parseDecimalInput(document.getElementById("diagInput1").value);
  const u2 = parseDecimalInput(document.getElementById("diagInput2").value);
  const fb = document.getElementById("diagFeedbackBox");
  fb.classList.remove("hidden");

  if (isNaN(u1) || isNaN(u2)) {
    fb.className = "mt-2.5 rounded-xl p-2.5 text-xs font-bold bg-amber-100 text-amber-950 border border-amber-300";
    fb.textContent = "הזינו את ההיקף ואת השטח (ניתן להזין גם מספרים עשרוניים) ולחצו לבדיקה.";
    return;
  }

  let exp1 = 0, exp2 = 0, stepsHtml = "";

  if (currentDiagType === 0) {
    const r = givenVal;
    exp1 = Number((2 * 3.14 * r).toFixed(4));
    exp2 = Number((3.14 * r * r).toFixed(4));
    stepsHtml = `
      <div dir="ltr" class="mt-1.5 pt-1.5 border-t border-black/10 text-left font-mono text-[11px] space-y-1">
        <div><strong>1) חישוב היקף:</strong></div>
        <div>P = 2 &times; &pi; &times; r = 2 &times; 3.14 &times; ${r} = ${fmtNum(2 * r)} &times; 3.14 = <strong>${fmtNum(exp1)} ס"מ</strong></div>
        <div><strong>2) חישוב שטח:</strong></div>
        <div>S = &pi; &times; r&sup2; = 3.14 &times; (${r})&sup2; = 3.14 &times; ${fmtNum(r * r)} = <strong>${fmtNum(exp2)} סמ"ר</strong></div>
      </div>
    `;
  } else {
    const d = givenVal;
    const r = Number((d / 2).toFixed(4));
    exp1 = Number((3.14 * d).toFixed(4));
    exp2 = Number((3.14 * r * r).toFixed(4));
    stepsHtml = `
      <div dir="ltr" class="mt-1.5 pt-1.5 border-t border-black/10 text-left font-mono text-[11px] space-y-1">
        <div><strong>1) מציאת הרדיוס:</strong> r = d &divide; 2 = ${d} &divide; 2 = ${fmtNum(r)} ס"מ</div>
        <div><strong>2) חישוב היקף:</strong> P = &pi; &times; d = 3.14 &times; ${d} = <strong>${fmtNum(exp1)} ס"מ</strong></div>
        <div><strong>3) חישוב שטח:</strong> S = &pi; &times; r&sup2; = 3.14 &times; (${fmtNum(r)})&sup2; = 3.14 &times; ${fmtNum(r * r)} = <strong>${fmtNum(exp2)} סמ"ר</strong></div>
      </div>
    `;
  }

  const ok1 = Math.abs(u1 - exp1) < 0.15;
  const ok2 = Math.abs(u2 - exp2) < 0.15;

  if (ok1 && ok2) {
    fb.className = "mt-2.5 rounded-xl p-2.5 text-xs bg-emerald-100 text-emerald-950 border border-emerald-400";
    fb.innerHTML = `<div class="font-bold">מצוין! שתי התשובות נכונות ✓</div>${stepsHtml}`;
  } else {
    const msg1 = ok1 ? "היקף נכון ✓" : "ההיקף דורש תיקון ✗";
    const msg2 = ok2 ? "שטח נכון ✓" : "השטח דורש תיקון ✗";
    fb.className = "mt-2.5 rounded-xl p-2.5 text-xs bg-rose-50 text-rose-950 border border-rose-300";
    fb.innerHTML = `<div class="font-bold">${msg1} | ${msg2} — עקבו אחר שלבי ההצבה ותקנו:</div>${stepsHtml}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initShell(3);
  renderDiagramExercise();
});
