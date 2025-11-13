// Toggle mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Initialize page manager on load
document.addEventListener('DOMContentLoaded', () => {
  pageManager.render();
  
  // Logo click to go home
  document.querySelector('.logo').addEventListener('click', () => {
    pageManager.navigate('home');
    navLinks.classList.remove('active');
  });

  // Re-attach event listeners after page changes
  const originalRender = pageManager.render.bind(pageManager);
  pageManager.render = function() {
    originalRender();
    attachDynamicListeners();
  };

  attachDynamicListeners();
});

function attachDynamicListeners() {
  // Feature buttons
  document.querySelectorAll('.feature-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      alert(`Learning more about Feature ${e.target.dataset.feature}!`);
    });
  });

  // Service buttons
  document.querySelectorAll('.service-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Service added to cart!');
    });
  });

  // Blog read more links
  document.querySelectorAll('.read-more').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Opening full blog post...');
    });
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const messageDiv = document.getElementById('message');
      messageDiv.textContent = 'Message sent successfully!';
      contactForm.reset();
      setTimeout(() => {
        messageDiv.textContent = '';
      }, 3000);
    });
  }
})