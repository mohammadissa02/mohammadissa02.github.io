'use strict';

document.addEventListener('DOMContentLoaded', initializeHackerPortfolio);

function initializeHackerPortfolio() {
  setupASCIIArt();
  setupMatrixRain();
  setupTerminalEffects();
  setupHackerNavigation();
  setupScrollAnimations();
  setupGlitchEffects();
  setupContactForm();
  updateFooterYear();
  showBootScreen();
}

// A short visual loading sequence; it does not perform a real security scan.
function showBootScreen() {
  const bootScreen = document.getElementById('boot-screen');
  const bootText = document.getElementById('boot-text');

  if (!bootScreen || !bootText) {
    startMainAnimations();
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    bootScreen.remove();
    startMainAnimations();
    return;
  }

  const bootSequence = [
    '[ OK ] Loading Mohammad Issa profile...',
    '[ OK ] Preparing networking and security sections...',
    '[ OK ] Indexing three featured projects...',
    '[ OK ] Establishing portfolio interface...',
    '',
    'Session ready. Welcome.'
  ];

  let index = 0;
  const typeBootText = () => {
    if (index < bootSequence.length) {
      bootText.textContent += `${bootSequence[index]}\n`;
      index += 1;
      window.setTimeout(typeBootText, 420);
      return;
    }

    window.setTimeout(() => {
      bootScreen.classList.add('hidden');
      window.setTimeout(() => {
        bootScreen.remove();
        startMainAnimations();
      }, 650);
    }, 650);
  };

  window.setTimeout(typeBootText, 350);
}

function setupASCIIArt() {
  const asciiElement = document.getElementById('ascii-text');
  if (!asciiElement) return;

  asciiElement.textContent = [
  '┌───────────────────────────────────────┐',
  '│  MOHAMMAD ISSA  //  NETWORK SECURITY   │',
  '└───────────────────────────────────────┘'
].join('\n');
}

function setupTypewriter() {
  const typedElement = document.getElementById('typed-text');
  if (!typedElement) return;

  const currentYear = new Date().getFullYear();
  const commands = [
    'cat ./profile.json',
    'ls -la ./skills/',
    'find ./projects -maxdepth 1 -type d',
    'cat ./interests.txt',
    './establish_connection.sh',
    `echo "© ${currentYear} Mohammad Issa | Cybersecurity & Networking"`
  ];

  let commandIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const typeCommand = () => {
    const command = commands[commandIndex];

    if (!deleting) {
      typedElement.textContent = command.slice(0, charIndex + 1);
      charIndex += 1;

      if (charIndex >= command.length) {
        deleting = true;
        window.setTimeout(typeCommand, 1400);
        return;
      }
      window.setTimeout(typeCommand, 68);
      return;
    }

    typedElement.textContent = command.slice(0, Math.max(0, charIndex - 1));
    charIndex -= 1;

    if (charIndex <= 0) {
      deleting = false;
      commandIndex = (commandIndex + 1) % commands.length;
      window.setTimeout(typeCommand, 350);
      return;
    }
    window.setTimeout(typeCommand, 24);
  };

  typeCommand();
}

// The Matrix canvas is fixed to the viewport, so it remains active while every
// section of this single-page portfolio is being viewed or scrolled.
function setupMatrixRain() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;

  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    canvas.style.display = 'none';
    return;
  }

  const characters = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*+-';
  const fontSize = 14;
  let columns = 0;
  let drops = [];
  let animationFrame = null;
  let lastFrameTime = 0;

  const resizeCanvas = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    columns = Math.ceil(width / fontSize);
    drops = Array.from({ length: columns }, () => Math.random() * -32);
  };

  const drawMatrix = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // A translucent fill creates the fading trails without clearing the canvas.
    context.fillStyle = 'rgba(10, 10, 10, 0.055)';
    context.fillRect(0, 0, width, height);
    context.fillStyle = 'rgba(0, 255, 65, 0.72)';
    context.font = `${fontSize}px "Source Code Pro", monospace`;

    for (let column = 0; column < drops.length; column += 1) {
      const character = characters.charAt(Math.floor(Math.random() * characters.length));
      context.fillText(character, column * fontSize, drops[column] * fontSize);

      if (drops[column] * fontSize > height && Math.random() > 0.982) {
        drops[column] = Math.random() * -24;
      }
      drops[column] += 0.58;
    }
  };

  const animate = (time) => {
    if (document.hidden) {
      animationFrame = null;
      return;
    }

    if (time - lastFrameTime >= 48) {
      drawMatrix();
      lastFrameTime = time;
    }

    animationFrame = window.requestAnimationFrame(animate);
  };

  const startAnimation = () => {
    if (animationFrame === null && !document.hidden) {
      lastFrameTime = 0;
      animationFrame = window.requestAnimationFrame(animate);
    }
  };

  const stopAnimation = () => {
    if (animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
  };

  resizeCanvas();
  startAnimation();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  });
}

