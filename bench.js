// The coordinates below are in the illustration's 1536 × 1024 space.
(() => {
  const stage = document.querySelector("#bench"),
    canvas = stage.querySelector("canvas"),
    c = canvas.getContext("2d");
  const floor = 745,
    seat = 685,
    center = 1040,
    tau = 2 * Math.PI;
  const ink = "#100f20",
    mask = "#faeee3",
    shade = "#c9c4d0",
    plum = "#774960",
    light = "#ac6c7d",
    dark = "#362940";
  const unit = (n) => Math.max(0, Math.min(1, n));
  function ease(n) {
    n = unit(n);
    return n * n * (3 - 2 * n);
  }
  const mix = (a, b, p) => a + (b - a) * p;
  const paths = new Map();
  function shape(d, fill, edge = ink, width = 3.1) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    const path = paths.get(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(path);
    }
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = width;
      c.stroke(path);
    }
  }
  function oval(x, y, rx, ry, fill, a = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, a, 0, tau);
    c.fillStyle = fill;
    c.fill();
  }
  function joint(x, y, angle, draw) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    draw();
    c.restore();
  }
  function mirror(fn) {
    for (const side of [1, -1]) {
      c.save();
      c.scale(side, 1);
      fn(side);
      c.restore();
    }
  }
  function frond() {
    shape(
      "M0 0Q-28 -3 -35 -32Q-20 -29 -15 -32Q-28 -39 -26 -52Q-4 -40 0 0Z",
      plum,
    );
    shape("M0 0Q-9 -21 -23 -36", null, dark, 1.6);
  }
  function eye(x, y, slant, sleep, rx) {
    joint(x, y, slant, () => {
      if (sleep < 0.93) oval(0, sleep * 4, rx, 15 * (1 - sleep), ink);
      if (sleep > 0.65) {
        c.globalAlpha *= unit((sleep - 0.65) / 0.28);
        shape("M-10 2Q0 13 10 2", null, ink, 3.6);
      }
    });
  }
  function front(sleep, sway) {
    mirror(() => joint(-32, -34, -1.48 + sway, frond));
    // One uninterrupted ink contour from the cheek to the tips of both horns.
    shape(
      "M-39 -65C-81 -85 -74 -132 -29 -149Q-56 -126 -51 -106L-39 -111Q-57 -87 -22 -77Q0 -82 22 -77Q57 -87 39 -111L51 -106Q56 -126 29 -149C74 -132 81 -85 39 -65C65 -15 34 0 0 0C-34 0 -65 -15 -39 -65Z",
      mask,
    );
    shape(
      "M-39 -65Q-53 -77 -55 -88Q-45 -77 -32 -73Q-54 -13 -4 -2Q-58 -3 -39 -65Z",
      shade,
      null,
    );
    shape(
      "M-26 -70L-33 -87Q-18 -88 -9 -81L0 -98L9 -81Q18 -88 33 -87L26 -70L0 -46Z",
      plum,
    );
    shape("M0 -46Q-21 -76 0 -99Q22 -74 0 -46Z", light, ink, 2.4);
    shape("M0 -49L0 -84M0 -65L9 -77M0 -60L-10 -73", null, plum, 1.7);
    mirror((side) => eye(-21, -28, -0.37, sleep, 8.7));
  }
  function profile(sway) {
    joint(-23, -35, -1.68 + sway, frond);
    shape("M32 -62Q67 -101 38 -137Q82 -104 46 -60Z", shade);
    shape(
      "M-30 -66Q4 -96 39 -66C64 -43 53 1 25 1C-15 1 -48 -13 -30 -66Z",
      mask,
    );
    shape("M-27 -66Q-31 -15 20 -1Q-44 1 -27 -66", shade, null);
    shape(
      "M34 -60Q26 -100 -24 -103L-8 -87Q-30 -94 -44 -84Q-18 -66 5 -68Z",
      plum,
    );
    shape("M32 -62Q14 -110 -24 -112Q-11 -84 32 -62Z", light);
    shape("M25 -71L-8 -98M7 -86L2 -100", null, plum, 1.7);
    shape(
      "M-6 -62C-74 -66 -79 -128 -35 -150Q-56 -124 -46 -102L-31 -110Q-51 -78 -9 -75Z",
      mask,
    );
    shape("M-49 -81Q-29 -68 -10 -69L-8 -64Q-35 -65 -49 -81", shade, null);
    eye(30, -29, -0.28, 0, 9.5);
  }
  function leg(side, phase, walk, sit, t) {
    // Support foot moves backwards at the walking speed, trailing foot swings through.
    const f = (phase / tau + (side > 0 ? 0.5 : 0)) % 1;
    const swing = f < 0.5 ? 0 : Math.sin((f - 0.5) * tau);
    const stride = walk * (f < 0.5 ? 1 - 4 * f : 2 * ease(2 * f - 1) - 1);
    const hip = side * (12 - 7 * walk);
    const x =
      hip +
      stride * 20 +
      side * sit * 5 +
      sit * Math.sin(t * 2.4 + side * 0.75) * 3;
    const y = 56 - walk * swing * 18 - sit * 16;
    const knee = hip + stride * 10 + walk * swing * 14;
    c.beginPath();
    c.moveTo(hip - 12, -13);
    c.quadraticCurveTo(knee - 9, 22, x - 4, y - 4);
    c.quadraticCurveTo(x, y + 5, x + 5, y - 4);
    c.quadraticCurveTo(knee + 11, 19, hip + 13, -13);
    c.closePath();
    c.fillStyle = side < 0 ? "#161326" : "#221c2d";
    c.fill();
    c.lineWidth = 2.6;
    c.strokeStyle = ink;
    c.stroke();
  }
  function mantle(walk, sit, t, phase) {
    const wave =
      Math.sin(phase * 2 - 0.9) * 0.075 * walk + Math.sin(t * 2.1) * 0.024;
    c.save();
    c.translate(0, -55);
    c.scale(1 + 0.12 * sit, 1 - 0.14 * sit);
    joint(-8, 0, walk * 0.53 + wave, () => {
      shape(
        "M-3 -2C-28 6 -28 43 -59 70Q-40 72 -30 68L-33 79L-21 71L-17 78Q-3 65 9 18Z",
        dark,
      );
      shape(
        "M-4 1Q-26 12 -33 39Q-46 57 -60 60L-45 61L-49 70Q-11 60 5 16Z",
        plum,
      );
      shape("M-10 11Q-21 51 -48 58Q-36 50 -29 36Z", "#50324b", null);
    });
    shape("M-19 4Q-36 39 -23 57Q-15 67 24 57L19 9Z", ink);
    joint(0, 4, 0.25 * walk + wave, () => {
      shape("M0 -3C-15 3 -50 26 -48 67Q-39 57 -31 57L-31 71Q-5 53 2 11Z", plum);
      shape("M0 1Q-20 15 -36 41Q-29 37 -12 19L-25 49Q-4 33 0 1Z", dark, null);
      oval(-34, 48, 2.4, 5, ink, 0.57);
    });
    joint(0, 3, walk * 0.23 - wave, () => {
      shape("M-1 0Q43 8 43 55L38 52L36 68Q9 50 -1 0Z", "#563853");
      shape("M3 9L30 51L18 43Z", dark, null);
    });
    shape("M-29 16Q-24 -20 17 -10L30 9Q11 6 2 12Q-1 7 -29 16Z", plum);
    shape("M-23 10Q-12 -10 20 -3L24 3Q6 -3 -23 10Z", light, null);
    const clasp = walk * 16;
    oval(clasp, 8, 9, 9, ink);
    oval(clasp, 8, 6.6, 6.6, "#d4a087");
    joint(clasp, 8, 0, () =>
      shape("M0 5Q-8 1 -4 -3Q0 -2 0 2Q1 -3 4 -3Q7 1 0 5Z", dark, null),
    );
    oval(clasp - 1, 22, 2.5, 4, "#f0ccb2");
    c.restore();
    if (sit > 0) {
      c.save();
      c.globalAlpha *= sit;
      mirror(() => {
        oval(-13, 0, 11, 14, ink);
        oval(-13, 1, 8, 11, "#251f31");
        shape("M-18 -5Q-13 -10 -8 -5", null, "#594059", 1.6);
      });
      c.restore();
    }
  }
  function actor(t) {
    const p = unit(t / 2.8);
    const distance = p < 0.9 ? p / 0.95 : 1 - (1 - p) ** 2 / 0.19;
    const phase = distance * 10 * Math.PI,
      walk = 1 - ease((p - 0.89) / 0.11);
    const turn = ease((t - 2.53) / 0.36),
      sit = ease((t - 2.98) / 0.57),
      sleep = ease((t - 3.63) / 0.47);
    const x = mix(640, center, distance),
      y =
        mix(floor - 56, seat, sit) +
        Math.sin(Math.PI * unit((t - 2.77) / 0.34)) * 7 -
        16 * Math.sin(sit * Math.PI);
    c.save();
    c.globalAlpha = ease(t / 0.48);
    oval(x, floor, 35 - 14 * sit, 5, "#070c2099");
    c.translate(x, y);
    leg(-1, phase, walk, sit, t);
    leg(1, phase, walk, sit, t);
    c.translate(0, walk * 2.8 * Math.cos(phase * 2) + Math.sin(t * 2.3) * 1.15);
    mantle(walk, sit, t, phase);
    joint(
      walk * 6,
      -55 + sit * 10 + sleep * 6,
      walk * 0.055 + sleep * (-0.13 + 0.016 * Math.sin(t * 2.2)),
      () => {
        if (turn < 0.5) profile(Math.sin(phase) * 0.08);
        else front(sleep, 0.023 * Math.sin(t * 2));
      },
    );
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
      ctx.clearRect(0, 0, 1536, 1024);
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
