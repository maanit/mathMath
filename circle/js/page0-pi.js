let piProgress = 0;
let piPlaying = false;
let piRafId = null;

function togglePiAnim() {
  if (piPlaying) {
    piPlaying = false;
    if (piRafId) cancelAnimationFrame(piRafId);
    document.getElementById("piPlayBtn").textContent = "▶ הפעל גלגול";
  } else {
    if (piProgress >= 1) piProgress = 0;
    piPlaying = true;
    document.getElementById("piPlayBtn").textContent = "⏸ השהה";
    let lastTime = performance.now();

    function stepPi(now) {
      if (!piPlaying) return;
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      piProgress = Math.min(1, piProgress + dt * 0.24);
      document.getElementById("piScrubber").value = Math.round(piProgress * 100);
      document.getElementById("piPercentTxt").textContent = Math.round(piProgress * 100) + "%";
      drawPiCanvas();

      if (piProgress < 1) {
        piRafId = requestAnimationFrame(stepPi);
      } else {
        piPlaying = false;
        document.getElementById("piPlayBtn").textContent = "▶ הפעל גלגול";
      }
    }
    piRafId = requestAnimationFrame(stepPi);
  }
}

function resetPiAnim() {
  piPlaying = false;
  if (piRafId) cancelAnimationFrame(piRafId);
  piProgress = 0;
  document.getElementById("piScrubber").value = 0;
  document.getElementById("piPercentTxt").textContent = "0%";
  document.getElementById("piPlayBtn").textContent = "▶ הפעל גלגול";
  drawPiCanvas();
}

function scrubPiAnim(val) {
  piPlaying = false;
  if (piRafId) cancelAnimationFrame(piRafId);
  document.getElementById("piPlayBtn").textContent = "▶ הפעל גלגול";
  piProgress = Math.max(0, Math.min(100, Number(val))) / 100;
  document.getElementById("piPercentTxt").textContent = Math.round(piProgress * 100) + "%";
  drawPiCanvas();
}

function drawPiCanvas() {
  const canvas = document.getElementById("piCanvas");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const cssW = Math.max(rect.width || canvas.clientWidth || 380, 300);
  const cssH = 252;
  const dpr = window.devicePixelRatio || 1;

  if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }

  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  const dLargeRatio = 1.6;
  const maxPathRatio = Math.PI * dLargeRatio;
  const baseD = Math.min(54, (cssW - 68) / (maxPathRatio + 1.65));
  const dLarge = baseD * dLargeRatio;
  const rLarge = dLarge / 2;
  const startX = Math.max(rLarge + 12, 48);

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(10, 114);
  ctx.lineTo(cssW - 10, 114);
  ctx.stroke();

  function drawLane(groundY, diameter, labelTitle, accentColor, fillColor) {
    const radius = diameter / 2;
    const totalRollDist = Math.PI * diameter;
    const currentDist = piProgress * totalRollDist;
    const cx = startX + currentDist;
    const cy = groundY - radius;
    const angle = currentDist / radius;

    ctx.fillStyle = accentColor;
    ctx.font = "bold 12px Assistant, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(labelTitle, cssW - 10, groundY - diameter - 10);

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX, groundY);
    ctx.lineTo(startX + totalRollDist, groundY);
    ctx.stroke();

    const segColors = ["#2563eb", "#16a34a", "#d97706", "#e11d48"];
    const segLabels = ["1d", "2d", "3d", "0.14d"];
    const segStarts = [0, diameter, 2 * diameter, 3 * diameter];
    const segEnds = [diameter, 2 * diameter, 3 * diameter, totalRollDist];

    for (let s = 0; s < 4; s++) {
      const s0 = segStarts[s];
      const s1 = Math.min(segEnds[s], currentDist);
      if (s1 > s0 + 0.5) {
        ctx.strokeStyle = segColors[s];
        ctx.lineWidth = 5;
        ctx.lineCap = "butt";
        ctx.beginPath();
        ctx.moveTo(startX + s0, groundY);
        ctx.lineTo(startX + s1, groundY);
        ctx.stroke();

        const midX = startX + (s0 + s1) / 2;
        ctx.fillStyle = segColors[s];
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "center";
        if (s < 3 && (s1 - s0) > diameter * 0.45) {
          ctx.fillText(segLabels[s], midX, groundY + 14);
        } else if (s === 3 && piProgress > 0.96) {
          ctx.fillText("0.14d", Math.min(cssW - 22, midX + 6), groundY + 14);
        }
      }
    }

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText("0", startX, groundY + 14);

    const currentRatio = (piProgress * Math.PI).toFixed(2);
    if (piProgress > 0.03) {
      const badgeText = piProgress >= 0.99 ? "π ≈ 3.14d" : `${currentRatio}d`;
      const badgeX = Math.min(cssW - 34, cx);
      const badgeY = groundY + 28;
      ctx.fillStyle = piProgress >= 0.99 ? "#fef3c7" : "#f1f5f9";
      ctx.strokeStyle = piProgress >= 0.99 ? "#f59e0b" : "#cbd5e1";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(badgeX - 30, badgeY - 11, 60, 15, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = piProgress >= 0.99 ? "#b45309" : "#334155";
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText(badgeText, badgeX, badgeY);
    }

    ctx.fillStyle = fillColor;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const dx = Math.cos(angle) * radius;
    const dy = Math.sin(angle) * radius;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    ctx.moveTo(cx - dx, cy - dy);
    ctx.lineTo(cx + dx, cy + dy);
    ctx.stroke();
    ctx.setLineDash([]);

    const contactAngle = Math.PI / 2 + angle;
    const px = cx + Math.cos(contactAngle) * radius;
    const py = cy + Math.sin(contactAngle) * radius;
    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    ctx.arc(px, py, 3.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  drawLane(76, baseD, "מעגל קטן (קוטר d)", "#1d4ed8", "rgba(219, 234, 254, 0.85)");
  drawLane(214, dLarge, "מעגל גדול (קוטר גדול יותר)", "#0f766e", "rgba(204, 251, 241, 0.85)");

  ctx.restore();
}

function updatePage0Badge() {
  const b = document.getElementById("badgePage0");
  if (b) b.textContent = `${Object.keys(circleState.picks[0] || {}).length}/1`;
}

window.addEventListener("resize", drawPiCanvas);
document.addEventListener("DOMContentLoaded", () => {
  initShell(0);
  renderQuizBlock("quizPage0", 0, updatePage0Badge);
  updatePage0Badge();
  requestAnimationFrame(drawPiCanvas);
});
