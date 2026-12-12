(() => {
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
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
    return () => observer.disconnect();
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
