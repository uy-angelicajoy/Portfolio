// Page Loader
window.addEventListener("load", () => {
    const loader = document.querySelector(".page-loader");
    if (loader) {
        setTimeout(() => {
            loader.classList.add("fade-out");
        }, 500);
    }
});

// Scroll Progress Indicator
const scrollProgress = document.querySelector(".scroll-progress__bar");
const header = document.querySelector("header");
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
    if (scrollProgress) {
        const windowHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        scrollProgress.style.width = scrolled + "%";
    }

    if (header) {
        if (window.pageYOffset > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    if (backToTop) {
        if (window.pageYOffset > 500) {
            backToTop.classList.add("back-to-top--visible");
        } else {
            backToTop.classList.remove("back-to-top--visible");
        }
    }
});

// Back to Top functionality
if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
}

// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll(".nav-link");

if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
        nav.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
}

// Handle nav link clicks
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        if (nav) {
            nav.classList.remove("active");
        }
        if (hamburger) {
            hamburger.classList.remove("active");
        }

        // Update active state immediately
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
    });
});

// Active nav link on scroll - with debounce to prevent overriding clicks
let scrollTimeout;
let isScrolling = false;

window.addEventListener("scroll", () => {
    isScrolling = true;
    clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(() => {
        let current = "";
        const sections = document.querySelectorAll("section");

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").slice(1) === current) {
                link.classList.add("active");
            }
        });

        isScrolling = false;
    }, 100);
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (href !== "#") {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        }
    });
});

// Enhanced Intersection Observer for project animations
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you for your message! I will get back to you soon.");
        contactForm.reset();
    });
}

// Enhanced Intersection Observer for project animations
const projectsObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    },
    {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
    },
);

// Carousel Functionality
const carousel = document.querySelector(".projects-carousel");
const carouselItems = document.querySelectorAll(".projects-item");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const indicators = document.querySelectorAll(".indicator");

let currentSlide = 0;
const totalSlides = carouselItems.length;

function showSlide(index) {
    carouselItems.forEach((item, i) => {
        item.classList.remove("active", "prev");

        if (i === index) {
            item.classList.add("active");
        } else if (i < index) {
            item.classList.add("prev");
        }
    });

    indicators.forEach((indicator, i) => {
        indicator.classList.toggle("active", i === index);
    });

    currentSlide = index;
}

function nextSlide() {
    const next = (currentSlide + 1) % totalSlides;
    showSlide(next);
}

function prevSlide() {
    const prev = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(prev);
}

// Event listeners
if (nextBtn) {
    nextBtn.addEventListener("click", nextSlide);
}

if (prevBtn) {
    prevBtn.addEventListener("click", prevSlide);
}

// Indicator clicks
indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
        showSlide(index);
    });
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
        prevSlide();
    } else if (e.key === "ArrowRight") {
        nextSlide();
    }
});

// Touch/Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

if (carousel) {
    carousel.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    carousel.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}
