/* ===== GANTI FOTO & CAPTION DI SINI ===== */
const PHOTOS = [
  ["photos/foto1.jpg", "Senyum favoritku"],
  ["photos/foto2.jpg", "Kita, apa adanya"],
  ["photos/foto3.jpg", "Hari yang pengen aku ulang"],
  ["photos/foto4.jpg", "Sama kamu, semua terasa hangat"],
  ["photos/foto5.jpg", "Tawa yang aku kangenin"],
  ["photos/foto6.jpg", "Tempat pulangku"],
  ["photos/foto7.jpg", "Momen kecil, arti besar"],
  ["photos/foto8.jpg", "Semoga masih banyak cerita"]
];
const PASSWORD = "111126";

const LETTER = `Hi Caca 👋🏻
Gimana keadaanmu sekarang?? Aku kangen Ca..
Aku bikin website kecil ini khusus buat kamu. Aku mau minta maaf atas segala sikap dan perkataan aku yang mungkin udah bikin kamu kecewa, sedih, atau ngerasa nggak dihargai.
Aku sadar kemarin aku salah soal itu. Untuk yang kesekian kalinya, aku minta maaf soal repost IG itu yang bikin kamu sakit hati.
Aku setiap hari kepikiran, susah tidur mikirin kamu Ca.. Aku nggak mau komunikasi kita jadi kaya gini..
Aku cuma pengen semuanya bisa membaik. Aku tahu aku salah, dan aku benar-benar minta maaf ya, Ca.
Lovyuu caa... 💗`;

const $ = s => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
let current = "open", unlocked = false, job = 0, entry = "", busy = false;

/* ---------- Musik: satu elemen audio, tidak pernah restart ---------- */
const music = $("#music"), musicBtn = $("#musicBtn");
const play = () => music.play().catch(() => {});
music.volume = 0.6;
music.onplay = () => musicBtn.innerHTML = "❚❚ <span>Pause music</span>";
music.onpause = () => musicBtn.innerHTML = "▶ <span>Play music</span>";
music.onerror = () => musicBtn.textContent = "Musik belum tersedia";
musicBtn.onclick = () => music.paused ? play() : music.pause();
play();
addEventListener("click", e => { if (!e.target.closest("#musicBtn")) play(); }, { once: true });

/* ---------- Efek bunga ---------- */
const SHAPES = ["🌸", "🌷", "🌹", "🌺", "💗", "♥", "✨", "sakura", "sakura"];
function particle(x, y, frames, ms, shapes = SHAPES) {
  const el = document.createElement("b"), s = shapes[Math.floor(Math.random() * shapes.length)];
  if (s === "sakura") el.className = s; else el.textContent = s;
  el.style.cssText = `left:${x}px;top:${y}px;font-size:${rand(14, 32)}px;color:#d9607f`;
  $("#fx").append(el);
  el.animate(frames, { duration: ms, easing: "cubic-bezier(.2,.6,.4,1)", fill: "forwards" }).onfinish = () => el.remove();
}
function explode(n = 110) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), d = rand(80, Math.max(innerWidth, innerHeight) * .6);
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    particle(innerWidth / 2, innerHeight / 2, [
      { transform: "scale(0)", opacity: 1 },
      { transform: `translate(${x}px,${y}px) scale(1.3) rotate(${rand(-200, 200)}deg)`, opacity: 1, offset: .6 },
      { transform: `translate(${x}px,${y + 160}px) rotate(${rand(-360, 360)}deg)`, opacity: 0 }
    ], rand(1600, 2800));
  }
}
// kelopak jatuh sepanjang waktu, lebih ramai di halaman penutup
setInterval(() => {
  if (document.hidden) return;
  const end = current === "end";
  for (let i = 0; i < (end ? 4 : 1); i++)
    particle(rand(0, innerWidth), -40, [
      { transform: "none", opacity: .9 },
      { transform: `translate(${rand(-90, 90)}px,${innerHeight + 80}px) rotate(${rand(-360, 360)}deg)`, opacity: .6 }
    ], rand(5000, 9000), end ? ["🌸", "🌷", "🌹", "sakura"] : ["sakura"]);
  if (end) particle(rand(0, innerWidth), innerHeight, [
    { transform: "none", opacity: 1 },
    { transform: `translate(${rand(-60, 60)}px,-${innerHeight * .8}px)`, opacity: 0 }
  ], rand(4000, 7000), ["💗", "♥", "💕"]);
}, 500);

