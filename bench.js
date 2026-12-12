// Stage coordinates follow the bench illustration, independent of device pixels.
(() => {
  const stage = document.querySelector("#bench");
  const canvas = stage.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const floor = 496,
    seat = 466,
    center = 273,
    scale = 0.286;
  const TAU = Math.PI * 2;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const ease = (v) => {
    v = clamp(v);
    return v * v * (3 - 2 * v);
  };
  const mix = (a, b, t) => a + (b - a) * t;
  const atlas = [
    { x: 76, y: 61, w: 256, cx: 202, neck: 308 },
    { x: 432, y: 60, w: 251, cx: 563, neck: 310 },
    { x: 782, y: 61, w: 226, cx: 902, neck: 308 },
  ];
  // The left and right feet plant half a cycle apart. The upper cloak masks the hips.
  function leg(phase, side, walk, sitting, time, facing) {
    const stride = Math.sin(phase) * walk;
    const lift = Math.max(0, Math.cos(phase)) * walk;
    const swing = Math.sin(time * 2.7 + side * 0.5) * sitting;
    const hip = side * (facing === 2 ? 10 : 16);
    const ankle = hip + stride * 63 + side * sitting * 8 + swing * 3;
    const tip = 533 - lift * 30 - sitting * 27 + swing * 3;
    const knee =
      mix(hip, ankle, 0.44) +
      lift * 20 +
      (facing === 0 ? side : 1) * sitting * 9;
    ctx.beginPath();
    ctx.moveTo(hip - 19, 423);
    ctx.quadraticCurveTo(knee - 19, 470, ankle - 10, tip - 13);
    ctx.quadraticCurveTo(ankle, tip + 10, ankle + 12, tip - 8);
    ctx.quadraticCurveTo(knee + 21, 470, hip + 19, 423);
    ctx.closePath();
    ctx.fillStyle = side < 0 ? "#16121e" : "#251d2b";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#100d18";
    ctx.stroke();
  }
  function actor(time) {
    // 13 steps lead to the bench. A short turn and knee bend precede the sit.
    const p = clamp(time / 3.05);
    const distance = p < 0.86 ? p / 0.93 : 1 - (1 - p) ** 2 / (0.28 * 0.93);
    const phase = distance * 13 * Math.PI;
    const walk = 1 - ease((p - 0.84) / 0.16);
    const sit = ease((time - 3.41) / 0.48);
    const bend = Math.sin(Math.PI * clamp((time - 3.07) / 0.46));
    const rest = ease((time - 3.86) / 0.68);
    const facing = time < 2.96 ? 2 : time < 3.28 ? 1 : 0;
    const pose = atlas[facing];
    const footX = mix(40, center, distance);
    const footY =
      mix(floor, seat + (533 - 449) * scale, sit) +
      bend * 4 -
      Math.sin(sit * Math.PI) * 6;
    const bob = walk * (1 - Math.cos(phase * 2)) * 1.05;
    const breath = rest * Math.sin(time * 2.05);
    ctx.save();
    ctx.translate(footX, floor);
    ctx.scale(1, 0.16);
    ctx.fillStyle = "rgba(8,7,21,.54)";
    ctx.beginPath();
    ctx.arc(0, 0, 17 - sit * 6, 0, TAU);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(footX, footY);
    ctx.scale(scale, scale);
    ctx.translate(0, -533);
    leg(phase, -1, walk, sit, time, facing);
    leg(phase + Math.PI, 1, walk, sit, time, facing);
    ctx.translate(0, -bob / scale + breath * 2.5);
    // Draw torso separately to keep the feet on the ground through each stride.
    ctx.save();
    // The cloak gathers over the seat as the hips settle.
    ctx.translate(0, 449);
    ctx.scale(1 + sit * 0.11, 1 - sit * 0.21);
    ctx.translate(0, -449);
    ctx.translate(0, 365);
    ctx.rotate(Math.cos(phase) * walk * 0.036);
    ctx.transform(1, 0, -0.08 * walk * Math.sin(phase), 1, 0, 0);
    ctx.translate(0, -365);
    const x = pose.x - pose.cx;
    ctx.beginPath();
    ctx.moveTo(x, pose.neck - 15);
    ctx.lineTo(x + pose.w, pose.neck - 15);
    ctx.lineTo(x + pose.w, 525);
    ctx.lineTo(44, 503);
    ctx.lineTo(33, 461);
    ctx.quadraticCurveTo(0, 475, -32, 461);
    ctx.lineTo(-39, 503);
    ctx.lineTo(x, 503);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(
      sheet,
      pose.x,
      pose.neck - 15,
      pose.w,
      540 - pose.neck,
      x,
      pose.neck - 15,
      pose.w,
      540 - pose.neck,
    );
    ctx.restore();
    if (sit > 0) {
      ctx.save();
      ctx.globalAlpha = sit;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 22, 436);
        ctx.rotate(side * 0.14);
        ctx.fillStyle = "#1b1523";
        ctx.strokeStyle = "#100e17";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-16, 23);
        ctx.bezierCurveTo(-32, -26, 25, -26, 17, 21);
        ctx.bezierCurveTo(10, 50, -14, 50, -16, 23);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "#453144";
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.quadraticCurveTo(-3, -12, 10, -5);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.save();
    ctx.translate(0, pose.neck + (449 - pose.neck) * 0.21 * sit);
    ctx.rotate(
      0.044 * walk * Math.sin(phase) +
        rest * (-0.13 + 0.016 * Math.sin(time * 1.8)),
    );
    ctx.translate(0, -pose.neck + rest * 14);
    ctx.drawImage(
      sheet,
      pose.x,
      pose.y,
      pose.w,
      pose.neck + 5 - pose.y,
      x,
      pose.y,
      pose.w,
      pose.neck + 5 - pose.y,
    );
    // The front frame closes its eyes only once the turn is finished.
    if (rest > 0) {
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 35.7, 267.8);
        ctx.rotate(0.39 * side);
        ctx.fillStyle = side < 0 ? "#e6d1c9" : "#eadbd6";
        ctx.beginPath();
        ctx.ellipse(0, 0, 14.5, 24, 0, 0, TAU);
        ctx.fill();
        ctx.scale(1, Math.max(0, 1 - rest / 0.86));
        ctx.fillStyle = "#1b131b";
        ctx.beginPath();
        ctx.ellipse(0, 0, 12.6, 22, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
        if (rest > 0.83) {
          ctx.beginPath();
          ctx.strokeStyle = "#1b131b";
          ctx.lineWidth = 5;
          ctx.lineCap = "round";
          ctx.moveTo(side * 23, 272);
          ctx.quadraticCurveTo(side * 38, 278, side * 49, 262);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
    ctx.restore();
  }
  const motes = Array.from({ length: 29 }, (_, i) => ({
    x: (i * 137 + 45) % 540,
    y: ((i * 79 + 39) % 437) + 64,
    r: 0.55 + (i % 4) * 0.29,
    speed: 0.18 + (i % 6) * 0.049,
  }));
  function draw(time) {
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 560, 701);
    actor(time);
    for (const [i, m] of motes.entries()) {
      const t = time * m.speed + i;
      ctx.fillStyle =
        "rgba(255,242,200," + (0.48 + 0.35 * Math.sin(t * 3)) + ")";
      ctx.beginPath();
      ctx.arc(
        m.x + Math.sin(t) * 13,
        m.y + Math.sin(t * 0.68) * 21,
        m.r,
        0,
        TAU,
      );
      ctx.fill();
    }
  }
  let raf = 0,
    started = null,
    last = -100,
    active = false,
    scrollFrame = 0;
  function tick(now) {
    if (started === null) started = now;
    if (now - last >= (now - started < 4700 ? 16 : 40)) {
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
    if (!sheet.naturalWidth) return;
    if (reduced.matches) {
      draw(5);
      return;
    }
    draw(0);
    raf = requestAnimationFrame(tick);
  }
  function watch() {
    scrollFrame = 0;
    const box = stage.getBoundingClientRect();
    const base = box.top + (box.height * floor) / 701;
    const visible = base < innerHeight * 0.98 && base > 0 && !document.hidden;
    if (!active && visible && sheet.naturalWidth) {
      active = true;
      play();
    } else if (
      active &&
      (base > innerHeight + 40 || base < 0 || document.hidden)
    ) {
      active = false;
      stop();
      ctx.clearRect(0, 0, 560, 701);
    }
  }
  function queue() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(watch);
  }
  stage.addEventListener("click", play);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  document.addEventListener("visibilitychange", queue);
  sheet.addEventListener("load", queue);
  reduced.addEventListener("change", () => {
    if (active) play();
  });
  document.fonts.ready.then(queue);
  queue();
})();
