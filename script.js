/* ============================================================
   Sola Scriptura — Bible Quiz
   Question bank, quiz engine, scoring, and review.
   ============================================================ */

"use strict";

/* ---------- Question Bank ---------- */
const CATEGORIES = [
  {
    id: "genesis",
    name: "Genesis & Creation",
    icon: "🌱",
    color: "#2f4a3a",
    desc: "The beginning of all things — creation, the fall, and the flood.",
    questions: [
      { q: "In the beginning, God created the heavens and the…", a: "Earth", opts: ["Earth", "Sun", "Angels", "Sea"] },
      { q: "What did God create on the very first day?", a: "Light", opts: ["Light", "The sun", "The stars", "The sea"] },
      { q: "On which day did God rest from His work of creation?", a: "The seventh", opts: ["The seventh", "The sixth", "The first", "The third"] },
      { q: "Who were the first two sons of Adam and Eve?", a: "Cain and Abel", opts: ["Cain and Abel", "Seth and Enoch", "Noah and Shem", "Isaac and Jacob"] },
      { q: "What did God place at the east of Eden to guard the tree of life?", a: "Cherubim", opts: ["Cherubim", "A wall of fire", "A great serpent", "A pillar of cloud"] },
      { q: "How many of each clean animal was Noah told to take onto the ark?", a: "Seven pairs", opts: ["Seven pairs", "Two", "One pair", "Twelve"] },
      { q: "What sign did God give as a covenant that He would never again flood the earth?", a: "The rainbow", opts: ["The rainbow", "The dove", "The olive branch", "The morning star"] },
      { q: "Which tower did men build to make a name for themselves in Shinar?", a: "Babel", opts: ["Babel", "Siloam", "Zion", "Carmel"] },
      { q: "Who was the father of Abraham?", a: "Terah", opts: ["Terah", "Nahor", "Haran", "Lot"] },
      { q: "How old was Abraham when Isaac was born?", a: "One hundred", opts: ["One hundred", "Seventy-five", "Ninety", "Sixty"] }
    ]
  },
  {
    id: "old-testament",
    name: "Old Testament",
    icon: "📜",
    color: "#8f6d1f",
    desc: "Exodus, judges, kings, and prophets — the story of Israel.",
    questions: [
      { q: "Who received the Ten Commandments on Mount Sinai?", a: "Moses", opts: ["Moses", "Aaron", "Joshua", "Elijah"] },
      { q: "How many plagues struck Egypt before Pharaoh let Israel go?", a: "Ten", opts: ["Ten", "Seven", "Twelve", "Five"] },
      { q: "Who was Moses' brother, who spoke on his behalf?", a: "Aaron", opts: ["Aaron", "Caleb", "Miriam", "Joshua"] },
      { q: "What food did God provide for Israel in the wilderness?", a: "Manna", opts: ["Manna", "Bread from heaven's ovens", "Quail only", "Figs"] },
      { q: "Who succeeded Moses as leader of Israel?", a: "Joshua", opts: ["Joshua", "Caleb", "Samuel", "Gideon"] },
      { q: "How many stones did David take from the brook before facing Goliath?", a: "Five", opts: ["Five", "Three", "Seven", "One"] },
      { q: "Who was the king of Israel before David?", a: "Saul", opts: ["Saul", "Solomon", "Rehoboam", "Jeroboam"] },
      { q: "Who was thrown into a den of lions for praying to God?", a: "Daniel", opts: ["Daniel", "Joseph", "Nehemiah", "Ezra"] },
      { q: "Which queen risked her life to save her people from destruction?", a: "Esther", opts: ["Esther", "Ruth", "Deborah", "Hannah"] },
      { q: "Who was swallowed by a great fish when he fled from God?", a: "Jonah", opts: ["Jonah", "Elijah", "Elisha", "Amos"] }
    ]
  },
  {
    id: "gospels",
    name: "The Gospels",
    icon: "✝️",
    color: "#7a3b2e",
    desc: "The life, teaching, death, and resurrection of Jesus Christ.",
    questions: [
      { q: "In which town was Jesus born?", a: "Bethlehem", opts: ["Bethlehem", "Nazareth", "Jerusalem", "Capernaum"] },
      { q: "Who baptized Jesus in the river Jordan?", a: "John the Baptist", opts: ["John the Baptist", "Peter", "Andrew", "Zechariah"] },
      { q: "How many disciples did Jesus choose?", a: "Twelve", opts: ["Twelve", "Ten", "Seventy", "Seven"] },
      { q: "What was Jesus' first miracle, performed at a wedding in Cana?", a: "Turning water into wine", opts: ["Turning water into wine", "Feeding the five thousand", "Calming the storm", "Healing a leper"] },
      { q: "How many days did Jesus fast in the wilderness?", a: "Forty", opts: ["Forty", "Seven", "Thirty", "Twelve"] },
      { q: "Who betrayed Jesus for thirty pieces of silver?", a: "Judas Iscariot", opts: ["Judas Iscariot", "Peter", "Thomas", "Bartholomew"] },
      { q: "Which disciple denied Jesus three times before the rooster crowed?", a: "Peter", opts: ["Peter", "James", "John", "Andrew"] },
      { q: "What did Jesus say to Simon and Andrew to call them to follow Him?", a: "Follow me, and I will make you fishers of men", opts: ["Follow me, and I will make you fishers of men", "Come, and you shall see", "Leave your nets behind", "Go and preach to the nations"] },
      { q: "How many loaves and fish fed the five thousand?", a: "Five loaves and two fish", opts: ["Five loaves and two fish", "Seven loaves and three fish", "Two loaves and five fish", "Twelve loaves and one fish"] },
      { q: "On which day did Jesus rise from the dead?", a: "The first day of the week", opts: ["The first day of the week", "The seventh day", "The third day of the week", "The Sabbath"] }
    ]
  },
  {
    id: "new-testament",
    name: "New Testament",
    icon: "🕊️",
    color: "#3a5a7a",
    desc: "Acts, the epistles, and the early church's journey.",
    questions: [
      { q: "How many books are in the New Testament?", a: "Twenty-seven", opts: ["Twenty-seven", "Thirty-nine", "Twenty", "Thirty"] },
      { q: "Who was the first Christian martyr, stoned for his faith?", a: "Stephen", opts: ["Stephen", "James", "Paul", "Barnabas"] },
      { q: "On the road to which city was Saul converted?", a: "Damascus", opts: ["Damascus", "Jerusalem", "Antioch", "Rome"] },
      { q: "Who wrote the most books of the New Testament?", a: "Paul", opts: ["Paul", "Peter", "John", "Luke"] },
      { q: "Who was Paul's companion on his first missionary journey?", a: "Barnabas", opts: ["Barnabas", "Silas", "Timothy", "Mark"] },
      { q: "Which book records the events of Pentecost and the birth of the church?", a: "Acts", opts: ["Acts", "Romans", "Revelation", "Hebrews"] },
      { q: "Who wrote the Gospel that begins, “In the beginning was the Word”?", a: "John", opts: ["John", "Matthew", "Mark", "Luke"] },
      { q: "Which apostle was a tax collector before following Jesus?", a: "Matthew", opts: ["Matthew", "Simon the Zealot", "Thomas", "Philip"] },
      { q: "In which city were believers first called “Christians”?", a: "Antioch", opts: ["Antioch", "Jerusalem", "Corinth", "Ephesus"] },
      { q: "Who wrote the letter to the Hebrews?", a: "Unknown (traditionally attributed to Paul)", opts: ["Unknown (traditionally attributed to Paul)", "James", "Jude", "Luke"] }
    ]
  },
  {
    id: "psalms",
    name: "Psalms & Wisdom",
    icon: "🎵",
    color: "#5a3a5a",
    desc: "Songs, prayers, and the wisdom of the poets of Israel.",
    questions: [
      { q: "Psalm 23 begins, “The Lord is my…”", a: "Shepherd", opts: ["Shepherd", "King", "Rock", "Light"] },
      { q: "How many psalms are in the book of Psalms?", a: "One hundred fifty", opts: ["One hundred fifty", "One hundred", "Seventy-two", "Two hundred"] },
      { q: "Who wrote the majority of the Psalms?", a: "David", opts: ["David", "Solomon", "Asaph", "Moses"] },
      { q: "“The fear of the Lord is the beginning of…”", a: "Wisdom", opts: ["Wisdom", "Strength", "Joy", "Peace"] },
      { q: "Which book of wisdom begins, “The proverbs of Solomon”?", a: "Proverbs", opts: ["Proverbs", "Ecclesiastes", "Job", "Song of Solomon"] },
      { q: "Who wrote the book of Ecclesiastes, declaring “vanity of vanities”?", a: "Solomon", opts: ["Solomon", "David", "Job", "Agur"] },
      { q: "Which man endured great suffering yet declared, “The Lord gave, and the Lord hath taken away”?", a: "Job", opts: ["Job", "Jeremiah", "Jonah", "Hezekiah"] },
      { q: "Psalm 100 begins, “Make a joyful noise unto the Lord, all ye…”", a: "Lands", opts: ["Lands", "Nations", "Peoples", "Saints"] },
      { q: "Which psalm is the longest chapter in the entire Bible?", a: "Psalm 119", opts: ["Psalm 119", "Psalm 23", "Psalm 91", "Psalm 150"] },
      { q: "“Thy word is a lamp unto my feet” is found in which psalm?", a: "Psalm 119", opts: ["Psalm 119", "Psalm 23", "Psalm 1", "Psalm 51"] }
    ]
  },
  {
    id: "prophets",
    name: "The Prophets",
    icon: "🔥",
    color: "#2f5a52",
    desc: "Voices of warning and hope from Isaiah to Malachi.",
    questions: [
      { q: "Which prophet was called to preach to Nineveh?", a: "Jonah", opts: ["Jonah", "Amos", "Hosea", "Micah"] },
      { q: "Which prophet was taken up to heaven in a whirlwind?", a: "Elijah", opts: ["Elijah", "Elisha", "Isaiah", "Ezekiel"] },
      { q: "Who succeeded Elijah and received a double portion of his spirit?", a: "Elisha", opts: ["Elisha", "Joel", "Obadiah", "Zechariah"] },
      { q: "Which prophet saw a vision of a valley of dry bones coming to life?", a: "Ezekiel", opts: ["Ezekiel", "Daniel", "Jeremiah", "Haggai"] },
      { q: "Which prophet wrote, “For unto us a child is born, unto us a son is given”?", a: "Isaiah", opts: ["Isaiah", "Jeremiah", "Micah", "Zephaniah"] },
      { q: "Which prophet was called “the weeping prophet”?", a: "Jeremiah", opts: ["Jeremiah", "Hosea", "Amos", "Habakkuk"] },
      { q: "Which prophet interpreted the writing on the wall at Belshazzar's feast?", a: "Daniel", opts: ["Daniel", "Ezekiel", "Malachi", "Nahum"] },
      { q: "Which prophet had a vision of a scroll that became sweet as honey in his mouth?", a: "Ezekiel", opts: ["Ezekiel", "Joel", "Obadiah", "Micah"] },
      { q: "Which prophet ministered to the widow of Zarephath during a famine?", a: "Elijah", opts: ["Elijah", "Hosea", "Amos", "Malachi"] },
      { q: "Which prophet declared, “He hath shewed thee, O man, what is good”?", a: "Micah", opts: ["Micah", "Amos", "Hosea", "Zechariah"] }
    ]
  }
];

