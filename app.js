const resources = [
  {
    title: "שברים על ציר המספרים",
    type: "app",
    grade: "יסודי",
    topic: "שברים",
    duration: "15 דקות",
    symbol: "½",
    tone: "mint",
    description: "חוקרים את מיקומם של שברים ומשווים ביניהם בעזרת ציר מספרים חזותי.",
    activity: "שרטטו ציר מ־0 עד 2. בקשו מהתלמידים למקם עליו ½, ¾ ו־1½, ולהסביר כיצד בחרו את המיקום."
  },
  {
    title: "מסע אל עולם הגאומטריה",
    type: "slides",
    grade: "יסודי",
    topic: "גאומטריה",
    duration: "20 דקות",
    symbol: "△ ○",
    tone: "peach",
    description: "היכרות עם צורות, זוויות ותכונותיהן באמצעות שאלות לדיון כיתתי.",
    activity: "הציגו בכל פעם צורה אחת ובקשו מהכיתה לזהות תכונות משותפות ושונות בינה לבין הצורה הקודמת."
  },
  {
    title: "חוקרים פונקציות קוויות",
    type: "app",
    grade: "חטיבת ביניים",
    topic: "פונקציות",
    duration: "25 דקות",
    symbol: "y=mx",
    tone: "blue",
    description: "מגלים איך שיפוע ונקודת חיתוך משנים את המראה של ישר.",
    activity: "תנו לתלמידים שלושה זוגות של שיפוע ונקודת חיתוך. בקשו לנבא את מראה הגרף ואז לבדוק בשרטוט."
  },
  {
    title: "אחוזים בחיי היום־יום",
    type: "slides",
    grade: "חטיבת ביניים",
    topic: "אחוזים",
    duration: "20 דקות",
    symbol: "%",
    tone: "lilac",
    description: "דוגמאות מוחשיות לחישובי הנחות, שינוי יחסי והשוואת מחירים.",
    activity: "הציגו שני מבצעים שונים לאותו מוצר. בקשו מהתלמידים לחשב איזה מהם משתלם יותר ולהציג את הדרך."
  },
  {
    title: "משחקי לוח הכפל",
    type: "app",
    grade: "יסודי",
    topic: "כפל",
    duration: "10 דקות",
    symbol: "×",
    tone: "yellow",
    description: "רעיונות לתרגול זריז וחווייתי של עובדות הכפל והקשרים ביניהן.",
    activity: "ערכו סבב מהיר: תלמיד אחד מציע תוצאת כפל, והאחרים ממציאים כמה שיותר תרגילים שמגיעים אליה."
  },
  {
    title: "משוואות בצעד אחר צעד",
    type: "slides",
    grade: "חטיבת ביניים",
    topic: "אלגברה",
    duration: "25 דקות",
    symbol: "x = ?",
    tone: "coral",
    description: "פירוק תהליך הפתרון של משוואה לפעולות ברורות ומנומקות.",
    activity: "כתבו משוואה פשוטה ובקשו מכל זוג תלמידים להסביר איזו פעולה זהה עושים בשני האגפים בכל שלב."
  },
  {
    title: "הסתברות בפעולה",
    type: "app",
    grade: "חטיבת ביניים",
    topic: "הסתברות",
    duration: "20 דקות",
    symbol: "⅙",
    tone: "mint",
    description: "משווים בין ניחוש לתוצאה בניסויים פשוטים עם קוביות ומטבעות.",
    activity: "בצעו 30 הטלות מטבע, רשמו תוצאות והשוו את השכיחות בפועל להסתברות התאורטית."
  },
  {
    title: "הפרבולה מקרוב",
    type: "slides",
    grade: "תיכון",
    topic: "פונקציות",
    duration: "30 דקות",
    symbol: "x²",
    tone: "blue",
    description: "סקירה חזותית של קודקוד, ציר סימטריה, חיתוכים והזזות של פרבולה.",
    activity: "הציגו כמה ביטויים ריבועיים ובקשו להתאים לכל אחד סקיצה של גרף לפי הקודקוד וכיוון הפתיחה."
  },
  {
    title: "שטח והיקף — מה ההבדל?",
    type: "app",
    grade: "יסודי",
    topic: "גאומטריה",
    duration: "15 דקות",
    symbol: "▦",
    tone: "peach",
    description: "השוואה בין שטח להיקף באמצעות מלבנים במידות משתנות.",
    activity: "בקשו לצייר שני מלבנים בעלי אותו שטח והיקפים שונים, ואז להסביר איך זה ייתכן."
  },
  {
    title: "טריגונומטריה במשולש",
    type: "slides",
    grade: "תיכון",
    topic: "טריגונומטריה",
    duration: "30 דקות",
    symbol: "sin θ",
    tone: "lilac",
    description: "המחשה של סינוס, קוסינוס וטנגנס במשולש ישר־זווית.",
    activity: "סמנו זווית במשולש ישר־זווית ובקשו מהתלמידים לזהות את הניצב שמול, הניצב שליד והיתר."
  },
  {
    title: "קריאת נתונים וגרפים",
    type: "slides",
    grade: "יסודי",
    topic: "סטטיסטיקה",
    duration: "20 דקות",
    symbol: "▥",
    tone: "yellow",
    description: "לומדים לשאול שאלות ולחלץ מידע מדיאגרמות וגרפים.",
    activity: "אספו נתון כיתתי פשוט, בנו יחד דיאגרמת עמודות ושאלו מה אפשר ומה אי אפשר להסיק ממנה."
  },
  {
    title: "סדרות ודפוסים",
    type: "app",
    grade: "תיכון",
    topic: "אלגברה",
    duration: "25 דקות",
    symbol: "1, 3, 5",
    tone: "coral",
    description: "מזהים חוקיות, מנסחים כלל ומתנסים בהמשך של סדרות.",
    activity: "הציגו סדרה קצרה עם כמה איברים חסרים. בקשו להציע שני כללים אפשריים ולהסביר כיצד בודקים אותם."
  }
];

