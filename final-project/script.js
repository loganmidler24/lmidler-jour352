const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;
 
const supportsObserver = "IntersectionObserver" in window;
const animationsAllowed = supportsObserver && !prefersReducedMotion;
 

const revealSections = document.querySelectorAll(
    ".story-section, .data-section"
);
 
if (animationsAllowed) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target); 
                }
            });
        },
        { threshold: 0.12 }
    );
 
    revealSections.forEach((section) => {
        section.classList.add("reveal");
        revealObserver.observe(section);
    });
}

const countElements = document.querySelectorAll("[data-count-to]");
 
function animateCount(element) {
    const target = Number(element.dataset.countTo);
    const suffix = element.dataset.suffix || "";
    const duration = 1800; 
    const startTime = performance.now();
 
    function updateNumber(currentTime) {
        
        const progress = Math.min((currentTime - startTime) / duration, 1);
 
    
        const eased = 1 - Math.pow(1 - progress, 3);
 
        element.textContent =
            Math.round(target * eased).toLocaleString("en-US") + suffix;
 
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
 
    requestAnimationFrame(updateNumber);
}
 
if (animationsAllowed) {
    const countObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    observer.unobserve(entry.target); 
                }
            });
        },
        { threshold: 0.6 }
    );
 
    countElements.forEach((element) => {
        countObserver.observe(element);
    });
}