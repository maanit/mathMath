const formulaExercises = [
  { kind: "r", given: 5, r: 5, text: "נתון מעגל שרדיוסו r = 5 ס\"מ. הציבו r = 5 בנוסחאות:" },
  { kind: "r", given: 2.5, r: 2.5, text: "נתון מעגל שרדיוסו r = 2.5 ס\"מ. הציבו r = 2.5 בנוסחאות:" },
  { kind: "d", given: 8, r: 4, text: "נתון מעגל שקוטרו d = 8 ס\"מ (רמז: r = d ÷ 2 = 4 ס\"מ). הציבו r = 4:" },
  { kind: "r", given: 3.5, r: 3.5, text: "נתון מעגל שרדיוסו r = 3.5 ס\"מ. הציבו r = 3.5 בנוסחאות:" },
  { kind: "d", given: 9, r: 4.5, text: "נתון מעגל שקוטרו d = 9 ס\"מ (רמז: r = 9 ÷ 2 = 4.5 ס\"מ). הציבו r = 4.5:" },
  { kind: "r", given: 10, r: 10, text: "נתון מעגל שרדיוסו r = 10 ס\"מ. הציבו r = 10 בנוסחאות:" }
];
let formulaExIdx = 0;

function loadFormulaExercise() {
  const ex = formulaExercises[formulaExIdx];
  document.getElementById("formulaPromptBox").textContent = ex.text;
  document.getElementById("inpPerimR").value = "";
  document.getElementById("inpPerimAns").value = "";
  document.getElementById("inpAreaR").value = "";
  document.getElementById("inpAreaAns").value = "";
  document.getElementById("fbPerimFormula").classList.add("hidden");
  document.getElementById("fbAreaFormula").classList.add("hidden");
}

function nextFormulaExercise() {
  formulaExIdx = (formulaExIdx + 1) % formulaExercises.length;
  loadFormulaExercise();
}

function checkFormulaExercise() {
  const ex = formulaExercises[formulaExIdx];
  const rTrue = ex.r;
  const pTrue = Number((2 * 3.14 * rTrue).toFixed(4));
  const sTrue = Number((3.14 * rTrue * rTrue).toFixed(4));

  const uPerimR = parseDecimalInput(document.getElementById("inpPerimR").value);
  const uPerimAns = parseDecimalInput(document.getElementById("inpPerimAns").value);
  const fbP = document.getElementById("fbPerimFormula");
  fbP.classList.remove("hidden");

  const pSteps = `שלבי הצבה: P = 2 × 3.14 × ${rTrue} = ${fmtNum(2 * rTrue)} × 3.14 = ${fmtNum(pTrue)} ס"מ`;
  if (!isNaN(uPerimR) && !isNaN(uPerimAns) && Math.abs(uPerimR - rTrue) < 0.01 && Math.abs(uPerimAns - pTrue) < 0.15) {
    fbP.className = "mt-1.5 text-xs font-bold text-right rounded-lg px-2.5 py-1.5 leading-relaxed bg-emerald-100 text-emerald-950 border border-emerald-300";
    fbP.textContent = `נכון מאוד! ✓ ${pSteps}`;
  } else {
    fbP.className = "mt-1.5 text-xs font-bold text-right rounded-lg px-2.5 py-1.5 leading-relaxed bg-amber-100 text-amber-950 border border-amber-300";
    fbP.textContent = `בדקו שוב: יש להציב r = ${rTrue}. ${pSteps}`;
  }

  const uAreaR = parseDecimalInput(document.getElementById("inpAreaR").value);
  const uAreaAns = parseDecimalInput(document.getElementById("inpAreaAns").value);
  const fbS = document.getElementById("fbAreaFormula");
  fbS.classList.remove("hidden");

  const sSteps = `שלבי הצבה: S = 3.14 × (${rTrue})² = 3.14 × ${fmtNum(rTrue * rTrue)} = ${fmtNum(sTrue)} סמ"ר`;
  if (!isNaN(uAreaR) && !isNaN(uAreaAns) && Math.abs(uAreaR - rTrue) < 0.01 && Math.abs(uAreaAns - sTrue) < 0.15) {
    fbS.className = "mt-1.5 text-xs font-bold text-right rounded-lg px-2.5 py-1.5 leading-relaxed bg-emerald-100 text-emerald-950 border border-emerald-300";
    fbS.textContent = `נכון מאוד! ✓ ${sSteps}`;
  } else {
    fbS.className = "mt-1.5 text-xs font-bold text-right rounded-lg px-2.5 py-1.5 leading-relaxed bg-amber-100 text-amber-950 border border-amber-300";
    fbS.textContent = `בדקו שוב: יש להציב r = ${rTrue}. ${sSteps}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initShell(2);
  loadFormulaExercise();
});
