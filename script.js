"use strict";
const byId = id => document.getElementById(id);
const gate = byId("gate");
const gateForm = byId("gate-form");
const gatePassword = byId("gate-password");
const gateError = byId("gate-error");
const welcome = byId("welcome");
function unlockGate() {
  gate.hidden = true;
  welcome.hidden = false;
  gatePassword.value = "";
  byId("open").focus({preventScroll:true});
}
gateForm.addEventListener("submit", event => {
  event.preventDefault();
  const answer = gatePassword.value.trim().toLowerCase();
  if (answer === "sayang" || answer === "baby") {
    unlockGate();
  } else {
    gateError.hidden = false;
    gatePassword.select();
  }
});
document.querySelectorAll(".gate-choice").forEach(button => {
  button.addEventListener("click", () => {
    gatePassword.value = button.dataset.password;
    unlockGate();
  });
});
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const two = n => String(n).padStart(2, "0");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function onView(node, action) {
  if (reduced.matches || !("IntersectionObserver" in window)) {
    action();
    return;
  }
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      action();
    }
  }, { rootMargin: "0px 0px -7%" });
  observer.observe(node);
}

// Read all photo paths from config.js. No request is made for an empty slot.
function frame(item) {
  const box = el("span", "frame");
  const source = PHOTOS[item.key]?.trim();
  function showKeepsake() {
    const card = el("span", "keepsake");
    card.setAttribute("aria-hidden", "true");
    card.innerHTML = '<svg><use href="#heart"/></svg>';
    card.append(el("b", "", "A + H"), el("small", "", item.date || "20 · 06 · 26"));
    box.replaceChildren(card);
  }
  if (!source) {
    showKeepsake();
  } else {
    const image = new Image();
    image.alt = item.alt || item.caption || item.title;
    image.addEventListener("error", showKeepsake, { once: true });
    image.src = source;
    box.append(image);
  }
  return box;
}

function photo(item, angle, label, action) {
  const node = el(action ? "button" : "div", "photo");
  node.style.setProperty("--angle", angle + "deg");
  node.append(frame(item));
  if (label) node.append(el("span", "label", label));
  if (action) {
    node.setAttribute("aria-label", "Open picture, " + (item.title || item.caption));
    node.addEventListener("click", action);
  }
  return node;
}

// Shared viewer for timeline, gallery and the secret note.
const viewer = byId("viewer");
let collection = [];
let current = 0;
let viewerReturn = null;
function view(items, index) {
  collection = items;
  current = (index + items.length) % items.length;
  const item = items[current];
  if (!viewer.open) viewerReturn = document.activeElement;
  byId("large").replaceChildren();
  if (item.key) byId("large").append(frame(item));
  byId("caption").textContent = item.caption || item.title;
  byId("message").textContent = item.note;
  byId("position").textContent = (current + 1) + " / " + items.length;
  byId("browse").hidden = items.length === 1;
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}
function closeViewer() {
  viewer.close();
}
byId("close").onclick = closeViewer;
viewer.addEventListener("close", () => {
  if (viewerReturn instanceof HTMLElement) viewerReturn.focus({preventScroll:true});
  viewerReturn = null;
});
byId("prev").onclick = () => view(collection, current - 1);
byId("forward").onclick = () => view(collection, current + 1);
viewer.addEventListener("keydown", event => {
  if (collection.length < 2) return;
  if (event.key === "ArrowRight") view(collection, current + 1);
  if (event.key === "ArrowLeft") view(collection, current - 1);
});
viewer.addEventListener("click", e => {
  if (e.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) viewer.close();
});
byId("secret").onclick = () => view([{title: "Just between us ♡", note: SECRET}], 0);

