/* ==========================================================================
   Zion Study Centre — Shared Multi-Page JavaScript
   Handles navigation, cross-page search, programs filter, gallery/lightbox,
   contact validation, legal modals, and mobile floating button clearance.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. IMAGE FALLBACK HELPER
     ------------------------------------------------------------------------ */
  function createFallbackSvg(label) {
    const safeText = String(label || 'Zion Study Centre').slice(0, 40);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#0B3D91"/>
      <rect x="28" y="28" width="744" height="544" rx="18" fill="none" stroke="#FF7A00" stroke-width="4" stroke-dasharray="10 8"/>
      <text x="400" y="285" text-anchor="middle" fill="#FFFFFF" font-family="Inter,Arial,sans-serif" font-size="26" font-weight="700">${safeText}</text>
      <text x="400" y="328" text-anchor="middle" fill="#FF7A00" font-family="Inter,Arial,sans-serif" font-size="18" font-weight="700">REPLACE WITH REAL PHOTO</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function attachImageFallback(imgEl, label) {
    imgEl.addEventListener('error', function () {
      if (imgEl.src && imgEl.src.startsWith('data:image/svg+xml')) return;
      imgEl.src = createFallbackSvg(imgEl.getAttribute('alt') || label);
    });
  }

  document.querySelectorAll('img').forEach(function (img) {
    attachImageFallback(img, img.getAttribute('alt') || 'Zion Study Centre');
  });

  /* ------------------------------------------------------------------------
     2. MOBILE MENU DRAWER
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. GLOBAL SEARCH INDEX & PROGRAMS PAGE FILTERING
     ------------------------------------------------------------------------ */
  const siteSearchIndex = [
    { title: 'Home', type: 'Page', url: 'index.html', keywords: 'home zion study centre excellence education kubwa abuja' },
    { title: 'About Us', type: 'Page', url: 'about.html', keywords: 'about institution mission vision mentorship labs kubwa abuja' },
    { title: 'Programs Overview', type: 'Page', url: 'programs.html', keywords: 'programs courses training academy ielts toefl sat gre' },
    { title: 'Photo Gallery', type: 'Page', url: 'gallery.html', keywords: 'gallery photos interior students exterior campus' },
    { title: 'Blog & Social Media', type: 'Page', url: 'blog.html', keywords: 'blog social facebook youtube tiktok instagram linkedin updates' },
    { title: 'Contact & Admissions', type: 'Page', url: 'contact.html', keywords: 'contact address phone email office hours map admissions' },
    { title: 'Artificial Intelligence (AI)', type: 'Program', url: 'programs.html?q=AI', keywords: 'artificial intelligence ai machine learning automation prompt' },
    { title: 'Video Editing', type: 'Program', url: 'programs.html?q=Video+Editing', keywords: 'video editing filmmaking premiere color grading' },
    { title: 'Graphics Design', type: 'Program', url: 'programs.html?q=Graphics+Design', keywords: 'graphics design branding photoshop illustrator' },
    { title: 'Basic Fundamentals in Computing', type: 'Program', url: 'programs.html?q=Computing', keywords: 'computing basic fundamentals office microsoft computer literacy' },
    { title: 'Basic Fundamentals in Coding', type: 'Program', url: 'programs.html?q=Coding', keywords: 'coding programming html css javascript python web' },
    { title: 'JAMB', type: 'Program', url: 'programs.html?q=JAMB', keywords: 'jamb utme university cbt exam preparation' },
    { title: 'NECO', type: 'Program', url: 'programs.html?q=NECO', keywords: 'neco senior secondary exam preparation' },
    { title: 'NABTEB', type: 'Program', url: 'programs.html?q=NABTEB', keywords: 'nabteb technical vocational exam preparation' },
    { title: 'And Many More Courses', type: 'Program', url: 'programs.html?q=IELTS', keywords: 'ielts toefl sat gre leadership courses' }
  ];

  const desktopSearchInput = document.getElementById('siteSearchInput');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  const searchClearBtn = document.getElementById('siteSearchClear');
  const searchDropdown = document.getElementById('searchResultsDropdown');

  const programCards = document.querySelectorAll('.program-card');
  const searchStatusBar = document.getElementById('searchStatusBar');
  const searchStatusText = document.getElementById('searchStatusText');
  const programEmpty = document.getElementById('programEmpty');
  const resetSearchBtn = document.getElementById('resetSearchBtn');
  const emptyResetBtn = document.getElementById('emptyResetBtn');
  const isProgramsPage = programCards.length > 0;

  function filterProgramsOnPage(rawQuery) {
    if (!isProgramsPage) return;
    const query = rawQuery.trim().toLowerCase();
    let visiblePrograms = 0;

    programCards.forEach(function (card) {
      const title = card.querySelector('.program-title').textContent.trim();
      const desc = card.querySelector('.program-desc').textContent.trim();
      const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
      const matches = !query || title.toLowerCase().includes(query) || desc.toLowerCase().includes(query) || keywords.includes(query);

      card.classList.toggle('is-hidden', !matches);
      if (matches) visiblePrograms += 1;
    });

    if (searchStatusBar && searchStatusText && programEmpty) {
      if (query) {
        searchStatusBar.classList.add('is-visible');
        searchStatusText.textContent = `Filtered by "${rawQuery.trim()}" (${visiblePrograms} program${visiblePrograms === 1 ? '' : 's'} shown)`;
        programEmpty.classList.toggle('is-visible', visiblePrograms === 0);
      } else {
        searchStatusBar.classList.remove('is-visible');
        programEmpty.classList.remove('is-visible');
      }
    }
  }

  function handleSearchInput(rawQuery, showDropdown) {
    const query = rawQuery.trim().toLowerCase();
    if (desktopSearchInput && desktopSearchInput.value !== rawQuery) desktopSearchInput.value = rawQuery;
    if (mobileSearchInput && mobileSearchInput.value !== rawQuery) mobileSearchInput.value = rawQuery;
    if (searchClearBtn) searchClearBtn.classList.toggle('is-visible', query.length > 0);

    if (isProgramsPage) {
      filterProgramsOnPage(rawQuery);
    }

    if (!searchDropdown) return;
    if (query && showDropdown) {
      const matches = siteSearchIndex.filter(function (entry) {
        return entry.title.toLowerCase().includes(query) || entry.keywords.includes(query);
      });

      if (matches.length === 0) {
        searchDropdown.innerHTML = '<div class="search-empty">No matching programs or pages found.</div>';
      } else {
        searchDropdown.innerHTML = matches.slice(0, 7).map(function (item) {
          return `<a class="search-result-item" role="option" href="${item.url}">
            <span class="search-result-title">${item.title}</span>
            <span class="search-result-type">${item.type}</span>
          </a>`;
        }).join('');
      }
      searchDropdown.classList.add('is-open');
    } else {
      searchDropdown.classList.remove('is-open');
    }
  }

  function submitSearchRedirect(rawQuery) {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;
    if (isProgramsPage) {
      if (searchDropdown) searchDropdown.classList.remove('is-open');
      filterProgramsOnPage(trimmed);
      const grid = document.getElementById('programsGrid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = 'programs.html?q=' + encodeURIComponent(trimmed);
    }
  }

  if (desktopSearchInput) {
    desktopSearchInput.addEventListener('input', function (e) {
      handleSearchInput(e.target.value, true);
    });
    desktopSearchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitSearchRedirect(desktopSearchInput.value);
      }
    });
  }

  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', function (e) {
      handleSearchInput(e.target.value, false);
    });
    mobileSearchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        setDrawerOpen(false);
        submitSearchRedirect(mobileSearchInput.value);
      }
    });
  }

  function clearSearch() {
    handleSearchInput('', false);
    if (isProgramsPage && window.history && window.history.replaceState) {
      window.history.replaceState({}, '', 'programs.html');
    }
  }

  if (searchClearBtn) searchClearBtn.addEventListener('click', clearSearch);
  if (resetSearchBtn) resetSearchBtn.addEventListener('click', clearSearch);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', clearSearch);

  document.addEventListener('click', function (e) {
    if (searchDropdown && !e.target.closest('.search-box')) {
      searchDropdown.classList.remove('is-open');
    }
  });

  // Apply ?q= keyword on programs.html load
  if (isProgramsPage) {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q') || '';
    if (initialQuery) {
      handleSearchInput(initialQuery, false);
    }
  }

  /* ------------------------------------------------------------------------
     4. GALLERY PAGE (20 IMAGES + FILTER TABS + KEYBOARD LIGHTBOX)
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    // REPLACE WITH REAL PHOTO: Swap each `src` URL below with real campus photos.
    const galleryItemsData = [
      // Interior (7)
      { category: 'interior', title: 'Modern Computer Training Lab', src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80' },
      { category: 'interior', title: 'Main Academic Lecture Hall', src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80' },
      { category: 'interior', title: 'Video Editing & Media Suite', src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80' },
      { category: 'interior', title: 'Quiet Reading & Research Library', src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80' },
      { category: 'interior', title: 'Interactive Seminar Room', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80' },
      { category: 'interior', title: 'Graphics & Design Studio', src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80' },
      { category: 'interior', title: 'CBT Examination Practice Wing', src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80' },

      // Students (7)
      { category: 'students', title: 'Students in Coding Workshop', src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80' },
      { category: 'students', title: 'Peer Study Group Discussion', src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80' },
      { category: 'students', title: 'AI & Data Lab Cohort', src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80' },
      { category: 'students', title: 'Exam Preparation Tutoring', src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=80' },
      { category: 'students', title: 'Graphics Design Critique Session', src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80' },
      { category: 'students', title: 'Computing Fundamentals Class', src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80' },
      { category: 'students', title: 'Leadership & Career Seminar', src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80' },

      // Exterior (6)
      { category: 'exterior', title: 'Zion Towers Campus Facade', src: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80' },
      { category: 'exterior', title: 'Main Entrance & Reception Walk', src: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80' },
      { category: 'exterior', title: 'Kubwa Campus Courtyard', src: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=900&q=80' },
      { category: 'exterior', title: 'Study Centre Front Approach', src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80' },
      { category: 'exterior', title: 'Academic Wing Exterior', src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80' },
      { category: 'exterior', title: 'Student Parking & Arrival Bay', src: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=900&q=80' }
    ];

    const filterBtns = document.querySelectorAll('.filter-btn');
    let visibleIndices = [];
    let activeLightboxPos = 0;

    galleryItemsData.forEach(function (item, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-item';
      btn.setAttribute('data-category', item.category);
      btn.setAttribute('data-index', String(idx));
      btn.setAttribute('aria-label', `${item.title} (${item.category}) — Open image`);

      // REPLACE WITH REAL PHOTO
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = `${item.title} — REPLACE WITH REAL PHOTO`;
      img.title = 'REPLACE WITH REAL PHOTO';
      img.setAttribute('data-placeholder', 'REPLACE WITH REAL PHOTO');
      img.loading = 'lazy';
      attachImageFallback(img, item.title);

      const badge = document.createElement('span');
      badge.className = 'placeholder-badge';
      badge.textContent = 'REPLACE WITH REAL PHOTO';

      const caption = document.createElement('span');
      caption.className = 'gallery-caption';
      caption.textContent = item.title;

      btn.appendChild(img);
      btn.appendChild(badge);
      btn.appendChild(caption);
      btn.addEventListener('click', function () {
        openLightboxForItem(idx);
      });
      galleryGrid.appendChild(btn);
    });

    function updateVisibleGallery(category) {
      visibleIndices = [];
      document.querySelectorAll('.gallery-item').forEach(function (tile, idx) {
        const match = category === 'all' || tile.getAttribute('data-category') === category;
        tile.classList.toggle('is-hidden', !match);
        if (match) visibleIndices.push(idx);
      });
    }

    updateVisibleGallery('all');

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        updateVisibleGallery(btn.getAttribute('data-filter'));
      });
    });

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    function renderLightboxSlide() {
      const dataIndex = visibleIndices[activeLightboxPos];
      const item = galleryItemsData[dataIndex];
      if (!item) return;
      lightboxImg.src = item.src;
      lightboxImg.alt = `${item.title} — REPLACE WITH REAL PHOTO`;
      lightboxCaption.textContent = item.title;
      lightboxCounter.textContent = `${activeLightboxPos + 1} / ${visibleIndices.length}`;
    }

    function openLightboxForItem(dataIndex) {
      const pos = visibleIndices.indexOf(dataIndex);
      activeLightboxPos = pos >= 0 ? pos : 0;
      renderLightboxSlide();
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    function stepLightbox(delta) {
      if (!visibleIndices.length) return;
      activeLightboxPos = (activeLightboxPos + delta + visibleIndices.length) % visibleIndices.length;
      renderLightboxSlide();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', function () { stepLightbox(-1); });
    lightboxNext.addEventListener('click', function () { stepLightbox(1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ------------------------------------------------------------------------
     5. CONTACT FORM VALIDATION
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const formSuccess = document.getElementById('formSuccess');

    function setFieldState(input, errorEl, isValid) {
      input.classList.toggle('has-error', !isValid);
      errorEl.classList.toggle('is-visible', !isValid);
      return isValid;
    }

    function validateForm() {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      const okName = setFieldState(nameInput, nameError, nameInput.value.trim().length >= 2);
      const okEmail = setFieldState(emailInput, emailError, emailPattern.test(emailInput.value.trim()));
      const okMsg = setFieldState(messageInput, messageError, messageInput.value.trim().length >= 10);
      return okName && okEmail && okMsg;
    }

    [nameInput, emailInput, messageInput].forEach(function (field) {
      field.addEventListener('input', function () {
        formSuccess.classList.remove('is-visible');
        if (field.classList.contains('has-error')) {
          validateForm();
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (validateForm()) {
        formSuccess.classList.add('is-visible');
        contactForm.reset();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. BACK TO TOP, LEGAL MODALS & MOBILE FLOATING BUTTON CLEARANCE
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const legalModal = document.getElementById('legalModal');
  const legalModalTitle = document.getElementById('legalModalTitle');
  const legalModalBody = document.getElementById('legalModalBody');
  const legalModalClose = document.getElementById('legalModalClose');

  if (legalModal && legalModalTitle && legalModalBody && legalModalClose) {
    const legalCopy = {
      privacy: {
        title: 'Privacy Policy',
        body: 'Zion Study Centre & Leadership Academy collects contact inquiry details solely to respond to student admissions and training questions. We do not sell or share personal details with third parties.'
      },
      terms: {
        title: 'Terms & Conditions',
        body: 'Course schedules, examination coaching timetables, and tuition guidelines are subject to official term announcements at Zion Towers, Kubwa, Abuja. Contact admissions for full enrollment terms.'
      }
    };

    document.querySelectorAll('[data-legal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const doc = legalCopy[btn.getAttribute('data-legal')];
        if (!doc) return;
        legalModalTitle.textContent = doc.title;
        legalModalBody.textContent = doc.body;
        legalModal.classList.add('is-open');
        legalModalClose.focus();
      });
    });

    legalModalClose.addEventListener('click', function () {
      legalModal.classList.remove('is-open');
    });

    legalModal.addEventListener('click', function (e) {
      if (e.target === legalModal) legalModal.classList.remove('is-open');
    });
  }

  const siteFooter = document.getElementById('siteFooter');
  const floatingActions = document.getElementById('floatingActions');
  if (siteFooter && floatingActions) {
    const footerObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          floatingActions.classList.toggle('is-footer-clear', entry.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );
    footerObserver.observe(siteFooter);
  }
})();
