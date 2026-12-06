function updatePage4Badge() {
  const b = document.getElementById("badgePage4");
  if (b) b.textContent = `${Object.keys(circleState.picks[4] || {}).length}/8`;
}

document.addEventListener("DOMContentLoaded", () => {
  initShell(4);
  renderQuizBlock("quizPage4", 4, updatePage4Badge);
  updatePage4Badge();
});