const cover = { key: "cover", caption: "Adam & Hanah", note: "Since 20.06.2026, and counting." };
byId("cover").append(photo(cover, 4, "You & me, sayang ♡", () => view([cover], 0)));
STORY.forEach((item, index) => {
  const row = el("article", "memory unseen");
  const text = el("div", "details");
  if (item.date) text.append(el("p", "eyebrow", item.date));
  text.append(el("h3", "", item.title), el("p", "", item.note));
  row.append(photo(item, index % 2 ? 4 : -4, "", () => view(STORY, index)), text);
  byId("story").append(row);
  onView(row, () => row.classList.replace("unseen", "seen"));
});
GALLERY.forEach((item, index) => {
  const angle = [-4, 3, -2, 5, 3, -5, 4, -3][index % 8];
  byId("album").append(photo(item, angle, item.caption, () => view(GALLERY, index)));
});
const available = [cover, ...GALLERY, ...STORY].filter(item => PHOTOS[item.key]?.trim());
const floaters = document.querySelector(".floaters");
floaters.append(photo(available[0] || cover, -8), photo(available[1] || STORY[5], 10));

REASONS.forEach(([reason, note], i) => {
  const button = el("button", "reason");
  const front = el("span", "front", reason);
  const back = el("span", "back-note", note);
  front.dataset.number = two(i + 1) + " ♡";
  button.append(front, back);
  function flip(open) {
    button.setAttribute("aria-pressed", open);
    front.setAttribute("aria-hidden", open);
    back.setAttribute("aria-hidden", !open);
  }
  flip(false);
  button.onclick = () => flip(button.getAttribute("aria-pressed") === "false");
  byId("reasons").append(button);
});

let nameIndex = 0;
function showName() {
  const [name, note] = NICKNAMES[nameIndex];
  byId("nickname").textContent = name;
  byId("nick-note").textContent = note;
}
showName();
byId("choose").onclick = () => {
  nameIndex = (nameIndex + 1 + Math.floor(Math.random() * (NICKNAMES.length - 1))) % NICKNAMES.length;
  showName();
};

// Anyone can reach the same ending, whatever their answers.
let quizIndex = 0;
function showQuestion(focus = false) {
  const question = QUIZ[quizIndex];
  const next = byId("next");
  byId("options").replaceChildren();
  byId("feedback").textContent = "";
  next.hidden = true;
  if (!question) {
    byId("step").textContent = "All five, my love";
    byId("question").textContent = "Congratulations! You won my heart anyway ♡";
    next.textContent = "Play again";
    next.hidden = false;
  } else {
    byId("step").textContent = "Question " + (quizIndex + 1) + " of " + QUIZ.length;
    byId("question").textContent = question.q;
    question.options.forEach((option, i) => {
      const button = el("button", "", option);
      button.onclick = () => {
        button.classList.add("picked");
        for (const choice of byId("options").children) choice.disabled = true;
        byId("feedback").textContent = i + 1 === question.correct ? question.yes : question.no;
        next.textContent = quizIndex + 1 === QUIZ.length ? "See the result" : "Next question";
        next.hidden = false;
        next.focus({preventScroll:true});
      };
      byId("options").append(button);
    });
  }
  if (focus) byId("question").focus();
}
showQuestion();
byId("next").onclick = () => {
  quizIndex = quizIndex === QUIZ.length ? 0 : quizIndex + 1;
  showQuestion(true);
};

// Explicit UTC offset keeps the dates consistent on phones in other time zones.
const start = Date.parse("2026-06-20T00:00:00+08:00");
const yearOne = Date.parse("2027-06-20T00:00:00+08:00");
function splitSeconds(value) {
  const s = Math.max(0, value);
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
}
function updateClock(now = Date.now()) {
  const parts = splitSeconds(Math.floor((now - start) / 1000));
  ["days", "hours", "minutes", "seconds"].forEach((key, i) => byId(key).textContent = two(parts[i]));
  const [d, h, m, s] = splitSeconds(Math.ceil((yearOne - now) / 1000));
  byId("countdown").textContent = now < yearOne
    ? d + "d " + two(h) + "h " + two(m) + "m " + two(s) + "s until our first anniversary ♡"
    : now < yearOne + 86400000 ? "Happy first anniversary, sayang! ♡" : "Our first year together, 20 June 2027 ♡";
}

