// Draw the animatic in bench-local coordinates. The origin is at the seat,
// and all gift positions are shared between the carrying and resting poses.
function sleepingStory(c, knight) {
  const ink = "#11142b",
    bone = "#fff4df",
    cool = "#bdcce6",
    gold = "#ffce7e",
    red = "#c93952",
    mint = "#80dbc7";
  const tau = 2 * Math.PI,
    clamp = (n) => Math.max(0, Math.min(1, n));
  const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n)),
    mix = (a, b, u) => a + (b - a) * u;
  const cache = new Map();
  function path(d, fill = null, stroke = ink, width = 3) {
    if (!cache.has(d)) cache.set(d, new Path2D(d));
    const p = cache.get(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(p);
    }
  }
  function oval(x, y, w, h, fill, angle = 0, stroke = ink, line = 2.6) {
    c.beginPath();
    c.ellipse(x, y, w, h, angle, 0, tau);
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = line;
      c.stroke();
    }
  }
  function at(x, y, r, draw, sx = 1, sy = sx) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.scale(sx, sy);
    draw();
    c.restore();
  }
  function curve(a, b, k, l, x, y, color, width) {
    c.beginPath();
    c.moveTo(a, b);
    c.quadraticCurveTo(k, l, x, y);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }
  function flower(color) {
    for (let j = 0; j < 6; j++)
      at(0, 0, (j * tau) / 6, () => oval(0, -9, 5.5, 9, color, 0, ink, 1.6));
    oval(0, 0, 5, 5, gold, 0, ink, 1.6);
  }
  function pillow() {
    path(
      "M-53 12Q-45 1 -52 -17Q-33 -12 -13 -23Q10 -28 41 -16L54 -21Q46 -2 53 15Q24 10 9 18Q-21 24 -42 12Z",
      "#ebaa82",
    );
    path(
      "M-46 6Q-36 -6 -43 -13Q-22 -13 -5 -20Q12 -23 45 -12Q40 -4 46 9Q20 6 1 14Q-17 16 -46 6Z",
      bone,
      "#b85454",
      2,
    );
    path("M-43 6L-30 1M42 -9L31 -5", null, "#db926d", 2);
  }
  function parcel() {
    path("M-27 10L-24 -18Q0 -10 24 -18L27 10L0 17Z", "#ebb26c");
    path(
      "M0 15V-15Q-25 -37 -21 -17Q-14 -11 0 -15Q18 -35 20 -19Q16 -12 0 -15M-24 -3L23 1",
      null,
      "#883544",
      4,
    );
  }
  function bouquet() {
    path("M-7 30L-37 -14L33 -17L9 30Z", "#a4b7e0");
    for (let i = -1; i <= 1; i++) {
      at(
        i * 22,
        -22 + Math.abs(i) * 8,
        i * 0.4,
        () => flower(i === 0 ? bone : "#eda3bb"),
        0.87,
      );
    }
    path("M-32 -4L14 15L10 31L-5 30Z", "#456ba5");
    path("M-14 18L14 15M0 16L-12 33M0 16L13 29", null, gold, 4);
  }
  function scroll() {
    path("M-26 -9Q-4 -21 22 -10L22 11Q-5 17 -26 10Z", bone);
    oval(21, 0, 8, 11, "#dca876");
    path("M-3 -13L1 12M20 -6Q28 5 18 5", null, "#9b5248", 3);
  }
  function scarf() {
    path("M-35 -7Q0 -20 38 -7L33 13Q-1 23 -35 12Z", red);
    path("M-29 8Q-7 17 33 7", null, "#ff9371", 3);
  }
  function blanket() {
    path("M-38 -18Q-31 -28 38 -17L34 19Q3 25 -37 17Z", "#6591c9");
    path("M-37 8Q4 16 36 9L35 19Q0 25 -36 17Z", cool);
    path("M-25 -7L24 -4", null, "#325381", 3);
  }
  function books() {
    for (let i = 0; i < 3; i++)
      at(0, 12 - i * 15, (i - 1) * 0.06, () => {
        path("M-33 -7H31V7H-33Q-39 2 -33 -7Z", bone);
        path(
          "M31 -7H-33Q-39 2 -33 7H31",
          null,
          ["#ac6263", "#3b6889", "#458d81"][i],
          5,
        );
      });
  }
  // Each masked visitor has a separate silhouette, stride and secondary motion.
  function visitor(id, t, step, bend, reach, handX, handY, blinking) {
    const wing = Math.sin(t * 10),
      bird = id === 4,
      tall = id === 8;
    const hue = [
      "#5082ad",
      red,
      "#d79d34",
      "#4a9883",
      "#eda7bc",
      "#bbd6c6",
      "#ae6248",
      "#ad1b3b",
      "#555284",
    ][id];
    const h = [128, 151, 77, 165, 94, 154, 118, 172, 215][id];
    const up = -h + Math.cos(step * 2) * 2 + bend * (tall ? 37 : 17);
    const feet = id === 4 ? -10 + wing * 5 : 0;
    // Legs are planted on the floor while the body leans over the bench.
    for (const s of [-1, 1]) {
      const x = 13 * s + Math.sin(step) * 24 * s;
      const y = feet - Math.max(0, s * Math.cos(step)) * 11;
      curve(
        -s * 10,
        up * 0.55,
        x * 0.1 - 13,
        -h * 0.25,
        x,
        y,
        ink,
        id === 6 ? 16 : 7,
      );
    }
    at(-bend * 23, up, -0.18 * bend, () => {
      if (id === 3 || id === 4 || id === 5 || id === 8) {
        for (let j = 0; j < 3; j++)
          at(
            11,
            0,
            -0.43 - j * 0.23 + (bird ? 0.27 : 0.03) * wing,
            () => {
              path(
                "M0 0Q57 9 18 107Q6 60 0 0Z",
                bird
                  ? "#f49abf"
                  : id === 5
                    ? "#7bb1a8"
                    : id === 8
                      ? "#41406d"
                      : "#87c4b1",
              );
              path("M9 10L19 77", null, "#aed2df", 1.8);
            },
            tall ? 1.58 : id === 5 ? 1.28 : bird ? 0.83 : 1,
          );
      }
      if (id === 7 || id === 8) {
        for (let j = 0; j < 4; j++)
          at(
            0,
            0,
            -0.56 + j * 0.21 + 0.07 * wing,
            () =>
              path(
                "M0 0Q53 55 17 163Q12 85 -19 16Z",
                id === 7
                  ? ["#762443", "#d22a4d", "#951735", "#381933"][j]
                  : "#37365d",
              ),
            tall ? 1.18 : 1,
          );
      }
      if (id === 1) path("M0 2Q-9 63 -65 80Q-13 103 52 67Q22 55 12 -4Z", hue);
      else if (id === 5)
        path(
          "M-12 0Q-44 61 -78 134Q-30 113 0 90L10 133Q36 96 28 12Z",
          "#a1c8c1",
        );
      else {
        oval(
          4,
          h * 0.26,
          id === 2 ? 22 : id === 6 ? 49 : 35,
          h * 0.34,
          hue,
          -0.16,
        );
        path("M-24 27Q2 38 32 20M-22 46Q3 56 31 40", null, ink, 2.4);
      }
      if (id === 6)
        path(
          "M-46 2L-40 -18L-14 -10L39 -26L32 -10L53 0L27 15L12 8L-20 20Z",
          "#ffe3b9",
        );
      if (id === 0)
        path("M-25 -19Q-3 -64 35 -37L52 16Q21 10 -1 24L-34 9Z", "#26446e");
      if (id === 3) path("M18 -36Q65 -100 94 -76Q82 -26 15 -31Z", mint);
      if (id === 4) {
        for (const s of [-1, 1])
          at(s * 15, -37, s * 0.48 + 0.09 * wing, () =>
            oval(0, -17, 8, 22, "#ffced0"),
          );
      }
      at(-12, -26, -0.18 * bend + Math.sin(t * 2) * 0.035, () => {
        if (id === 1 || id === 8) {
          path(
            id === 1
              ? "M-33 -98Q-37 -40 -6 -17Q11 -43 33 -95Q53 -4 2 27Q-37 32 -33 -98Z"
              : "M-46 -119L-27 -67L-23 -74Q-14 -40 1 -32L24 -86L28 -72L51 -125Q59 -61 36 -14Q17 33 -18 34Q-51 20 -46 -119Z",
            bone,
          );
        } else if (id === 7) {
          path(
            "M-29 7Q-43 -23 -15 -81L-2 -51L30 -98L27 -40Q63 9 8 28Z",
            "#e74655",
          );
          path("M-30 8Q-32 -28 1 -20L23 -38L13 18L-11 25Z", "#291630");
        } else {
          if (id === 5 || id === 6) {
            path(
              "M-23 -8Q-65 -47 -28 -78Q-41 -38 -3 -26Q28 -47 39 -91Q61 -41 19 -10Z",
              id === 5 ? bone : hue,
            );
          }
          oval(
            0,
            0,
            id === 2 ? 27 : 36,
            id === 2 ? 28 : 34,
            id === 7 ? hue : bone,
          );
          if (id === 3) path("M-31 -17L-48 33L-4 14", bone);
          if (id === 2) {
            oval(-8, 0, 30, 26, "#ebdc9b");
            oval(-17, -4, 18, 20, bone);
          }
        }
        if (id === 8) path("M-8 -21L0 -3L-9 2L-3 19", null, ink, 2);
        const eyeColor = id === 7 ? "#ff7061" : ink;
        if (blinking)
          path("M-28 6Q-22 11 -14 5M0 6Q6 11 10 5", null, eyeColor, 3);
        else {
          oval(-21, 3, 4.6, id === 4 ? 5 : 10, eyeColor, -0.2, null);
          if (id !== 2) oval(3, 3, 6, id === 4 ? 5 : 11, eyeColor, 0.18, null);
        }
      });
    });
    for (const s of [1, -1]) {
      const hx = mix(-19 + s * 23, handX + s * 10, reach),
        hy = mix(up + 49, handY + s * 4, reach);
      curve(
        s * 21 - bend * 18,
        up + 6,
        hx * 0.5 + s * 14 - 15,
        hy + 20,
        hx,
        hy,
        ink,
        9,
      );
      curve(
        s * 21 - bend * 18,
        up + 6,
        hx * 0.5 + s * 14 - 15,
        hy + 20,
        hx,
        hy,
        hue,
        4,
      );
      oval(hx, hy, 5.8, 5.2, ink);
    }
  }
  // Times are seconds from the beginning of the Contact sequence.
  // start, end, side, stopping point, scale, gift, resting x/y, entry
  const guests = [
    [2.45, 6.7, 1, 127, 1, pillow, -77, -15, "walk"],
    [6.9, 10.2, -1, -109, 1, blanket, 0, -32, "leap"],
    [10.5, 12.8, -1, -233, 0.82, scroll, -174, -12, "run"],
    [13, 15.8, 1, 219, 1, bouquet, 139, -32, "walk"],
    [16, 18.6, 1, 211, 0.78, parcel, 113, -22, "fly"],
    [18.85, 22, -1, -127, 1.07, () => flower("#ffe2a0"), 6, -99, "walk"],
    [22.3, 24.85, 1, 220, 1, () => flower("#ff866e"), 173, -18, "walk"],
    [25, 27.9, -1, -111, 1.02, scarf, 3, -52, "spin"],
    [28.15, 32, 1, 58, 1.05, null, -60, -82, "guardian"],
  ];
  function timeline(t, id) {
    const [start, end, from, stop, size, draw, x, y, kind] = guests[id];
    const p = clamp((t - start) / (end - start)),
      enter = ease(p / 0.33),
      leave = ease((p - 0.67) / 0.33);
    const going = p > (id === 0 ? 0.55 : 0.68);
    let pos = mix(from * 479, stop, enter) + leave * (from * 479 - stop);
    // Cross in front of the bench to lay the pillow on the left.
    if (id === 0)
      pos -= 157 * (ease((p - 0.3) / 0.19) - ease((p - 0.55) / 0.14));
    const bounce =
      Math.sin(Math.PI * clamp(p / 0.35)) +
      Math.sin(Math.PI * clamp((p - 0.65) / 0.35));
    const lift =
      kind === "leap"
        ? 167 * bounce
        : kind === "fly"
          ? 110 + Math.sin(t * 6) * 9
          : kind === "spin"
            ? 123 * bounce
            : 0;
    const ground = 100 - lift;
    const phase = (Math.abs(pos - stop) / size) * 0.052;
    const facing = going ? -from : from;
    const reach = ease((p - 0.31) / 0.19) * (1 - ease((p - 0.55) / 0.13));
    const put = ease((p - 0.31) / 0.23);
    const carryX = pos - (id === 0 ? 59 : 66) * from * size;
    const carryY =
      ground - [101, 121, 65, 129, 88, 147, 92, 160, 170][id] * size;
    const gx = mix(carryX, x, put),
      gy =
        mix(carryY, y, put) -
        Math.sin(Math.PI * put) * (id === 0 ? 6 : id === 5 ? 38 : 19);
    return {
      p,
      pos,
      ground,
      size,
      phase,
      facing,
      reach,
      put,
      gx,
      gy,
      kind,
      draw,
    };
  }
  function playGuest(t, id) {
    const {
      p,
      pos,
      ground,
      size,
      phase,
      facing,
      reach,
      put,
      gx,
      gy,
      kind,
      draw,
    } = timeline(t, id);
    if (p <= 0 || p >= 1) return;
    c.save();
    c.globalAlpha = ease(p / 0.14) * ease((1 - p) / 0.14);
    oval(pos, 100, 36 * size, 5, "#030c2499", 0, null);
    const spin =
      kind === "spin" ? tau * (ease(p / 0.31) + ease((p - 0.7) / 0.3)) : 0;
    // Rotate the acrobat and the scarf about the waist together.
    const pivot = kind === "spin" ? 135 : 0;
    const lay = ease((t - 29.45) / 0.88);
    const gripping =
      id === 8
        ? reach
        : id === 0 && p > 0.55
          ? ease((p - 0.59) / 0.1)
          : Math.max(reach, p < 0.54 ? 1 : 0);
    const handX =
        id === 8
          ? -64 - lay * 44
          : id === 0 && p > 0.55
            ? -44
            : (gx - pos) / (facing * size),
      handY =
        id === 8
          ? -168 + lay * 40
          : id === 0 && p > 0.55
            ? -104
            : (gy - ground) / size;
    at(
      pos,
      ground - pivot * size,
      spin,
      () => {
        c.translate(0, pivot);
        visitor(
          id,
          t,
          phase,
          reach,
          gripping,
          handX,
          handY,
          p > 0.52 && p < 0.61,
        );
        if (pivot && put < 1) at(handX, handY, 0, draw, 1 / size);
      },
      facing * size,
      size,
    );
    if (draw && !pivot && put < 1)
      at(gx, gy, (1 - put) * Math.sin(phase) * 0.09, draw);
    c.restore();
  }
  const placed = (id, t) => timeline(t, id).put >= 1;
  function sleeper(t) {
    const lie = ease((t - 29.45) / 0.88),
      breath = Math.sin(t * 2.13);
    const wrap = placed(1, t),
      bloom = placed(5, t),
      collar = placed(7, t);
    // The head follows a short arc down to the pillow. The quilt pivots
    // from the shoulder, so the opposite end stays over the knees.
    const nx = mix(3, -45, lie),
      ny = mix(-40, -24, lie) + breath * 1.45;
    if (!wrap) {
      at(0, 0, 0, () => knight(t, { sit: 1, sleep: 1, look: 0.42 }));
      return;
    }
    const tilt = mix(0.27, -1.04, lie);
    at(0, 0, lie * -1.43, () => {
      oval(-10, 16, 8, 24, ink, 0.09);
      oval(10, 16, 8, 24, ink, -0.09);
    });
    at(nx, ny, -lie * 1.41, () => {
      // The upper fold narrows as the quilt unfurls along the bench.
      const open = ease((t - 8.68) / 0.26);
      c.scale(
        (0.58 + 0.42 * open) * (1 - lie * 0.46),
        (0.55 + 0.45 * open) * (1 + lie * 1.64 + breath * 0.02),
      );
      path(
        "M-22 -3Q-56 11 -60 56L-39 51L-12 58Q23 50 54 54Q39 16 16 -3Z",
        "#798ebc",
      );
      path("M-24 -2Q-19 33 -45 49Q-13 50 21 43L48 52Q29 5 15 -2Z", "#b6cbed");
      path("M-6 8Q-5 32 -14 44M10 11L24 35", null, "#6479a1", 2);
      path("M-28 6Q2 16 23 5L26 12Q0 23 -31 13Z", cool, ink, 1.8);
    });
    if (collar) at(nx, ny + 3, -lie * 0.65, scarf);
    at(nx, ny, tilt, () => {
      knight(t, { headOnly: true, sleep: 1 });
      if (bloom) at(5, -61, 0.3, () => flower("#ffe2a0"), 1.15);
    });
    if (t > 30.7)
      for (let j = 0; j < 3; j++) {
        const k = ((t - 30.7 + j * 1.08) % 3.24) / 3.24;
        c.save();
        c.globalAlpha = Math.sin(Math.PI * k) * ease((t - 30.7) / 1.4);
        c.fillStyle = bone;
        c.font = "600 " + (15 + k * 20) + "px Kingdom,serif";
        c.fillText("Z", -65 + Math.sin(k * tau) * 11, -157 - k * 88);
        c.restore();
      }
  }
  return function story(t) {
    c.save();
    c.translate(1041, 686);
    c.scale(0.567, 0.567);
    oval(0, 2, 164, 7, "#10152980", 0, null);
    playGuest(t, 8);
    for (const id of [0, 2, 3, 4, 6]) {
      if (placed(id, t)) at(guests[id][6], guests[id][7], 0, guests[id][5]);
    }
    // The reader leaves the books on the bench and collects them on the way back.
    if (t >= 2.45 && t < 6.7) {
      c.save();
      c.globalAlpha = ease((t - 2.45) / 0.55) * ease((6.7 - t) / 0.55);
      const g = timeline(t, 0),
        drop = ease((t - 3.0) / 0.56),
        pick = ease((t - 5.21) / 0.36);
      if (t < 3.8 || pick > 0)
        at(
          mix(g.pos + (pick > 0 ? 56 : 43), 167, drop - pick),
          mix(-7, -24, drop - pick),
          0,
          books,
        );
      else at(167, -24, 0, books);
      c.restore();
    }
    sleeper(t);
    for (let i = 0; i < 8; i++) playGuest(t, i);
    c.restore();
  };
}
