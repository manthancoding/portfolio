// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    console.log('Form submitted:', Object.fromEntries(formData));
    alert('Thank you for reaching out! I will get back to you soon.');
    this.reset();
  });
}

// Skill bar animation on scroll
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px'
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, observerOptions);

// Observe skill bars
document.querySelectorAll('.skill-level').forEach(bar => {
  bar.style.animationPlayState = 'paused';
  observer.observe(bar);
});

// Add animation to skill levels
const style = document.createElement('style');
style.textContent = `
  .skill-level {
    animation: fillSkill 1s ease-in-out forwards;
  }
  
  @keyframes fillSkill {
    from {
      width: 0 !important;
    }
  }
`;
document.head.appendChild(style);

// Mobile menu toggle (if you add a hamburger menu later)
function setupMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('nav ul');
  
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
      });
    });
  }
}

setupMobileMenu();
