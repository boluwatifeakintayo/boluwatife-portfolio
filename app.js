/* ============================================================
   Portfolio interactions — nav, scroll progress, fade-ins, AI chat
   ============================================================ */

/* ============ INTRO SPLASH ============ */
const intro = document.getElementById("intro");
const QUOTES = [
  ['"Data is the new oil — but only insight refines it."', "— a principle I build by"],
  ['"Every dataset is a story waiting to be told."', "— how I see my work"],
  ['"A strong story beats a fancy model."', "— my capstone's lesson"],
];
const [quote, author] = QUOTES[Math.floor(Math.random() * QUOTES.length)];
document.getElementById("introQuote").textContent = quote;
document.querySelector(".intro__author").textContent = author;

const INTRO_MS = 3400;
function finishIntro() {
  if (!intro || intro.classList.contains("intro--done")) return;
  intro.classList.add("intro--done");
  document.body.classList.add("intro-finished");
  setTimeout(() => intro.remove(), 900);
}
// Skip the intro for repeat visitors within the same session
if (sessionStorage.getItem("introSeen")) {
  intro.remove();
  document.body.classList.add("intro-finished");
} else {
  sessionStorage.setItem("introSeen", "1");
  setTimeout(finishIntro, INTRO_MS);
  intro.addEventListener("click", finishIntro); // click to skip
}

/* ============ FEATURED INSIGHT ROTATOR ============ */
const INSIGHTS = [
  {
    project: "Bank Deposit Prediction",
    html: 'Clustering revealed what the classifier missed: young customers with prior contact convert at <strong>74.7%</strong> — the bank was over-investing in its largest, weakest segment.',
  },
  {
    project: "ARIMA Food Price Forecasting",
    html: 'Anomaly detection on WFP price data flags <strong>abnormal price movements</strong> early — turning raw history into a planning tool for households.',
  },
  {
    project: "Better Cargo & Logistics",
    html: 'Shipping a product end to end taught me what models can\'t: <strong>auth, payments, and operations</strong> are where data products live or die.',
  },
  {
    project: "Expert System",
    html: 'Every eligibility verdict is traceable to the rule that produced it — <strong>explainable AI by design</strong>, not afterthought.',
  },
  {
    project: "Mayor's Realty",
    html: 'A real client, a real deadline: translating business requirements into a multi-page site with an <strong>admin dashboard</strong> a non-technical owner can run.',
  },
  {
    project: "FlyRank Internship",
    html: 'Production taught me the gap between a good model and a useful one: <strong>reliability beats accuracy</strong> when real users depend on it.',
  },
];

const featuredEl = document.getElementById("featured");
const featuredText = document.getElementById("featuredText");
const featuredProject = document.getElementById("featuredProject");
const featuredDots = document.getElementById("featuredDots");
let insightIdx = 0;
let insightTimer;