function setupTerminalEffects() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes portfolio-scanline {
      0% { transform: translateY(-3px); opacity: 0; }
      12% { opacity: .32; }
      88% { opacity: .32; }
      100% { transform: translateY(100vh); opacity: 0; }
    }
    .portfolio-scanline {
      position: fixed;
      inset: 0 0 auto;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(0,255,65,.42), transparent);
      z-index: 9998;
      pointer-events: none;
      animation: portfolio-scanline 8s linear infinite;
    }
    .glitch-target.is-glitching {
      text-shadow: 2px 0 rgba(255,0,64,.7), -2px 0 rgba(0,255,65,.65);
      transform: translateX(1px);
    }
    .boot-text { white-space: pre-line; }
    .skill-chip { display: inline-flex; align-items: center; }
  `;
  document.head.appendChild(style);

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const scanLine = document.createElement('div');
    scanLine.className = 'portfolio-scanline';
    scanLine.setAttribute('aria-hidden', 'true');
    document.body.appendChild(scanLine);
  }
}

function setupHackerNavigation() {
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const closeMobileMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const scrollToSection = (target) => {
    // For content sections, align the command/section heading just below the fixed nav.
    // This avoids landing on a large empty top padding and having to scroll again.
    const heading = target.matches('section') ? target.querySelector('.section-header') : null;
    const scrollTarget = heading || target;
    const navHeight = navbar ? navbar.getBoundingClientRect().height : 0;
    const breathingRoom = window.innerWidth <= 768 ? 14 : 20;
    const targetDocumentTop = scrollTarget.getBoundingClientRect().top + window.scrollY;
    const destination = Math.max(0, targetDocumentTop - navHeight - breathingRoom);

    window.scrollTo({
      top: destination,
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  };

  // Handle navigation, hero buttons, logo, and skip link consistently.
  internalLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      let target;
      try {
        target = document.querySelector(targetId);
      } catch (error) {
        return;
      }
      if (!target) return;

      event.preventDefault();
      closeMobileMenu();
      scrollToSection(target);

      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', targetId);
      }
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      link.style.textShadow = '0 0 10px currentColor';
    });
    link.addEventListener('mouseleave', () => {
      link.style.textShadow = '';
    });
  });
}
function setupScrollAnimations() {
  const sections = document.querySelectorAll('main > section');
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  sections.forEach((section) => {
    section.classList.add('section-reveal');
    observer.observe(section);
  });
}

function setupGlitchEffects() {
  document.querySelectorAll('.glitch-target').forEach((element) => {
    element.addEventListener('mouseenter', () => {
      element.classList.add('is-glitching');
      window.setTimeout(() => element.classList.remove('is-glitching'), 180);
    });
  });
}

function setupContactForm() {
  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!contactForm || !feedback) return;

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const senderEmail = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !senderEmail || !message) {
      feedback.textContent = 'Please complete all fields before preparing your message.';
      return;
    }

    const recipient = 'mohammadhakeem917@gmail.com';
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:${recipient}?subject=${subject}&body=${body}`;

    feedback.textContent = 'Opening your email application with the message prepared...';
    window.location.href = mailtoUrl;
  });
}

function updateFooterYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());
}

function startMainAnimations() {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) heroContent.classList.add('hero-ready');
  setupTypewriter();
}
