const projects = [
  {
    title: "Sales Profit Optimization",
    category: "sql",
    impact: "+18% profit increase",
    details: "Identified high-discount low-margin segments using SQL aggregation and margin analysis."
  },
  {
    title: "Workflow Delay Analysis",
    category: "sql",
    impact: "22% delay reduction",
    details: "Detected approval-stage bottlenecks impacting SLA compliance."
  },
  {
    title: "Predictive Resource Allocation",
    category: "python",
    impact: "+15% utilization",
    details: "Built forecasting model for workforce demand prediction."
  }
];

const container = document.getElementById("casesContainer");

function renderProjects(filter = "all") {
  container.innerHTML = "";
  projects
    .filter(p => filter === "all" || p.category === filter)
    .forEach(project => {
      const card = document.createElement("div");
      card.className = "case-card";
      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.impact}</p>
      `;
      card.onclick = () => openModal(project);
      container.appendChild(card);
    });
}

renderProjects();

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

function openModal(project) {
  document.getElementById("modalBody").innerHTML =
    `<h3>${project.title}</h3><p>${project.details}</p>`;
  document.getElementById("projectModal").style.display = "flex";
}

document.querySelector(".close").onclick = () =>
  document.getElementById("projectModal").style.display = "none";

window.onscroll = () => {
  const winScroll = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.querySelector(".scroll-progress").style.width =
    (winScroll / height) * 100 + "%";
};

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  const update = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = target / 100;
    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(update, 20);
    } else {
      counter.innerText = target + "+";
    }
  };
  update();
});