const grid = document.getElementById("resource-grid");
const search = document.getElementById("search-input");
const grade = document.getElementById("grade-filter");
const count = document.getElementById("result-count");
const empty = document.getElementById("empty-state");

let type = "all";
let topic = "all";
let lastFocus = null;

function render() {
  const q = search.value.trim().toLocaleLowerCase("he");
  const visible = resources.filter(
    (r) =>
      (type === "all" || r.type === type) &&
      (topic === "all" || r.topic === topic) &&
      (grade.value === "all" || r.grade === grade.value) &&
      (!q || [r.title, r.topic, r.grade].join(" ").toLocaleLowerCase("he").includes(q))
  );

  grid.innerHTML = visible
    .map((r) => {
      const index = resources.indexOf(r);
      return `<article class="resource-card canva-card">
        <div class="card-visual tone-${r.tone}">
          <span class="type-badge canva-tag">${r.type === "app" ? "יישום" : "מצגת"}</span>
          <span class="visual-symbol ${r.symbol.length > 4 ? "small" : ""}" aria-hidden="true">${r.symbol}</span>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span>${r.grade}</span>
            <span class="dot"></span>
            <span>${r.topic}</span>
          </div>
          <h3>${r.title}</h3>
          <div class="card-bottom">
            <span class="duration">
              <i data-lucide="clock" aria-hidden="true"></i>${r.duration}
            </span>
            <button class="open-btn canva-button" type="button" data-index="${index}" aria-label="מידע על ${r.title}">
              למידע נוסף <i data-lucide="arrow-left" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  count.textContent = `${visible.length} חומרים זמינים`;
  empty.hidden = visible.length !== 0;

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

document.querySelectorAll(".tab").forEach((button) =>
  button.addEventListener("click", () => {
    type = button.dataset.type;
    document.querySelectorAll(".tab").forEach((b) => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    render();
  })
);

search.addEventListener("input", render);
grade.addEventListener("change", render);

document.querySelectorAll(".topic-nav [data-topic]").forEach((link) =>
  link.addEventListener("click", () => {
    topic = link.dataset.topic;
    document.querySelectorAll(".topic-nav [data-topic]").forEach((item) => {
      if (item === link) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });
    render();
  })
);

document.getElementById("reset-filters").addEventListener("click", () => {
  search.value = "";
  grade.value = "all";
  document.querySelector('.topic-nav [data-topic="all"]').click();
  document.querySelector('[data-type="all"]').click();
  search.focus();
});

const backdrop = document.getElementById("modal-backdrop");
const closeButton = document.getElementById("modal-close");

grid.addEventListener("click", (e) => {
  const button = e.target.closest("[data-index]");
  if (!button) return;

  const r = resources[Number(button.dataset.index)];
  lastFocus = button;

  document.getElementById("modal-tag").textContent = `${r.type === "app" ? "יישום" : "מצגת"} · ${r.grade} · ${r.duration}`;
  document.getElementById("modal-title").textContent = r.title;
  document.getElementById("modal-desc").textContent = r.description;
  document.getElementById("modal-activity").textContent = r.activity;

  backdrop.classList.add("show");
  closeButton.focus();
});

function closeModal() {
  backdrop.classList.remove("show");
  if (lastFocus) lastFocus.focus();
}

closeButton.addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && backdrop.classList.contains("show")) closeModal();
  if (e.key === "Tab" && backdrop.classList.contains("show")) {
    e.preventDefault();
    closeButton.focus();
  }
});

render();