// Preserve the page height during typing so that reading never shifts the next section.
function typing(node, text, speed) {
  node.replaceChildren();
  const words = document.createTextNode("");
  const space = el("span", "", text);
  space.style.visibility = "hidden";
  space.setAttribute("aria-hidden", "true");
  node.append(words, space);
  let index = 0;
  let timer;
  function finish() {
    clearInterval(timer);
    node.textContent = text;
  }
  if (reduced.matches) finish();
  else timer = setInterval(() => {
    index += speed;
    if (index >= text.length || reduced.matches) finish();
    else {
      words.data = text.slice(0, index);
      space.textContent = text.slice(index);
    }
  }, 45);
  return finish;
}
typing(byId("petnames"), byId("petnames").textContent, 1);
byId("letter").textContent = LETTER;
byId("letter").style.visibility = "hidden";
let completeLetter;
function fullLetter() {
  if (completeLetter) completeLetter();
  byId("letter").textContent = LETTER;
  byId("letter").style.visibility = "visible";
  byId("show-letter").hidden = true;
}
byId("show-letter").onclick = fullLetter;
onView(byId("letter"), () => {
  if (reduced.matches || byId("show-letter").hidden) return fullLetter();
  byId("letter").style.visibility = "visible";
  completeLetter = typing(byId("letter"), LETTER, 4);
  setTimeout(fullLetter, Math.ceil(LETTER.length / 4) * 45 + 200);
});

const vows = [...byId("vows").children];
vows.forEach(line => line.classList.add("unseen"));
let fullVows = false;
function showVows() {
  fullVows = true;
  vows.forEach(line => line.classList.remove("unseen"));
  byId("skip").hidden = true;
  byId("proposal").hidden = false;
}
byId("skip").onclick = () => { showVows(); byId("forever").focus(); };
onView(byId("vows"), async () => {
  if (reduced.matches) return showVows();
  for (const line of vows) {
    if (fullVows) return;
    line.classList.replace("unseen", "fade-in");
    await wait(line === vows.at(-1) ? 3000 : 1150);
  }
  showVows();
});
byId("think").onclick = () => {
  byId("think").hidden = true;
  byId("forever").hidden = true;
  byId("reply").hidden = false;
  byId("okay").focus();
};
function celebrate() {
  byId("invitation").hidden = true;
  byId("celebration").hidden = false;
  [...byId("celebration").children].forEach((p, i) => p.style.animationDelay = (i * .28) + "s");
  byId("promise").focus({preventScroll:true});
  byId("celebration").scrollIntoView({block:"center", behavior:reduced.matches ? "auto" : "smooth"});
  if (reduced.matches) return;
  const colours = ["#973e52", "#d99095", "#b55062", "#c08a4f"];
  for (let i=0; i<46; i++) {
    const piece = el("span", "confetti", i % 3 ? "♥" : "✦");
    piece.setAttribute("aria-hidden", "true");
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.color = colours[i % colours.length];
    piece.style.fontSize = 14 + Math.random() * 18 + "px";
    piece.style.setProperty("--sway", (Math.random() - .5) * 32 + "vw");
    piece.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.append(piece);
    setTimeout(() => piece.remove(), 4700);
  }
}
byId("okay").onclick = byId("forever").onclick = celebrate;

const audio = byId("audio");
const music = byId("music");
async function playMusic() {
  try { await audio.play(); }
  catch {
    music.hidden = true;
    byId("music-error").hidden = false;
    setTimeout(() => byId("music-error").hidden = true, 3600);
  }
}
audio.onplay = () => music.textContent = "Ⅱ Pause";
audio.onpause = () => music.textContent = "♫ Play";
music.onclick = () => audio.paused ? playMusic() : audio.pause();

function progress() {
  const range = document.documentElement.scrollHeight - innerHeight;
  byId("progress").style.transform = "scaleX(" + (range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0) + ")";
}
async function openBook() {
  if (byId("welcome").classList.contains("opening")) return;
  if (SONG.trim()) {
    audio.src = SONG.trim();
    audio.volume = .35;
    music.hidden = false;
    playMusic();
  }
  byId("welcome").classList.add("opening");
  if (!reduced.matches) await wait(1150);
  byId("welcome").hidden = true;
  byId("book").hidden = false;
  updateClock();
  setInterval(updateClock, 1000);
  window.scrollTo(0, 0);
  byId("title").focus({preventScroll:true});
  window.addEventListener("scroll", progress, {passive:true});
  window.addEventListener("resize", progress);
  progress();
}
byId("open").onclick = byId("envelope").onclick = openBook;
