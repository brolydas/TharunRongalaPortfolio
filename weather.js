// Adapted from MengTo/threeui public/landscape.html (MIT, see licenses.txt).
// The field lives in the camera frustum. Project onto the road canvas so
// weather also runs when the 3D context is unavailable.
function mountainWeather() {
  const WX_TOP = 31,
    WX_W = 40,
    WX_D = 14;
  const LANDSCAPE_PRESETS = {
    sunrise: { time: "morning", weather: "clear" },
    noon: { time: "noon", weather: "clear" },
    sunset: { time: "sunset", weather: "clear" },
    night: { time: "night", weather: "clear" },
    rain: { time: "noon", weather: "rain" },
    storm: { time: "sunset", weather: "storm" },
    snow: { time: "noon", weather: "snow" },
  };

  function makeField(n) {
    const pos = new Float32Array(n * 3),
      dat = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2 * WX_W;
      pos[i * 3 + 1] = Math.random() * WX_TOP;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2 * WX_D;
      dat[i * 3] = Math.random();
      dat[i * 3 + 1] = Math.random() * 6.283;
      dat[i * 3 + 2] = 0.6 + Math.random() * 0.8;
    }

    return { n, pos, dat };
  }
  const RAIN = makeField(950),
    SNOW = makeField(710);
  let wxTime = 0;
  const BLIZ = [12, 6, 15, 8]; /* calm, build, blow, ease — seconds */
  const BLIZ_CYC = BLIZ[0] + BLIZ[1] + BLIZ[2] + BLIZ[3];
  const smoothstep = (x) => {
    x = Math.max(0, Math.min(1, x));
    return x * x * (3 - 2 * x);
  };
  function blizzardAt(tt) {
    let u = tt % BLIZ_CYC;
    if (u < 0) u += BLIZ_CYC;
    if (u < BLIZ[0]) return 0;
    u -= BLIZ[0];
    if (u < BLIZ[1]) return smoothstep(u / BLIZ[1]);
    u -= BLIZ[1];
    if (u < BLIZ[2]) return 1;
    return 1 - smoothstep((u - BLIZ[2]) / BLIZ[3]);
  }

  return function drawWeather(c, variant, w, h, dt) {
    const weather = LANDSCAPE_PRESETS[variant].weather;
    if (weather === "clear") return;
    const snow = weather === "snow",
      storm = weather === "storm",
      active = snow ? SNOW : RAIN;
    const blizK = blizzardAt(wxTime),
      rainFall = storm ? 1.42 : 1;
    wxTime += dt;
    if (!snow) {
      const p = RAIN.pos,
        d = RAIN.dat,
        v = rainFall;
      /* a storm drives the rain over harder, not just faster */
      const slant = 2.4 * v * v;
      for (let i = 0; i < RAIN.n; i++) {
        p[i * 3 + 1] -= (34 + d[i * 3] * 26) * v * dt;
        p[i * 3] -= slant * dt;
        if (p[i * 3 + 1] < -2) {
          p[i * 3 + 1] = WX_TOP;
          p[i * 3] = (Math.random() - 0.5) * 2 * WX_W;
          p[i * 3 + 2] = (Math.random() - 0.5) * 2 * WX_D;
        }
      }
    }
    if (snow) {
      const p = SNOW.pos,
        d = SNOW.dat;
      /* in a blizzard the flakes stop drifting and start travelling */
      const fall = 1 + 1.9 * blizK,
        drift = 1.1 + 7.2 * blizK,
        gust = 1 + 2.4 * blizK;
      for (let i = 0; i < SNOW.n; i++) {
        p[i * 3 + 1] -= (1.5 + d[i * 3] * 2.2) * fall * dt;
        p[i * 3] +=
          (Math.sin(wxTime * 0.7 + d[i * 3 + 1]) * drift -
            6.4 * blizK * d[i * 3 + 2]) *
          dt;
        p[i * 3 + 2] += Math.cos(wxTime * 0.5 + d[i * 3 + 1]) * 0.8 * gust * dt;
        if (p[i * 3 + 1] < -2 || p[i * 3] < -WX_W * 1.6) {
          p[i * 3 + 1] = WX_TOP;
          p[i * 3] = (Math.random() - 0.5) * 2 * WX_W;
          p[i * 3 + 2] = (Math.random() - 0.5) * 2 * WX_D;
        }
      }
    }

    c.beginPath();
    const count = storm || snow ? active.n : active.n * 0.6;
    for (let i = 0; i < count; i++) {
      let z = 29 / (29 - active.pos[i * 3 + 2]),
        x = w * (0.5 + (active.pos[i * 3] * z) / 60),
        y = h * (0.5 - ((active.pos[i * 3 + 1] - 15) * z) / 30);
      c.moveTo(x, y);
      if (snow) c.arc(x, y, z * 1.4, 0, 6.284);
      else c.lineTo(x + z * (storm ? 4 : 1), y - z * 11);
    }
    if (snow) {
      c.fillStyle = "#eef8ffb5";
      c.fill();
    } else {
      c.strokeStyle = "#dbeafa55";
      c.lineWidth = 0.9;
      c.stroke();
    }
  };
}