INSIGHTS.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Insight ${i + 1}`);
  dot.addEventListener("click", () => { showInsight(i); restartInsightTimer(); });
  featuredDots.appendChild(dot);
});

function showInsight(i) {
  insightIdx = i;
  const item = INSIGHTS[i];
  // Staggered transition: text fades out first, label follows a beat later
  featuredText.classList.add("featured--swap");
  featuredProject.parentElement.classList.add("featured--swap");
  setTimeout(() => {
    featuredText.innerHTML = item.html;
    featuredText.classList.remove("featured--swap");
  }, 400);
  setTimeout(() => {
    featuredProject.textContent = item.project;
    featuredProject.parentElement.classList.remove("featured--swap");
  }, 650);
  featuredDots.querySelectorAll("button").forEach((d, j) =>
    d.classList.toggle("active", j === i));
}

function restartInsightTimer() {
  clearInterval(insightTimer);
  insightTimer = setInterval(
    () => showInsight((insightIdx + 1) % INSIGHTS.length),
    6000
  );
}

if (featuredEl) {
  showInsight(0);
  restartInsightTimer();
  // Pause rotation while hovering so readers can finish
  featuredEl.addEventListener("mouseenter", () => clearInterval(insightTimer));
  featuredEl.addEventListener("mouseleave", restartInsightTimer);
}

/* ============ THEME (light / dark) ============ */
const root = document.documentElement;
const saved = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

/* ============ STICKY NAV ============ */
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("nav--scrolled", window.scrollY > 40);
}, { passive: true });

const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => navLinks.classList.toggle("nav__links--open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("nav__links--open"))
);

/* ============ SCROLL PROGRESS ============ */
const progressBar = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
  progressBar.style.width = `${p * 100}%`;
}, { passive: true });

/* ============ FADE-IN ON SCROLL ============ */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("fade-in--visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

/* ============ AI CHAT ============ */
const chatPanel = document.getElementById("chatPanel");
const chatBody = document.getElementById("chatBody");
const chatForm = document.getElementById("chatForm");
const chatText = document.getElementById("chatText");

function openChat() {
  chatPanel.classList.add("chat--open");
  chatPanel.setAttribute("aria-hidden", "false");
  chatText.focus();
}
document.getElementById("chatFab").addEventListener("click", openChat);
document.getElementById("chatClose").addEventListener("click", () => {
  chatPanel.classList.remove("chat--open");
  chatPanel.setAttribute("aria-hidden", "true");
});

function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = `chat__msg chat__msg--${who}`;
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
  return div;
}

/* Local fallback knowledge — used when /api/chat isn't deployed */
const KB = [
  {
    keys: ["project", "built", "work", "portfolio", "case", "cargo"],
    answer:
      "Boluwatife has built: (1) Bank Deposit Prediction — his TS Academy capstone, clustering + XGBoost classifier with F1 85.4%; (2) Better Cargo & Logistics — a full-stack platform with React, FastAPI and PostgreSQL; (3) ARIMA Food Price Forecasting — his HND final project, an end-to-end forecasting system with a React + FastAPI web app; (4) a Student Loan Eligibility Expert System with backward chaining and an explanation facility; (5) Mayor's Realty Global Limited — a multi-page client website with an admin dashboard. Repos: github.com/boluwatifeakintayo.",
  },
  {
    keys: ["teach", "teacher", "why", "pivot", "transition"],
    answer:
      "He was a Mathematics teacher before pivoting to data science. Teaching taught him to break complex ideas down until they click — the same skill he now uses to explain models and make data understandable.",
  },
  {
    keys: ["skill", "tool", "stack", "python", "know"],
    answer:
      "His toolkit: Python, SQL, Pandas, NumPy, Scikit-learn, XGBoost, time-series forecasting, Matplotlib/Seaborn, AWS, Git, Power BI, React, FastAPI, PostgreSQL — plus LLM applications, prompt engineering and RAG.",
  },
  {
    keys: ["open", "hire", "available", "role", "job"],
    answer:
      "Yes! He's open to junior data scientist / ML roles, internships and interesting data problems. Best contact: boluwatifescript@gmail.com or +234 913 019 3940.",
  },
  {
    keys: ["education", "school", "degree", "hnd", "yaba"],
    answer:
      "He's completing an HND in Software Development at Yaba College of Technology (Feb 2025 – Dec 2026), with an ND in Computer Science (Distinction) from Lagos State Polytechnic. Certifications include AWS Certified Cloud Practitioner, TS Academy Data Science, Cisco Data Analytics, and Coursera Python.",
  },
  {
    keys: ["nacos", "leadership", "cpn", "secretary", "community"],
    answer:
      "He's General Secretary of the YabaTech chapter of NACOS (Nigeria Association of Computing Students), and he's being inducted into the Computer Professionals Registration Council of Nigeria (CPN).",
  },
  {
    keys: ["location", "where", "lagos", "nigeria"],
    answer: "He's based in Lagos, Nigeria, and open to remote and on-site roles.",
  },
];

function localAnswer(q) {
  const ql = q.toLowerCase();
  let best = null, bestScore = 0;
  for (const item of KB) {
    const score = item.keys.reduce((s, k) => (ql.includes(k) ? s + 1 : s), 0);
    if (score > bestScore) { bestScore = score; best = item; }
  }
  return best
    ? best.answer
    : "Great question! For anything beyond his CV — like specific technical details — email him directly at boluwatifescript@gmail.com. He'd love to hear from you.";
}

async function ask(question) {
  addMsg(question, "user");
  const typing = addMsg("thinking…", "ai chat__msg--typing");
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: question }] }),
    });
    if (!res.ok) throw new Error("no api");
    const data = await res.json();
    typing.remove();
    addMsg(data.reply || localAnswer(question), "ai");
  } catch {
    typing.remove();
    addMsg(localAnswer(question), "ai");
  }
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = chatText.value.trim();
  if (!q) return;
  chatText.value = "";
  ask(q);
});

document.getElementById("chatSuggest").addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") ask(e.target.textContent);
});

