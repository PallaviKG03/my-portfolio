// Fade in elements as they scroll into view
const fadeEls = document.querySelectorAll(
  ".card, .hero h1, .hero p, .about p, h2, .skill-badge, .profile-pic"
);

fadeEls.forEach((el) => el.classList.add("fade-in"));

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeEls.forEach((el) => fadeObserver.observe(el));

// Typing animation
const typingText = document.getElementById("typing-text");

const roles = [
  "Computer Science Student",
  "ML Enthusiast",
  "Python Learner",
  "Aspiring AI Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (typingText) {
    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIndex--);
    } else {
      typingText.textContent = currentRole.substring(0, charIndex++);
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length + 1) {
      speed = 1500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 500;
    }

    setTimeout(typeEffect, speed);
  }
}

typeEffect();