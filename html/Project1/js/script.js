// Animate text and input on page load
window.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll("main p, main input");
    elements.forEach(el => {
        setTimeout(() => {
            el.classList.add("fade-in", "visible");
        }, 300);
    });
});

// Header background color change on scroll
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.background = "linear-gradient(90deg, #c00000, #ff1a1a)";
        header.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.3)";
    } else {
        header.style.background = "linear-gradient(90deg, #e00000, #ff3333)";
        header.style.boxShadow = "none";
    }
});