/* ---------- State ---------- */
const state = {
  category: null,
  questions: [],
  index: 0,
  score: 0,
  answers: [],          // { chosen, correct }
  timer: null,
  timeLeft: 30,
  answered: false
};

const QUESTION_TIME = 30;
const LETTERS = ["A", "B", "C", "D"];

/* ---------- DOM refs ---------- */
const $ = (id) => document.getElementById(id);
const views = {
  home: $("view-home"),
  quiz: $("view-quiz"),
  results: $("view-results"),
  review: $("view-review")
};

/* ---------- Navigation ---------- */
function showView(name) {
  Object.values(views).forEach((v) => v.classList.remove("is-active"));
  views[name].classList.add("is-active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-nav]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const target = el.getAttribute("data-nav");
    if (target === "home") showView("home");
    else if (target === "categories") { showView("home"); setTimeout(() => document.getElementById("categories").scrollIntoView({ behavior: "smooth" }), 60); }
    else if (target === "about") { showView("home"); setTimeout(() => document.getElementById("about").scrollIntoView({ behavior: "smooth" }), 60); }
  });
});

/* ---------- Category rendering ---------- */
function renderCategories() {
  const grid = $("category-grid");
  grid.innerHTML = "";
  const user = currentUser();
  CATEGORIES.forEach((cat) => {
    const best = getUserBest(cat.id);
    const card = document.createElement("button");
    card.className = "category-card";
    card.style.setProperty("--cat-color", cat.color);
    card.setAttribute("aria-label", `Start ${cat.name} quiz`);
    card.innerHTML = `
      <span class="cat-icon">${cat.icon}</span>
      <h3 class="cat-name">${cat.name}</h3>
      <p class="cat-desc">${cat.desc}</p>
      <div class="cat-foot">
        <span>${cat.questions.length} questions</span>
        <span class="cat-best">${user === null ? '<span class="no-best">Sign in to play</span>' : (best !== null ? "Best: " + best + "/" + cat.questions.length : '<span class="no-best">Not yet attempted</span>')}</span>
      </div>
    `;
    card.addEventListener("click", () => startQuiz(cat));
    grid.appendChild(card);
  });
}

