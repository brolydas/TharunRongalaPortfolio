const menuButton = $("#hamb");
function menuState(open) {
  $("#menu").classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}
menuButton.onclick = () => menuState(!$("#menu").classList.contains("open"));
$("#menu").onclick = () => menuState(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menuState(false);
});
const turn = $("#turn canvas"),
  runner = $("#runner"),
  ridge = $("#ridge"),
  vista = $("#vista"),
  pen = vista.getContext("2d");

const spinKnight = knightCanvas(turn),
  runKnight = knightCanvas(runner);
let angle = 0;
function spin() {
  spinKnight(0, {
    side: angle % 2 === 1,
    back: angle === 2,
    left: angle === 3,
  });
}
$("#turn").onclick = () => {
  angle = (angle + 1) % 4;
  spin();
};
let station = -1;
const found = new Set(),
  action = $("#discover");
const position = (i) => 10 + (i * 80) / 6;
function landscape() {
  const w = (vista.width = ridge.clientWidth * 2),
    h = (vista.height = ridge.clientHeight * 2);
  pen.clearRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) {
    pen.save();
    pen.translate((position(i) * w) / 100, h * 0.34);
    pen.fillStyle = found.has(i) ? "#172833" : "#ffc068";
    pen.rotate(Math.PI / 4);
    pen.strokeStyle = "white";
    pen.lineWidth = 3;
    pen.fillRect(-11, -11, 22, 22);
    pen.strokeRect(-11, -11, 22, 22);
    pen.restore();
  }
}
function initTrail() {
  spin();
  runKnight(0, { side: true });
  landscape();
}
document.fonts.ready.then(initTrail);
new ResizeObserver(landscape).observe(ridge);
window.addEventListener("resize", landscape);
function travel(i) {
  const dest = Math.min(6, Math.max(0, i)),
    left = (position(dest) * ridge.clientWidth) / 100 < runner.offsetLeft;
  station = dest;
  found.add(dest);
  $("#list").children[dest].classList.add("found");
  $("output").textContent =
    found.size === 7 ? "Trail complete" : found.size + " / 7 found";
  action.textContent = names[dest];
  $("#west").disabled = dest === 0;
  $("#east").disabled = dest === 6;

  const distance = Math.abs(
    (position(dest) / 100) * ridge.clientWidth - runner.offsetLeft,
  );
  const steps = Math.max(
    2,
    Math.round((distance * 285) / runner.clientHeight / 66),
  );
  gsap.to(runner, {
    left: position(dest) + "%",
    duration: reduced.matches ? 0 : Math.min(2.4, steps * 0.16),
    ease: "none",
    overwrite: true,
    onUpdate() {
      const p = this.progress();
      runKnight(p, {
        left,
        side: true,
        walk: Math.min(1, (1 - p) * 10),
        phase: p * Math.PI * steps,
      });
    },
    onComplete() {
      runKnight(0);
      runner.dispatchEvent(new Event("arrival"));
    },
  });
  landscape();
}
ridge.onclick = (e) =>
  travel(
    Math.round(
      ((((e.clientX - ridge.getBoundingClientRect().left) / ridge.clientWidth) *
        100 -
        10) *
        6) /
        80,
    ),
  );
$("#west").onclick = () => travel(station - 1);
$("#east").onclick = () => travel(station + 1);
action.onclick = () =>
  station < 0
    ? travel(0)
    : (location.hash = "case-study-" + projects[station].id);
document.addEventListener("keydown", (e) => {
  const rect = ridge.getBoundingClientRect();
  if (modal.open || rect.top < 0 || rect.bottom > innerHeight) return;
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    travel(station + (e.key === "ArrowLeft" ? -1 : 1));
  }
  if (e.key === "Enter" && document.activeElement === ridge) action.click();
});
$("#copy").onclick = async function () {
  const email = $("#contact>a").textContent;
  try {
    await navigator.clipboard.writeText(email);
    this.textContent = "Email copied";
  } catch {
    window.prompt("Copy my email address", email);
  }
};
