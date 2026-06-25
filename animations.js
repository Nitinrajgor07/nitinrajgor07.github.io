// Cursor + scroll reveals + clock

(function() {
  // ===== CLOCK =====
  const clockEl = document.getElementById('clock');
  function tickClock() {
    if (!clockEl) return;
    const d = new Date();
    const opts = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' };
    clockEl.textContent = d.toLocaleTimeString('en-GB', opts) + ' IST';
  }
  tickClock();
  setInterval(tickClock, 1000);

  // ===== CUSTOM CURSOR =====
  const cursor = document.querySelector('.cursor');
  const cursorDot = document.querySelector('.cursor-dot');
  if (cursor && cursorDot && window.matchMedia('(min-width: 901px)').matches) {
    const pos = { x: window.innerWidth/2, y: window.innerHeight/2 };
    const target = { x: pos.x, y: pos.y };
    window.addEventListener('mousemove', (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
    function loop() {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      cursor.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();

    document.querySelectorAll('a, button, .hoverable').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  // ===== LOADER REMOVE =====
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.querySelector('.loader');
      if (loader) {
        loader.style.transition = 'opacity 0.6s, transform 0.8s';
        loader.style.opacity = '0';
        loader.style.transform = 'translateY(-100%)';
        setTimeout(() => loader.remove(), 800);
      }
    }, 2400);
  });

  // ===== SCROLL REVEALS (IntersectionObserver) =====
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));

  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          window.scrollTo({ top: target.offsetTop - 40, behavior: 'smooth' });
        }
      }
    });
  });

  // ===== DARK / LIGHT THEME TOGGLE =====
  const toggleBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const saved = localStorage.getItem('nr-theme');
  if (saved === 'light') {
    document.body.classList.add('light');
    if (themeLabel) themeLabel.textContent = 'LIGHT';
  }
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light');
      if (themeLabel) themeLabel.textContent = isLight ? 'LIGHT' : 'DARK';
      localStorage.setItem('nr-theme', isLight ? 'light' : 'dark');
    });
  }
})();
