/* ============================================================
   Portfolio interactions — nav, scroll progress, fade-ins, AI chat
   ============================================================ */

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
      "Boluwatife has built: (1) Student Performance Prediction — his TS Academy capstone, XGBoost classifier with F1 85.4%; (2) Better Cargo & Logistics — a full-stack platform with React, FastAPI and PostgreSQL; (3) ARIMA Food Price Forecasting — his HND final project, an end-to-end forecasting system with a Streamlit dashboard; (4) a Student Loan Eligibility Expert System with backward chaining and an explanation facility. Repos: github.com/boluwatifeakintayo.",
  },
  {
    keys: ["teach", "teacher", "why", "pivot", "transition"],
    answer:
      "He was a Mathematics teacher before pivoting to data science. Teaching taught him to break complex ideas down until they click — the same skill he now uses to explain models and make data understandable.",
  },
  {
    keys: ["skill", "tool", "stack", "python", "know"],
    answer:
      "His toolkit: Python, SQL, Pandas, NumPy, Scikit-learn, XGBoost, time-series forecasting, Matplotlib/Seaborn, AWS, Git, Power BI, Streamlit — plus LLM applications, prompt engineering and RAG.",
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