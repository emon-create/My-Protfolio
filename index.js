// ===================== CURSOR =====================
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursor-ring");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
});
function animCursor() {
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animCursor);
}
animCursor();
document
  .querySelectorAll(
    "a,button,.skill-card,.project-card,.add-project-card,.contact-link",
  )
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.style.transform = "translate(-50%,-50%) scale(2.5)";
      ring.style.transform = "translate(-50%,-50%) scale(0.5)";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.transform = "translate(-50%,-50%) scale(1)";
      ring.style.transform = "translate(-50%,-50%) scale(1)";
    });
  });

// ===================== BG PARTICLES =====================
const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");
bgCanvas.width = window.innerWidth;
bgCanvas.height = window.innerHeight;
const particles = Array.from({ length: 80 }, () => ({
  x: Math.random() * bgCanvas.width,
  y: Math.random() * bgCanvas.height,
  vx: (Math.random() - 0.5) * 0.3,
  vy: (Math.random() - 0.5) * 0.3,
  r: Math.random() * 1.5 + 0.5,
  a: Math.random(),
}));
function drawBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = bgCanvas.width;
    if (p.x > bgCanvas.width) p.x = 0;
    if (p.y < 0) p.y = bgCanvas.height;
    if (p.y > bgCanvas.height) p.y = 0;
    bgCtx.beginPath();
    bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    bgCtx.fillStyle = `rgba(0,245,255,${p.a * 0.3})`;
    bgCtx.fill();
  });
  // connect nearby
  particles.forEach((a, i) =>
    particles.slice(i + 1).forEach((b) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        bgCtx.beginPath();
        bgCtx.moveTo(a.x, a.y);
        bgCtx.lineTo(b.x, b.y);
        bgCtx.strokeStyle = `rgba(0,245,255,${0.05 * (1 - d / 120)})`;
        bgCtx.lineWidth = 0.5;
        bgCtx.stroke();
      }
    }),
  );
  requestAnimationFrame(drawBg);
}
drawBg();
window.addEventListener("resize", () => {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
});

// ===================== HERO 3D (Three.js) =====================
(() => {
  const canvas = document.getElementById("hero-canvas");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(devicePixelRatio);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    60,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    100,
  );
  camera.position.z = 5;

  // Torus knot
  const geo = new THREE.TorusKnotGeometry(1.5, 0.4, 200, 20);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x00f5ff,
    wireframe: false,
    metalness: 0.8,
    roughness: 0.1,
    emissive: 0x002233,
  });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  // Wireframe overlay
  const wMat = new THREE.MeshBasicMaterial({
    color: 0x00f5ff,
    wireframe: true,
    opacity: 0.08,
    transparent: true,
  });
  const wMesh = new THREE.Mesh(geo, wMat);
  scene.add(wMesh);

  // Lights
  const amb = new THREE.AmbientLight(0x001133, 0.5);
  scene.add(amb);
  const pt1 = new THREE.PointLight(0x00f5ff, 2, 20);
  pt1.position.set(3, 3, 3);
  scene.add(pt1);
  const pt2 = new THREE.PointLight(0x7b2fff, 2, 20);
  pt2.position.set(-3, -3, 3);
  scene.add(pt2);

  let t = 0;
  function animate() {
    t += 0.006;
    mesh.rotation.x = t * 0.5;
    mesh.rotation.y = t * 0.7;
    wMesh.rotation.x = t * 0.5;
    wMesh.rotation.y = t * 0.7;
    pt1.position.x = Math.sin(t) * 4;
    pt1.position.y = Math.cos(t) * 4;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
  window.addEventListener("resize", () => {
    if (!canvas.clientWidth) return;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });
})();

