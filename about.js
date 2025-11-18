// Function to reveal About section elements
function revealAboutElements() {
  document.querySelectorAll(".about p, .about ul li").forEach(el => {
    let rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
}

// Run once on page load
document.addEventListener("DOMContentLoaded", revealAboutElements);

// Run on scroll
document.addEventListener("scroll", revealAboutElements);
