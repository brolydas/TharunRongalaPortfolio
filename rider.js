// Motorcycle in metres. The fork and axle tubes point down -Z.
function createRider(canvas) {
  const T = window.THREE,
    gl = canvas.getContext("webgl2", { alpha: true, antialias: true });

  const renderer = gl
    ? new T.WebGLRenderer({
        canvas,
        context: gl,
        alpha: true,
        antialias: true,
      })
    : softwareBike(canvas, T);
  if (gl) renderer.setSize(550, 550, false);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 1, 0.05, 28);
  const bike = new T.Group(),
    pilot = new T.Group(),
    head = new T.Group();
  scene.add(bike);
  bike.add(pilot);
  pilot.add(head);
  const steel = 0x536079,
    leather = 0x201e2b,
    black = 0x11111b,
    red = 0xa12626,
    rim = 0xb68251,
    shell = 0xffefd2;
  function mesh(parent, geo, color, x, y, z, shine = 26) {
    const mat = new T.MeshPhongMaterial({
      color,
      shininess: shine,
      specular: shine < 5 ? 0x070608 : 0x53515c,
    });
    const o = new T.Mesh(geo, mat);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const sphere = new T.SphereGeometry(1, gl ? 24 : 14, gl ? 18 : 10),
    box = new T.BoxGeometry(1, 1, 1);
  function oval(p, col, x, y, z, a, b, d, sh) {
    let o = mesh(p, sphere, col, x, y, z, sh);
    o.scale.set(a, b, d);
    return o;
  }
  function block(p, col, x, y, z, a, b, d) {
    let o = mesh(p, box, col, x, y, z);
    o.scale.set(a, b, d);
    return o;
  }
  const vec = (a) => new T.Vector3(...a);
  function rod(p, col, a, b, r, s = r) {
    let v = vec(a),
      w = vec(b),
      d = w.clone().sub(v),
      o = mesh(p, new T.CylinderGeometry(s, r, d.length(), 12), col, 0, 0, 0);
    o.position.copy(v.add(w).multiplyScalar(0.5));
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    return o;
  }
  const wheels = [];
  for (const z of [-0.68, 0.68]) {
    const rotor = new T.Group();
    bike.add(rotor);
    rotor.position.set(0, 0.348, z);
    wheels.push(rotor);
    for (const [r, d, col] of [
      [0.257, 0.091, black],
      [0.185, 0.025, rim],
      [0.135, 0.021, steel],
    ]) {
      let ring = mesh(
        rotor,
        new T.TorusGeometry(r, d, gl ? 18 : 8, gl ? 48 : 20),
        col,
        0,
        0,
        0,
        col === black ? 3 : 32,
      );
      ring.rotation.y = Math.PI / 2;
      if (col === black) ring.scale.z = z > 0 ? 1.34 : 1;
    }
    rod(rotor, steel, [-0.13, 0, 0], [0.13, 0, 0], 0.062);
    for (let i = 0; i < 10; i++) {
      let a = (i * Math.PI) / 5;
      rod(
        rotor,
        steel,
        [0, 0, 0],
        [0, 0.18 * Math.sin(a), 0.18 * Math.cos(a)],
        0.012,
      );
    }
  }
  oval(bike, black, 0, 0.51, 0.05, 0.246, 0.27, 0.48);
  oval(bike, red, 0, 0.822, -0.33, 0.245, 0.214, 0.36, 55);
  oval(bike, leather, 0, 0.83, 0.178, 0.224, 0.082, 0.48, 4);
  oval(bike, red, 0, 0.79, 0.65, 0.225, 0.095, 0.34, 60).rotation.x = -0.085;
  const light = block(bike, 0xff351e, 0, 0.792, 0.977, 0.245, 0.046, 0.031);
  light.material.emissive.set(0xff2508);
  block(bike, black, 0, 0.691, 0.934, 0.21, 0.093, 0.02).rotation.x = -0.44;
  for (const s of [-1, 1]) {
    rod(bike, steel, [0.135 * s, 0.35, -0.68], [0.135 * s, 1.01, -0.48], 0.028);
    rod(bike, steel, [0.14 * s, 0.35, 0.68], [0.14 * s, 0.48, -0.18], 0.04);
    rod(bike, rim, [0.144 * s, 0.35, 0.68], [0.15 * s, 0.805, 0.37], 0.03);
    rod(
      bike,
      black,
      [0.208 * s, 0.36, 0.07],
      [0.23 * s, 0.53, 0.915],
      0.078,
      0.093,
    );
    rod(bike, steel, [0.23 * s, 0.53, 0.9], [0.23 * s, 0.54, 0.93], 0.094);
    rod(bike, black, [0.23 * s, 0.54, 0.93], [0.23 * s, 0.543, 0.936], 0.069);
    oval(bike, rim, 0.217 * s, 0.772, 0.845, 0.051, 0.033, 0.044);
    rod(
      bike,
      steel,
      [0.33 * s, 1.016, -0.46],
      [0.38 * s, 1.238, -0.485],
      0.009,
    );
    oval(bike, black, 0.38 * s, 1.235, -0.48, 0.08, 0.04, 0.025);
    rod(
      pilot,
      leather,
      [0.12 * s, 0.94, 0.13],
      [0.25 * s, 0.735, -0.166],
      0.102,
      0.088,
    );
    rod(
      pilot,
      black,
      [0.25 * s, 0.735, -0.166],
      [0.25 * s, 0.45, 0.087],
      0.083,
      0.057,
    );
    oval(pilot, leather, 0.25 * s, 0.433, 0.027, 0.071, 0.065, 0.142);
    rod(
      pilot,
      leather,
      [0.167 * s, 1.24, -0.048],
      [0.333 * s, 1.057, 0.009],
      0.079,
      0.06,
    );
    rod(
      pilot,
      black,
      [0.333 * s, 1.057, 0.009],
      [0.327 * s, 1.02, -0.457],
      0.062,
      0.045,
    );
    oval(pilot, black, 0.327 * s, 1.02, -0.457, 0.061, 0.06, 0.078);
  }
  rod(bike, black, [-0.393, 1.02, -0.46], [0.393, 1.02, -0.46], 0.026);
  oval(pilot, 0x4e223c, 0, 1.084, 0.054, 0.223, 0.299, 0.205, 4).rotation.x =
    -0.39;
  head.position.set(0, 1.525, -0.105);
  oval(head, shell, 0, 0, 0, 0.307, 0.268, 0.283, 12);
  for (let s of [-1, 1]) {
    oval(head, black, s * 0.136, -0.024, -0.241, 0.055, 0.092, 0.023, 4);
    const curve = new T.CatmullRomCurve3(
      [
        [0.15 * s, 0.153, 0],
        [0.286 * s, 0.267, 0.018],
        [0.303 * s, 0.415, 0.026],
        [0.188 * s, 0.592, 0],
      ].map(vec),
    );
    const horn = new T.TubeGeometry(curve, 28, 12 / 100, 16, false),
      points = horn.attributes.position;
    for (let i = 0; i <= 28; i++) {
      let base = curve.getPointAt(i / 28),
        scale = 0.011 + 0.89 * Math.pow(1 - i / 28, 0.85);
      for (let j = 0; j <= 16; j++) {
        const k = i * 17 + j,
          v = new T.Vector3()
            .fromBufferAttribute(points, k)
            .sub(base)
            .multiplyScalar(scale)
            .add(base);
        points.setXYZ(k, v.x, v.y, v.z);
      }
    }
    horn.computeVertexNormals();
    mesh(head, horn, shell, 0, 0, 0, 12);
    oval(head, 0x7c3046, 0.13 * s, 0.2, 0.07, 0.074, 0.189, 0.1, 6).rotation.z =
      -0.63 * s;
    oval(
      head,
      0x57263e,
      0.216 * s,
      -0.036,
      0.16,
      0.072,
      0.169,
      0.066,
      5,
    ).rotation.z = 0.74 * s;
  }
  oval(head, 0xa84b5f, 0, 0.22, 0.064, 0.087, 0.207, 0.112, 8).rotation.x =
    0.52;
  oval(pilot, 0x92243a, 0, 1.289, -0.029, 0.297, 0.094, 0.274, 4);
  const cloak = new T.PlaneGeometry(1, 1, 18, 14),
    cloth = mesh(pilot, cloak, 0x852340, 0, 0, 0, 3);
  cloth.material.side = T.DoubleSide;
  const ground = new T.Mesh(
    new T.PlaneGeometry(2.35, 3.65),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 v;void main(){gl_FragColor=vec4(.02,.01,.035,.88*(1.-smoothstep(.03,.49,length(v-.5))));}",
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);
  const sun = new T.DirectionalLight(0xffd89d, 3.28);
  sun.position.set(-4, 3, -4);
  const sky = new T.HemisphereLight(0xffeff0, 0x625574, 1.34);
  scene.add(sun, sky);
  const fill = new T.DirectionalLight(0xb2c6ff, 0.52);
  fill.position.set(3, 2, 3);
  scene.add(fill);
  return (t, yaw, turn, night, zoom) => {
    const p = cloak.attributes.position;
    for (let j = 0; j <= 14; j++)
      for (let i = 0; i <= 18; i++) {
        const u = i / 9 - 1,
          v = j / 14,
          flow = Math.sin(11 * u + t * 4 - v * 6);
        p.setXYZ(
          j * 19 + i,
          u * (0.244 + v * 0.164) - v * v * (0.238 + 0.07 * Math.sin(t * 3.7)),
          1.32 -
            0.33 * v +
            0.072 * v * flow -
            v * v * (0.039 + 0.063 * Math.cos(u * 10)),
          0.14 + 0.5 * v + 0.24 * v * v - 0.124 * u * u + 0.045 * flow * v,
        );
      }
    p.needsUpdate = true;
    cloak.computeVertexNormals();
    head.rotation.y = 0.082 * Math.sin(t * 1.43) + turn * 0.35;
    pilot.position.y = 0.009 * Math.sin(t * 21);
    bike.rotation.z = 0.025 * Math.sin(t * 1.6) - turn * 0.11;
    wheels.forEach((o) => (o.rotation.x = -t * 12));
    camera.position.set(
      Math.sin(yaw) * 5.78,
      1.57 + Math.cos(t * 1.4) * 0.024,
      Math.cos(yaw) * 5.78,
    );
    camera.fov = 29 + zoom * 5;
    camera.updateProjectionMatrix();
    camera.lookAt(0, 1.04, 0);
    sun.intensity = night ? 0.76 : 3.28;
    sky.intensity = night ? 0.83 : 1.34;
    renderer.render(scene, camera);
  };
}
// Small depth-buffer renderer for the same geometry on devices without WebGL.
// Each vertex is lit once, then each visible triangle interpolates its color.
function softwareBike(canvas, T) {
  const size = 368;
  const c = canvas.getContext("2d");
  canvas.width = canvas.height = size;
  const frame = c.createImageData(size, size),
    rgba = frame.data,
    depth = new Float32Array(size * size);
  const clip = new T.Matrix4(),
    mvp = new T.Matrix4(),
    normal = new T.Matrix3(),
    v = new T.Vector3(),
    n = v.clone();
  const sun = new T.Vector3(-4, 3, -4).normalize(),
    key = new T.Vector3(3, 2, 3).normalize(),
    half = sun.clone();
  const buf = new Float32Array(6 * 1500);
  function face(a, b, d) {
    const x = buf[a],
      y = buf[a + 1],
      bx = buf[b],
      by = buf[b + 1],
      dx = buf[d],
      dy = buf[d + 1];
    const det = (bx - x) * (dy - y) - (by - y) * (dx - x);
    if (Math.abs(det) < 0.001) return;
    const x0 = Math.max(0, Math.ceil(Math.min(x, bx, dx))),
      x1 = Math.min(size - 1, Math.max(x, bx, dx));
    const y0 = Math.max(0, Math.ceil(Math.min(y, by, dy))),
      y1 = Math.min(size - 1, Math.max(y, by, dy));
    for (let py = y0; py <= y1; py++)
      for (let px = x0; px <= x1; px++) {
        const j = ((px - x) * (dy - y) - (py - y) * (dx - x)) / det;
        const k = ((py - y) * (bx - x) - (px - x) * (by - y)) / det;
        const i = 1 - j - k;
        if (i < 0 || j < 0 || k < 0) continue;
        const offset = py * size + px,
          z = i * buf[a + 2] + j * buf[b + 2] + k * buf[d + 2];
        if (z >= depth[offset]) continue;
        depth[offset] = z;
        for (let channel = 0; channel < 3; channel++)
          rgba[offset * 4 + channel] =
            i * buf[a + channel + 3] +
            j * buf[b + channel + 3] +
            k * buf[d + channel + 3];
        rgba[offset * 4 + 3] = 255;
      }
  }
  return {
    render(scene, camera) {
      depth.fill(1);
      rgba.fill(0);
      scene.updateMatrixWorld();
      camera.updateMatrixWorld();
      clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      half.copy(camera.position).normalize().add(sun).normalize();
      scene.traverse((o) => {
        if (!o.isMesh || !o.material.color) return;
        const geo = o.geometry,
          mat = o.material,
          color = mat.color,
          idx = geo.index.array;
        const pos = geo.attributes.position;
        mvp.multiplyMatrices(clip, o.matrixWorld);
        normal.getNormalMatrix(o.matrixWorld);
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(mvp);
          n.fromBufferAttribute(geo.attributes.normal, i).applyNormalMatrix(
            normal,
          );
          const j = i * 6;
          buf[j] = (v.x + 1) * size * 0.5;
          buf[j + 1] = (1 - v.y) * size * 0.5;
          buf[j + 2] = v.z;
          const rim = Math.max(0, n.dot(sun)),
            light = 0.32 + 0.2 * n.y + 0.33 * Math.max(0, n.dot(key));
          const shine =
            Math.pow(Math.max(0, n.dot(half)), mat.shininess) * mat.specular.r;
          buf[j + 3] =
            255 *
            Math.sqrt(color.r * (light + rim * 1.6) + shine + mat.emissive.r);
          buf[j + 4] =
            255 *
            Math.sqrt(
              color.g * (light + rim * 1.12) + shine * 0.75 + mat.emissive.g,
            );
          buf[j + 5] =
            255 *
            Math.sqrt(
              color.b * (light + 0.07 + rim * 0.7) +
                shine * 0.5 +
                mat.emissive.b,
            );
        }
        for (let i = 0; i < idx.length; i += 3)
          face(idx[i] * 6, idx[i + 1] * 6, idx[i + 2] * 6);
      });
      c.putImageData(frame, 0, 0);
      c.globalCompositeOperation = "destination-over";
      c.save();
      c.translate(size / 2, size * 0.877);
      c.scale(1, 0.21);
      const shade = c.createRadialGradient(0, 0, 2, 0, 0, 98);
      shade.addColorStop(0, "#030311dc");
      shade.addColorStop(1, "#03031100");
      c.fillStyle = shade;
      c.fillRect(-100, -100, 200, 200);
      c.restore();
      c.globalCompositeOperation = "source-over";
    },
  };
}
