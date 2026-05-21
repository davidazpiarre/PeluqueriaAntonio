/* ============================================================
   PELUQUERÍA ANTONIO COMÍN — JavaScript Principal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- 1. HEADER: transparente → sólido al hacer scroll ---- */
  const header = document.getElementById('header');
  if (header) {
    const checkScroll = () => {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
        header.classList.remove('transparent');
      } else if (document.body.dataset.heroPage) {
        header.classList.remove('scrolled');
        header.classList.add('transparent');
      }
    };
    if (document.body.dataset.heroPage) header.classList.add('transparent');
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
  }

  /* ---- 2. MENÚ HAMBURGUESA ---- */
  const hamburger  = document.querySelector('.hamburger');
  const mobileNav  = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      if (isOpen) {
        mobileNav.classList.add('open');
        document.body.style.overflow = 'hidden';
      } else {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    // Cerrar al hacer clic en un enlace
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- 3. ACTIVE NAV LINK según página actual ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- 4. HERO: animación de zoom al cargar ---- */
  const hero = document.getElementById('hero');
  if (hero) {
    setTimeout(() => hero.classList.add('loaded'), 100);
  }

  /* ---- 5. SCROLL REVEAL con IntersectionObserver ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealEls.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Delay escalonado para tarjetas hijas
          const parent = entry.target.parentElement;
          const siblings = parent ? [...parent.querySelectorAll('.reveal, .reveal-left, .reveal-right')] : [];
          const index = siblings.indexOf(entry.target);
          const delay = index >= 0 ? index * 100 : 0;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ---- 6. SMOOTH SCROLL para anclas internas ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- 7. GALERÍA: filtros ---- */
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        galleryItems.forEach(item => {
          const match = filter === 'all' || item.dataset.cat === filter;
          item.classList.toggle('hidden', !match);
        });
      });
    });
  }

  /* ---- 8. LIGHTBOX ---- */
  const lightbox     = document.getElementById('lightbox');
  const lbImg        = document.getElementById('lb-img');
  const lbCaption    = document.getElementById('lb-caption');
  const lbClose      = document.getElementById('lb-close');
  const lbPrev       = document.getElementById('lb-prev');
  const lbNext       = document.getElementById('lb-next');

  let currentLbIndex = 0;
  let lbItems = [];

  if (lightbox && galleryItems.length > 0) {

    const openLightbox = (index) => {
      lbItems = [...document.querySelectorAll('.gallery-item:not(.hidden)')];
      currentLbIndex = lbItems.indexOf(galleryItems[index]) >= 0
        ? lbItems.indexOf(galleryItems[index])
        : 0;
      updateLightbox();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    const updateLightbox = () => {
      const item = lbItems[currentLbIndex];
      if (!item) return;
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-overlay h3');
      const cat   = item.querySelector('.gallery-overlay span');
      lbImg.src = img ? img.src.replace(/w=\d+/, 'w=1200') : '';
      lbCaption.textContent = title ? `${title.textContent}${cat ? ' · ' + cat.textContent : ''}` : '';
    };

    galleryItems.forEach((item, i) => {
      item.addEventListener('click', () => openLightbox(i));
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

    lbPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      currentLbIndex = (currentLbIndex - 1 + lbItems.length) % lbItems.length;
      updateLightbox();
    });

    lbNext.addEventListener('click', (e) => {
      e.stopPropagation();
      currentLbIndex = (currentLbIndex + 1) % lbItems.length;
      updateLightbox();
    });

    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape')      closeLightbox();
      if (e.key === 'ArrowLeft')   { currentLbIndex = (currentLbIndex - 1 + lbItems.length) % lbItems.length; updateLightbox(); }
      if (e.key === 'ArrowRight')  { currentLbIndex = (currentLbIndex + 1) % lbItems.length; updateLightbox(); }
    });
  }

  /* ---- 9. FORMULARIO: validación ---- */
  const form = document.getElementById('contact-form');
  if (form) {
    const successMsg = document.getElementById('form-success');

    const validate = (field) => {
      const group = field.closest('.form-group');
      if (!group) return true;
      let valid = true;

      if (field.hasAttribute('required') && !field.value.trim()) {
        valid = false;
      }
      if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        valid = false;
      }
      if (field.type === 'tel' && field.value && !/^[\d\s\+\-\(\)]{7,15}$/.test(field.value)) {
        valid = false;
      }

      group.classList.toggle('has-error', !valid);
      field.classList.toggle('error', !valid);
      return valid;
    };

    // Validación en tiempo real
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('blur', () => validate(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validate(field);
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let allValid = true;

      form.querySelectorAll('input, textarea, select').forEach(field => {
        if (!validate(field)) allValid = false;
      });

      if (allValid) {
        form.style.display = 'none';
        if (successMsg) successMsg.style.display = 'block';
        // En producción aquí iría el fetch al backend o EmailJS
      }
    });
  }

  /* ---- 10. RESALTAR DÍA ACTUAL en horario ---- */
  const scheduleRows = document.querySelectorAll('.schedule-table tr[data-day], .hero-schedule tr[data-day], .hero-schedule tr[data-days]');
  if (scheduleRows.length > 0) {
    const today = new Date().getDay(); // 0=Dom, 1=Lun ... 6=Sáb
    scheduleRows.forEach(row => {
      if (row.dataset.day !== undefined && parseInt(row.dataset.day) === today) {
        row.classList.add('today');
      } else if (row.dataset.days && row.dataset.days.split(',').map(Number).includes(today)) {
        row.classList.add('today');
      }
    });
  }

  /* ---- 11. TABS DE TARIFAS ---- */
  const pricingTabBtns = document.querySelectorAll('.pricing-tab-btn');
  if (pricingTabBtns.length > 0) {
    pricingTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        pricingTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.pricing-panel').forEach(p => p.classList.remove('active'));
        const panel = document.getElementById('pricing-' + btn.dataset.tab);
        if (panel) panel.classList.add('active');
      });
    });
  }

  /* ---- 12. CONTADOR de años de experiencia ---- */
  const counter = document.querySelector('.counter-num');
  if (counter) {
    const target = parseInt(counter.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 40);

    const countObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          counter.textContent = current;
        }, 40);
        countObserver.disconnect();
      }
    }, { threshold: 0.5 });

    countObserver.observe(counter);
  }

});