/* ------------------------------------------------------------
   Local "database" — users and session stored in localStorage.
   ------------------------------------------------------------ */
const DB_KEY = "solaScriptura_users";
const SESSION_KEY = "solaScriptura_session";

function loadUsers() {
  try { return JSON.parse(localStorage.getItem(DB_KEY) || "[]"); }
  catch { return []; }
}
function saveUsers(users) {
  try { localStorage.setItem(DB_KEY, JSON.stringify(users)); } catch {}
}
function getSessionEmail() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
  catch { return null; }
}
function setSession(email) {
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(email)); } catch {}
}
function clearSession() {
  try { localStorage.removeItem(SESSION_KEY); } catch {}
}
function currentUser() {
  const email = getSessionEmail();
  if (!email) return null;
  return loadUsers().find((u) => u.email === email) || null;
}

/* Simple non-crypto hash so we don't store plaintext passwords
   (adequate for a client-side demo; a real app would use a server). */
function hashPassword(pw) {
  let h = 5381;
  for (let i = 0; i < pw.length; i++) h = ((h << 5) + h + pw.charCodeAt(i)) | 0;
  return "h" + (h >>> 0).toString(16);
}

function registerUser(name, email, password) {
  const users = loadUsers();
  const normalized = email.trim().toLowerCase();
  if (users.some((u) => u.email === normalized)) {
    return { ok: false, error: "An account with this email already exists." };
  }
  users.push({
    id: "u" + Date.now(),
    name: name.trim(),
    email: normalized,
    password: hashPassword(password),
    best: {},
    total: 0
  });
  saveUsers(users);
  setSession(normalized);
  return { ok: true };
}

