document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      siteNav.classList.toggle('open');
      const isExpanded = siteNav.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isExpanded);
    });
  }

  // Hero Slider (Simple Fade/Slide)
  const slides = document.querySelectorAll('.hero-bg');
  let currentSlide = 0;

  if (slides.length > 1) {
    // Initialize styles
    slides.forEach((slide, index) => {
      slide.style.opacity = index === 0 ? '0.4' : '0';
      slide.style.transition = 'opacity 1s ease-in-out';
    });

    setInterval(() => {
      slides[currentSlide].style.opacity = '0';
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].style.opacity = '0.4';
    }, 5000);
  }
});
