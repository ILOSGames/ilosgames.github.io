(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const mobile = matchMedia("(max-width: 680px)");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.hidden = mobile.matches && !open;
  }

  function syncMenu() {
    toggle.hidden = !mobile.matches;
    setMenu(false);
  }

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") === "false");
  });

  nav.addEventListener("click", (event) => {
    if (mobile.matches && event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  mobile.addEventListener("change", syncMenu);
  syncMenu();

  const sectionLinks = [...nav.querySelectorAll('a[href^="#"]')];
  if (sectionLinks.length) {
    const highlightLocation = () => {
      const active = location.hash || "#top";
      for (const link of sectionLinks) {
        link.setAttribute("aria-current", link.hash === active ? "location" : "false");
      }
    };
    window.addEventListener("hashchange", highlightLocation);
    highlightLocation();
  }

  for (const element of document.querySelectorAll("[data-year]")) {
    element.textContent = new Date().getFullYear();
  }
})();
