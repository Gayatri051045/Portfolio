const DATA = {
  profile: {
    name: "Gayatri Rathod",
    role: "B.Tech IT Student | Web Developer",
    tagline: "Web Developer",
    about:
      "I am a B.Tech Information Technology student at Srajan Institute of Technology, Management and Science, Ratlam. I enjoy building web applications using React.js and the MERN stack, and I have worked on frontend and full-stack team projects. I am skilled in HTML, CSS, JavaScript, React.js, Node.js, Express.js and MongoDB. I am currently learning Java and looking for software or web development internship opportunities.",
    image: "profile.jpg",
    resume: "Resume.pdf",
    email: "gayatrirathod130@gmail.com",
  },
  skills: [
    { name: "HTML", icon: "html" },
    { name: "CSS", icon: "css" },
    { name: "JavaScript", icon: "js" },
    { name: "React.js", icon: "react" },
    { name: "Node.js", icon: "js" },
    { name: "Express.js", icon: "js" },
    { name: "MongoDB", icon: "git" },
    { name: "Firebase", icon: "git" },
    { name: "Clerk Authentication", icon: "git" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "DaisyUI", icon: "bootstrap" },
    { name: "C", icon: "c" },
    { name: "C++", icon: "cpp" },
    { name: "Java (Learning)", icon: "js" },
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "git" },
    { name: "DBMS", icon: "git" },
    { name: "Operating Systems", icon: "git" },
    { name: "MS Word", icon: "git" },
    { name: "MS Excel", icon: "git" },
  ],
  projects: [
    {
      title: "FlowZen",
      category: "Full-Stack",
      tools: ["MongoDB", "Express.js", "React.js", "Node.js"],
      role: "Team Project",
      description:
        "A task-management application developed as a team project using the MERN stack. The project brings together a React frontend and a Node.js/Express backend with MongoDB.",
      github: "https://github.com/Gayatri051045",
      live: "",
    },
    {
      title: "Amazon Clone",
      category: "Frontend",
      tools: ["HTML", "CSS", "JavaScript", "Web Speech API", "MediaDevices API"],
      role: "Frontend Developer",
      description:
        "An Amazon-style web interface built with HTML, CSS and JavaScript. Includes voice-based product search using the Web Speech API and camera-based image search using the MediaDevices API.",
      github: "https://github.com/Gayatri051045",
      live: "",
    },
    {
      title: "Number Guessing Game",
      category: "C++",
      tools: ["C++", "Random Number Generation", "Loops", "Conditionals"],
      role: "Developer",
      description:
        "A console-based number guessing game using random number generation, loops, conditional statements and replay logic.",
      github: "https://github.com/Gayatri051045",
      live: "",
    },
  ],
  experience: [
    {
      period: "Project Experience",
      title: "FLOWZEN — MERN STACK TEAM PROJECT",
      place: "Collaborated on a task-management application using MongoDB, Express.js, React.js and Node.js.",
    },
    {
      period: "Ongoing",
      title: "WEB DEVELOPMENT & SELF-LEARNING",
      place: "Building web projects and strengthening frontend, backend, database and programming skills. Currently learning Java.",
    },
  ],
  education: [
    {
      period: "2024 – Present",
      title: "B.TECH IN INFORMATION TECHNOLOGY | 2ND YEAR",
      place: "Srajan Institute of Technology, Management and Science, Ratlam | CGPA: 7.77",
    },
    {
      period: "2023 – 2024",
      title: "HIGHER SECONDARY CERTIFICATE (CLASS 12)",
      place: "Sant Meera School, Ratlam, Madhya Pradesh | 83.6%",
    },
    {
      period: "2021 – 2022",
      title: "SECONDARY CERTIFICATE (CLASS 10)",
      place: "Divine Mercy School, Ratlam, Madhya Pradesh | 80.2%",
    },
  ],
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/Gayatri051045",
      icon: "github",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/gayatri-rathod-3a0586400",
      icon: "linkedin",
    },
    { name: "Email", href: "mailto:gayatrirathod130@gmail.com", icon: "mail" },
  ],
};
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const { profile, skills, projects, experience, education, socials } = DATA;
document.title = profile.name + " | Portfolio";
$("#brand").textContent = profile.name;
$("#heroName").textContent = profile.name.toUpperCase();
$("#heroIntro").innerHTML =
  `Hello,<br>This is <span class="gradient-text">${esc(profile.name)}</span>`;
$("#heroRole").textContent = "I'm a " + profile.role + ".";
$("#aboutText").textContent = profile.about;
$("#profileImage").src = profile.image;
$("#heroCode").textContent =
  `const coder = {\n  name: '${profile.name}',\n  skills: [${skills
    .slice(0, 6)
    .map((s) => "'" + s.name + "'")
    .join(
      ", ",
    )}],\n  hardWorker: true,\n  quickLearner: true,\n  problemSolver: true,\n  hireable: function() {\n    return this.hardWorker && this.problemSolver &&\n      this.skills.length >= 5;\n  }\n};`;