function loginUser(email, password) {
  const users = loadUsers();
  const normalized = email.trim().toLowerCase();
  const user = users.find((u) => u.email === normalized);
  if (!user || user.password !== hashPassword(password)) {
    return { ok: false, error: "Incorrect email or password." };
  }
  setSession(normalized);
  return { ok: true };
}

function logoutUser() {
  clearSession();
}

/* Per-user quiz stats */
function getUserBest(catId) {
  const u = currentUser();
  if (!u) return null;
  return u.best[catId] !== undefined ? u.best[catId] : null;
}
function saveUserBest(catId, score) {
  const u = currentUser();
  if (!u) return;
  const users = loadUsers();
  const idx = users.findIndex((x) => x.email === u.email);
  if (idx === -1) return;
  if (users[idx].best[catId] === undefined || score > users[idx].best[catId]) {
    users[idx].best[catId] = score;
  }
  saveUsers(users);
}
function getUserTotal() {
  const u = currentUser();
  return u ? (u.total || 0) : 0;
}
function incrementUserTotal() {
  const u = currentUser();
  if (!u) return;
  const users = loadUsers();
  const idx = users.findIndex((x) => x.email === u.email);
  if (idx === -1) return;
  users[idx].total = (users[idx].total || 0) + 1;
  saveUsers(users);
}

