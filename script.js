const mobileToggle = document.getElementById("mobile-toggle");
const navItems = document.querySelector(".nav-items");

mobileToggle.addEventListener("click", () => {
  navItems.classList.toggle("active");
});