function socialHTML() {
  return socials
    .map(
      (s) =>
        `<a href="${esc(s.href)}" target="_blank" rel="noreferrer" title="${esc(s.name)}" aria-label="${esc(s.name)}">${s.icon === "github" ? "GH" : s.icon === "linkedin" ? "in" : "✉"}</a>`,
    )
    .join("");
}
$("#socialHero").innerHTML = socialHTML();
$("#socialFooter").innerHTML = socialHTML();
$("#footerEmail").textContent = profile.email;
$("#copyright").textContent =
  `© ${new Date().getFullYear()} ${profile.name}. Built with HTML, CSS and JavaScript.`;
function timeline(sel, items) {
  $(sel).innerHTML = items.length
    ? items
        .map(
          (i) =>
            `<article class="timeline-card"><span class="period">${esc(i.period)}</span><h3>${esc(i.title)}</h3><p>${esc(i.place)}</p></article>`,
        )
        .join("")
    : '<p class="about-text">Add your details in script.js.</p>';
}
timeline("#experienceList", experience);
timeline("#educationList", education);
const symbols = {
  html: "5",
  css: "3",
  js: "JS",
  react: "⚛",
  tailwind: "≈",
  bootstrap: "B",
  c: "C",
  cpp: "C++",
  git: "⑂",
};
$("#skillsGrid").innerHTML = skills
  .map(
    (s) =>
      `<article class="skill-card"><span class="skill-symbol">${symbols[s.icon] || "✦"}</span><span>${esc(s.name)}</span></article>`,
  )
  .join("");
const categories = ["All", ...new Set(projects.map((p) => p.category))];
let current = "All";
$("#filters").innerHTML = categories
  .map(
    (c) =>
      `<button class="filter-btn ${c === "All" ? "selected" : ""}" data-filter="${esc(c)}">${esc(c)}</button>`,
  )
  .join("");
function renderProjects() {
  const shown =
    current === "All"
      ? projects
      : projects.filter((p) => p.category === current);
  $("#projectsList").innerHTML = shown
    .map(
      (p) =>
        `<article class="project-card"><div class="project-top"><h3>${esc(p.title)}</h3><span class="project-category">${esc(p.category)}</span></div><p>${esc(p.description)}</p><div class="chips">${p.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div><p><strong>Role:</strong> ${esc(p.role)}</p><div class="project-actions"><a href="${esc(p.github)}" target="_blank" rel="noreferrer">↗ GitHub / Code</a>${p.live && p.live !== "#" ? `<a href="${esc(p.live)}" target="_blank" rel="noreferrer">↗ Live Demo</a>` : ""}</div></article>`,
    )
    .join("");
}
renderProjects();
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  current = b.dataset.filter;
  document
    .querySelectorAll(".filter-btn")
    .forEach((x) => x.classList.toggle("selected", x === b));
  renderProjects();
});
let theme = localStorage.getItem("theme") || "midnight";
function setTheme() {
  document.documentElement.dataset.theme = theme;
  $("#themeToggle").textContent = theme === "midnight" ? "☀" : "☾";
}
setTheme();
$("#themeToggle").addEventListener("click", () => {
  theme = theme === "midnight" ? "daylight" : "midnight";
  localStorage.setItem("theme", theme);
  setTheme();
});
$("#menuToggle").addEventListener("click", () =>
  $("#navLinks").classList.toggle("open"),
);
$("#navLinks").addEventListener("click", (e) => {
  if (e.target.closest("a")) $("#navLinks").classList.remove("open");
});
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting)
        document
          .querySelectorAll("#navLinks a")
          .forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + e.target.id,
            ),
          );
    }),
  { rootMargin: "-40% 0px -50% 0px" },
);
document
  .querySelectorAll("main section[id]")
  .forEach((s) => observer.observe(s));
window.addEventListener("scroll", () =>
  $("#scrollTop").classList.toggle("show", window.scrollY > 400),
);
$("#scrollTop").addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget),
    name = String(f.get("name") || "").trim(),
    email = String(f.get("email") || "").trim(),
    message = String(f.get("message") || "").trim();
  const errors = {
    name: !name ? "Enter your name." : "",
    email: !/^\S+@\S+\.\S+$/.test(email) ? "Enter a valid email address." : "",
    message: message.length < 10 ? "Write at least 10 characters." : "",
  };
  document
    .querySelectorAll("[data-error]")
    .forEach((el) => (el.textContent = errors[el.dataset.error]));
  if (Object.values(errors).some(Boolean)) return;
  $("#formStatus").textContent = "Opening your email app…";
  const subject = encodeURIComponent("Portfolio message from " + name),
    body = encodeURIComponent(
      message + "\n\nFrom: " + name + " (" + email + ")",
    );
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
});
