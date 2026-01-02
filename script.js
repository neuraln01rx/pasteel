const music = document.getElementById("music");
const experience = document.getElementById("experience");
const intro = document.querySelector(".intro");
const card = document.querySelector(".card");
const response = document.querySelector(".response");

let state = "idle";

/* ---------- TAP TO START ---------- */
document.addEventListener("click", startExperience, { once: true });

function startExperience() {
  if (state !== "idle") return;
  state = "tapped";

  music.currentTime = 0;
  music.volume = 0;
  music.play();

  fadeInMusic();

  intro.style.display = "none";
  card.classList.remove("hidden");
}

/* ---------- AUDIO FADE ---------- */
function fadeInMusic() {
  const fade = setInterval(() => {
    if (music.volume < 0.5) {
      music.volume += 0.02;
    } else {
      clearInterval(fade);
    }
  }, 100);
}

function softenMusic() {
  const fade = setInterval(() => {
    if (music.volume > 0.25) {
      music.volume -= 0.02;
    } else {
      clearInterval(fade);
    }
  }, 100);
}

/* ---------- ANSWERS ---------- */
const choices = document.querySelector(".choices");

document.querySelectorAll(".choice.yes").forEach(btn => {
  btn.addEventListener("click", e => {
    e.stopPropagation();

    if (state !== "tapped") return;
    state = "answered";

    softenMusic();

    // hide all buttons
    choices.style.display = "none";

    // show response
    response.classList.remove("hidden");
  });
});

/* ---------- GENTLE NO ---------- */
const noBtn = document.querySelector(".choice.no");
let noMoved = false;

noBtn.addEventListener("mouseenter", () => {
  if (noMoved) {
    noBtn.remove();
    return;
  }
  noMoved = true;
  noBtn.style.transform = "translateY(-40px)";
  noBtn.style.opacity = "0";
  setTimeout(() => noBtn.remove(), 600);
});


/* ---------- PETALS ---------- */
/* ===============================
   CANVAS — SOFT BRUSH STROKES
   =============================== */

const canvas = document.getElementById("petals");
const ctx = canvas.getContext("2d");

/* ---- Resize Canvas ---- */
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* ---- Brush Particles ---- */
const BRUSH_COUNT = 30;
const brushes = [];

for (let i = 0; i < BRUSH_COUNT; i++) {
  brushes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: 20 + Math.random() * 35,
    speedY: 0.15 + Math.random() * 0.35,
    speedX: Math.random() * 0.2 - 0.1,
    rotation: Math.random() * Math.PI,
    opacity: 0.06 + Math.random() * 0.12
  });
}

/* ---- Draw Single Brush Stroke ---- */
function drawBrush(x, y, size, rot, o) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  const gradient = ctx.createLinearGradient(-size, 0, size, 0);
  gradient.addColorStop(0, `rgba(120,90,80,0)`);
  gradient.addColorStop(0.5, `rgba(160,120,100,${o})`);
  gradient.addColorStop(1, `rgba(120,90,80,0)`);

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 1.4, size * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/* ---- Animation Loop ---- */
function animateBrushes() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  brushes.forEach(b => {
    b.y += b.speedY;
    b.x += b.speedX;
    b.rotation += 0.0006;

    // Reset when leaving screen
    if (b.y > canvas.height + 60) {
      b.y = -60;
      b.x = Math.random() * canvas.width;
    }

    drawBrush(b.x, b.y, b.size, b.rotation, b.opacity);
  });

  requestAnimationFrame(animateBrushes);
}

animateBrushes();
