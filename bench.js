// The coordinates below are in the illustration's 1536 × 1024 space.
(() => {
  const stage = document.querySelector("#bench"),
    canvas = stage.querySelector("canvas"),
    c = canvas.getContext("2d");
  const floor = 745,
    seat = 685,
    center = 1040,
    tau = 2 * Math.PI;

  const unit = (n) => Math.max(0, Math.min(1, n));
  const ease = (n) => {
    n = unit(n);
    return n * n * (3 - 2 * n);
  };
  const paint = knightRig(c);
  function oval(x, y, w, h, color) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, tau);
    c.fill();
  }
  function actor(time) {
    // Quick approach, braking stance, short hold and a seated landing.
    const t = Math.max(0, time - 0.18);
    const u = unit(t / 1.12);
    const d = u < 0.84 ? u / 0.92 : 1 - (1 - u) ** 2 / 0.2944;
    const x = center - 396 * (1 - d);
    const phase = d * 6 * Math.PI,
      walk = 1 - ease((u - 0.82) / 0.18);
    const sit = ease((t - 1.5) / 0.25),
      sleep = ease((t - 2.08) / 0.57);
    const brake = Math.sin(unit((t - 0.96) / 0.31) * Math.PI);
    const y =
      floor - 56 + (seat - floor + 56) * sit - 14 * Math.sin(sit * Math.PI);
    c.save();
    c.globalAlpha = ease(t / 0.17);
    for (let i = 0; i < 6; i++) {
      const age = unit((t - 0.15 - i * 0.17) / 0.49);
      if (age > 0 && age < 1)
        for (let j = 0; j < 5; j++) {
          oval(
            628 + i * 66 - age * (25 + j * 8),
            floor - 3 - Math.sin(age * Math.PI) * (4 + j * 3),
            4 + age * 12,
            3 + age * 6,
            "rgba(201,226,252," + 0.28 * (1 - age) + ")",
          );
        }
    }
    oval(x, floor, 35 - 14 * sit, 5, "#070c20bb");
    c.save();
    c.translate(x, y);
    paint(t, { phase, walk, sit, sleep, side: t < 1.09, brake });
    c.restore();
    const ring = unit((t - 1.71) / 0.62);
    if (ring > 0 && ring < 1) {
      c.globalAlpha = Math.pow(1 - ring, 2);
      c.lineWidth = 2;
      c.strokeStyle = "#fff4cd";
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.ellipse(
          center,
          seat,
          35 + ring * (120 + i * 30),
          7 + ring * 22,
          (i - 1) * 0.22,
          0,
          tau,
        );
        c.stroke();
      }
      for (let i = 0; i < 14; i++)
        oval(
          center + Math.sin(i * 74) * ring * 163,
          seat - ring * (40 + i * 9),
          1.6,
          3,
          "#fff8dc",
        );
    }
    c.restore();
  }
  function cavern(t) {
    for (let i = 0; i < 32; i++) {
      const f = i * 0.19 + t * 0.64;
      const x = 774 + ((i * 73) % 468) + Math.sin(f) * 6;
      if (x > 896 && x < 1186) continue;
      const y = 649 + ((i * 157) % 76);
      oval(
        x,
        y,
        3 + 7 * Math.abs(Math.sin(f)),
        0.8,
        "rgba(192,248,255," + (0.19 + 0.17 * Math.sin(f)) + ")",
      );
    }
    // A droplet from the hanging roots breaks into two thin ripples.
    const fall = (t % 4.8) / 1.16;
    if (fall < 1)
      oval(1195, 416 + 249 * fall * fall, 2.5, 3 + fall * 4, "#e7faff");
    for (const delay of [1, 1.19]) {
      const r = unit(fall - delay);
      if (r > 0 && r < 1) {
        c.beginPath();
        c.ellipse(1195, 665, 29 * r, 4 * r, 0, 0, tau);
        c.strokeStyle = "rgba(208,247,255," + 0.78 * (1 - r) + ")";
        c.lineWidth = 1.4;
        c.stroke();
      }
    }
  }
  function draw(t) {
    c.setTransform(canvas.width / 1536, 0, 0, canvas.height / 1024, 0, 0);
    c.clearRect(0, 0, 1536, 1024);
    c.lineJoin = "round";
    c.lineCap = "round";
    cavern(t);
    actor(t);
    for (let i = 0; i < 38; i++) {
      const f = t * (0.23 + (i % 6) * 0.035) + i;
      const x = 437 + ((i * 233) % 1090) + Math.cos(f) * 23;
      const y = 172 + ((i * 139) % 639) + Math.sin(f * 0.83) * 35;
      oval(
        x,
        y,
        0.9 + (i % 4) * 0.48,
        1 + (i % 4) * 0.45,
        "rgba(255,240,203," + (0.48 + 0.37 * Math.sin(f * 2)) + ")",
      );
    }
  }
  let raf = 0,
    started = null,
    last = -100,
    active = false,
    scrollFrame = 0;
  function tick(now) {
    if (started === null) started = now;
    if (now - last >= (now - started < 4300 ? 16 : 40)) {
      draw((now - started) / 1000);
      last = now;
    }
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    started = null;
    last = -100;
  }
  function play() {
    stop();
    if (reduced.matches) {
      draw(6);
      return;
    }
    draw(0);
    raf = requestAnimationFrame(tick);
  }
  function watch() {
    scrollFrame = 0;
    const box = stage.getBoundingClientRect();
    const base = box.top + (box.height * floor) / 1024;
    const visible = base < innerHeight * 0.98 && base > 0 && !document.hidden;
    if (!active && visible) {
      active = true;
      play();
    } else if (
      active &&
      (base > innerHeight + 40 || base < 0 || document.hidden)
    ) {
      active = false;
      stop();
      c.clearRect(0, 0, 1536, 1024);
    }
  }
  function queue() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(watch);
  }
  stage.addEventListener("click", play);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  document.addEventListener("visibilitychange", queue);
  reduced.addEventListener("change", () => {
    if (active) play();
  });
  document.fonts.ready.then(queue);
  queue();
})();
