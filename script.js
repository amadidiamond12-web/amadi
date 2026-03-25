// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Testimonial slider
let current = 0;
const testimonials = document.querySelectorAll(".testimonial-card");

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.style.display = i === index ? "block" : "none";
  });
}

document.querySelector("#next").addEventListener("click", () => {
  current = (current + 1) % testimonials.length;
  showTestimonial(current);
});

document.querySelector("#prev").addEventListener("click", () => {
  current = (current - 1 + testimonials.length) % testimonials.length;
  showTestimonial(current);
});

showTestimonial(current);

// Contact form validation
const form = document.querySelector("form");
form.addEventListener("submit", function(e) {
  const email = form.querySelector("input[type='email']");
  if (!email.value.includes("@")) {
    alert("Please enter a valid email address.");
    e.preventDefault();
  }
});
