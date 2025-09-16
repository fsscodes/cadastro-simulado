function mobileNavbar(mobileMenuSelector, navListSelector, navLinksSelector) {
  const mobileMenu = document.querySelector(mobileMenuSelector);
  const navList = document.querySelector(navListSelector);
  const navLinks = document.querySelectorAll(navLinksSelector);
  const activeClass = "active";

  if (!mobileMenu) return;

  function animateLinks() {
    navLinks.forEach((link, index) => {
      link.style.animation
        ? (link.style.animation = "")
        : (link.style.animation = `navLinkFade 0.5s ease forwards ${
            index / 7 + 0.3
          }s`);
    });
  }

  function openCloseMenu() {
    navList.classList.toggle(activeClass);
    mobileMenu.classList.toggle(activeClass);
    animateLinks();
  }

  mobileMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    openCloseMenu();
  });

  document.addEventListener("click", (e) => {
    if (
      navList.classList.contains(activeClass) &&
      !navList.contains(e.target) &&
      e.target !== mobileMenu
    ) {
      navList.classList.remove(activeClass);
      mobileMenu.classList.remove(activeClass);
      animateLinks();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navList.classList.contains(activeClass)) {
        navList.classList.remove(activeClass);
        mobileMenu.classList.remove(activeClass);
        animateLinks();
      }
    });
  });
}

mobileNavbar(".menu_hamburguer", ".nav_list", ".nav_list li");
