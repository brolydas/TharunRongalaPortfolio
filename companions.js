// Original local inhabitants. Their joints animate independently rather than
// moving a flattened illustration across the page.
(() => {
  const mirror = (body) =>
    body + '<g transform="translate(200 0) scale(-1 1)">' + body + "</g>";
  const shapes = [
    "M100 116 C38 140 19 57 28 22 Q87 33 100 91 Z",
    "M99 151 Q24 153 43 86 Q69 50 100 75Z",
    "M99 136 Q34 166 15 99 Q29 104 44 93 Q19 75 28 40 Q95 54 99 136Z",
    "M99 146 Q41 170 24 137 Q48 117 39 71 L84 88Z",
    "M100 132 Q40 144 35 98 Q2 68 49 29 Q97 74 100 132Z",
    "M100 154 Q22 160 28 99 Q45 88 71 88 L100 130Z",
    "M101 115 Q-7 116 17 77 Q45 63 91 90 Q29 51 55 26 Q108 51 101 115Z",
    "M99 129 Q53 160 29 127 Q54 122 64 80 Q86 75 99 129Z",
    "M100 125 Q7 143 16 85 Q22 42 100 105Z",
  ];
  const colors = [
    "#ffd58e",
    "#a5ccd6",
    "#d1a2bb",
    "#9bd6cb",
    "#f3b076",
    "#a99acb",
    "#e8b572",
    "#d7e797",
    "#b4dafa",
  ];
  const names = [
    "Wick",
    "Folio",
    "Laceleaf",
    "Quill",
    "Iris",
    "Bramble",
    "Saffron",
    "Pip",
    "Dew",
  ];
  function inhabitant(i) {
    const color = colors[i],
      air = [0, 2, 4, 6, 8].includes(i);
    const antenna = [
      "M84 78Q70 28 48 50Q45 60 56 54",
      "M86 74Q44 76 58 29Q66 50 89 53Z",
      "M91 67Q89 22 67 17Q74 45 80 62Z",
      "M84 70Q42 34 72 19Q51 15 52 53Z",
      "M83 74Q60 42 63 27L78 54L89 46L91 69Z",
      "M89 71L64 15L62 47L37 39Q47 75 89 71Z",
      "M87 75Q85 36 71 42Q54 41 73 24",
      "M86 83Q32 74 42 37Q69 40 86 83Z",
      "M92 83Q70 61 69 33Q88 40 94 71Z",
    ][i];
    return `<svg aria-hidden="true" viewBox="0 0 200 200" stroke="#080d1d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="${color}">
 ${mirror(`<g class="${air ? "wing" : "shell"}"><path d="${shapes[i]}"/><path d="M92 117Q64 99 ${air ? "39 52" : "49 116"}" fill="none" stroke-width="2"/>${air ? '<path d="M88 115Q53 109 36 86Q43 128 88 115" fill="#f5f1d6"/>' : '<path d="M95 122Q42 117 32 138Q71 148 95 122" fill="#344569"/>'}</g>`)}
 <path fill="#11182d" d="M85 106Q100 96 115 106Q134 146 109 159L108 178L100 161L92 178L91 159Q65 142 85 106Z"/>
 <path d="M75 116Q80 167 100 160Q120 167 125 116L100 99Z"/>
 <path fill="none" d="M82 140Q100 150 118 140M83 130Q100 138 117 130"/>
 <g class="bughead">
 ${mirror('<path d="' + antenna + '"/>')}
 <path fill="${i % 2 ? "#f3eadd" : "#19233c"}" d="M65 83Q65 53 100 56Q135 53 135 83Q137 110 100 120Q63 110 65 83Z"/>
 ${i === 1 ? '<path d="M53 81Q100 2 147 81Q121 76 100 89Q74 76 53 81Z"/><path d="M58 80Q88 46 100 82Q116 44 144 81" fill="#617a9d"/>' : ""}
 ${i === 4 ? '<ellipse cx="100" cy="88" rx="26" ry="19" fill="#ffecbb"/><ellipse cx="100" cy="88" rx="7" ry="14" fill="#160f29"/>' : mirror(`<ellipse class="blink" fill="${i % 2 ? "#071425" : "#fff1cf"}" stroke="none" cx="85" cy="93" rx="6" ry="10"/>`)}
 ${i === 3 ? '<path d="M66 83Q100 43 134 83L100 75Z"/>' : ""}
 </g>
 ${i === 1 ? '<path fill="#894152" d="M49 124L100 139L151 124L146 160L100 172L54 160Z"/><path d="M100 139V170M57 129Q78 124 100 139Q124 124 143 129" stroke="#e4c896" fill="none"/>' : ""}
 ${i === 6 ? '<path fill="#d19153" d="M96 147Q75 123 57 149L50 167H89L85 146Z"/><circle cx="71" cy="155" r="7" fill="#fff5d5"/>' : ""}
 </svg>`;
  }
  const lines = [
    "Drag the landscape to look around. Use + and − to zoom, or tap the rider to switch projects.",
    "I keep Tharun’s notes. Tap the knight to see the other side of its mask.",
    "",
    "",
    "",
    "",
    "Each entry opens a case study. The diamonds mark projects you’ve visited on the trail.",
    "Step on all seven markers. Use the arrows, or tap anywhere on the path.",
    "The others brought gifts while the knight slept. Tap the bench to watch again.",
  ];
  const cards = document.querySelectorAll(".discipline");
  cards.forEach((card, i) => {
    const drawing = document.createElement("div");
    drawing.style.setProperty("--offset", -(i + 1) * 0.78 + "s");
    drawing.className = "inhabitant seal";
    drawing.innerHTML = inhabitant(i + 2);
    card.append(drawing);
  });
  const spots = ["#home", "#about>div", "#work", "#game", "#contact"];
  for (const [index, i] of [0, 1, 6, 7, 8].entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.style.setProperty("--offset", -(i + 1) * 1.27 + "s");
    button.className = "inhabitant friend bug" + i;
    button.setAttribute("aria-label", "Talk to " + names[i]);
    button.setAttribute("aria-expanded", "false");
    button.innerHTML =
      inhabitant(i) +
      '<span class="speech"><b>' +
      names[i] +
      "</b>" +
      lines[i] +
      "</span>";
    document.querySelector(spots[index]).append(button);
  }
  // Pause the small recurring wing and head animations off screen.
  const watching = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        entry.target.classList.toggle("offscreen", !entry.isIntersecting);
    },
    { rootMargin: "80px" },
  );
  document
    .querySelectorAll(".inhabitant")
    .forEach((el) => watching.observe(el));
  function closeAll() {
    document
      .querySelectorAll('.friend[aria-expanded="true"]')
      .forEach((b) => b.setAttribute("aria-expanded", "false"));
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".friend"),
      open = b?.getAttribute("aria-expanded") === "false";
    closeAll();
    if (open) b.setAttribute("aria-expanded", "true");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });
})();
