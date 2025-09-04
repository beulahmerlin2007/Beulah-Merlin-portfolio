// Smooth scroll effect for nav links

document.querySelectorAll('nav a').forEach(link => {

  link.addEventListener('click', function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({

      behavior: 'smooth'

    });

  });

});

// Simple animation on scroll

window.addEventListener('scroll', () => {

  document.querySelectorAll('section').forEach(sec => {

    const rect = sec.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {

      sec.style.opacity = 1;

      sec.style.transform = "translateY(0)";

    }

  });

});

// Initial style for fade-in

document.querySelectorAll('section').forEach(sec => {

  sec.style.opacity = 0;

  sec.style.transform = "translateY(50px)";

  sec.style.transition = "all 0.8s ease";

});