/* ---------- Typing ---------- */
const split = t => window.Intl && Intl.Segmenter
  ? Array.from(new Intl.Segmenter().segment(t), s => s.segment) : Array.from(t);
function type(el, text, speed, done) {
  const id = ++job, chars = split(text);
  let i = 0;
  el.textContent = "";
  (function next() {
    if (id !== job) return;
    if (i >= chars.length) return done();
    const c = chars[i++];
    el.textContent += c;
    setTimeout(next, /[.?!\n]/.test(c) ? speed * 6 : speed);
  })();
}
function letterDone() {
  $("#skip").classList.add("hidden");
  $("#toEnd").classList.remove("hidden");
}

/* ---------- Navigasi ---------- */
function go(id) {
  job++;
  current = id;
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === id));
  scrollTo(0, 0);
  if (id === "hello") {
    $(".later").classList.remove("show");
    type($("#hi"), "Hai, Caca sayang...", 120, () => $(".later").classList.add("show"));
  }
  if (id === "letter") {
    $("#skip").classList.remove("hidden");
    $("#toEnd").classList.add("hidden");
    type($("#text"), LETTER, 55, letterDone);
  }
  if (id === "pin") { entry = ""; busy = false; drawDots(); $("#msg").textContent = ""; }
}
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
$("#toPin").onclick = () => go(unlocked ? "letter" : "pin");
$("#skip").onclick = () => { job++; $("#text").textContent = LETTER; letterDone(); };
$("#envelope").onclick = e => {
  const env = e.currentTarget;
  env.disabled = true;
  env.classList.add("opened");
  play();
  setTimeout(explode, 500);
  setTimeout(() => go("hello"), 2200);
};

/* ---------- Galeri ---------- */
PHOTOS.forEach(([src, caption], i) => {
  const card = document.createElement("button");
  card.className = "polaroid";
  card.style.setProperty("--r", (i % 2 ? 2.5 : -2.5) + "deg");
  card.innerHTML = `<span class="photo">🌸</span><small>${caption}</small>`;
  const img = new Image();
  img.alt = caption;
  img.onload = () => card.firstChild.replaceChildren(img);
  img.src = src;
  card.onclick = () => {
    $("#zoom figure div").replaceChildren(card.firstChild.cloneNode(true));
    $("#zoom figcaption").textContent = caption;
    $("#zoom").showModal();
  };
  $("#grid").append(card);
});
$("#zoom").onclick = e => { if (e.target.closest("button") || e.target === $("#zoom")) $("#zoom").close(); };

/* ---------- PIN ---------- */
const SWEET = ["Hmm, belum tepat, sayang. Coba diingat lagi ya ♡", "Hampir... ingat hari kita mulai, Ca 🌸", "Nggak apa-apa, pelan-pelan aja. Aku tungguin 💗"];
let wrong = 0;
function drawDots() {
  $("#dots").innerHTML = [...Array(6)].map((_, i) => `<i class="${i < entry.length ? "on" : ""}"></i>`).join("");
}
function press(k) {
  if (busy) return;
  if (k === "⌫") entry = entry.slice(0, -1);
  else if (entry.length < 6) entry += k;
  drawDots();
  if (entry.length < 6) return;
  busy = true;
  if (entry === PASSWORD) {
    unlocked = true;
    $("#msg").textContent = "Kamu ingat ♡";
    explode();
    setTimeout(() => { if (current === "pin") go("letter"); }, 1800);
  } else {
    $("#msg").textContent = SWEET[wrong++ % SWEET.length];
    $("#dots").classList.add("shake");
    setTimeout(() => { $("#dots").classList.remove("shake"); entry = ""; busy = false; drawDots(); }, 700);
  }
}
["1","2","3","4","5","6","7","8","9","","0","⌫"].forEach(k => {
  const b = document.createElement(k ? "button" : "span");
  b.textContent = k;
  if (k) b.onclick = () => press(k);
  if (k === "⌫") b.setAttribute("aria-label", "Hapus");
  $("#pad").append(b);
});
addEventListener("keydown", e => {
  if (current !== "pin") return;
  if (/^\d$/.test(e.key)) press(e.key);
  if (e.key === "Backspace") press("⌫");
});
drawDots();
