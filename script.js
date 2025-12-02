/* ================================
   MOBILE MENU TOGGLE
================================ */

const menuBtn = document.querySelector(".menu-btn");
const menuClose = document.querySelector(".menu-close");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Open Menu
menuBtn.addEventListener("click", () => {
    document.body.classList.add("show-mobile-menu");
});

// Close Menu
menuClose.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});

// Close menu when clicking any link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        document.body.classList.remove("show-mobile-menu");
    });
});


/* ================================
   SWIPER TESTIMONIALS SLIDER
================================ */

const swiper = new Swiper(".swiper", {
    loop: true,
    spaceBetween: 25,
    grabCursor: true,

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
    },

    breakpoints: {
        0: { slidesPerView: 1 },
        600: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    },
});


/* ================================
   SMOOTH SCROLL (Optional)
================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: "smooth"
            });
        }
    });
});
