const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const hero = document.querySelector("#home"),
  title = hero.querySelector("h1");
let steerProject;
(() => {
  const get = (id) => document.getElementById(id);
  const world = get("world"),
    land = get("land"),
    distance = get("distance"),
    sky = get("air"),
    surface = get("road"),
    rider = get("knight"),
    sprite = get("sprite"),
    light = get("light"),
    ride = get("ride");
  const weather = mountainWeather(),
    drawBike = createRider(sprite);
  const air = sky.getContext("2d"),
    road = surface.getContext("2d");
  let w,
    h,
    bw,
    bh,
    sx,
    sy,
    targetX = 0,
    targetY = 0,
    orbit = 0,
    pitch = 0,
    lens = 0,
    zoom = 0,
    scrollZoom = 0,
    turn = 0;
  let moving = !reduced.matches,
    last = 0,
    t = 0,
    visible = false,
    raf,
    drag = null;
  const limit = (x, max = 1) => Math.max(-max, Math.min(max, x));
  const grains = Array.from({ length: 1100 }, (_, i) => [
    Math.random(),
    Math.random() * 2 - 1,
    Math.random(),
    Math.random(),
  ]);
  // Project the road into the lower quarter of the view. Samples approach
  // the camera at constant world speed, growing with reciprocal depth.
  function path(z) {
    return 0.52 - 0.088 * (z - 0.8) + 0.128 * Math.exp(-11 * (z - 0.685));
  }
  function roadFrame() {
    const width = surface.width,
      height = surface.height;
    road.clearRect(0, 0, width, height);
    if (!land.naturalWidth) return;
    const k = height / 941;
    road.save();
    road.scale(width / 1672, k);
    for (let j = 0; j < 230; j += 2) {
      const y = 711 + j,
        d = (y - 643) / 298,
        x = path(y / 941) * 1672;
      const span = 395 * d;
      const f = 1 / d + t * 1.75;
      const line = 866 - ((f * 89) % 120);
      road.globalAlpha = Math.min(0.55, j / 66);
      road.drawImage(land, 798, line, 236, 2, x - span, y, 2 * span, 2.4);
    }
    road.globalAlpha = 1;
    for (let i = 0; i < grains.length; i++) {
      const [a, b, n, q] = grains[i],
        z = 1 / (1 + ((a * 6.6 + 6.6 - ((t * 1.75) % 6.6)) % 6.6)),
        y = 643 + z * 298;
      const center = path(y / 941) * 1672,
        edge = i >= 370;
      let x =
        center +
        z * (edge ? Math.sign(b) * (410 + Math.abs(b) * 565) : b * 382);
      if (y < 695 || x < 0 || x > 1672) continue;
      road.globalAlpha = Math.min(1, (y - 695) / 65) * (0.24 + 0.6 * n);
      if (edge) {
        const len = (12 + 40 * n) * z,
          lean = (q - 0.5) * len;
        road.strokeStyle = q > 0.45 ? "#7a7129" : "#2f3615";
        road.lineWidth = 2.3 * z;
        road.beginPath();
        road.moveTo(x, y);
        road.quadraticCurveTo(x + lean * 0.3, y - len * 0.7, x + lean, y - len);
        road.stroke();
        if (q > 0.78) {
          road.fillStyle = n > 0.48 ? "#ffc247" : "#c57917";
          road.beginPath();
          road.ellipse(x + lean, y - len, z * 5, z * 3, -0.3, 0, 6.29);
          road.fill();
        }
      } else {
        road.fillStyle = q > 0.46 ? "#211c1d" : "#aa8364";
        road.beginPath();
        road.ellipse(x, y, z * (1 + n * 7), z * 1.8, (q - 0.5) * 0.32, 0, 6.29);
        road.fill();
      }
    }
    road.restore();
  }
  // Generate translucent banks of mist once. Each layer drifts on its own
  // depth plane between the far skyline and the pass.
  const haze = document.createElement("canvas");
  haze.width = 768;
  haze.height = 136;
  const brush = haze.getContext("2d");
  for (let i = 0; i < 310; i++) {
    const [a, b, n, q] = grains[i],
      x = 75 + 610 * a,
      y = 70 + 24 * b + 17 * Math.sin(a * 7),
      r = 9 + n * 47;
    const g = brush.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(255,235,204," + (0.09 + 0.18 * q) + ")");
    g.addColorStop(1, "rgba(255,244,222,0)");
    brush.fillStyle = g;
    brush.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function atmosphere(dt) {
    air.clearRect(0, 0, w, h);
    const preset = world.dataset.light;
    air.globalAlpha = preset === "night" ? 0.06 : 0.17;
    for (let layer = 0; layer < 2; layer++) {
      const x =
        sx +
        bw * (layer ? 0.45 : 0.03) +
        bw * (0.105 * Math.sin(t * 0.14 + layer * 3) + 0.07 * orbit);
      air.drawImage(
        haze,
        x,
        bh * (layer ? 0.382 : 0.497) + pitch * bh * 0.03,
        bw * 0.62,
        bh * 0.135,
      );
    }
    air.globalAlpha = 1;
    if (preset === "night") {
      air.fillStyle = "#fff9eb";
      for (let i = 0; i < 160; i++) {
        const [x, y, r] = grains[i];
        air.globalAlpha = 0.54 + 0.35 * Math.cos(i + t);
        air.beginPath();
        air.arc(x * w, (y + 1) * h * 0.17, r * 1.42, 0, 6.29);
        air.fill();
      }
      air.globalAlpha = 1;
    }
    if (["rain", "snow", "storm"].includes(preset))
      weather(air, preset, w, h, dt);
    else
      for (let i = 0; i < 68; i++) {
        const [a, b, n, q] = grains[i],
          z = 1 / (1 + ((a * 9 + 9 - ((t * 1.18) % 9)) % 9)),
          x = w * (0.54 + b * z * 2),
          y =
            h * (0.59 + z * (q - 0.37) * 1.32) + Math.sin(t * 1.2 + i) * 18 * z;
        air.globalAlpha = Math.min(0.85, z * 3) * (1 - z);
        air.fillStyle = preset === "night" ? "#fff2bb" : "#ffe496";
        air.beginPath();
        air.ellipse(
          x,
          y,
          1 + z * n * 12,
          0.42 + z * n * 4,
          t * 1.9 + i,
          0,
          6.29,
        );
        air.fill();
      }
    air.globalAlpha = 1;
  }
  function frame(now) {
    if (moving && last && now - last < 1000 / 50) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const dt = last ? Math.min((now - last) * 0.001, 0.08) : 0;
    last = now;
    if (moving) t += dt;
    const k = reduced.matches ? 1 : 1 - Math.exp(-dt * 8);
    orbit += (targetX - orbit) * k;
    pitch += (targetY - pitch) * k;
    zoom += (lens + scrollZoom - zoom) * k;
    turn *= 1 - k * 0.34;
    const drift = moving ? 0.007 * Math.sin(t * 0.72) : 0;
    const scale =
      1.1 - 0.097 * zoom + Math.abs(orbit) * 0.09 + Math.abs(pitch) * 0.06;
    const dx = (orbit + drift) * bw * 0.04,
      dy = pitch * bh * 0.027;
    distance.style.transform =
      "translate3d(" +
      (sx + dx) +
      "px," +
      (sy + dy) +
      "px,0) scale(" +
      scale +
      ")";
    rider.style.translate =
      dx * 0.28 + turn * 0.03 * w + "px " + dy * 0.3 + "px";
    roadFrame();
    atmosphere(moving ? dt : 0);
    drawBike(
      t,
      0.39 + orbit * 2.34 + turn * 0.24,
      turn,
      world.dataset.light === "night",
      zoom,
    );
    if (
      visible &&
      !document.hidden &&
      (moving ||
        Math.abs(orbit - targetX) +
          Math.abs(pitch - targetY) +
          Math.abs(zoom - lens - scrollZoom) +
          Math.abs(turn) >
          0.001)
    )
      raf = requestAnimationFrame(frame);
  }
  function refresh() {
    cancelAnimationFrame(raf);
    if (!document.hidden && visible) raf = requestAnimationFrame(frame);
  }
  function resize() {
    w = world.clientWidth;
    h = world.clientHeight;
    const narrow = w <= 690 && h >= w;
    bw = Math.max(w, h * (narrow ? 0.96 : 1.35));
    bh = narrow ? h * 0.765 : w <= h ? h * 0.9 : h;
    sx = narrow
      ? w * (w < 360 ? 0.68 : 0.6) - bw * 0.566
      : w <= h
        ? w * 0.63 - bw * 0.549
        : (w - bw) * 0.5;
    sx = Math.max(w - bw, Math.min(sx, 0));
    sy = 0;
    distance.style.width = bw + "px";
    distance.style.height = bh + "px";
    const dpr = Math.min(1.6, devicePixelRatio);
    sky.width = w * dpr;
    sky.height = h * dpr;
    air.setTransform(dpr, 0, 0, dpr, 0, 0);
    surface.width = 1672;
    surface.height = 941;
    refresh();
  }
  new ResizeObserver(resize).observe(world);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    last = 0;
    refresh();
  }).observe(hero);
  document.addEventListener("visibilitychange", refresh);
  land.addEventListener("load", refresh);
  function playback() {
    hero.classList.toggle("paused", !moving);
    ride.querySelector("span").textContent = moving
      ? "Pause ride"
      : "Start ride";
    ride.setAttribute("aria-label", moving ? "Pause ride" : "Start ride");
    ride
      .querySelector("path")
      .setAttribute(
        "d",
        moving ? "M2 2h3v12H2zm7 0h3v12H9z" : "M2 1L13 8L2 15Z",
      );
    refresh();
  }
  light.onchange = () => {
    world.dataset.light = light.value.toLowerCase();
    refresh();
  };
  ride.onclick = () => {
    moving = !moving;
    playback();
  };
  reduced.addEventListener("change", () => {
    moving = !reduced.matches;
    playback();
  });
  steerProject = (dir) => {
    if (!reduced.matches) {
      turn = dir;
      refresh();
    }
  };
  world.onpointerdown = (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    world.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, targetX, targetY];
  };
  world.onpointermove = (e) => {
    if (!drag) return;
    targetX = limit(drag[2] + ((e.clientX - drag[0]) * 2.6) / w);
    targetY = limit(drag[3] + ((e.clientY - drag[1]) * 3) / h);
    refresh();
  };
  world.onlostpointercapture = () => (drag = null);
  function reset() {
    targetX = targetY = lens = 0;
    refresh();
  }
  world.ondblclick = (e) => {
    if (!e.target.closest("button")) reset();
  };
  window.addEventListener(
    "scroll",
    () => {
      scrollZoom = reduced.matches
        ? 0
        : Math.min(1, Math.max(0, (scrollY / hero.clientHeight) * 2.2)) *
          (1 - lens);
      refresh();
    },
    { passive: true },
  );
  window.addEventListener("keydown", (e) => {
    if (
      !visible ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      document.querySelector("dialog[open]") ||
      e.target.matches("input,select,textarea")
    )
      return;
    if (e.key === "Home") reset();
    if (["=", "+", "-"].includes(e.key)) {
      lens = limit(lens + (e.key === "-" ? 0.25 : -0.25));
      refresh();
    }
  });
  resize();
  playback();
  if (!reduced.matches)
    gsap.from(title, {
      clipPath: "inset(0 0 100% 0)",
      y: 20,
      duration: 0.9,
      ease: "power3.out",
    });
})();
