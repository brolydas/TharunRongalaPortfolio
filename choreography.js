(() => {
  const sky = document.createElement("canvas");
  sky.id = "flock";
  sky.setAttribute("aria-hidden", "true");
  land.after(sky);
  const ink = sky.getContext("2d");
  let frame,
    visible = false,
    last = 0;
  function flight(t) {
    const w = sky.width,
      h = sky.height;
    ink.clearRect(0, 0, w, h);
    ink.strokeStyle = "#263845";
    ink.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      const x = w * (0.48 + 0.42 * Math.sin(i * 13.9 + t * 0.00009)),
        y = h * (0.52 + 0.32 * Math.cos(i * 3.6 + t * 0.00043));
      const size = 6 + ((i * 7) % 11),
        lift = size * (0.38 + 0.51 * Math.sin(t * 0.004 + i * 2));
      ink.beginPath();
      ink.moveTo(x - size, y - lift);
      ink.quadraticCurveTo(x - size * 0.35, y - lift * 0.8, x, y + 2);
      ink.quadraticCurveTo(x + size * 0.35, y - lift, x + size, y - lift - 2);
      ink.stroke();
    }
  }
  function tick(t) {
    if (t - last > 33) {
      flight(t);
      last = t;
    }
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    flight(0);
    if (visible && !reduced.matches && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  new ResizeObserver(() => {
    sky.width = sky.clientWidth * 2;
    sky.height = sky.clientHeight * 2;
    flight(0);
  }).observe(sky);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    update();
  }).observe(hero);
  document.addEventListener("visibilitychange", update);
  reduced.addEventListener("change", update);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from("#sun", {
      clipPath: "inset(100% 0 0)",
      duration: 1.15,
      ease: "power3.inOut",
    });
    gsap.from(".dock", {
      y: 70,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.3,
      clearProps: "transform",
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            observer.unobserve(e.target);
            e.target.animate(
              [
                { clipPath: "inset(0 0 100% 0)", translate: "0 16px" },
                { clipPath: "inset(0 0 -12% 0)", translate: "0 0" },
              ],
              { duration: 640, easing: "cubic-bezier(.2,.7,.15,1)" },
            );
          }
      },
      { threshold: 0.25 },
    );
    document
      .querySelectorAll("main section h2,#contact>a")
      .forEach((n) => observer.observe(n));
    function depth() {
      const p = Math.min(
        1,
        Math.max(0, window.scrollY / hero.clientHeight),
      );
      title.style.translate = "0 " + p * 95 + "px";
      $(".intro").style.translate = title.style.translate;
      $("#sun").style.translate = "0 " + p * 62 + "px";
    }
    window.addEventListener("scroll", depth, { passive: true });
    depth();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", depth);
      title.style.translate = $("#sun").style.translate = "";
      $(".intro").style.translate = "";
    };
  });
  runner.addEventListener("arrival", () => {
    if (reduced.matches) return;
    for (let i = 0; i < 13; i++) {
      const shard = document.createElement("i");
      shard.className = "shard";
      shard.style.left = runner.style.left;
      ridge.append(shard);
      const x = (i - 6) * 8,
        y = -16 - Math.random() * 36;
      shard.animate(
        [
          { transform: "translate(0,0)" },
          {
            transform: "translate(" + x * 0.6 + "px," + y + "px) rotate(90deg)",
            offset: 0.42,
          },
          { transform: "translate(" + x + "px,8px) rotate(200deg) scale(0)" },
        ],
        { duration: 400 + Math.random() * 220 },
      ).onfinish = () => shard.remove();
    }
  });
})();
