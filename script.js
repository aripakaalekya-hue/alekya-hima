/* =====================================
   1. SELECT HTML ELEMENTS
===================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");



/* =====================================
   2. LIGHT AND DARK MODE
===================================== */

// Get previously saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme when website opens

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeIcon.textContent = "☀";

    themeToggle.setAttribute(
        "aria-label",
        "Switch to light mode"
    );

} else {

    document.body.classList.remove("dark-mode");

    themeIcon.textContent = "☾";

    themeToggle.setAttribute(
        "aria-label",
        "Switch to dark mode"
    );

}


// Change theme when button is clicked

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");


    // Check current theme

    const isDarkMode =
        document.body.classList.contains("dark-mode");


    if (isDarkMode) {

        // Dark mode

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        localStorage.setItem(
            "portfolio-theme",
            "dark"
        );

    } else {

        // Light mode

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        localStorage.setItem(
            "portfolio-theme",
            "light"
        );

    }

});



/* =====================================
   3. MOBILE NAVIGATION
===================================== */

// Open and close mobile navigation

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");


    // Update accessibility state

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

});



/* =====================================
   4. CLOSE MENU AFTER NAVIGATION
===================================== */

// Select all navigation links

const navigationItems =
    document.querySelectorAll(".nav-links a");


navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});



/* =====================================
   5. CLOSE MENU WHEN CLICKING OUTSIDE
===================================== */

document.addEventListener("click", function (event) {

    const clickedInsideMenu =
        navLinks.contains(event.target);

    const clickedMenuButton =
        menuToggle.contains(event.target);


    if (!clickedInsideMenu && !clickedMenuButton) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});



/* =====================================
   6. SMOOTH SCROLLING
===================================== */

const internalLinks =
    document.querySelectorAll('a[href^="#"]');


internalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId =
            link.getAttribute("href");


        const targetSection =
            document.querySelector(targetId);


        if (targetSection) {

            event.preventDefault();


            targetSection.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});



/* =====================================
   7. FOOTER YEAR
===================================== */

const footerText =
    document.querySelector(".footer p");


if (footerText) {

    footerText.textContent =
        "Designed & Developed by Aripaka Alekya. © " +
        new Date().getFullYear();

}