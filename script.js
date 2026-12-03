document.addEventListener("DOMContentLoaded", () => {
    // =========================================
    // 1. SCROLL REVEAL ANIMATIONS
    // =========================================
    const revealElements = document.querySelectorAll(
        ".section, .about-card, .timeline-item"
    );
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );
        revealElements.forEach((element) => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("reveal", "visible");
        });
    }
    // =========================================
    // 2. AUTOMATIC FOOTER YEAR
    // =========================================
    const yearElement = document.querySelector("#year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    // =========================================
    // 3. ACTIVE NAVIGATION ON SCROLL
    // =========================================
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        navLinks.forEach((link) => {
                            link.classList.remove("active");
                            if (
                                link.getAttribute("href") ===
                                `#${entry.target.id}`
                            ) {
                                link.classList.add("active");
                            }
                        });
                    }
                });
            },
            {
                rootMargin: "-30% 0px -60% 0px"
            }
        );
        sections.forEach((section) => {
            sectionObserver.observe(section);
        });
    }
    // =========================================
    // 4. PROJECT CAROUSEL
    // =========================================
    const carousel = document.querySelector(".projects-carousel");
    const projectCards = document.querySelectorAll(".project-card");
    const currentDisplay = document.querySelector(".carousel-current");
    const progressBar = document.querySelector(".carousel-progress span");
    let activeIndex = 0;
    let carouselInterval = null;
    const totalProjects = projectCards.length;
    const rotationDelay = 5000;
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );
    // Display the active project and surrounding cards
    function updateCarousel() {
        if (totalProjects === 0) return;
        projectCards.forEach((card, index) => {
            card.classList.remove(
                "is-active",
                "is-prev",
                "is-next",
                "is-far-prev",
                "is-far-next"
            );
            card.setAttribute("aria-current", "false");
            const position =
                (index - activeIndex + totalProjects) % totalProjects;
            if (position === 0) {
                card.classList.add("is-active");
                card.setAttribute("aria-current", "true");
            } else if (position === 1) {
                card.classList.add("is-next");
            } else if (position === totalProjects - 1) {
                card.classList.add("is-prev");
            } else if (position < totalProjects / 2) {
                card.classList.add("is-far-next");
            } else {
                card.classList.add("is-far-prev");
            }
        });
        // Update project number
        if (currentDisplay) {
            const currentNumber = String(activeIndex + 1).padStart(2, "0");
            const totalNumber = String(totalProjects).padStart(2, "0");
            currentDisplay.innerHTML =
                `${currentNumber} <i>/ ${totalNumber}</i>`;
        }
        // Update progress bar
        if (progressBar) {
            const progress =
                ((activeIndex + 1) / totalProjects) * 100;
            progressBar.style.width = `${progress}%`;
        }
    }
    // Move to the next project
    function nextProject() {
        activeIndex = (activeIndex + 1) % totalProjects;
        updateCarousel();
    }
    // Move to the previous project
    function previousProject() {
        activeIndex =
            (activeIndex - 1 + totalProjects) % totalProjects;
        updateCarousel();
    }
    // Select a specific project
    function selectProject(index) {
        activeIndex = index;
        updateCarousel();
    }
    // =========================================
    // 5. CLICKABLE PROJECT CARDS
    // =========================================
    projectCards.forEach((card, index) => {
        card.setAttribute("tabindex", "0");
        card.addEventListener("click", (event) => {
            // Do not interfere with GitHub links
            if (event.target.closest("a")) return;
            if (index !== activeIndex) {
                selectProject(index);
            }
        });
        // Keyboard navigation
        card.addEventListener("keydown", (event) => {
            if (event.target.closest("a")) return;
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectProject(index);
            }
        });
    });
    // =========================================
    // 6. AUTOMATIC CAROUSEL ROTATION
    // =========================================
    function startCarousel() {
        if (
            totalProjects <= 1 ||
            prefersReducedMotion.matches ||
            document.hidden ||
            carouselInterval !== null
        ) {
            return;
        }
        carouselInterval = setInterval(
            nextProject,
            rotationDelay
        );
    }
    function stopCarousel() {
        if (carouselInterval !== null) {
            clearInterval(carouselInterval);
            carouselInterval = null;
        }
    }
    // Pause when the user hovers over the carousel
    if (carousel) {
        carousel.addEventListener("mouseenter", stopCarousel);
        carousel.addEventListener("mouseleave", startCarousel);
        // Pause when keyboard focus enters the carousel
        carousel.addEventListener("focusin", stopCarousel);
        carousel.addEventListener("focusout", (event) => {
            if (!carousel.contains(event.relatedTarget)) {
                startCarousel();
            }
        });
    }
    // Pause when the browser tab is inactive
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopCarousel();
        } else {
            startCarousel();
        }
    });
    // Respect changes to reduced-motion settings
    prefersReducedMotion.addEventListener("change", () => {
        if (prefersReducedMotion.matches) {
            stopCarousel();
        } else {
            startCarousel();
        }
    });
    // Initialize carousel
    if (totalProjects > 0) {
        updateCarousel();
        startCarousel();
    }
    // =========================================
    // 7. INITIALIZATION MESSAGE
    // =========================================
    console.log("Welcome to Aditi's portfolio!");
});
