// Team details supplied so far. Replace the two pending entries when their names and IDs are confirmed.
const teamMembers = [
  { name: "Salma Mohammed", studentId: "192200198" },
  { name: "Team Member 2", studentId: "To be confirmed" },
  { name: "Team Member 3", studentId: "To be confirmed" }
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