// Cairo Bites project team
const teamMembers = [
  { name: "Salma Mohammed", studentId: "192200198" },
  { name: "Habiba Saad Salem", studentId: "192300005" },
  { name: "Farah Tamer", studentId: "192200073" },
  { name: "Nancy Mohammed", studentId: "192200204" },
  { name: "Shahd Ismail", studentId: "192300203" }
];
function renderTeam() {
  const grid = document.querySelector("#teamGrid");
  if (!grid) return;
  grid.innerHTML = teamMembers.map(member =>
    '<article class="team-card"><div class="team-card-content"><h3>' +
    member.name + '</h3><span class="team-card-role-badge">Student ID: ' +
    member.studentId + '</span></div></article>'
  ).join("");
}
document.addEventListener("DOMContentLoaded", () => {
  renderTeam();
  if (typeof order !== "undefined") order.updateCartBadge();
  const toggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector(".nav-menu");
  if (toggle && nav) toggle.addEventListener("click", () => {
    toggle.classList.toggle("active"); nav.classList.toggle("active");
  });
});
