
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const mainMenu = document.getElementById("main-menu");

  // Toggle main menu
  menuToggle.addEventListener("click", () => {
    mainMenu.classList.toggle("active");
  });

  // Dropdown toggle
  document.querySelectorAll(".dropdown-toggle").forEach(toggle => {
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      const parent = toggle.parentElement;

      // Close other dropdowns
      document.querySelectorAll(".dropdown-parent").forEach(item => {
        if (item !== parent) item.classList.remove("open");
      });

      parent.classList.toggle("open");
    });
  });
});

//-------- Hero Section-------------
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

const showSlide = (index) => {
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[index].classList.add("active");
};

// Next / Prev
document.querySelector(".next").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
});

document.querySelector(".prev").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(currentSlide);
});

// Auto slide
setInterval(() => {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}, 5000);



document.addEventListener("DOMContentLoaded", () => {
  const aboutImage = document.querySelector(".about-image");
  const aboutContent = document.querySelector(".about-content");

  const options = {
    threshold: 0.3 // section 30% visible ho to trigger
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // ek dafa hi trigger hoga
      }
    });
  }, options);

  observer.observe(aboutImage);
  observer.observe(aboutContent);
});




  document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".product-card");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // stagger delay effect
          setTimeout(() => {
            entry.target.classList.add("show");
          }, index * 200); // 200ms delay between each card
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    cards.forEach(card => {
      observer.observe(card);
    });
  });
