gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  const smooth =
    window.Lenis && matchMedia("(pointer:fine)").matches
      ? new Lenis({
          lerp: 0.115,
          anchors: false,
          prevent: (node) => node.tagName === "DIALOG",
        })
      : null;
  const clock = (t) => smooth.raf(t * 1000);
  const lock = new MutationObserver(() =>
    modal.open ? smooth.stop() : smooth.start(),
  );
  if (smooth) {
    gsap.ticker.add(clock);
    lock.observe(modal, { attributes: true, attributeFilter: ["open"] });
    if (modal.open) smooth.stop();
  }
  const pixels = document.createElement("canvas");
  pixels.id = "pixels";
  const about = $("#about");
  about.append(pixels);
  const ink = pixels.getContext("2d");
  let unit,
    cols,
    last = -1,
    frame;
  const rows = [...document.querySelectorAll("#list a")];
  const headings = [
    ...document.querySelectorAll("#work h2,#game h2,#contact h2"),
  ];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  function mosaic(progress) {
    const stage = Math.round(progress * 55);
    if (last === stage) return;
    last = stage;
    ink.clearRect(0, 0, pixels.width, pixels.height);
    for (let i = 0; i < cols; i++) {
      const noise = Math.abs(Math.sin(i * 351.13) * 953.6) % 1;
      const count = Math.floor(progress * (2 + noise * 6));
      ink.fillStyle = "#101a21";
      ink.fillRect(i * unit, pixels.height - count * unit, unit, count * unit);
      if (noise > 0.68 && count > 1) {
        ink.fillStyle = noise > 0.93 ? "#ff602a" : "#101a21";
        ink.fillRect(i * unit, pixels.height - (count + 2) * unit, unit, unit);
      }
    }
  }
  function render() {
    frame = 0;
    const vh = innerHeight,
      small = innerWidth <= 760;
    const y = Math.max(0, scrollY),
      h = hero.clientHeight;
    const rowY = rows.map(
      (n) => n.offsetTop + $("#work").getBoundingClientRect().top,
    );
    const headY = headings.map(
      (n) => n.parentElement.getBoundingClientRect().top,
    );
    const gameTop = $("#game").getBoundingClientRect().top + ridge.offsetTop;
    hero.style.transform =
      y > h * 1.6 ? "none" : "translateY(" + Math.min(h, y) * 0.32 + "px)";
    mosaic(clamp((y / h) * 2));
    rows.forEach((row, i) => {
      const d = i % 2 ? 1 : -1;
      const enter = clamp((rowY[i] / vh - 0.57) / 0.48) ** 2;
      const leave = clamp((0.12 - rowY[i] / vh) / 0.4) ** 2;
      const k = (enter - leave) * d * (small ? 0.5 : 1);
      row.style.transform = k
        ? "translateX(" + k * 10 + "%) rotate(" + k * 5 + "deg)"
        : "none";
    });
    headings.forEach((n, i) => {
      const k = clamp((headY[i] / vh - 0.36) / 0.68);
      n.style.transform = "translateX(" + k * k * (small ? 6 : 12) + "vw)";
    });
    const inset = clamp((gameTop / vh - 0.35) / 0.66) ** 2;
    ridge.style.clipPath = "inset(0 " + inset * 17 + "%)";
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function resize() {
    unit = innerWidth < 760 ? 9 : 15;
    cols = Math.ceil(innerWidth / unit);
    pixels.width = cols * unit;
    pixels.height = unit * 10;
    last = -1;
    request();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(document.body);
  window.addEventListener("scroll", request, { passive: true });
  resize();
  return () => {
    lock.disconnect();
    observer.disconnect();
    if (smooth) {
      gsap.ticker.remove(clock);
      smooth.destroy();
    }
    window.removeEventListener("scroll", request);
    cancelAnimationFrame(frame);
    pixels.remove();
    [hero, ...rows, ...headings].forEach((n) => (n.style.transform = ""));
    ridge.style.clipPath = "";
  };
});
(() => {
  const cards = [...document.querySelectorAll(".discipline")];
  cards.forEach((card, i) => {
    card.style.setProperty("--i", i);
    const lines = Array.from({ length: 14 }, (_, j) => {
      const t = j * 5;
      return [
        '<ellipse cx="100" cy="100" rx="92" ry="31" transform="rotate(' +
          j * 13 +
          ' 100 100)"/>',
        '<circle cx="' + (70 + j * 4) + '" cy="100" r="' + (85 - t) + '"/>',
        '<rect x="38" y="38" width="124" height="124" transform="rotate(' +
          t +
          ' 100 100)"/>',
        '<path d="M15 ' +
          (50 + t) +
          " L100 " +
          (8 + t) +
          " L185 " +
          (50 + t) +
          " L100 " +
          (92 + t) +
          'Z"/>',
      ][i];
    }).join("");
    card.insertAdjacentHTML(
      "beforeend",
      '<svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2">' +
        lines +
        "</svg>",
    );
  });
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    let raf;
    function draw() {
      raf = 0;
      const mobile = innerWidth <= 900;
      const parent = cards[0].offsetParent.getBoundingClientRect().top;
      const positions = cards.map((c) => parent + c.offsetTop);
      const gap = mobile ? 64 : Math.max(82, innerWidth * 0.07);
      const pin =
        innerHeight >= 650
          ? Math.min(innerHeight * 0.08, positions[3] - gap * 3)
          : -Infinity;
      cards.forEach((c, i) => {
        const dy = Math.max(0, pin + i * gap - positions[i]);
        const amount =
          Math.min(
            1,
            Math.max(0, ((positions[i] + dy) / innerHeight - 0.38) / 0.67),
          ) ** 2;
        const shift = (i % 2 ? 1 : -1) * amount * (mobile ? 0.62 : 1);
        c.style.transform =
          "translateY(" +
          dy +
          "px) translateX(" +
          shift * 65 +
          "%) rotate(" +
          shift * 10 +
          "deg)";
      });
    }
    function queue() {
      if (!raf) raf = requestAnimationFrame(draw);
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    document.fonts.ready.then(queue);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cards.forEach((c) => (c.style.transform = ""));
    };
  });
})();
