/* ============================================
   ATRIA ARQUITECTURA — JavaScript principal
   Funcionalidades:
   - Loader de entrada
   - Cursor personalizado (desktop)
   - Navegación mobile
   - Header con scroll
   - Parallax en hero
   - Reveal con Intersection Observer
   - Contadores animados
   - Smooth scroll para links internos
   ============================================ */

(function () {
  'use strict';

  /* ========== LOADER ========== */
  const loader = document.getElementById('loader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Disparar animaciones del hero una vez oculto el loader
      document.querySelectorAll('.hero-content .reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 150);
      });
    }, 800);
  });

  /* ========== CURSOR PERSONALIZADO (solo punteros finos) ========== */
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');

  if (window.matchMedia('(pointer: fine)').matches && cursor && follower) {
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    // Seguimiento suave del follower
    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Efecto hover en links y botones
    const hoverTargets = document.querySelectorAll('a, button, .proyecto-card');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        follower.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        follower.classList.remove('hover');
      });
    });
  }

  /* ========== NAVEGACIÓN MOBILE ========== */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active')
        ? 'hidden'
        : '';
    });

    // Cerrar menú al hacer clic en un link
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ========== HEADER SCROLL ========== */
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  /* ========== PARALLAX HERO ========== */
  const heroImg = document.querySelector('.hero-img');

  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const heroHeight = window.innerHeight;

      if (scrolled < heroHeight) {
        const parallaxValue = scrolled * 0.35;
        heroImg.style.transform = `scale(1.1) translateY(${parallaxValue}px)`;
      }
    }, { passive: true });
  }

  /* ========== REVEAL CON INTERSECTION OBSERVER ========== */
  const revealElements = document.querySelectorAll('.reveal');

  // Excluir los del hero (se manejan con el loader)
  const nonHeroReveals = Array.from(revealElements).filter(
    (el) => !el.closest('.hero-content')
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  nonHeroReveals.forEach((el) => revealObserver.observe(el));

  /* ========== CONTADORES ANIMADOS ========== */
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((el) => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  /* ========== SMOOTH SCROLL ========== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      const targetEl = document.querySelector(targetId);

      if (targetEl) {
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: targetId === '#hero' ? 0 : offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  /* ========== BOTÓN FLOTANTE WHATSAPP ========== */
  const floatingWa = document.querySelector('.floating-wa');
  if (floatingWa) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        floatingWa.classList.add('visible');
      } else {
        floatingWa.classList.remove('visible');
      }
    }, { passive: true });
  }

  /* ========== CARRUSEL DE IMÁGENES ========== */
  const carousels = document.querySelectorAll('.carousel-container');

  carousels.forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const images = Array.from(track.querySelectorAll('.carousel-img'));
    const nextBtn = carousel.querySelector('.next-btn');
    const prevBtn = carousel.querySelector('.prev-btn');

    // Si no hay controles o hay 1 sola imagen, no hacer nada
    if (!nextBtn || !prevBtn || images.length <= 1) return;

    let currentIndex = images.findIndex(img => img.classList.contains('active'));
    if (currentIndex === -1) currentIndex = 0;

    const updateCarousel = (newIndex) => {
      images[currentIndex].classList.remove('active');
      images[newIndex].classList.add('active');
      currentIndex = newIndex;
    };

    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      let nextIndex = currentIndex + 1;
      if (nextIndex >= images.length) nextIndex = 0;
      updateCarousel(nextIndex);
    });

    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      let prevIndex = currentIndex - 1;
      if (prevIndex < 0) prevIndex = images.length - 1;
      updateCarousel(prevIndex);
    });
  });

})();
