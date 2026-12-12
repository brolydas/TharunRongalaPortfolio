const toggle = $("#mapToggle"),
  mapPanel = $("#map"),
  space = $("#space");
let ready = false;
toggle.onclick = () => {
  mapPanel.hidden = !mapPanel.hidden;
  toggle.setAttribute("aria-expanded", String(!mapPanel.hidden));
  toggle.textContent = mapPanel.hidden
    ? "Explore the 3D project map"
    : "Close project map";
  if (ready || mapPanel.hidden) return;
  ready = true;
  const lib = document.createElement("script");
  lib.src = "three.min.js";
  lib.onload = () => {
    try {
      startMap();
    } catch {
      fallback();
    }
  };
  lib.onerror = fallback;
  document.head.append(lib);
};
function fallback() {
  mapPanel.hidden = true;
  toggle.textContent = "3D unavailable — browse the list below";
  toggle.disabled = true;
  toggle.setAttribute("aria-expanded", "false");
}
function startMap() {
  const T = THREE,
    renderer = new T.WebGLRenderer({
      canvas: space,
      alpha: true,
      antialias: true,
    });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(40, 1, 0.1, 20);
  camera.position.z = 4;
  const globe = new T.Group();
  scene.add(globe);
  const geo = new T.IcosahedronGeometry(1, 14);
  globe.add(
    new T.Points(
      geo,
      new T.ShaderMaterial({
        vertexShader:
          "void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=max(1.,(5.+p.z)*2.);}",
        fragmentShader:
          "void main(){if(distance(gl_PointCoord,vec2(.5))>.5)discard;gl_FragColor=vec4(.72,.83,.9,.58);}",
        transparent: true,
      }),
    ),
  );
  const nodes = projects.map((_, i) => {
    const node = new T.Mesh(
      new T.SphereGeometry(0.085, 24, 16),
      new T.MeshBasicMaterial(),
    );
    const angle = (i * 2 * Math.PI) / 7;
    node.position
      .set(Math.sin(angle), 0.45 * Math.sin(angle * 2), Math.cos(angle))
      .normalize()
      .multiplyScalar(1.09);
    globe.add(node);
    return node;
  });
  function draw() {
    renderer.render(scene, camera);
  }
  let index = 0;
  function select(i) {
    index = (i + 7) % 7;
    $("#map h3").textContent = names[index];
    $("#map p").textContent = summaries[index];
    $("#map a").href = "#case-study-" + projects[index].id;
    nodes.forEach((n, j) =>
      n.material.color.set(j === index ? 0xff602a : 0xeaf0f2),
    );
    const target = (-index * Math.PI * 2) / 7;
    const delta = target - globe.rotation.y;
    gsap.to(globe.rotation, {
      y: globe.rotation.y + Math.atan2(Math.sin(delta), Math.cos(delta)),
      duration: reduced.matches ? 0 : 0.75,
      ease: "power3.out",
      overwrite: true,
      onUpdate: draw,
    });
    draw();
  }
  new ResizeObserver(() => {
    if (space.clientWidth) {
      const size = Math.min(1200, space.clientWidth * 2);
      renderer.setSize(size, size, false);
      draw();
    }
  }).observe(space);
  $("#left").onclick = () => select(index - 1);
  $("#right").onclick = () => select(index + 1);
  let start;
  space.onpointerdown = (e) => {
    start = e.clientX;
    space.setPointerCapture(e.pointerId);
  };
  space.onpointerup = (e) => {
    if (Math.abs(e.clientX - start) > 15)
      return select(index + (e.clientX < start ? 1 : -1));
    const r = space.getBoundingClientRect(),
      ray = new T.Raycaster();
    ray.setFromCamera(
      {
        x: ((e.clientX - r.left) / r.width) * 2 - 1,
        y: 1 - ((e.clientY - r.top) / r.height) * 2,
      },
      camera,
    );
    const hit = ray.intersectObjects(nodes)[0];
    select(hit ? nodes.indexOf(hit.object) : index + 1);
  };
  select(0);
}
