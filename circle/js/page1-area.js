const sliceOptions = [6, 8, 12, 16, 24, 32, 72, 144];
let numSlices = 12;
let areaProgress = 0;
let areaPlaying = false;
let areaRafId = null;

function buildSliceButtons() {
  const container = document.getElementById("sliceBtns");
  if (!container) return;
  container.innerHTML = sliceOptions.map(n => `
    <button type="button" id="slBtn_${n}" onclick="setSliceCount(${n})"
      class="py-1 rounded-md font-bold text-[11px] border transition-all cursor-pointer ${n === numSlices ? "bg-teal-600 text-white border-teal-700" : "bg-white text-teal-950 border-teal-300 hover:bg-teal-100"}">
      ${n}
    </button>
  `).join("");
}

function setSliceCount(n) {
  numSlices = n;
  buildSliceButtons();
  drawAreaCanvas();
}

function toggleAreaAnim() {
  if (areaPlaying) {
    areaPlaying = false;
    if (areaRafId) cancelAnimationFrame(areaRafId);
    document.getElementById("areaAnimBtn").textContent = areaProgress >= 0.99 ? "◀ החזר למעגל" : "▶ פרוס למלבן";
  } else {
    const target = areaProgress >= 0.99 ? 0 : 1;
    areaPlaying = true;
    document.getElementById("areaAnimBtn").textContent = "⏸ השהה";
    let lastTime = performance.now();

    function stepArea(now) {
      if (!areaPlaying) return;
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (target === 1) {
        areaProgress = Math.min(1, areaProgress + dt * 0.65);
      } else {
        areaProgress = Math.max(0, areaProgress - dt * 0.65);
      }

      const pct = Math.round(areaProgress * 100);
      document.getElementById("areaScrubber").value = pct;
      document.getElementById("areaStateTxt").textContent = pct >= 95 ? "מלבן" : (pct <= 5 ? "מעגל" : pct + "%");
      drawAreaCanvas();

      if ((target === 1 && areaProgress < 1) || (target === 0 && areaProgress > 0)) {
        areaRafId = requestAnimationFrame(stepArea);
      } else {
        areaPlaying = false;
        document.getElementById("areaAnimBtn").textContent = areaProgress >= 0.99 ? "◀ החזר למעגל" : "▶ פרוס למלבן";
      }
    }
    areaRafId = requestAnimationFrame(stepArea);
  }
}

function resetAreaAnim() {
  areaPlaying = false;
  if (areaRafId) cancelAnimationFrame(areaRafId);
  areaProgress = 0;
  document.getElementById("areaScrubber").value = 0;
  document.getElementById("areaStateTxt").textContent = "מעגל";
  document.getElementById("areaAnimBtn").textContent = "▶ פרוס למלבן";
  drawAreaCanvas();
}

function scrubAreaAnim(val) {
  areaPlaying = false;
  if (areaRafId) cancelAnimationFrame(areaRafId);
  const pct = Math.max(0, Math.min(100, Number(val)));
  areaProgress = pct / 100;
  document.getElementById("areaStateTxt").textContent = pct >= 95 ? "מלבן" : (pct <= 5 ? "מעגל" : pct + "%");
  document.getElementById("areaAnimBtn").textContent = areaProgress >= 0.99 ? "◀ החזר למעגל" : "▶ פרוס למלבן";
  drawAreaCanvas();
}

function drawAreaCanvas() {
  const canvas = document.getElementById("areaCanvas");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const cssW = Math.max(rect.width || canvas.clientWidth || 380, 300);
  const cssH = 225;
  const dpr = window.devicePixelRatio || 1;

  if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }

  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  const t = areaProgress;
  const N = numSlices;
  const dTheta = (2 * Math.PI) / N;
  const R = Math.min(72, (cssW - 60) / (Math.PI + 0.6));

  const circleCx = cssW / 2;
  const circleCy = cssH / 2 + 4;

  const chordHalf = R * Math.sin(dTheta / 2);
  const rectTotalW = N * chordHalf;
  const rectLeftX = (cssW - rectTotalW) / 2;
  const rectTopY = (cssH - R) / 2 + 4;
  const rectBottomY = rectTopY + R;

  const strokeW = N >= 144 ? 0.3 : (N >= 72 ? 0.45 : (N >= 24 ? 0.8 : 1.3));

  for (let i = 0; i < N; i++) {
    const isEven = i % 2 === 0;
    const startMidAngle = -Math.PI / 2 + (i + 0.5) * dTheta;
    const startTipX = circleCx;
    const startTipY = circleCy;

    const targetTipX = rectLeftX + (i + 1) * chordHalf;
    const targetTipY = isEven ? rectBottomY : rectTopY;
    const targetMidAngle = isEven ? -Math.PI / 2 : Math.PI / 2;

    const tipX = startTipX + (targetTipX - startTipX) * t;
    const tipY = startTipY + (targetTipY - startTipY) * t;

    let angleDiff = targetMidAngle - startMidAngle;
    while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
    while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;
    const midAngle = startMidAngle + angleDiff * t;

    const a1 = midAngle - dTheta / 2;
    const a2 = midAngle + dTheta / 2;

    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.arc(tipX, tipY, R, a1, a2);
    ctx.closePath();

    ctx.fillStyle = isEven ? "#38bdf8" : "#34d399";
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = strokeW;
    ctx.stroke();
  }

  if (t > 0.85) {
    const alpha = (t - 0.85) / 0.15;
    ctx.save();
    ctx.globalAlpha = alpha;

    const topLabelY = rectTopY - 14;
    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(rectLeftX, topLabelY + 5);
    ctx.lineTo(rectLeftX, topLabelY);
    ctx.lineTo(rectLeftX + rectTotalW, topLabelY);
    ctx.lineTo(rectLeftX + rectTotalW, topLabelY + 5);
    ctx.stroke();

    ctx.fillStyle = "#1e3a8a";
    ctx.font = "bold 12px monospace";
    ctx.textAlign = "center";
    ctx.fillText("רוחב = חצי היקף = π · r", cssW / 2, topLabelY - 5);

    const rightX = rectLeftX + rectTotalW + 14;
    ctx.fillStyle = "#be123c";
    ctx.font = "bold 12px monospace";
    ctx.textAlign = "left";
    ctx.fillText("r", rightX, rectTopY + R / 2 + 4);

    ctx.restore();
  } else if (t < 0.15) {
    ctx.strokeStyle = "#e11d48";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(circleCx, circleCy);
    ctx.lineTo(circleCx + R, circleCy);
    ctx.stroke();

    ctx.fillStyle = "#be123c";
    ctx.font = "bold 12px monospace";
    ctx.textAlign = "center";
    ctx.fillText("r", circleCx + R / 2, circleCy - 6);
  }

  ctx.restore();
}

function updatePage1Badge() {
  const b = document.getElementById("badgePage1");
  if (b) b.textContent = `${Object.keys(circleState.picks[1] || {}).length}/1`;
}

window.addEventListener("resize", drawAreaCanvas);
document.addEventListener("DOMContentLoaded", () => {
  initShell(1);
  buildSliceButtons();
  renderQuizBlock("quizPage1", 1, updatePage1Badge);
  updatePage1Badge();
  requestAnimationFrame(drawAreaCanvas);
});
