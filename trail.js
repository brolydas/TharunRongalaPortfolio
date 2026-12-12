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
function drawPose(canvas, n) {
  if (!sheet.naturalWidth) return;
  const c = canvas.getContext("2d");
  c.clearRect(0, 0, 345, 510);
  c.drawImage(sheet, [32, 373, 718, 1085][n], 35, 345, 510, 0, 0, 345, 510);
}
let angle = 0;
$("#turn").onclick = () => {
  angle = (angle + 1) % 4;
  drawPose(turn, angle);
};
let station = -1;
const found = new Set(),
  action = $("#discover");
const position = (i) => 10 + (i * 80) / 6;
function landscape() {
  const w = (vista.width = ridge.clientWidth * 2),
    h = (vista.height = ridge.clientHeight * 2);
  pen.drawImage(land, 0, 0, w, h);
  pen.fillStyle = "#101a21";
  pen.fillRect(0, h * 0.77, w, h * 0.23);
  for (let i = 0; i < 7; i++) {
    pen.save();
    pen.translate((position(i) * w) / 100, h * 0.55);
    pen.fillStyle = found.has(i) ? "#172833" : "#ff602a";
    pen.rotate(Math.PI / 4);
    pen.strokeStyle = "white";
    pen.lineWidth = 3;
    pen.fillRect(-11, -11, 22, 22);
    pen.strokeRect(-11, -11, 22, 22);
    pen.restore();
  }
}
function initTrail() {
  drawPose(turn, angle);
  drawPose(runner, 1);
  landscape();
}
sheet.addEventListener("load", initTrail);
document.fonts.ready.then(initTrail);
new ResizeObserver(landscape).observe(ridge);
window.addEventListener("resize", landscape);
function travel(i) {
  const dest = Math.min(6, Math.max(0, i)),
    left = dest < station;
  station = dest;
  found.add(dest);
  $("#list").children[dest].classList.add("found");
  $("output").textContent =
    found.size === 7 ? "Trail complete" : found.size + " / 7 found";
  action.textContent = names[dest];
  $("#west").disabled = dest === 0;
  $("#east").disabled = dest === 6;
  runner.style.transform = "translateX(-50%) scaleX(" + (left ? -1 : 1) + ")";
  if (!reduced.matches && sheet.naturalWidth) {
    const c = runner.getContext("2d");
    c.clearRect(0, 0, 345, 510);
    c.drawImage(sheet, 358, 590, 345, 430, 0, 80, 345, 430);
  } else drawPose(runner, 2);
  gsap.to(runner, {
    left: position(dest) + "%",
    duration: reduced.matches ? 0 : 0.4,
    ease: "power2.out",
    overwrite: true,
    onComplete: () => {
      drawPose(runner, 1);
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
