/* ===== Typing Animation ===== */
const titles = [
  'Social Media Handler',
  'Content Creator',
  'Video Editor',
  'Digital Outreach Expert'
];

const typingEl = document.getElementById('typing-text');
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
  const current = titles[titleIndex];

  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }

  if (!isDeleting && charIndex === current.length) {
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    typingSpeed = 500;
  }

  setTimeout(typeEffect, typingSpeed);
}

if (typingEl) {
  typeEffect();
}

/* ===== Navbar Scroll Effect ===== */
const navbar = document.getElementById('navbar');
const SCROLL_THRESHOLD = 50;

function handleNavbarScroll() {
  if (window.scrollY > SCROLL_THRESHOLD) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll);
handleNavbarScroll();

/* ===== Smooth Scroll ===== */
const navLinks = document.querySelectorAll('.nav-link, .nav-logo, .btn-primary[href^="#"], .btn-secondary[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;

    target.scrollIntoView({ behavior: 'smooth' });

    closeMobileMenu();
  });
});

/* ===== Active Nav Link ===== */
const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', setActiveNavLink);
setActiveNavLink();

/* ===== Scroll Reveal (IntersectionObserver) ===== */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* ===== Mobile Hamburger Menu ===== */
const hamburger = document.getElementById('hamburger');
const navLinksMenu = document.getElementById('nav-links');

function closeMobileMenu() {
  hamburger.classList.remove('active');
  navLinksMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function openMobileMenu() {
  hamburger.classList.add('active');
  navLinksMenu.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

hamburger.addEventListener('click', () => {
  if (navLinksMenu.classList.contains('open')) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('click', (e) => {
  if (
    navLinksMenu.classList.contains('open') &&
    !navLinksMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    closeMobileMenu();
  }
});

/* ===== Hero Particles ===== */
const particlesContainer = document.getElementById('particles');

if (particlesContainer) {
  const particleCount = window.innerWidth < 480 ? 20 : 35;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${6 + Math.random() * 8}s`;
    particle.style.animationDelay = `${Math.random() * 8}s`;
    particle.style.width = `${2 + Math.random() * 4}px`;
    particle.style.height = particle.style.width;
    particlesContainer.appendChild(particle);
  }
}

/* ===== Contact Form — sends to arushiyadav137@gmail.com via FormSubmit ===== */
const CONTACT_EMAIL = 'arushiyadav137@gmail.com';
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const formSuccess = document.getElementById('form-success');
const formError = document.getElementById('form-error');
const submitBtn = document.getElementById('submit-btn');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearErrors() {
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
}

function validateForm() {
  clearErrors();
  let valid = true;

  if (!nameInput.value.trim()) {
    nameError.textContent = 'Name is required';
    valid = false;
  }

  if (!emailInput.value.trim()) {
    emailError.textContent = 'Email is required';
    valid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    emailError.textContent = 'Please enter a valid email address';
    valid = false;
  }

  if (!messageInput.value.trim()) {
    messageError.textContent = 'Message is required';
    valid = false;
  }

  return valid;
}

async function sendContactEmail() {
  const formData = new FormData();
  formData.append('name', nameInput.value.trim());
  formData.append('email', emailInput.value.trim());
  formData.append('message', messageInput.value.trim());
  formData.append('_subject', 'New message from Arushi Yadav Portfolio');
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');

  const response = await fetch(FORMSUBMIT_URL, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' }
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Failed to send');
  }
}

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formSuccess.hidden = true;
    formSuccess.classList.remove('show');
    formError.hidden = true;
    formError.classList.remove('show');

    if (!validateForm()) return;

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      await sendContactEmail();
      formSuccess.hidden = false;
      formSuccess.classList.add('show');
      contactForm.reset();
      clearErrors();

      setTimeout(() => {
        formSuccess.hidden = true;
        formSuccess.classList.remove('show');
      }, 5000);
    } catch {
      formError.hidden = false;
      formError.classList.add('show');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });

  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input === nameInput) nameError.textContent = '';
      if (input === emailInput) emailError.textContent = '';
      if (input === messageInput) messageError.textContent = '';
    });
  });
}
