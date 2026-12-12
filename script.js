const navbar = document.querySelector(".navbar");
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const dropdowns = document.querySelectorAll(".dropdown");
const mobileScreen = window.matchMedia("(max-width: 1100px)");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

/* Open or close one dropdown */
function setDropdown(dropdown, shouldOpen) {
    const button = dropdown.querySelector(".dropbtn");

    dropdown.classList.toggle("is-open", shouldOpen);
    button.setAttribute("aria-expanded", String(shouldOpen));
}
/* Close all dropdowns except an optional one */
function closeDropdowns(except = null) {
    dropdowns.forEach(function (dropdown) {
        if (dropdown !== except) {
            setDropdown(dropdown, false);
        }
    });
}
/* Open or close the hamburger menu */
menuButton.addEventListener("click", function () {
    const isOpening = !navLinks.classList.contains("is-open");
    navLinks.classList.toggle("is-open", isOpening);
    menuButton.setAttribute("aria-expanded", String(isOpening));
    if (!isOpening) {
        closeDropdowns();
    }
});
/* Set up each dropdown */
dropdowns.forEach(function (dropdown) {
    const button = dropdown.querySelector(".dropbtn");
    /* Click or tap to open and close */
    button.addEventListener("click", function () {
        const isOpening = !dropdown.classList.contains("is-open");
        closeDropdowns(dropdown);
        setDropdown(dropdown, isOpening);
    });
    /* Keep hover behaviour on devices that support hover */
    dropdown.addEventListener("mouseenter", function () {
        if (!mobileScreen.matches && canHover.matches) {
            closeDropdowns(dropdown);
            setDropdown(dropdown, true);
        }
    });
    dropdown.addEventListener("mouseleave", function () {
        if (
            !mobileScreen.matches &&
            canHover.matches &&
            !dropdown.contains(document.activeElement)
        ) {
            setDropdown(dropdown, false);
        }
    });
});
/* Close dropdowns when keyboard focus moves away from them */
document.addEventListener("focusin", function (event) {
    dropdowns.forEach(function (dropdown) {
        if (!dropdown.contains(event.target)) {
            setDropdown(dropdown, false);
        }
    });
});
/* Close menus when clicking outside the navbar */
document.addEventListener("click", function (event) {
    if (!navbar.contains(event.target)) {
        closeDropdowns();
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
    }
});
/* Close an open dropdown or mobile menu with Escape */
document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    const openDropdown = document.querySelector(".dropdown.is-open");
    if (openDropdown) {
        const button = openDropdown.querySelector(".dropbtn");
        setDropdown(openDropdown, false);
        button.focus();
    } else if (navLinks.classList.contains("is-open")) {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
    }
});
/* Reset the mobile menu if the screen crosses the breakpoint */
mobileScreen.addEventListener("change", function () {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    closeDropdowns();
});