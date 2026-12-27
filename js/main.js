(function () {
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => Array.from(r.querySelectorAll(s));

  function setYear() {
    const y = q('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  function initReveal() {
    const items = qa('[data-reveal]');
    if (!items.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  }

  const RATE_CARD = {
    src: 'assets/rikash-rate-card-2026.jpeg',
    width: 921,
    height: 1280,
    alt: 'Rikash Design 2026 Service & Pricing Rate Card with brand identity, social media, flyer, event design packages, add-ons, and payment terms in Nigerian Naira',
    title: '2026 Service & Pricing Rate Card',
    categoryLabel: '2026 Season · Rate Card',
    caption: 'Full 2026 rate card — all prices in Nigerian Naira (₦). 50% upfront, 5 revisions included, final files after full payment.'
  };
  let openCustomLightbox = null;

  function initMenu() {
    const toggle = q('.nav-toggle');
    const menu = q('#mobileMenu');
    const closeBtn = q('.mobile-menu-close');
    const links = qa('.mobile-menu-nav a, .mobile-menu-cta');
    if (!toggle || !menu) return;

    let lastFocus = null;
    const focusables = () => qa('a[href], button:not([disabled])', menu);

    const open = () => {
      lastFocus = document.activeElement;
      menu.hidden = false;
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      (closeBtn || focusables()[0])?.focus({ preventScroll: true });
    };
    const close = (restoreFocus = false) => {
      menu.hidden = true;
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      if (restoreFocus && lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
      }
    };

    toggle.addEventListener('click', () => (menu.hidden ? open() : close(true)));
    closeBtn && closeBtn.addEventListener('click', () => close(true));
    links.forEach((a) => a.addEventListener('click', () => close()));
    document.addEventListener('keydown', (e) => {
      if (menu.hidden) return;
      if (e.key === 'Escape') {
        close(true);
        return;
      }
      if (e.key === 'Tab') {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && !menu.hidden) close();
    });
  }

  function initHeader() {
    const header = q('.site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function createCard(item, index) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'work-card';
    btn.dataset.category = item.category;
    btn.dataset.index = index;
    btn.setAttribute('aria-label', `Open ${item.title} preview`);
    const ratioStyle = item.width && item.height
      ? ` style="aspect-ratio:${item.width} / ${item.height}"`
      : '';
    btn.innerHTML = `
      <div class="work-media"${ratioStyle}>
        <img src="${item.src}" alt="${escapeHtml(item.alt)}" width="${item.width || ''}" height="${item.height || ''}" loading="lazy" decoding="async" draggable="false" />
        <div class="work-overlay">
          <span class="work-open">View project</span>
        </div>
      </div>
      <div class="work-meta">
        <div class="work-meta-top">
          <span class="work-category">${escapeHtml(item.categoryLabel)}</span>
          <span class="work-view-cue" aria-hidden="true">View ↗</span>
        </div>
        <h3 class="work-title">${escapeHtml(item.title)}</h3>
        <p class="work-caption">${escapeHtml(item.caption)}</p>
      </div>
    `;
    return btn;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initPortfolio() {
    const grid = q('#portfolioGrid');
    const filtersWrap = q('#portfolioFilters');
    const count = q('#worksCount');
    const lightbox = q('#lightbox');
    if (!grid || !filtersWrap || !lightbox || typeof portfolioItems === 'undefined') return;

    let activeFilter = 'all';
    let currentItems = [];
    let currentIndex = 0;
    let lastFocus = null;

    function getFiltered() {
      return activeFilter === 'all'
        ? portfolioItems.slice()
        : portfolioItems.filter((item) => item.category === activeFilter);
    }

    function renderFilters() {
      filtersWrap.innerHTML = '';
      portfolioCategories.forEach((cat) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-btn' + (cat.id === activeFilter ? ' is-active' : '');
        b.dataset.filter = cat.id;
        b.textContent = cat.label;
        b.setAttribute('aria-pressed', String(cat.id === activeFilter));
        b.addEventListener('click', () => {
          activeFilter = cat.id;
          renderFilters();
          renderGrid();
        });
        filtersWrap.appendChild(b);
      });
    }

    function renderGrid() {
      currentItems = getFiltered();
      grid.innerHTML = '';
      currentItems.forEach((item, idx) => {
        const card = createCard(item, idx);
        card.addEventListener('click', () => openLightbox(idx));
        grid.appendChild(card);
      });
      if (count) {
        const n = currentItems.length;
        count.textContent = n + (n === 1 ? ' project' : ' projects');
      }
      // trigger reveal for freshly rendered cards
      requestAnimationFrame(() => {
        qa('.work-card', grid).forEach((card, i) => {
          card.style.transitionDelay = Math.min(i * 40, 320) + 'ms';
          card.classList.add('is-visible');
        });
      });
    }

    // Lightbox
    const lbImage = q('#lightboxImage');
    const lbTitle = q('#lightboxTitle');
    const lbCategory = q('#lightboxCategory');
    const lbCaption = q('#lightboxCaption');
    const lbCounter = q('#lightboxCounter');
    const btnClose = q('#lightboxClose');
    const btnPrev = q('#lightboxPrev');
    const btnNext = q('#lightboxNext');

    function renderLightbox() {
      const item = currentItems[currentIndex];
      if (!item) return;
      lbImage.src = item.src;
      lbImage.alt = item.alt;
      lbTitle.textContent = item.title;
      lbCategory.textContent = item.categoryLabel;
      lbCaption.textContent = item.caption;
      lbCounter.textContent = (currentIndex + 1) + ' / ' + currentItems.length;
      btnPrev.disabled = currentItems.length < 2;
      btnNext.disabled = currentItems.length < 2;
    }

    function openLightbox(index, items) {
      currentItems = items && items.length ? items : getFiltered();
      currentIndex = index;
      lastFocus = document.activeElement;
      renderLightbox();
      lightbox.hidden = false;
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      btnClose.focus({ preventScroll: true });
    }

    function closeLightbox() {
      lightbox.hidden = true;
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
      lbImage.removeAttribute('src');
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
      }
    }

    function showPrev() {
      if (currentItems.length < 2) return;
      currentIndex = (currentIndex - 1 + currentItems.length) % currentItems.length;
      renderLightbox();
    }
    function showNext() {
      if (currentItems.length < 2) return;
      currentIndex = (currentIndex + 1) % currentItems.length;
      renderLightbox();
    }

    btnClose.addEventListener('click', closeLightbox);
    btnPrev.addEventListener('click', showPrev);
    btnNext.addEventListener('click', showNext);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-backdrop') || e.target.classList.contains('lightbox-stage')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
      // trap focus
      if (e.key === 'Tab') {
        const focusables = qa('button:not([disabled])', lightbox);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // touch swipe
    let touchX = 0;
    lbImage.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lbImage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) (dx > 0 ? showPrev() : showNext());
    }, { passive: true });

    openCustomLightbox = (items, index = 0) => openLightbox(index, items);

    renderFilters();
    renderGrid();
  }

  function initRateCard() {
    qa('[data-rate-open]').forEach((el) => {
      el.addEventListener('click', () => {
        if (openCustomLightbox) {
          openCustomLightbox([RATE_CARD], 0);
        } else {
          window.open(RATE_CARD.src, '_blank', 'noopener');
        }
      });
    });
  }

  function initHeroImageRotation() {
    const frame = q('.hero-feature-frame');
    if (!frame || typeof portfolioItems === 'undefined') return;
    const picks = portfolioItems.filter((i) => i.featured).slice(0, 4);
    if (picks.length < 2) return;
    let idx = 0;
    const img = q('.hero-feature-image');
    const label = q('.hero-feature-label');
    const caption = q('.hero-feature-caption');
    if (!img) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    setInterval(() => {
      idx = (idx + 1) % picks.length;
      const item = picks[idx];
      img.style.opacity = '0';
      setTimeout(() => {
        img.src = item.src;
        img.alt = item.alt;
        if (label) label.textContent = item.categoryLabel;
        if (caption) caption.textContent = item.title;
        img.style.opacity = '1';
      }, 260);
    }, 3800);
  }

  function initSmoothAnchors() {
    qa('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = q(id);
        if (!target) return;
        e.preventDefault();
        const header = q('.site-header');
        const offset = header ? header.offsetHeight + 16 : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
        history.pushState(null, '', id);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setYear();
    initHeader();
    initMenu();
    initReveal();
    initPortfolio();
    initRateCard();
    initHeroImageRotation();
    initSmoothAnchors();
  });
})();
