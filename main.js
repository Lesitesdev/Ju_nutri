const menuToggle = document.querySelector(".menu-toggle");
const menuIcon = menuToggle?.querySelector("i");
const mobileMenu = document.querySelector(".mobile-menu");

function setMenuState(isOpen) {
    mobileMenu?.classList.toggle("open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle?.setAttribute("aria-expanded", String(isOpen));

    if (menuIcon) {
        menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    }
}

menuToggle?.addEventListener("click", () => {
    const isOpen = mobileMenu?.classList.contains("open") ?? false;
    setMenuState(!isOpen);
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
        setMenuState(false);
    }
});
