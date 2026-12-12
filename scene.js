const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const land = document.querySelector("#land"),
  ctx = land.getContext("2d");
const title = document.querySelector("h1"),
  hero = document.querySelector("#home");
function paint() {
  const w = hero.clientWidth,
    h = hero.clientHeight,
    m = w <= 760,
    d = Math.min(devicePixelRatio, 2);
  title.style.transform = "none";
  title.style.transform =
    "scale(" +
    (w * 0.933) / title.offsetWidth +
    "," +
    (h * (m ? 0.245 : 0.26)) / title.offsetHeight +
    ")";
  land.width = w * d;
  land.height = h * d;
  ctx.scale(d, d);
  let seed = 7132;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function tree(x, y, size) {
    ctx.fillRect(x - size * 0.01, y - size, size * 0.02, size + 2);
    for (let i = 1; i < 23; i++) {
      const a = i / 24,
        b = y - size + a * size,
        r = size * (0.02 + 0.16 * a) * (0.5 + rand() * 0.6);
      ctx.beginPath();
      ctx.moveTo(x, b - size * 0.17);
      for (let j = 0; j <= 10; j++)
        ctx.lineTo(
          x + r * (j / 5 - 1),
          b + size * (rand() * 0.06 + Math.abs(j - 5) * 0.01),
        );
      ctx.fill();
    }
  }
  const layers = [
    "#c4d3db",
    "#abbfc9",
    "#8da6b3",
    "#658390",
    "#405e6d",
    "#263f4b",
    "#162730",
  ];
  layers.forEach((color, k) => {
    ctx.fillStyle = color;
    let noise = 0;
    for (let x = 0; x <= w; x++) {
      let t = x / w;
      noise = noise * 0.973 + (rand() - 0.5) * 3;
      const y =
        h *
          (0.68 +
            k * 0.043 -
            (0.17 + k * 0.01) * Math.abs(t - 0.5) * 2 +
            0.034 * Math.sin(t * 13 + k * 3) +
            0.018 * Math.sin(t * 28 + k) +
            0.008 * Math.cos(t * 60 + k) +
            (m ? 0.05 : 0)) +
        noise;
      ctx.fillRect(x, y, 1.4, h - y);
      if (k > 1 && rand() < 0.29)
        tree(x, y + 3, h * (0.012 + 0.002 * k * k) * (0.2 + rand()));
    }
  });
  ctx.fillStyle = "#101a21";
  for (let x = 0; x < w; x++) {
    let t = Math.abs(x / w - 0.5);
    let y =
      h * (0.769 + Math.max(0, t - 0.105) * 0.85) +
      rand() * 3 +
      Math.sin(x * 0.12) * 2;
    if (t > 0.115) y += Math.floor(t * 30) * 3;
    ctx.fillRect(x, y, 2, h);
    if (t > 0.36 && rand() < 0.045)
      tree(x, h * 0.93, h * (0.1 + 0.33 * rand()) * (t - 0.33) * 6);
  }
  ctx.fillRect(0, h * 0.84, w, h * 0.16);
  for (let i = 0; i < 110; i++) {
    const x = w * (0.39 + rand() * 0.22),
      y = h * 0.769;
    ctx.beginPath();
    ctx.moveTo(x, y + 4);
    ctx.lineTo(x + rand() * 9 - 5, y - rand() * 10);
    ctx.lineTo(x + 3, y + 4);
    ctx.fill();
  }
  ctx.strokeStyle = "#20313b";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 9; i++) {
    const x = w * (0.69 + 0.24 * rand()),
      y = h * (0.43 + 0.115 * rand()),
      r = 3 + rand() * 8;
    ctx.beginPath();
    ctx.moveTo(x - r, y - r * 0.4);
    ctx.quadraticCurveTo(x - 1, y - r * 0.45, x, y + 2);
    ctx.quadraticCurveTo(x + 2, y - r * 0.6, x + r, y - r * 0.7);
    ctx.stroke();
  }
}
document.fonts.ready.then(paint);
window.addEventListener("resize", paint);
const sheet = new Image(),
  sprite = document.querySelector("#sprite"),
  brush = sprite.getContext("2d");
function pose(n) {
  if (!sheet.naturalWidth) return;
  brush.clearRect(0, 0, 356, 520);
  const x = [32, 373, 718, 1085, 24, 358, 696][n],
    y = n < 4 ? 35 : 590;
  brush.drawImage(
    sheet,
    x,
    y,
    345,
    n < 4 ? 510 : 430,
    5,
    n < 4 ? 0 : 80,
    345,
    n < 4 ? 510 : 430,
  );
}
sheet.onload = () => pose(1);
sheet.src = "knight.webp";
hero.onpointermove = (e) => {
  if (reduced.matches || e.pointerType !== "mouse" || running) return;
  const dx = e.clientX / innerWidth - 0.5;
  sprite.style.transform = dx < 0 ? "scaleX(-1)" : "";
  pose(Math.abs(dx) < 0.09 ? 0 : Math.abs(dx) < 0.32 ? 1 : 2);
  gsap.to("#sun", { x: dx * 24, duration: 0.6, overwrite: true });
};
if (!reduced.matches)
  gsap.from(title, {
    clipPath: "inset(0 100% 0 0)",
    duration: 1,
    ease: "power3.out",
  });
