document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------
  // 1. Footer year
  // -------------------------------------------------
  document.querySelectorAll('#year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // -------------------------------------------------
  // 2. Mobile navigation toggle
  // -------------------------------------------------
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');

  if (hamburger && nav) {
    const setNavState = (open) => {
      if (open) {
        nav.classList.add('nav-open');
        hamburger.classList.add('is-open');
        hamburger.setAttribute('aria-label', 'Close navigation');
      } else {
        nav.classList.remove('nav-open');
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-label', 'Open navigation');
      }
    };

    setNavState(false);

    hamburger.addEventListener('click', () => {
      const open = !nav.classList.contains('nav-open');
      setNavState(open);
    });
  }

  // -------------------------------------------------
  // 3. Highlight active nav link
  // -------------------------------------------------
  if (nav) {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const links = nav.querySelectorAll('a[href]');

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === path) {
        link.classList.add('active');
      }
    });
  }

  // -------------------------------------------------
  // 4. Star rating widgets
  // -------------------------------------------------
  document.querySelectorAll('.star-rating').forEach(widget => {
    const stars = Array.from(widget.querySelectorAll('.star'));
    if (!stars.length) return;

    const key = widget.dataset.key || 'rating';
    const saved = Number(localStorage.getItem(key) || 0);

    const applyRating = (rating) => {
      stars.forEach((star, idx) => {
        star.classList.toggle('selected', idx < rating);
      });
    };

    if (saved > 0) applyRating(saved);

    stars.forEach((star, index) => {
      const rating = index + 1;

      star.addEventListener('mouseenter', () => {
        applyRating(rating);
      });

      star.addEventListener('mouseleave', () => {
        const current = Number(localStorage.getItem(key) || saved);
        applyRating(current);
      });

      star.addEventListener('click', () => {
        localStorage.setItem(key, String(rating));
        applyRating(rating);
      });
    });
  });

  // -------------------------------------------------
  // 5. Details toggle (e.g. "Show more details")
  // -------------------------------------------------
  document.querySelectorAll('.details-toggle').forEach(toggle => {
    const targetId = toggle.dataset.target;
    if (!targetId) return;

    const target = document.getElementById(targetId);
    if (!target) return;

    const openClass = 'details-open';

    const updateLabel = () => {
      const isOpen = target.classList.contains(openClass);
      toggle.textContent = isOpen ? 'Hide details' : 'Show more details';
    };

    updateLabel();

    toggle.addEventListener('click', () => {
      target.classList.toggle(openClass);
      updateLabel();
    });
  });

  // -------------------------------------------------
  // 6. Inline feedback forms ("Tell us what you need")
  // -------------------------------------------------
  document.querySelectorAll('.feedback-form-inline').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input, textarea');
      if (input && input.value.trim()) {
        form.classList.add('feedback-sent');
        form.innerHTML = '<span class="feedback-confirm">Thank you for your message.</span>';
      }
    });
  });

  // -------------------------------------------------
  // 7. KPI count-up animation (Home page)
  // -------------------------------------------------
  const kpiElems = document.querySelectorAll('.kpi-value[data-countup]');

  if (kpiElems.length && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        if (el.dataset.done === '1') {
          obs.unobserve(el);
          return;
        }

        const target = Number(el.dataset.countup || 0);
        const duration = 800; // ms
        const steps = 40;
        const step = Math.max(1, Math.round(target / steps));

        let current = 0;
        const interval = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(interval);
            el.dataset.done = '1';
          }
          el.textContent = target >= 250 ? current + '+' : current;
        }, duration / steps);

        obs.unobserve(el);
      });
    }, { threshold: 0.4 });

    kpiElems.forEach(el => obs.observe(el));
  }
});
