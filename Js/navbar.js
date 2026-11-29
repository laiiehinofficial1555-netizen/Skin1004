const menuToggle = document.getElementById("menuToggle");
const navigationMenu = document.getElementById("linkpage");

menuToggle?.addEventListener("click", () => {
  const isOpen = navigationMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
