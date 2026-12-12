const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const hero = document.querySelector("#home"),
  title = document.querySelector("h1"),
  land = document.querySelector("#land"),
  sprite = document.querySelector("#sprite");
const portrait = knightCanvas(sprite);
let facing = 0,
  heroState = null,
  heroRAF,
  heroVisible = false;
function bridgeFrame(now) {
  const t = now / 1000;
  const state = heroState;
  portrait(
    reduced.matches ? 0 : t,
    state || {
      side: Math.abs(facing) > 0.21,
      left: facing < 0,
      look: facing * 0.18,
    },
  );
  if (heroVisible && !reduced.matches && !document.hidden)
    heroRAF = requestAnimationFrame(bridgeFrame);
}
function refreshBridge() {
  cancelAnimationFrame(heroRAF);
  bridgeFrame(performance.now());
}
new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  refreshBridge();
}).observe(hero);
reduced.addEventListener("change", refreshBridge);
document.addEventListener("visibilitychange", refreshBridge);
hero.onpointermove = (e) => {
  if (reduced.matches || e.pointerType !== "mouse") return;
  facing = e.clientX / innerWidth - 0.5;
};
hero.onpointerleave = () => (facing = 0);
if (!reduced.matches)
  gsap.from(title, {
    clipPath: "inset(0 50% 0 50%)",
    duration: 1.1,
    ease: "power3.out",
  });
