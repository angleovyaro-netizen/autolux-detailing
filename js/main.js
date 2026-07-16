document.addEventListener("DOMContentLoaded", () => {

    const range = document.querySelector(".compare-range");
    const after = document.querySelector(".after-wrapper");
    const line = document.querySelector(".slider-line");

    if (!range || !after || !line) return;

    function updateSlider(value) {
        after.style.width = value + "%";
        line.style.left = value + "%";
    }

    updateSlider(range.value);

    range.addEventListener("input", function () {
        updateSlider(this.value);
    });

});

const lightbox = GLightbox({

    selector: '.glightbox',

    touchNavigation: true,

    loop: true,

    zoomable: true,

    openEffect: 'zoom',

    closeEffect: 'fade'

});

/*==============================
        FILTER
==============================*/

const buttons = document.querySelectorAll(".filter-btn");

const items = document.querySelectorAll(".masonry-item");

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        buttons.forEach(btn=>btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        items.forEach(item=>{

            if(filter==="all"){

                item.style.display="block";

                return;

            }

            item.style.display =
                item.dataset.category===filter
                ? "block"
                : "none";

        });

    });

});

/*==============================
        SWIPER
==============================*/

new Swiper(".reviewSwiper",{

    slidesPerView:3,

    spaceBetween:30,

    loop:true,

    speed:800,

    autoplay:{

        delay:3500,

        disableOnInteraction:false,

    },

    pagination:{

        el:".swiper-pagination",

        clickable:true,

    },

    breakpoints:{

        0:{

            slidesPerView:1

        },

        768:{

            slidesPerView:2

        },

        1200:{

            slidesPerView:3

        }

    }

});

/*==============================
        COUNTERS
==============================*/

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = +counter.dataset.target;

        let current = 0;

        const increment = Math.max(1, Math.ceil(target / 80));

        const update = () => {

            current += increment;

            if (current >= target) {

                current = target;

            }

            if (target === 3000) {

                counter.innerHTML = current.toLocaleString("ru-RU") + "+";

            } else if (target === 99 || target === 100) {

                counter.innerHTML = current + "%";

            } else {

                counter.innerHTML = current + "+";

            }

            if (current < target) {

                requestAnimationFrame(update);

            }

        };

        update();

        observer.unobserve(counter);

    });

});

counters.forEach(counter => observer.observe(counter));

/*==============================
            FAQ
==============================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if (faq !== item) {

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

/*==========================
        PRELOADER
==========================*/

window.addEventListener("load",()=>{

    const preloader=document.querySelector(".preloader");

    setTimeout(()=>{

        preloader.classList.add("hide");

    },700);

});

/*==============================
        STICKY HEADER
==============================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/*==============================
        ACTIVE MENU
==============================*/

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*==============================
        BACK TO TOP
==============================*/

const scrollTopBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});