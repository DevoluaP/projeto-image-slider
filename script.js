const data = [
  {
    tag: "Nature",
    title: "Mountain Peaks",
    desc: "Explore the serene beauty of alpine landscapes.",
    gradient: "linear-gradient(135deg, #1a3a1a 0%, #4a7a2a 40%, #6a9a4a 100%)",
  },
  {
    tag: "Ocean",
    title: "Deep Blue Sea",
    desc: "The vast ocean holds mysteries beyond imagination.",
    gradient: "linear-gradient(135deg, #001a33 0%, #003d73 40%, #0066cc 100%)",
  },
  {
    tag: "City",
    title: "Urban Nights",
    desc: "City lights paint the night with vivid color.",
    gradient: "linear-gradient(135deg, #1a0033 0%, #330066 40%, #6600cc 100%)",
  },
  {
    tag: "Desert",
    title: "Golden Dunes",
    desc: "Endless sands sculpted by wind and time.",
    gradient: "linear-gradient(135deg, #332200 0%, #996600 40%, #cc9900 100%)",
  },
  {
    tag: "Forest",
    title: "Misty Woods",
    desc: "Ancient trees stand in tranquil silence.",
    gradient: "linear-gradient(135deg, #001a0d 0%, #004d26 40%, #009952 100%)",
  },
];

const slidesEl = document.getElementById("slides");
const dotsEl = document.getElementById("dots");
const thumbsEl = document.getElementById("thumbs");
let current = 0,
  timer;

data.forEach((s, i) => {
  const el = document.createElement("div");
  el.className = "slide" + (i === 0 ? " active" : "");
  el.innerHTML = `
    <div class="slide-bg" style="background:${s.gradient}"></div>
    <div class="slide-overlay"></div>
    <div class="slide-content">
      <div class="slide-tag">${s.tag}</div>
      <div class="slide-title">${s.title}</div>
      <div class="slide-desc">${s.desc}</div>
    </div>
  `;
  slidesEl.appendChild(el);

  const dot = document.createElement("div");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.addEventListener("click", () => goTo(i));
  dotsEl.appendChild(dot);

  const th = document.createElement("div");
  th.className = "thumb" + (i === 0 ? " active" : "");
  th.innerHTML = `<div class="thumb-bg" style="background:${s.gradient}"></div>`;
  th.addEventListener("click", () => goTo(i));
  thumbsEl.appendChild(th);
});

function goTo(n) {
  document.querySelectorAll(".slide")[current].classList.remove("active");
  document.querySelectorAll(".dot")[current].classList.remove("active");
  document.querySelectorAll(".thumb")[current].classList.remove("active");
  current = (n + data.length) % data.length;
  slidesEl.style.transform = `translateX(-${current * 100}%)`;
  document.querySelectorAll(".slide")[current].classList.add("active");
  document.querySelectorAll(".dot")[current].classList.add("active");
  document.querySelectorAll(".thumb")[current].classList.add("active");
  resetTimer();
}

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(() => goTo(current + 1), 4000);
}

document
  .getElementById("prev")
  .addEventListener("click", () => goTo(current - 1));
document
  .getElementById("next")
  .addEventListener("click", () => goTo(current + 1));
resetTimer();