/* ---------- Quiz engine ---------- */
function startQuiz(cat) {
  if (!currentUser()) {
    openAuthModal("login");
    return;
  }
  state.category = cat;
  state.questions = shuffle(cat.questions).slice(0, 10);
  state.index = 0;
  state.score = 0;
  state.answers = [];
  state.answered = false;

  $("quiz-category").textContent = cat.name;
  showView("quiz");
  renderQuestion();
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderQuestion() {
  const q = state.questions[state.index];
  state.answered = false;
  state.timeLeft = QUESTION_TIME;

  $("question-kicker").textContent = `${state.category.name} · Question ${state.index + 1}`;
  $("question-text").textContent = q.q;
  $("quiz-progress-text").textContent = `Question ${state.index + 1} of ${state.questions.length}`;
  $("progress-fill").style.width = `${(state.index / state.questions.length) * 100}%`;

  const list = $("answer-list");
  list.innerHTML = "";
  const opts = shuffle(q.opts);
  opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "answer-option";
    btn.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${opt}</span>`;
    btn.addEventListener("click", () => selectAnswer(opt, btn));
    list.appendChild(btn);
  });

  const fb = $("feedback");
  fb.hidden = true;
  fb.className = "feedback";
  $("next-btn").disabled = true;
  $("next-btn").textContent = state.index === state.questions.length - 1 ? "See Results" : "Next Question";

  startTimer();
}

function startTimer() {
  clearInterval(state.timer);
  const timerEl = $("quiz-timer");
  const valEl = $("timer-value");
  valEl.textContent = state.timeLeft;
  timerEl.classList.remove("is-low");
  state.timer = setInterval(() => {
    state.timeLeft--;
    valEl.textContent = state.timeLeft;
    if (state.timeLeft <= 5) timerEl.classList.add("is-low");
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      if (!state.answered) {
        // Time's up — mark as unanswered
        state.answered = true;
        const q = state.questions[state.index];
        state.answers.push({ chosen: null, correct: q.a });
        revealAnswers(null);
      }
    }
  }, 1000);
}

function selectAnswer(opt, btn) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timer);

  const q = state.questions[state.index];
  const isCorrect = opt === q.a;
  if (isCorrect) state.score++;
  state.answers.push({ chosen: opt, correct: q.a });
  revealAnswers(opt);
}

function revealAnswers(chosen) {
  const q = state.questions[state.index];
  const buttons = document.querySelectorAll(".answer-option");
  buttons.forEach((b) => {
    b.disabled = true;
    const text = b.querySelector("span:last-child").textContent;
    if (text === q.a) b.classList.add("is-correct");
    else if (chosen !== null && text === chosen) b.classList.add("is-wrong");
    else b.classList.add("is-dim");
  });

  const fb = $("feedback");
  fb.hidden = false;
  if (chosen === null) {
    fb.className = "feedback is-wrong";
    fb.innerHTML = `<strong>Time is up.</strong> The correct answer is <em>“${q.a}”</em>.`;
  } else if (chosen === q.a) {
    fb.className = "feedback is-correct";
    fb.innerHTML = `<strong>Correct.</strong> Well done — the answer is <em>“${q.a}”</em>.`;
  } else {
    fb.className = "feedback is-wrong";
    fb.innerHTML = `<strong>Not quite.</strong> The correct answer is <em>“${q.a}”</em>.`;
  }

  $("next-btn").disabled = false;
}

function nextQuestion() {
  state.index++;
  if (state.index >= state.questions.length) {
    finishQuiz();
  } else {
    renderQuestion();
  }
}

function finishQuiz() {
  clearInterval(state.timer);
  saveUserBest(state.category.id, state.score);
  incrementUserTotal();
  renderResults();
  showView("results");
}

/* ---------- Results ---------- */
function renderResults() {
  const total = state.questions.length;
  const pct = Math.round((state.score / total) * 100);
  const ring = $("ring-fill");
  const circumference = 2 * Math.PI * 52; // 326.7
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = circumference;

  $("score-big").textContent = state.score;
  $("score-total").textContent = `/ ${total}`;

  const { title, message, verse } = gradeMessage(pct);
  $("results-title").textContent = title;
  $("results-message").textContent = message;
  $("results-verse").innerHTML = `<p>${verse.text}</p><cite>— ${verse.ref}</cite>`;

  // Animate ring after a tick
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ring.style.strokeDashoffset = circumference - (circumference * pct) / 100;
    });
  });
}

function gradeMessage(pct) {
  if (pct === 100) return {
    title: "A Perfect Score",
    message: "Flawless! You know this portion of Scripture remarkably well. May the Word continue to dwell richly in you.",
    verse: { text: "“Thy word have I hid in mine heart, that I might not sin against thee.”", ref: "Psalm 119:11" }
  };
  if (pct >= 80) return {
    title: "Excellent",
    message: "A strong showing — you clearly treasure the Scriptures. A little more study and you'll be unstoppable.",
    verse: { text: "“Thy word is a lamp unto my feet, and a light unto my path.”", ref: "Psalm 119:105" }
  };
  if (pct >= 60) return {
    title: "Well Done",
    message: "A solid effort! You know the essentials. Review the answers below and try again to sharpen your memory.",
    verse: { text: "“Study to shew thyself approved unto God.”", ref: "2 Timothy 2:15" }
  };
  if (pct >= 40) return {
    title: "A Good Beginning",
    message: "You're on the path. Every question answered is a step deeper into the Word. Review and try again.",
    verse: { text: "“For the Lord giveth wisdom: out of his mouth cometh knowledge.”", ref: "Proverbs 2:6" }
  };
  return {
    title: "Keep Seeking",
    message: "Do not be discouraged — the Word rewards those who search it diligently. Review the answers and try once more.",
    verse: { text: "“Ask, and it shall be given you; seek, and ye shall find.”", ref: "Matthew 7:7" }
  };
}

/* ---------- Review ---------- */
function renderReview() {
  const list = $("review-list");
  list.innerHTML = "";
  state.questions.forEach((q, i) => {
    const ans = state.answers[i];
    const item = document.createElement("div");
    item.className = "review-item";
    const chosen = ans.chosen !== null ? ans.chosen : "No answer (time ran out)";
    const chosenClass = ans.chosen === q.a ? "correct" : "wrong";
    item.innerHTML = `
      <h3 class="review-q">${i + 1}. ${q.q}</h3>
      <div class="review-ans">
        <div class="row"><span class="label">Your answer</span><span class="${chosenClass}">${chosen}</span></div>
        <div class="row"><span class="label">Correct</span><span class="correct">${q.a}</span></div>
      </div>
    `;
    list.appendChild(item);
  });
}

/* ---------- Event wiring ---------- */
$("next-btn").addEventListener("click", nextQuestion);
$("quit-btn").addEventListener("click", () => {
  clearInterval(state.timer);
  showView("home");
});
$("review-btn").addEventListener("click", () => {
  renderReview();
  showView("review");
});
$("retry-btn").addEventListener("click", () => {
  startQuiz(state.category);
});

// Keyboard support: 1-4 to answer, Enter/Space for next
document.addEventListener("keydown", (e) => {
  if (!views.quiz.classList.contains("is-active")) return;
  if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
    const btns = document.querySelectorAll(".answer-option");
    const idx = parseInt(e.key, 10) - 1;
    if (btns[idx]) btns[idx].click();
  } else if (state.answered && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    if (!$("next-btn").disabled) nextQuestion();
  }
});

/* ---------- Footer total ---------- */
function updateFooter() {
  const n = getUserTotal();
  $("footer-total").textContent = n > 0
    ? `${n} quiz${n === 1 ? "" : "zes"} completed${currentUser() ? "" : " on this device"}`
    : "Begin your first quiz today";
}

/* ---------- Auth UI ---------- */
function openAuthModal(tab) {
  setAuthTab(tab || "login");
  $("auth-modal").hidden = false;
  document.body.classList.add("modal-open");
}
function closeAuthModal() {
  $("auth-modal").hidden = true;
  document.body.classList.remove("modal-open");
  clearAuthErrors();
}
function setAuthTab(tab) {
  document.querySelectorAll("[data-auth-tab]").forEach((b) => {
    b.classList.toggle("is-active", b.getAttribute("data-auth-tab") === tab);
  });
  $("login-form").hidden = tab !== "login";
  $("register-form").hidden = tab !== "register";
  clearAuthErrors();
}
function clearAuthErrors() {
  ["login-error", "reg-error"].forEach((id) => {
    const el = $(id);
    el.hidden = true;
    el.textContent = "";
  });
}
function showAuthError(which, msg) {
  const el = $(which === "register" ? "reg-error" : "login-error");
  el.textContent = msg;
  el.hidden = false;
}

function updateAuthUI() {
  const u = currentUser();
  $("auth-btn").hidden = !!u;
  $("user-menu").hidden = !u;
  const greeting = $("hero-greeting");
  if (u) {
    $("user-name").textContent = u.name;
    greeting.hidden = false;
    greeting.textContent = `Welcome back, ${u.name}. Let us continue our study.`;
  } else {
    greeting.hidden = true;
  }
}

function afterAuth() {
  updateAuthUI();
  renderCategories();
  updateFooter();
}

/* Auth event wiring */
$("auth-btn").addEventListener("click", () => openAuthModal("login"));
$("logout-btn").addEventListener("click", () => {
  logoutUser();
  clearInterval(state.timer);
  updateAuthUI();
  renderCategories();
  updateFooter();
  showView("home");
});
document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", (e) => {
    if (e.target === el || el.classList.contains("modal-backdrop")) closeAuthModal();
  });
});
document.querySelectorAll("[data-auth-tab]").forEach((b) => {
  b.addEventListener("click", () => setAuthTab(b.getAttribute("data-auth-tab")));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("auth-modal").hidden) closeAuthModal();
});

$("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("login-email").value;
  const password = $("login-password").value;
  if (!email || !password) return showAuthError("login", "Please fill in both fields.");
  const res = loginUser(email, password);
  if (!res.ok) return showAuthError("login", res.error);
  closeAuthModal();
  afterAuth();
});

$("register-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("reg-name").value.trim();
  const email = $("reg-email").value.trim();
  const password = $("reg-password").value;
  const confirm = $("reg-confirm").value;
  if (!name) return showAuthError("register", "Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAuthError("register", "Please enter a valid email address.");
  if (password.length < 6) return showAuthError("register", "Password must be at least 6 characters.");
  if (password !== confirm) return showAuthError("register", "Passwords do not match.");
  const res = registerUser(name, email, password);
  if (!res.ok) return showAuthError("register", res.error);
  closeAuthModal();
  afterAuth();
});

/* ---------- Init ---------- */
renderCategories();
updateAuthUI();
updateFooter();
