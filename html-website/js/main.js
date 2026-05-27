/* ============================================
   WIKKA FRAGRANCE SOLUTIONS - MAIN JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

  // ===== HEADER SCROLL EFFECT =====
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ===== MOBILE MENU =====
  const mobileToggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      mobileToggle.classList.toggle('active');
    });
  }

  // ===== SCROLL ANIMATIONS =====
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  animateElements.forEach(el => observer.observe(el));

  // ===== FAQ ACCORDION =====
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });


  // ===== EXIT INTENT POPUP =====
  const popup = document.querySelector('.popup-overlay');
  const popupClose = document.querySelector('.popup-close');
  let popupShown = false;

  document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 0 && !popupShown && popup) {
      popup.classList.add('active');
      popupShown = true;
    }
  });

  if (popupClose) {
    popupClose.addEventListener('click', () => {
      popup.classList.remove('active');
    });
  }

  if (popup) {
    popup.addEventListener('click', (e) => {
      if (e.target === popup) popup.classList.remove('active');
    });
  }

  // ===== FORM SUBMISSIONS =====
  const forms = document.querySelectorAll('form[data-form]');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(this);
      const data = Object.fromEntries(formData.entries());
      
      // Show success message
      const successEl = this.closest('.form-card')
        ? this.closest('.form-card').querySelector('.form-success')
        : null;
      
      if (successEl) {
        this.style.display = 'none';
        successEl.style.display = 'block';
      } else {
        alert('Thank you! Your message has been sent. We will contact you within 24 hours.');
        this.reset();
      }

      // Log data (replace with actual API call)
      console.log('Form submitted:', data);
      
      // Example: Send to Google Sheets
      // fetch('YOUR_GOOGLE_SHEETS_WEBHOOK', {
      //   method: 'POST',
      //   body: JSON.stringify(data)
      // });
    });
  });

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== SHOP FILTER (if on shop page) =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card[data-category]');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.dataset.category;
      
      productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

}); // End DOMContentLoaded