// ===================== ABOUT 3D =====================
(() => {
  const canvas = document.getElementById("about-canvas");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(devicePixelRatio);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    60,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    100,
  );
  camera.position.z = 4;

  // Icosahedron
  const geo = new THREE.IcosahedronGeometry(1.5, 1);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x7b2fff,
    metalness: 0.9,
    roughness: 0.1,
    emissive: 0x110033,
  });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);
  const wMat = new THREE.MeshBasicMaterial({
    color: 0x7b2fff,
    wireframe: true,
    opacity: 0.2,
    transparent: true,
  });
  scene.add(new THREE.Mesh(geo, wMat));

  const amb = new THREE.AmbientLight(0x220033, 0.8);
  scene.add(amb);
  const pt = new THREE.PointLight(0x7b2fff, 3, 15);
  pt.position.set(2, 2, 2);
  scene.add(pt);
  const pt2 = new THREE.PointLight(0xff2d78, 2, 15);
  pt2.position.set(-2, -2, 2);
  scene.add(pt2);

  let t = 0;
  function animate() {
    t += 0.008;
    mesh.rotation.x = t * 0.4;
    mesh.rotation.z = t * 0.6;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();

// ===================== SKILLS DATA =====================
const skillsData = [
  { name: "C", icon: "⚙️", level: 90 },
  { name: "C++", icon: "🔧", level: 88 },
  { name: "C#", icon: "💎", level: 82 },
  { name: "Python", icon: "🐍", level: 92 },
  { name: "Java", icon: "☕", level: 80 },
  { name: "JavaScript", icon: "⚡", level: 88 },
  { name: "HTML", icon: "🌐", level: 95 },
  { name: "CSS", icon: "🎨", level: 90 },
  { name: "Django", icon: "🚀", level: 84 },
  { name: "MySQL", icon: "🗄️", level: 85 },
  { name: "Git", icon: "📦", level: 88 },
  { name: "Linux", icon: "🐧", level: 78 },
];

const skillsGrid = document.querySelector(".skills-grid");
skillsData.forEach((s, i) => {
  const card = document.createElement("div");
  card.className = "skill-card reveal";
  card.style.transitionDelay = i * 0.05 + "s";
  card.innerHTML = `
    <div class="skill-icon">${s.icon}</div>
    <div class="skill-name">${s.name}</div>
    <div class="skill-level"><div class="skill-level-bar" data-level="${s.level}"></div></div>
  `;
  skillsGrid.appendChild(card);
});

// ===================== PROJECTS DATA =====================
let projects = [
  {
    title: "Smart Library System",
    desc: "A full-stack library management system with real-time book tracking, user auth, and admin dashboard.",
    tags: ["Python", "Django", "MySQL"],
    tagColors: ["", "purple", "pink"],
    github: "#",
    live: "#",
  },
  {
    title: "C++ Data Structures Viz",
    desc: "Interactive visualizer for common data structures — trees, graphs, linked lists — built in C++ with SFML.",
    tags: ["C++", "SFML", "Algorithms"],
    tagColors: ["", "purple", ""],
    github: "#",
    live: "",
  },
  {
    title: "Student Grade Portal",
    desc: "Java-based grade management portal with role-based access for students, teachers, and admins.",
    tags: ["Java", "MySQL", "JDBC"],
    tagColors: ["", "", "pink"],
    github: "#",
    live: "#",
  },
];

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";
  projects.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "project-card reveal";
    card.style.transitionDelay = i * 0.1 + "s";
    const colors = ["", "purple", "pink"];
    const tagsHtml = p.tags
      .map((t, j) => `<span class="tag ${p.tagColors[j] || ""}">${t}</span>`)
      .join("");
    card.innerHTML = `
      <div class="project-header">
        <span class="project-num">0${i + 1}</span>
        <div class="project-links">
          ${p.github ? `<a href="${p.github}" class="project-link" target="_blank">⌥</a>` : ""}
          ${p.live ? `<a href="${p.live}" class="project-link" target="_blank">↗</a>` : ""}
        </div>
      </div>
      <div class="project-body">
        <div class="project-title">${p.title}</div>
        <div class="project-desc">${p.desc}</div>
        <div class="project-tags">${tagsHtml}</div>
      </div>
    `;
    grid.appendChild(card);
  });
}
renderProjects();

// ===================== MODAL =====================
document.getElementById("modal-close").onclick = () =>
  document.getElementById("modal").classList.remove("active");
document.getElementById("modal").onclick = (e) => {
  if (e.target === document.getElementById("modal"))
    document.getElementById("modal").classList.remove("active");
};
document.getElementById("modal-submit").onclick = () => {
  const title = document.getElementById("p-title").value.trim();
  const desc = document.getElementById("p-desc").value.trim();
  const tags = document
    .getElementById("p-tags")
    .value.split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const github = document.getElementById("p-github").value.trim();
  const live = document.getElementById("p-live").value.trim();
  if (!title || !desc) return;
  projects.push({
    title,
    desc,
    tags,
    tagColors: tags.map((_, i) => ["", "purple", "pink"][i % 3]),
    github: github || "#",
    live,
  });
  renderProjects();
  document.getElementById("modal").classList.remove("active");
  ["p-title", "p-desc", "p-tags", "p-github", "p-live"].forEach(
    (id) => (document.getElementById(id).value = ""),
  );
  // update counter
  document.getElementById("cnt-projects").textContent = projects.length;
};

// ===================== COUNTERS =====================
function animCount(el, target, suffix = "") {
  let n = 0;
  const step = Math.ceil(target / 40);
  const iv = setInterval(() => {
    n = Math.min(n + step, target);
    el.textContent = n + suffix;
    if (n >= target) clearInterval(iv);
  }, 30);
}
animCount(document.getElementById("cnt-skills"), skillsData.length);
animCount(document.getElementById("cnt-projects"), projects.length);
animCount(document.getElementById("cnt-years"), 3);

// ===================== SCROLL REVEAL =====================
function observeReveal() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  // Animate skill bars
  const barObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.querySelectorAll(".skill-level-bar").forEach((bar) => {
            bar.style.width = bar.dataset.level + "%";
          });
          barObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  document.querySelectorAll(".skill-card").forEach((el) => barObs.observe(el));
}
observeReveal();

// ===================== NAME EDIT =====================
const nameEl = document.getElementById("name-heading");
nameEl.title = "Click to edit your name";
nameEl.style.cursor = "none";
nameEl.addEventListener("dblclick", () => {
  const current = nameEl.textContent;
  const input = document.createElement("input");
  input.value = current;
  input.style.cssText = `font-size:inherit;font-family:inherit;font-weight:inherit;background:transparent;border:none;border-bottom:2px solid var(--accent);color:white;outline:none;width:100%;`;
  nameEl.replaceWith(input);
  input.focus();
  const save = () => {
    const newName = input.value || current;
    const newH = document.createElement("h1");
    newH.id = "name-heading";
    newH.textContent = newName;
    newH.title = "Double-click to edit";
    newH.style.cursor = "none";
    newH.addEventListener("dblclick", arguments.callee);
    input.replaceWith(newH);
  };
  input.addEventListener("blur", save);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") input.blur();
  });
});
