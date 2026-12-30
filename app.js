import curriculum from "./data/curriculum.json" with { type: "json" };

const $ = (selector) => document.querySelector(selector);
const ageBand = $("#ageBand");
const language = $("#language");
const panel = $("#lesson");
const body = $("#lessonBody");
const progressKey = "worldseed-progress-v1";
const seedsKey = "worldseed-seeds-v1";
let progress = readStore(progressKey, {});
let seeds = readStore(seedsKey, []);
let deferredInstall = null;

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private browsing or storage disabled */ }
}
function setConnection() {
  const el = $("#connection");
  const online = navigator.onLine;
  el.className = "connection " + (online ? "online" : "offline");
  el.innerHTML = "<i></i>" + (online ? " Online · lessons ready" : " Offline · saved lessons ready");
}
window.addEventListener("online", setConnection);
window.addEventListener("offline", setConnection);
setConnection();

function currentLesson(key) {
  return curriculum.lessons[key]?.[ageBand.value] ?? curriculum.lessons[key]?.explorers;
}
function openPanel(kicker, title, html) {
  $("#lessonKicker").textContent = kicker;
  $("#lessonTitle").textContent = title;
  body.innerHTML = html;
  panel.hidden = false;
  panel.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}
function markMastery(skill) {
  progress[skill] = { mastered: true, completedAt: new Date().toISOString() };
  writeStore(progressKey, progress);
}
function lessonMarkup(item, skill) {
  return `<div class="lesson-content"><p>${item.intro}</p><div class="question-box"><p class="question">${item.question}</p><div class="answer-row">${item.options.map((option, i) => `<button type="button" data-answer="${i}">${option}</button>`).join("")}</div><p id="feedback" class="feedback" role="status"></p></div><p><strong>Think it through:</strong> ${item.explanation}</p></div>`;
}
function openMath() {
  const item = currentLesson("math");
  openPanel("Math garden · practice", item.title, lessonMarkup(item, "math-" + ageBand.value));
  body.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => {
    const feedback = $("#feedback");
    if (Number(button.dataset.answer) === item.correct) {
      feedback.textContent = "That's it! You demonstrated this skill. A new star is ready for your universe.";
      feedback.className = "feedback good";
      markMastery("math-" + ageBand.value);
      renderUniverse();
    } else {
      feedback.textContent = "Good try. Read the explanation, then choose again. Learning grows with practice.";
      feedback.className = "feedback try";
    }
  }));
}
function openLanguage() {
  const word = curriculum.words[language.value] ?? curriculum.words.en;
  openPanel("Language bridge · word discovery", "A word can open a world", `<div class="lesson-content"><p>Start with a word you know, then connect it to English.</p><div class="word-card" lang="${word.lang}">${word.word}</div><p><strong>In English:</strong> ${word.english}</p><p><strong>Meaning:</strong> ${word.meaning}</p><p><strong>Example:</strong> “${word.example}”</p><div class="question-box"><p class="question">Which word means “${word.english}”?</p><div class="answer-row">${word.choices.map((choice,i)=>`<button class="choice" data-word="${i}">${choice}</button>`).join("")}</div><p id="feedback" class="feedback" role="status"></p></div></div>`);
  body.querySelectorAll("[data-word]").forEach(button => button.addEventListener("click", () => {
    const ok = Number(button.dataset.word) === word.correct;
    $("#feedback").textContent = ok ? "Wonderful connection! You strengthened your language bridge." : "Try again. Use the meaning and example as clues.";
    $("#feedback").className = "feedback " + (ok ? "good" : "try");
    if (ok) { markMastery("language-" + language.value); renderUniverse(); }
  }));
}
function openWorld() {
  const places = curriculum.world;
  openPanel("Explore our world · discovery cards", "Our world is full of stories", `<div class="learning-grid">${places.map(place=>`<article class="learning-card"><div class="card-icon">${place.symbol}</div><p class="card-kicker">${place.region}</p><h3>${place.name}</h3><p>${place.fact}</p></article>`).join("")}</div><p class="form-status">Explore with curiosity and respect. Places contain many languages, communities, and stories.</p>`);
}
function renderUniverse() {
  const count = Object.values(progress).filter(x=>x?.mastered).length;
  const names = Object.keys(progress).filter(key=>progress[key]?.mastered);
  openPanel("Learning universe · personal growth", "Your constellation is growing", `<div class="lesson-content"><p>Your universe grows when you demonstrate understanding—not just when you open a lesson.</p><div class="question-box"><p class="question">${count} ${count===1?"skill":"skills"} demonstrated</p><p>${count ? "✦ " + names.map(n=>n.replaceAll("-"," · ")).join("<br>✦ ") : "Your first star is waiting. Try a math or language activity and answer correctly to earn it."}</p></div><p>There are no leaderboards here. Your journey belongs to you.</p></div>`);
}
document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => {
  const actions = { math: openMath, language: openLanguage, world: openWorld, universe: renderUniverse };
  actions[button.dataset.open]?.();
}));
$("#closeLesson").addEventListener("click", () => { panel.hidden = true; });
$("#seedForm").addEventListener("submit", event => {
  event.preventDefault();
  const title = $("#seedTitle").value.trim();
  const text = $("#seedText").value.trim();
  if (!title || !text) return;
  const seed = { id: crypto.randomUUID?.() ?? String(Date.now()), title, text, createdAt: new Date().toISOString() };
  seeds.unshift(seed);
  writeStore(seedsKey, seeds);
  $("#seedTitle").value = "";
  $("#seedText").value = "";
  $("#seedStatus").textContent = "Your Knowledge Seed is saved on this device.";
  renderSeeds();
});
function renderSeeds() {
  $("#seedList").innerHTML = seeds.slice(0,5).map(seed=>`<div class="seed-item"><strong>${escapeHtml(seed.title)}</strong><span>${escapeHtml(seed.text)}</span> <button class="text-button" data-export="${seed.id}">Export .txt →</button></div>`).join("");
  $("#seedList").querySelectorAll("[data-export]").forEach(button=>button.addEventListener("click",()=>{
    const seed = seeds.find(item=>item.id===button.dataset.export);
    if (!seed) return;
    const blob = new Blob([`WORLDSEED KNOWLEDGE SEED\n\n${seed.title}\n\n${seed.text}\n`],{type:"text/plain;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download="worldseed-knowledge-seed.txt"; a.click(); URL.revokeObjectURL(url);
  }));
}
function escapeHtml(value) { return value.replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
renderSeeds();

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault(); deferredInstall = event; $("#installBtn").hidden = false;
});
$("#installBtn").addEventListener("click", async () => {
  if (!deferredInstall) return;
  deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall=null; $("#installBtn").hidden=true;
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
