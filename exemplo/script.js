const menuButton = document.querySelector(".menu-button");
const navigationList = document.querySelector(".navigation-list");
const themeButton = document.querySelector(".theme-button");
const currentYear = document.querySelector("#current-year");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.querySelector(".sr-only").textContent = isOpen ? "Abrir menu" : "Fechar menu";
  navigationList?.classList.toggle("is-open", !isOpen);
});

navigationList?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuButton?.setAttribute("aria-expanded", "false");
    const menuLabel = menuButton?.querySelector(".sr-only");

    if (menuLabel) {
      menuLabel.textContent = "Abrir menu";
    }

    navigationList.classList.remove("is-open");
  }
});

themeButton?.addEventListener("click", () => {
  const darkModeIsActive = document.body.classList.toggle("dark-mode");
  themeButton.setAttribute("aria-label", darkModeIsActive ? "Ativar tema claro" : "Ativar tema escuro");
});

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}