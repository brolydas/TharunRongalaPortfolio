const names = [
  "Document retrieval",
  "Model monitoring",
  "Research agent",
  "Semantic search",
  "Image classification",
  "Multimodal search",
  "AR Sudoku",
];
const summaries = [
  "When a document answer lacks evidence, the agent searches again and checks the citations.",
  "A streaming pipeline tracks changes in model output and triggers retraining when quality drops.",
  "An agent breaks a research question into smaller searches and combines the findings.",
  "A transformer ranks passages by meaning, even when the query uses different words.",
  "A convolutional network learns to distinguish images from their visual features.",
  "Text and images share a search space so a written description can find a picture.",
  "A camera reads the puzzle, solves it and projects the missing digits onto the grid.",
];
const $ = (s) => document.querySelector(s),
  modal = $("dialog"),
  play = $("#play");
let current = -1,
  running = false;
$("#list").innerHTML = projects
  .map(
    (p, i) =>
      `<a href="#case-study-${p.id}"><h3>${names[i]}</h3><span>${summaries[i]}</span></a>`,
  )
  .join("");
function show(i) {
  current = i;
  const p = projects[i];
  $("#count").textContent = i + 1 + " / " + projects.length;
  $("article").innerHTML =
    `<h2>${names[i]}</h2><strong>${summaries[i]}</strong>` +
    p.implementation
      .map((s) => "<p>" + s.replace(/^([^:]+): /, "<b>$1</b> — ") + "</p>")
      .join("") +
    "<p>" +
    Object.values(p.stack).join(", ") +
    "</p>" +
    (p.githubUrl
      ? `<a href="${p.githubUrl}">View source on GitHub</a>`
      : i === 2
        ? '<a href="https://huggingface.co/brolydas">Hugging Face profile</a>'
        : "");
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  if (!reduced.matches)
    Motion.animate(
      $("article"),
      { transform: ["translateY(16px)", "translateY(0)"] },
      { duration: 0.3 },
    );
}
function route() {
  const i = projects.findIndex((p) => location.hash === "#case-study-" + p.id);
  if (i >= 0) show(i);
  else modal.close();
}
window.onhashchange = route;
route();
modal.onclose = () => {
  if (location.hash.startsWith("#case-study-"))
    history.replaceState(null, "", location.pathname + location.search);
};
$("#closeCase").onclick = () => modal.close();
function step(d) {
  const i = (current + d + 7) % 7;
  history.replaceState(null, "", "#case-study-" + projects[i].id);
  show(i);
}
$("#back").onclick = () => step(-1);
$("#forward").onclick = () => step(1);
function move(dir) {
  if (running) return;
  current = current < 0 ? (dir > 0 ? 0 : 6) : (current + dir + 7) % 7;
  play.textContent = names[current];
  if (reduced.matches) return;
  running = true;

  const motion = { progress: 0 };
  const stride = Math.min(innerWidth * 0.105, sprite.clientHeight * 0.38);
  gsap.to(motion, {
    progress: 1,
    duration: 0.79,
    ease: "none",
    onUpdate() {
      const progress = motion.progress,
        back = progress > 0.5;
      const offset = Math.sin(progress * Math.PI);
      $("#knight").style.translate = dir * stride * offset + "px";
      heroState = {
        side: true,
        left: back ? dir === 1 : dir === -1,
        walk: Math.abs(Math.cos(progress * Math.PI)),
        phase: (back ? 4 - 2 * offset : 2 * offset) * Math.PI,
      };
    },
    onComplete() {
      heroState = null;
      running = false;
      $("#knight").style.translate = "";
    },
  });
}
$("#knight").onclick = $("#next").onclick = () => move(1);
$("#prev").onclick = () => move(-1);
play.onclick = () =>
  (location.hash = "case-study-" + projects[Math.max(current, 0)].id);
document.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const dir = e.key === "ArrowRight" ? 1 : -1;
  if (modal.open) step(dir);
  else if (scrollY < hero.clientHeight * 0.5) move(dir);
});
const audio = $("audio");
audio.volume = 0.13;
$("#sound").onclick = async function () {
  try {
    if (audio.paused) await audio.play();
    else audio.pause();
    this.setAttribute("aria-pressed", String(!audio.paused));
    this.querySelector("span").textContent = audio.paused
      ? "Sound off"
      : "Sound on";
  } catch {
    this.querySelector("span").textContent = "Audio unavailable";
  }
};
