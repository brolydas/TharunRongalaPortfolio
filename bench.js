// The coordinates below are in the illustration's 1536 × 1024 space.
(() => {
  const stage = document.querySelector("#bench"),
    canvas = stage.querySelector("canvas"),
    c = canvas.getContext("2d");
  const floor = 745,
    seat = 686,
    center = 1041,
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
  const story = sleepingStory(c, paint);
  function actor(time) {
    // Quick approach, braking stance, short hold and a seated landing.
    const t = Math.max(0, time - 0.18);
    const u = unit(t / 1.12);
    const d = u < 0.84 ? u / 0.92 : 1 - (1 - u) ** 2 / 0.2944;
    const x = center - 299 * (1 - d);
    const phase = d * 8 * Math.PI,
      walk = 1 - ease((u - 0.82) / 0.18);
    const sit = ease((t - 1.5) / 0.25),
      sleep = ease((t - 1.81) / 0.41);
    const brake = Math.sin(unit((t - 0.96) / 0.31) * Math.PI);
    const y =
      floor - 32 + (seat - floor + 32) * sit - 14 * Math.sin(sit * Math.PI);
    c.save();
    c.globalAlpha = ease(t / 0.17);
    for (let i = 0; i < 6; i++) {
      const age = unit((t - 0.15 - i * 0.17) / 0.49);
      if (age > 0 && age < 1)
        for (let j = 0; j < 5; j++) {
          oval(
            742 + i * 50 - age * (25 + j * 8),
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
    c.scale(0.567, 0.567);
    paint(t, {
      phase,
      walk,
      sit,
      sleep,
      look: sleep * 0.42,
      side: t < 1.09,
      brake,
    });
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
    if (t < 2.4) actor(t);
    else story(t);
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
  const control = document.querySelector("#storyPlay"),
    replay = document.querySelector("#storyReplay"),
    timeline = document.querySelector("#storyTime"),
    clock = document.querySelector("#storyClock");
  const duration = Number(timeline.max);
  let time = reduced.matches ? duration : 0,
    playing = !reduced.matches,
    visible = false,
    frame = 0,
    base = null,
    last = -1;
  function controls() {
    const stopped = !playing || time >= duration;
    control.classList.toggle("still", stopped);
    control.setAttribute(
      "aria-label",
      time >= duration
        ? "Replay animation"
        : playing
          ? "Pause animation"
          : "Play animation",
    );
  }
  function paintFrame() {
    draw(time);
    const n = Math.min(time, duration);
    timeline.value = n;
    timeline.style.setProperty("--elapsed", (n / duration) * 100 + "%");
    const label = "0:" + String(Math.floor(n)).padStart(2, "0") + " / 0:33";
    if (label !== clock.textContent) clock.textContent = label;
  }
  function tick(now) {
    if (base === null) base = now - time * 1000;
    if (now - last >= (time < duration ? 1000 / 45 : 1000 / 18)) {
      const finished = time >= duration;
      time = (now - base) / 1000;
      if (!finished && time >= duration) {
        if (reduced.matches) playing = false;
        controls();
      }
      paintFrame();
      last = now;
    }
    if (playing && visible) frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    base = null;
    last = -1;
    controls();
    paintFrame();
    if (visible && playing) frame = requestAnimationFrame(tick);
  }
  function restart() {
    time = 0;
    playing = true;
    update();
  }
  control.onclick = () => {
    if (time >= duration) return restart();
    playing = !playing;
    update();
  };
  replay.onclick = stage.onclick = restart;
  let resume = false;
  timeline.onpointerdown = () => {
    resume = playing && time < duration;
    playing = false;
    update();
  };
  timeline.oninput = () => {
    time = Number(timeline.value);
    playing = false;
    update();
  };
  timeline.onpointercancel = timeline.onchange = () => {
    playing = resume;
    resume = false;
    update();
  };
  reduced.addEventListener("change", () => {
    time = reduced.matches ? duration : 0;
    playing = !reduced.matches;
    update();
  });
  function watch() {
    const box = stage.getBoundingClientRect(),
      y = box.top + (box.height * floor) / 1024;
    const on = !document.hidden && y < innerHeight * 0.99 && y > 0;
    if (on !== visible) {
      visible = on;
      update();
    }
  }
  document.addEventListener("visibilitychange", watch);
  window.addEventListener("scroll", watch, { passive: true });
  window.addEventListener("resize", watch);
  document.fonts.ready.then(watch);
  update();
})();
