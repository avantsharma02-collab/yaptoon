/* ==========================================================================
   YAPTOON — Comics From Every Universe
   Interactive Storefront Logic (Vanilla JS, Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Configuration & Currency ---------- */
  const STORAGE_KEY = 'yaptoon_store_v1';

  const CURRENCIES = {
    INR: { code: 'INR', symbol: '₹', locale: 'en-IN', freeShipThreshold: 1999, flatShipping: 99, maxFrac: 0 },
    USD: { code: 'USD', symbol: '$', locale: 'en-US', freeShipThreshold: 25, flatShipping: 4.99, maxFrac: 2 },
  };

  const FORMAT_META = {
    digital: { label: 'Digital', note: 'DRM-free PDF + CBZ instant download', isPhysical: false },
    print: { label: 'Print', note: 'Softcover on 120gsm uncoated archival stock', isPhysical: true },
    collector: { label: 'Collector', note: 'Signed hardcover + risograph art print', isPhysical: true },
  };

  const PROMO_CODES = {
    YAP10: { discountPct: 10, label: '10% off your comic haul' },
    FIRSTYAP: { discountPct: 15, label: '15% off first reader order' },
  };

  const FIELDS = [
    { id: 'all', label: 'All Fields' },
    { id: 'scifi', label: 'Sci-Fi' },
    { id: 'fantasy', label: 'Fantasy' },
    { id: 'noir', label: 'Noir' },
    { id: 'slice', label: 'Slice of Life' },
    { id: 'action', label: 'Action & Mecha' },
    { id: 'science', label: 'Science' },
  ];

  /* ---------- Comic Catalog ---------- */
  const COMICS = [
    {
      id: 'chrome-drift',
      title: 'Chrome Drift',
      issue: 'Issue #07',
      field: 'scifi',
      fieldLabel: 'Sci-Fi',
      tag: 'Bestseller',
      creator: 'Aarav Mehta & Kenji Sato',
      cover: 'assets/images/chrome-drift.jpg',
      alt: 'Chrome Drift sci-fi comic cover showing a courier riding a hover-bike through sunlit floating towers',
      releaseOrder: 6,
      pages: 48,
      year: 2026,
      trim: '6.6 × 10.2 in',
      language: 'English',
      prices: {
        INR: { digital: 299, print: 499, collector: 899 },
        USD: { digital: 3.99, print: 5.99, collector: 10.99 },
      },
      summary: 'A sky-lane courier intercepts an encrypted memory drive high above the cloudline—and every faction in New Solara wants it back before sunset.',
      fullStory: 'High above the smog sea, courier Mira Vex delivers analog cargo faster than satellites dare transmit. When a brass canister humming with erased transit maps lands in her saddlebag, Chrome Drift rockets from heist thrill to dizzying sky-city conspiracy across 48 full-bleed color pages.',
      keywords: ['cyberpunk', 'hover bike', 'future', 'city', 'courier', 'moebius', 'neon'],
      palette: ['#1B56E8', '#E95B2B', '#FFC42E', '#FFF8EE'],
    },
    {
      id: 'saffron-alchemist',
      title: 'The Saffron Alchemist',
      issue: 'Vol. 01',
      field: 'fantasy',
      fieldLabel: 'Fantasy',
      tag: 'Editor Pick',
      creator: 'Meera Krishnan',
      cover: 'assets/images/saffron-alchemist.jpg',
      alt: 'The Saffron Alchemist fantasy comic cover with a young apothecary holding a star lantern in a floating bazaar',
      releaseOrder: 5,
      pages: 84,
      year: 2026,
      trim: '6.5 × 9.5 in',
      language: 'English',
      prices: {
        INR: { digital: 399, print: 649, collector: 1149 },
        USD: { digital: 4.99, print: 7.99, collector: 13.99 },
      },
      summary: 'Inside a suspended bazaar of terracotta arches and lotus spirits, an apprentice bottles dying starlight to save the monsoon trade routes.',
      fullStory: 'When the lantern-bridges between cloud islands begin to dim, sixteen-year-old Kavi trades his last vial of cardamom ember for an unlit brass lantern. Lush gouache textures meet crisp ink storytelling in this heartwarming fantasy debut.',
      keywords: ['magic', 'bazaar', 'lantern', 'myth', 'apothecary', 'spirits', 'adventure'],
      palette: ['#D9822B', '#2F6F7E', '#B83A4B', '#FDE7A9'],
    },
    {
      id: 'midnight-monsoon',
      title: 'Midnight Monsoon',
      issue: 'Issue #03',
      field: 'noir',
      fieldLabel: 'Noir',
      tag: 'Critics Love',
      creator: 'Kabir Sen & Elena Novak',
      cover: 'assets/images/midnight-monsoon.jpg',
      alt: 'Midnight Monsoon noir comic cover of a detective with a red umbrella on a rain-drenched city street',
      releaseOrder: 4,
      pages: 44,
      year: 2025,
      trim: '6.6 × 10.2 in',
      language: 'English',
      prices: {
        INR: { digital: 349, print: 549, collector: 949 },
        USD: { digital: 4.29, print: 6.49, collector: 11.49 },
      },
      summary: 'A sleepless detective, one vermilion umbrella, and a jazz diner where three strangers claim to have witnessed the same impossible disappearance.',
      fullStory: 'Rain turns every street into a mirror of neon and alibis. Printed with deep shadow ink and crisp screenprint halftones, Midnight Monsoon #03 cracks open the missing-reels case that started in the harbor district.',
      keywords: ['detective', 'mystery', 'rain', 'umbrella', 'crime', 'night', 'thriller', 'horror'],
      palette: ['#141B2D', '#F03A2E', '#FFC42E', '#F4EFE6'],
    },
    {
      id: 'chai-rooftops',
      title: 'Chai, Rooftops & Tuesdays',
      issue: 'Graphic Novel',
      field: 'slice',
      fieldLabel: 'Slice of Life',
      tag: 'Cozy Hit',
      creator: 'Ananya Rao',
      cover: 'assets/images/chai-rooftops.jpg',
      alt: 'Chai, Rooftops and Tuesdays comic cover showing two friends drinking chai with a sleeping cat at sunset',
      releaseOrder: 3,
      pages: 96,
      year: 2025,
      trim: '5.8 × 8.3 in',
      language: 'English',
      prices: {
        INR: { digital: 249, print: 399, collector: 749 },
        USD: { digital: 2.99, print: 4.99, collector: 8.99 },
      },
      summary: 'Twelve golden-hour essays about borrowed novels, stubborn terrace plants, late-evening masala chai, and the friendships that anchor chaotic cities.',
      fullStory: 'Every Tuesday at 5:30 PM, neighbors gather above the noise of traffic with mismatched ceramic mugs and honest stories. Tender, hilarious, and endlessly re-readable—printed on warm matte cream paper that feels like a favorite sketchbook.',
      keywords: ['cozy', 'friends', 'cat', 'tea', 'chai', 'rooftop', 'plants', 'warm', 'comedy'],
      palette: ['#E67E45', '#6BA368', '#7EC4CF', '#FFF4DC'],
    },
    {
      id: 'iron-garuda',
      title: 'Iron Garuda',
      issue: 'Vol. 02',
      field: 'action',
      fieldLabel: 'Action & Mecha',
      tag: 'Limited Foil',
      creator: 'Vikramaditya Joshi',
      cover: 'assets/images/iron-garuda.jpg',
      alt: 'Iron Garuda mecha action comic cover featuring a bronze and cobalt winged robot soaring through fiery clouds',
      releaseOrder: 2,
      pages: 64,
      year: 2026,
      trim: '6.6 × 10.2 in',
      language: 'English',
      prices: {
        INR: { digital: 429, print: 699, collector: 1299 },
        USD: { digital: 5.49, print: 8.49, collector: 15.49 },
      },
      summary: 'When colossal storm-engines awaken along the coast, a pilot bonds with a scrapped bronze wing-frame built a century too early.',
      fullStory: 'Kinetic two-page spreads, roaring thruster feathers, and tight squad choreography make Iron Garuda Vol. 02 our most explosive print release yet. Includes 6 pages of mechanical blueprint sketches in the backmatter.',
      keywords: ['robot', 'mecha', 'wings', 'battle', 'shonen', 'manga', 'fight', 'hero'],
      palette: ['#C88A3B', '#1B56E8', '#F03A2E', '#FFE494'],
    },
    {
      id: 'quantum-panels',
      title: 'Quantum In 60 Panels',
      issue: 'Field Guide #01',
      field: 'science',
      fieldLabel: 'Science',
      tag: 'Educator Fav',
      creator: 'Dr. Nina Patel & Leo Park',
      cover: 'assets/images/quantum-panels.jpg',
      alt: 'Quantum In 60 Panels science comic cover with a scientist surrounded by planetary orbits, DNA, atoms, and prisms',
      releaseOrder: 1,
      pages: 112,
      year: 2026,
      trim: '7.0 × 10.0 in',
      language: 'English',
      prices: {
        INR: { digital: 499, print: 799, collector: 1399 },
        USD: { digital: 5.99, print: 9.99, collector: 16.99 },
      },
      summary: 'Light prisms, wave-particle duels, DNA spirals, and planetary physics explained visually—no heavy equations required, just wild curiosity.',
      fullStory: 'Built with physics educators and indie cartoonists, Quantum In 60 Panels turns mind-bending science concepts into witty comic strips, fold-out diagrams, and memorable analogies you will actually retell at dinner.',
      keywords: ['physics', 'science', 'atoms', 'space', 'education', 'nonfiction', 'history', 'stem'],
      palette: ['#146B7A', '#FFC42E', '#FF5D73', '#173F5F'],
    },
  ];

  /* ---------- Editorial Lookbook Spotlights ---------- */
  const LOOKBOOK_SPREADS = [
    {
      id: 'lb-chrome',
      tabLabel: '01 · Worldbuilding',
      comicId: 'chrome-drift',
      issueTag: 'Studio Dispatch · Sci-Fi Craft',
      headline: 'Sunlit steel instead of pitch-black rain.',
      quote: '“We wanted future architecture to feel breezy and lived-in—like laundry lines strung between rocket gantries.”',
      body: 'Aarav and Kenji penciled every skyline on toned Bristol board before laying down four spot risograph layers: cobalt shadow, warm cream sunlight, marigold exhaust, and vermilion courier accents.',
      specs: '120gsm Munken Lynx · 4-Color Offset · Lay-flat Smyth Sewn',
      captions: ['Key Art Spread', 'Skyline Angle', 'Thruster Study'],
    },
    {
      id: 'lb-noir',
      tabLabel: '02 · Ink & Rain',
      comicId: 'midnight-monsoon',
      issueTag: 'Studio Dispatch · Noir Process',
      headline: 'One red umbrella to anchor every dark page.',
      quote: '“When ninety percent of the street is deep indigo and black brush ink, a single warm hue tells your eye where to feel suspense.”',
      body: 'Every monsoon slant was scraped with white gouache over dry-brushed India ink. Halftone dot plates preserve subtle diner-glow gradients without muddying the street reflections.',
      specs: '130gsm Matte Coated · High-Density Black Ink · French Flap Cover',
      captions: ['Rain Sequence', 'Shadow Framing', 'Reflection Pass'],
    },
    {
      id: 'lb-slice',
      tabLabel: '03 · Quiet Mornings',
      comicId: 'chai-rooftops',
      issueTag: 'Studio Dispatch · Color Script',
      headline: 'Painting the warmth of a shared rooftop.',
      quote: '“A sleeping cat and two cooling cups of tea carry just as much rhythm as a car chase—you just slow the panel gutters down.”',
      body: 'Ananya built a strict golden-hour palette across all 96 pages: terracotta tile, sage leaf, airy sky blue, and unbleached cream paper that adds natural warmth to every speech bubble.',
      specs: '115gsm Uncoated Cream · Rounded Spine · Ribbon Bookmark',
      captions: ['Golden Hour Spread', 'Character Warmth', 'Rooftop Props'],
    },
    {
      id: 'lb-science',
      tabLabel: '04 · Visual Science',
      comicId: 'quantum-panels',
      issueTag: 'Studio Dispatch · Explainer Design',
      headline: 'Turning abstract physics into playful choreography.',
      quote: '“Every time an explanation needed a paragraph, we asked whether a paper plane or a refracting prism could say it in one frame.”',
      body: 'Co-authored by a physicist and an editorial illustrator, each chapter opens with a radial diagram grid that breaks down atoms, orbits, light waves, and genetics into crisp bite-sized panels.',
      specs: '140gsm Silk Art Stock · Index Glossary · Collector Poster',
      captions: ['Concept Map', 'Orbit Study', 'Prism Breakout'],
    },
  ];

  /* ---------- Seed Reader Reviews ---------- */
  const SEED_REVIEWS = [
    {
      id: 'rev-1',
      comicId: 'chrome-drift',
      comicTitle: 'Chrome Drift #07',
      rating: 5,
      name: 'Devika N.',
      city: 'Bengaluru, IN',
      headline: 'Felt like watching an animated film on paper',
      text: 'The speed lines and bright sky-city palette blow typical dark sci-fi comics out of the water. Packaging arrived spotless with zero corner dings.',
      date: '2 days ago',
      helpful: 14,
      verified: true,
    },
    {
      id: 'rev-2',
      comicId: 'chai-rooftops',
      comicTitle: 'Chai, Rooftops & Tuesdays',
      rating: 5,
      name: 'Maya L.',
      city: 'Toronto, CA',
      headline: 'Warmest comfort read of my entire year',
      text: 'Bought the Digital edition on a rainy night, finished it in one sitting, and immediately came back for the Print edition for my coffee table.',
      date: '5 days ago',
      helpful: 19,
      verified: true,
    },
    {
      id: 'rev-3',
      comicId: 'iron-garuda',
      comicTitle: 'Iron Garuda Vol. 02',
      rating: 5,
      name: 'Arjun P.',
      city: 'Mumbai, IN',
      headline: 'Those double-page mecha spreads are unreal',
      text: 'Signed collector edition is worth every rupee. The backmatter blueprints and bronze metallic cover detailing look awesome on my shelf.',
      date: '1 week ago',
      helpful: 11,
      verified: true,
    },
    {
      id: 'rev-4',
      comicId: 'quantum-panels',
      comicTitle: 'Quantum In 60 Panels',
      rating: 5,
      name: 'Hannah W.',
      city: 'London, UK',
      headline: 'Finally grasped wave interference in ten minutes',
      text: 'I grabbed this for my younger brother and ended up stealing it back to read myself. Switching to USD pricing made checkout effortless.',
      date: '1 week ago',
      helpful: 16,
      verified: true,
    },
    {
      id: 'rev-5',
      comicId: 'midnight-monsoon',
      comicTitle: 'Midnight Monsoon #03',
      rating: 4,
      name: 'Siddharth M.',
      city: 'Hyderabad, IN',
      headline: 'Moody, punchy dialogue with gorgeous halftones',
      text: 'That red umbrella motif pops off the matte paper. Knocking one tiny star only because I cannot wait months for issue #04!',
      date: '2 weeks ago',
      helpful: 8,
      verified: true,
    },
    {
      id: 'rev-6',
      comicId: 'saffron-alchemist',
      comicTitle: 'The Saffron Alchemist',
      rating: 5,
      name: 'Carlos G.',
      city: 'Austin, US',
      headline: 'Worldbuilding straight out of a daydream',
      text: 'Floating bazaars, glowing lotus spirits, and such expressive faces. YAPTOON has the sharpest indie curation I have found online.',
      date: '3 weeks ago',
      helpful: 13,
      verified: true,
    },
  ];

  /* ---------- Persistent State ---------- */
  const defaultState = {
    currency: 'INR',
    activeField: 'all',
    searchQuery: '',
    defaultFormatView: 'print',
    sortBy: 'featured',
    selectedFormats: {}, // { comicId: 'digital' | 'print' | 'collector' }
    cart: [], // [{ comicId, format, qty }]
    wishlist: ['saffron-alchemist'], // pre-seed one subtle saved item? Wait—let's keep empty for clean authentic user control
    promoCode: null,
    lookbookIndex: 0,
    reviewFilter: 'all',
    reviews: SEED_REVIEWS,
    helpfulVotes: [],
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState, wishlist: [] };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        currency: parsed.currency === 'USD' ? 'USD' : 'INR',
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
        promoCode: parsed.promoCode && PROMO_CODES[parsed.promoCode] ? parsed.promoCode : null,
        reviews: Array.isArray(parsed.reviews) && parsed.reviews.length ? parsed.reviews : SEED_REVIEWS,
        helpfulVotes: Array.isArray(parsed.helpfulVotes) ? parsed.helpfulVotes : [],
      };
    } catch {
      return { ...defaultState, wishlist: [] };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        currency: state.currency,
        cart: state.cart,
        wishlist: state.wishlist,
        promoCode: state.promoCode,
        reviews: state.reviews,
        helpfulVotes: state.helpfulVotes,
      }));
    } catch {
      /* ignore storage errors in private mode */
    }
  }

  const state = loadState();
  let activeDetailId = null;
  let activeDetailFormat = 'print';
  let activeDetailQty = 1;
  let reviewStarRating = 5;

  /* ---------- DOM References ---------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const dom = {
    announcementThreshold: $('#announcement-threshold'),
    copyPromoBtn: $('#copy-promo-btn'),
    currencyInr: $('#currency-inr'),
    currencyUsd: $('#currency-usd'),
    footerCurrencyNote: $('#footer-currency-note'),
    wishlistCount: $('#wishlist-count'),
    cartCount: $('#cart-count'),
    mobileMenuBtn: $('#mobile-menu-btn'),
    mobileNav: $('#mobile-nav'),

    searchInput: $('#catalog-search'),
    searchClearBtn: $('#search-clear-btn'),
    formatFilter: $('#format-filter'),
    sortSelect: $('#sort-select'),
    categoryPills: $('#category-pills'),
    resultCount: $('#result-count'),
    comicsGrid: $('#comics-grid'),

    lookbookTabs: $('#lookbook-tabs'),
    lookbookSpread: $('#lookbook-spread'),

    reviewSummary: $('#review-summary'),
    reviewFilterPills: $('#review-filter-pills'),
    reviewCount: $('#review-count'),
    reviewsGrid: $('#reviews-grid'),

    backdrop: $('#backdrop'),
    cartDrawer: $('#cart-drawer'),
    cartDrawerCount: $('#cart-drawer-count'),
    shippingMsg: $('#shipping-msg'),
    shippingBarFill: $('#shipping-bar-fill'),
    cartItemsContainer: $('#cart-items-container'),
    promoForm: $('#promo-form'),
    promoInput: $('#promo-input'),
    promoFeedback: $('#promo-feedback'),
    cartTotals: $('#cart-totals'),
    cartFooter: $('#cart-footer'),
    checkoutBtn: $('#checkout-btn'),

    wishlistDrawer: $('#wishlist-drawer'),
    wishDrawerCount: $('#wish-drawer-count'),
    wishlistItemsContainer: $('#wishlist-items-container'),
    clearWishlistBtn: $('#clear-wishlist-btn'),

    detailModal: $('#detail-modal'),
    detailModalContent: $('#detail-modal-content'),

    checkoutModal: $('#checkout-modal'),
    checkoutModalTitle: $('#checkout-modal-title'),
    checkoutModalSubtitle: $('#checkout-modal-subtitle'),
    checkoutModalContent: $('#checkout-modal-content'),

    reviewModal: $('#review-modal'),
    reviewForm: $('#review-form'),
    reviewComicSelect: $('#review-comic-select'),
    starPicker: $('#star-picker'),

    newsletterForm: $('#newsletter-form'),
    newsletterEmail: $('#newsletter-email'),
    newsletterMsg: $('#newsletter-msg'),

    toastContainer: $('#toast-container'),
  };

  /* ---------- Formatting & Helpers ---------- */
  function formatMoney(amount, currencyCode = state.currency) {
    const cfg = CURRENCIES[currencyCode];
    const formatted = Number(amount).toLocaleString(cfg.locale, {
      minimumFractionDigits: currencyCode === 'USD' ? 2 : 0,
      maximumFractionDigits: cfg.maxFrac,
    });
    return `${cfg.symbol}${formatted}`;
  }

  function getAltCurrency(code = state.currency) {
    return code === 'INR' ? 'USD' : 'INR';
  }

  function getComic(id) {
    return COMICS.find((c) => c.id === id);
  }

  function getComicFormat(comicId) {
    return state.selectedFormats[comicId] || state.defaultFormatView || 'print';
  }

  function getUnitPrice(comic, format, currency = state.currency) {
    return comic.prices[currency][format];
  }

  function getComicRatingStats(comicId) {
    const matching = state.reviews.filter((r) => r.comicId === comicId);
    if (!matching.length) return { avg: 4.9, count: 0 };
    const sum = matching.reduce((acc, r) => acc + r.rating, 0);
    return { avg: sum / matching.length, count: matching.length };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 240);
    }, 2600);
  }

  /* ---------- Overlays Controller ---------- */
  function closeAllOverlays() {
    [dom.cartDrawer, dom.wishlistDrawer, dom.detailModal, dom.checkoutModal, dom.reviewModal].forEach((el) => {
      el.classList.remove('open');
      el.setAttribute('aria-hidden', 'true');
    });
    dom.backdrop.classList.remove('open');
    dom.backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function openOverlay(el) {
    closeAllOverlays();
    dom.backdrop.classList.add('open');
    dom.backdrop.setAttribute('aria-hidden', 'false');
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  /* ---------- Currency Switching ---------- */
  function updateCurrencyUI() {
    const isINR = state.currency === 'INR';
    dom.currencyInr.classList.toggle('active', isINR);
    dom.currencyInr.setAttribute('aria-pressed', String(isINR));
    dom.currencyUsd.classList.toggle('active', !isINR);
    dom.currencyUsd.setAttribute('aria-pressed', String(!isINR));

    const cfg = CURRENCIES[state.currency];
    dom.announcementThreshold.textContent = formatMoney(cfg.freeShipThreshold, state.currency);
    dom.footerCurrencyNote.textContent = `Displaying prices in ${cfg.code} (${cfg.symbol})`;
  }

  function setCurrency(nextCurrency) {
    if (nextCurrency === state.currency || !CURRENCIES[nextCurrency]) return;
    state.currency = nextCurrency;
    saveState();
    updateCurrencyUI();
    renderCatalog();
    renderCart();
    renderWishlist();
    if (dom.detailModal.classList.contains('open') && activeDetailId) {
      renderDetailModal(activeDetailId);
    }
    showToast(`Prices switched to ${nextCurrency} (${CURRENCIES[nextCurrency].symbol})`);
  }

  /* ---------- Category Pills & Catalog Rendering ---------- */
  function renderCategoryPills() {
    dom.categoryPills.innerHTML = FIELDS.map((field) => {
      const count = field.id === 'all'
        ? COMICS.length
        : COMICS.filter((c) => c.field === field.id).length;
      const active = state.activeField === field.id ? 'active' : '';
      return `
        <button type="button" class="filter-pill ${active}" data-field="${field.id}" aria-pressed="${state.activeField === field.id}">
          ${escapeHtml(field.label)}
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function getFilteredComics() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = COMICS.filter((comic) => {
      const matchesField = state.activeField === 'all' || comic.field === state.activeField;
      if (!matchesField) return false;
      if (!q) return true;
      const haystack = [
        comic.title,
        comic.creator,
        comic.fieldLabel,
        comic.summary,
        comic.tag,
        ...comic.keywords,
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });

    const sortKey = state.sortBy;
    list = [...list].sort((a, b) => {
      if (sortKey === 'price-asc') {
        return getUnitPrice(a, getComicFormat(a.id)) - getUnitPrice(b, getComicFormat(b.id));
      }
      if (sortKey === 'price-desc') {
        return getUnitPrice(b, getComicFormat(b.id)) - getUnitPrice(a, getComicFormat(a.id));
      }
      if (sortKey === 'rating') {
        return getComicRatingStats(b.id).avg - getComicRatingStats(a.id).avg;
      }
      if (sortKey === 'newest') {
        return b.releaseOrder - a.releaseOrder;
      }
      return 0;
    });

    return list;
  }

  function renderCatalog() {
    renderCategoryPills();
    const list = getFilteredComics();
    dom.resultCount.textContent = `${list.length} ${list.length === 1 ? 'comic' : 'comics'} shown`;

    if (!list.length) {
      dom.comicsGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching comics on this shelf</h3>
          <p>Try clearing your search term or switching back to all fields.</p>
          <button type="button" class="btn btn-yellow" id="reset-filters-btn">Show All 6 Comics</button>
        </div>
      `;
      $('#reset-filters-btn')?.addEventListener('click', () => {
        state.activeField = 'all';
        state.searchQuery = '';
        dom.searchInput.value = '';
        dom.searchClearBtn.classList.remove('visible');
        renderCatalog();
      });
      return;
    }

    const altCurrency = getAltCurrency();

    dom.comicsGrid.innerHTML = list.map((comic) => {
      const fmt = getComicFormat(comic.id);
      const price = getUnitPrice(comic, fmt, state.currency);
      const altPrice = getUnitPrice(comic, fmt, altCurrency);
      const isWished = state.wishlist.includes(comic.id);
      const ratingStats = getComicRatingStats(comic.id);

      return `
        <article class="comic-card" data-comic-id="${comic.id}">
          <div class="comic-cover-wrap" data-open-detail="${comic.id}">
            <img src="${comic.cover}" alt="${escapeHtml(comic.alt)}" decoding="async" />
            <div class="cover-top-badges">
              <span class="field-badge" data-field="${comic.field}">${escapeHtml(comic.fieldLabel)}</span>
              <button
                type="button"
                class="wish-btn ${isWished ? 'active' : ''}"
                data-toggle-wish="${comic.id}"
                aria-label="${isWished ? 'Remove from saved' : 'Save to wishlist'}: ${escapeHtml(comic.title)}"
                aria-pressed="${isWished}"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
              </button>
            </div>
            <span class="comic-tag-strip">${escapeHtml(comic.tag)}</span>
            <button type="button" class="cover-peek-btn" data-open-detail="${comic.id}">Peek Inside</button>
          </div>

          <div class="comic-body">
            <div class="comic-meta-line">
              <span class="comic-issue">${escapeHtml(comic.issue)} · ${comic.pages} pp</span>
              <span class="comic-rating" title="Reader rating">
                <span class="star-icon" aria-hidden="true">★</span>
                ${ratingStats.avg.toFixed(1)}
              </span>
            </div>

            <h3 class="comic-title" data-open-detail="${comic.id}">${escapeHtml(comic.title)}</h3>
            <p class="comic-creator">by ${escapeHtml(comic.creator)}</p>
            <p class="comic-desc">${escapeHtml(comic.summary)}</p>

            <div class="format-pills" role="group" aria-label="Choose edition for ${escapeHtml(comic.title)}">
              ${['digital', 'print', 'collector'].map((fKey) => `
                <button
                  type="button"
                  class="format-pill ${fmt === fKey ? 'active' : ''}"
                  data-select-format="${fKey}"
                  data-comic="${comic.id}"
                  aria-pressed="${fmt === fKey}"
                >${FORMAT_META[fKey].label}</button>
              `).join('')}
            </div>

            <div class="comic-footer">
              <div class="price-block">
                <span class="price-current">${formatMoney(price, state.currency)}</span>
                <span class="price-alt">≈ ${formatMoney(altPrice, altCurrency)} ${altCurrency}</span>
              </div>
              <button
                type="button"
                class="btn btn-sm add-btn"
                id="add-btn-${comic.id}"
                data-add-cart="${comic.id}"
              >Add to Bag</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ---------- Editorial Lookbook ---------- */
  function renderLookbook() {
    dom.lookbookTabs.innerHTML = LOOKBOOK_SPREADS.map((spread, idx) => `
      <button
        type="button"
        class="lookbook-tab ${idx === state.lookbookIndex ? 'active' : ''}"
        role="tab"
        aria-selected="${idx === state.lookbookIndex}"
        data-lookbook-idx="${idx}"
      >${escapeHtml(spread.tabLabel)}</button>
    `).join('');

    const spread = LOOKBOOK_SPREADS[state.lookbookIndex];
    const comic = getComic(spread.comicId);

    dom.lookbookSpread.innerHTML = `
      <div class="lookbook-art-pane">
        <div class="lookbook-panel panel-main">
          <img src="${comic.cover}" alt="${escapeHtml(comic.alt)}" />
          <span class="panel-caption">${escapeHtml(spread.captions[0])}</span>
        </div>
        <div class="lookbook-panel crop-top">
          <img src="${comic.cover}" alt="Close-up upper artwork detail of ${escapeHtml(comic.title)}" />
          <span class="panel-caption">${escapeHtml(spread.captions[1])}</span>
        </div>
        <div class="lookbook-panel crop-bottom">
          <img src="${comic.cover}" alt="Close-up lower artwork detail of ${escapeHtml(comic.title)}" />
          <span class="panel-caption">${escapeHtml(spread.captions[2])}</span>
        </div>
      </div>

      <div class="lookbook-story-pane">
        <div>
          <span class="lookbook-issue-tag">${escapeHtml(spread.issueTag)}</span>
          <h3 class="lookbook-headline">${escapeHtml(spread.headline)}</h3>
          <blockquote class="lookbook-quote">${escapeHtml(spread.quote)}</blockquote>
          <p class="lookbook-body">${escapeHtml(spread.body)}</p>
        </div>

        <div class="lookbook-palette-row">
          <div class="palette-swatches" aria-label="Issue color ink swatches">
            <span class="swatch-label">Ink Script</span>
            ${comic.palette.map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`).join('')}
          </div>
          <span class="lookbook-specs">${escapeHtml(spread.specs)}</span>
        </div>

        <div class="lookbook-cta-row">
          <button type="button" class="btn btn-primary" data-open-detail="${comic.id}">Inspect ${escapeHtml(comic.title)}</button>
          <button type="button" class="btn btn-surface" data-quick-add="${comic.id}">Add Print · ${formatMoney(getUnitPrice(comic, 'print'))}</button>
        </div>
      </div>
    `;
  }

  /* ---------- Reviews ---------- */
  function renderReviews() {
    const all = state.reviews;
    const total = all.length;
    const avg = total ? all.reduce((s, r) => s + r.rating, 0) / total : 0;

    const counts = [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: all.filter((r) => r.rating === stars).length,
    }));

    dom.reviewSummary.innerHTML = `
      <div class="summary-score">
        <strong>${avg.toFixed(1)}</strong>
        <span>/ 5.0</span>
      </div>
      <div class="summary-stars" aria-hidden="true">${'★'.repeat(Math.round(avg))}${'☆'.repeat(5 - Math.round(avg))}</div>
      <p class="summary-meta">Based on ${total} verified reader reviews</p>
      <div class="rating-bars">
        ${counts.map(({ stars, count }) => {
          const pct = total ? Math.round((count / total) * 100) : 0;
          return `
            <div class="bar-row">
              <span>${stars}★</span>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
              <span>${count}</span>
            </div>
          `;
        }).join('')}
      </div>
      <button type="button" class="btn btn-ink btn-block btn-sm" id="summary-write-review-btn">Share Your Take</button>
    `;

    $('#summary-write-review-btn')?.addEventListener('click', openReviewModal);

    $$('#review-filter-pills .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.reviewFilter === state.reviewFilter);
    });

    const filtered = state.reviewFilter === 'all'
      ? all
      : all.filter((r) => r.rating === Number(state.reviewFilter));

    dom.reviewCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'review' : 'reviews'}`;

    if (!filtered.length) {
      dom.reviewsGrid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h3>No reviews match this rating yet</h3>
          <p>Switch back to All Reviews or add the first one.</p>
        </div>
      `;
      return;
    }

    dom.reviewsGrid.innerHTML = filtered.map((rev) => {
      const voted = state.helpfulVotes.includes(rev.id);
      return `
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="${rev.rating} out of 5 stars">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</span>
            ${rev.verified ? '<span class="verified-tag">Verified Reader</span>' : ''}
          </div>
          <h3 class="review-headline">${escapeHtml(rev.headline)}</h3>
          <p class="review-text">${escapeHtml(rev.text)}</p>
          <div class="review-footer">
            <div class="reviewer-info">
              <strong>${escapeHtml(rev.name)} · ${escapeHtml(rev.city || 'Reader')}</strong>
              <span>${escapeHtml(rev.comicTitle)} · ${escapeHtml(rev.date)}</span>
            </div>
            <button type="button" class="helpful-btn ${voted ? 'voted' : ''}" data-helpful="${rev.id}" aria-pressed="${voted}">
              👍 ${rev.helpful}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function populateReviewSelect() {
    dom.reviewComicSelect.innerHTML = COMICS.map((c) => (
      `<option value="${c.id}">${escapeHtml(c.title)} (${escapeHtml(c.issue)})</option>`
    )).join('');
  }

  function openReviewModal() {
    populateReviewSelect();
    reviewStarRating = 5;
    updateStarPicker();
    dom.reviewForm.reset();
    openOverlay(dom.reviewModal);
  }

  function updateStarPicker() {
    $$('#star-picker .star-pick-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.star) <= reviewStarRating);
    });
  }

  /* ---------- Wishlist Logic & Drawer ---------- */
  function toggleWishlist(comicId) {
    const comic = getComic(comicId);
    if (!comic) return;
    const idx = state.wishlist.indexOf(comicId);
    if (idx === -1) {
      state.wishlist.push(comicId);
      showToast(`Saved "${comic.title}" to your list`);
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Removed "${comic.title}" from saved`);
    }
    saveState();
    updateBadges();
    renderCatalog();
    renderWishlist();
    if (dom.detailModal.classList.contains('open') && activeDetailId === comicId) {
      renderDetailModal(comicId);
    }
  }

  function renderWishlist() {
    const count = state.wishlist.length;
    dom.wishDrawerCount.textContent = `(${count})`;
    dom.clearWishlistBtn.style.display = count ? 'inline-flex' : 'none';

    if (!count) {
      dom.wishlistItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>Your saved list is empty</h3>
          <p>Tap the heart on any comic cover to bookmark it for later reading.</p>
          <button type="button" class="btn btn-yellow btn-sm" id="wish-browse-btn">Browse Comics</button>
        </div>
      `;
      $('#wish-browse-btn')?.addEventListener('click', () => {
        closeAllOverlays();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }

    dom.wishlistItemsContainer.innerHTML = state.wishlist.map((id) => {
      const comic = getComic(id);
      if (!comic) return '';
      const fmt = getComicFormat(id);
      const price = getUnitPrice(comic, fmt);
      return `
        <div class="cart-item">
          <img src="${comic.cover}" alt="${escapeHtml(comic.alt)}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <span class="cart-item-title">${escapeHtml(comic.title)}</span>
              <button type="button" class="remove-link" data-remove-wish="${comic.id}">Remove</button>
            </div>
            <span class="cart-item-format">${escapeHtml(comic.fieldLabel)} · ${FORMAT_META[fmt].label}</span>
            <div class="cart-item-bottom">
              <span class="cart-item-price">${formatMoney(price)}</span>
              <button type="button" class="btn btn-primary btn-sm" data-move-wish-cart="${comic.id}">Move to Bag</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ---------- Cart Logic & Drawer ---------- */
  function addToCart(comicId, format = getComicFormat(comicId), qty = 1, openBag = false) {
    const comic = getComic(comicId);
    if (!comic) return;
    const existing = state.cart.find((item) => item.comicId === comicId && item.format === format);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ comicId, format, qty });
    }
    saveState();
    updateBadges();
    renderCart();

    const btn = $(`#add-btn-${comicId}`);
    if (btn) {
      btn.classList.add('added');
      btn.textContent = 'Added!';
      setTimeout(() => {
        btn.classList.remove('added');
        btn.textContent = 'Add to Bag';
      }, 950);
    }

    showToast(`Added ${comic.title} (${FORMAT_META[format].label}) to bag`);
    if (openBag) openOverlay(dom.cartDrawer);
  }

  function updateCartQty(comicId, format, delta) {
    const idx = state.cart.findIndex((i) => i.comicId === comicId && i.format === format);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveState();
    updateBadges();
    renderCart();
  }

  function removeFromCart(comicId, format) {
    state.cart = state.cart.filter((i) => !(i.comicId === comicId && i.format === format));
    saveState();
    updateBadges();
    renderCart();
  }

  function computeCartTotals() {
    const cfg = CURRENCIES[state.currency];
    const subtotal = state.cart.reduce((sum, item) => {
      const comic = getComic(item.comicId);
      if (!comic) return sum;
      return sum + getUnitPrice(comic, item.format, state.currency) * item.qty;
    }, 0);

    const hasPhysical = state.cart.some((item) => FORMAT_META[item.format].isPhysical);
    const discountPct = state.promoCode && PROMO_CODES[state.promoCode]
      ? PROMO_CODES[state.promoCode].discountPct
      : 0;
    const discount = state.currency === 'USD'
      ? Number(((subtotal * discountPct) / 100).toFixed(2))
      : Math.round((subtotal * discountPct) / 100);

    const afterDiscount = Math.max(0, subtotal - discount);
    const freeShippingUnlocked = !hasPhysical || afterDiscount >= cfg.freeShipThreshold;
    const shipping = state.cart.length === 0 || freeShippingUnlocked ? 0 : cfg.flatShipping;
    const total = state.currency === 'USD'
      ? Number((afterDiscount + shipping).toFixed(2))
      : Math.round(afterDiscount + shipping);

    const remainingForFreeShip = hasPhysical
      ? Math.max(0, cfg.freeShipThreshold - afterDiscount)
      : 0;

    return {
      subtotal,
      discount,
      discountPct,
      shipping,
      total,
      hasPhysical,
      freeShippingUnlocked,
      remainingForFreeShip,
      threshold: cfg.freeShipThreshold,
    };
  }

  function renderCart() {
    const totalItems = state.cart.reduce((s, i) => s + i.qty, 0);
    dom.cartDrawerCount.textContent = `(${totalItems})`;

    const totals = computeCartTotals();

    if (!state.cart.length) {
      dom.shippingMsg.textContent = `Free shipping on print orders over ${formatMoney(totals.threshold)}.`;
      dom.shippingBarFill.style.width = '0%';
      dom.cartItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>Your bag is feeling light</h3>
          <p>Grab a sci-fi courier thriller, a cozy rooftop read, or a visual physics guide.</p>
          <button type="button" class="btn btn-primary btn-sm" id="cart-explore-btn">Explore the Shelf</button>
        </div>
      `;
      $('#cart-explore-btn')?.addEventListener('click', () => {
        closeAllOverlays();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
      dom.cartFooter.style.display = 'none';
      return;
    }

    dom.cartFooter.style.display = 'flex';

    // Shipping meter
    if (!totals.hasPhysical) {
      dom.shippingMsg.textContent = 'Digital-only haul — instant free delivery!';
      dom.shippingBarFill.style.width = '100%';
    } else if (totals.freeShippingUnlocked) {
      dom.shippingMsg.textContent = 'Awesome! You unlocked FREE print shipping.';
      dom.shippingBarFill.style.width = '100%';
    } else {
      const pct = Math.min(100, Math.round(((totals.threshold - totals.remainingForFreeShip) / totals.threshold) * 100));
      dom.shippingMsg.innerHTML = `Add <strong>${formatMoney(totals.remainingForFreeShip)}</strong> more for free print shipping.`;
      dom.shippingBarFill.style.width = `${pct}%`;
    }

    dom.cartItemsContainer.innerHTML = state.cart.map((item) => {
      const comic = getComic(item.comicId);
      if (!comic) return '';
      const linePrice = getUnitPrice(comic, item.format) * item.qty;
      return `
        <div class="cart-item">
          <img src="${comic.cover}" alt="${escapeHtml(comic.alt)}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <span class="cart-item-title">${escapeHtml(comic.title)}</span>
              <button type="button" class="remove-link" data-remove-cart="${comic.id}" data-format="${item.format}">Remove</button>
            </div>
            <span class="cart-item-format">${FORMAT_META[item.format].label} Edition</span>
            <div class="cart-item-bottom">
              <div class="qty-stepper" aria-label="Quantity for ${escapeHtml(comic.title)}">
                <button type="button" data-qty-dec="${comic.id}" data-format="${item.format}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-inc="${comic.id}" data-format="${item.format}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-item-price">${formatMoney(linePrice)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (state.promoCode) {
      dom.promoInput.value = state.promoCode;
      dom.promoFeedback.textContent = `✓ ${state.promoCode} applied (${PROMO_CODES[state.promoCode].label})`;
      dom.promoFeedback.className = 'promo-feedback ok';
    } else {
      dom.promoFeedback.textContent = '';
      dom.promoFeedback.className = 'promo-feedback';
    }

    dom.cartTotals.innerHTML = `
      <div class="totals-row">
        <span>Subtotal (${totalItems} ${totalItems === 1 ? 'item' : 'items'})</span>
        <span>${formatMoney(totals.subtotal)}</span>
      </div>
      ${totals.discount > 0 ? `
        <div class="totals-row discount">
          <span>Promo (${state.promoCode} · ${totals.discountPct}% off)</span>
          <span>−${formatMoney(totals.discount)}</span>
        </div>
      ` : ''}
      <div class="totals-row">
        <span>Shipping</span>
        <span>${totals.shipping === 0 ? 'FREE' : formatMoney(totals.shipping)}</span>
      </div>
      <div class="totals-row grand">
        <span>Total (${state.currency})</span>
        <span>${formatMoney(totals.total)}</span>
      </div>
    `;
  }

  function updateBadges() {
    const cartTotal = state.cart.reduce((s, i) => s + i.qty, 0);
    dom.cartCount.textContent = String(cartTotal);
    dom.cartCount.classList.toggle('is-empty', cartTotal === 0);

    const wishTotal = state.wishlist.length;
    dom.wishlistCount.textContent = String(wishTotal);
    dom.wishlistCount.classList.toggle('is-empty', wishTotal === 0);
  }

  /* ---------- Issue Detail Modal ---------- */
  function openDetailModal(comicId) {
    activeDetailId = comicId;
    activeDetailFormat = getComicFormat(comicId);
    activeDetailQty = 1;
    renderDetailModal(comicId);
    openOverlay(dom.detailModal);
  }

  function renderDetailModal(comicId) {
    const comic = getComic(comicId);
    if (!comic) return;
    const altCurrency = getAltCurrency();
    const isWished = state.wishlist.includes(comic.id);
    const unitPrice = getUnitPrice(comic, activeDetailFormat, state.currency);
    const altPrice = getUnitPrice(comic, activeDetailFormat, altCurrency);
    const stats = getComicRatingStats(comic.id);

    dom.detailModalContent.innerHTML = `
      <div class="detail-grid">
        <div class="detail-cover-col">
          <div class="detail-cover-frame">
            <img src="${comic.cover}" alt="${escapeHtml(comic.alt)}" />
          </div>
          <div class="detail-peek-strip" aria-label="Artwork close-up crops">
            <div class="peek-thumb p1"><img src="${comic.cover}" alt="Upper panel detail" /></div>
            <div class="peek-thumb p2"><img src="${comic.cover}" alt="Mid panel detail" /></div>
            <div class="peek-thumb p3"><img src="${comic.cover}" alt="Lower panel detail" /></div>
          </div>
        </div>

        <div class="detail-info-col">
          <div>
            <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.5rem;">
              <span class="field-badge" data-field="${comic.field}">${escapeHtml(comic.fieldLabel)}</span>
              <span class="comic-issue">${escapeHtml(comic.issue)}</span>
              <span class="comic-rating"><span class="star-icon">★</span> ${stats.avg.toFixed(1)}</span>
            </div>
            <h2 class="detail-title" id="detail-title">${escapeHtml(comic.title)}</h2>
            <p class="comic-creator" style="margin-bottom:0;">by ${escapeHtml(comic.creator)}</p>
          </div>

          <p style="font-size:0.95rem;color:var(--ink-soft);line-height:1.6;">${escapeHtml(comic.fullStory)}</p>

          <div class="detail-specs-grid">
            <div class="spec-cell"><span>Pages</span><strong>${comic.pages} full-color pages</strong></div>
            <div class="spec-cell"><span>Release</span><strong>${comic.year}</strong></div>
            <div class="spec-cell"><span>Trim Size</span><strong>${escapeHtml(comic.trim)}</strong></div>
            <div class="spec-cell"><span>Language</span><strong>${escapeHtml(comic.language)}</strong></div>
          </div>

          <div>
            <div style="font-family:var(--font-mono);font-size:0.74rem;font-weight:700;text-transform:uppercase;margin-bottom:0.45rem;">Choose Edition</div>
            <div class="format-cards">
              ${['digital', 'print', 'collector'].map((fKey) => `
                <button
                  type="button"
                  class="format-card-opt ${activeDetailFormat === fKey ? 'active' : ''}"
                  data-detail-format="${fKey}"
                >
                  <strong>${FORMAT_META[fKey].label}</strong>
                  <span>${formatMoney(getUnitPrice(comic, fKey))}</span>
                </button>
              `).join('')}
            </div>
            <p style="font-size:0.78rem;color:var(--ink-muted);margin-top:0.4rem;">${escapeHtml(FORMAT_META[activeDetailFormat].note)}</p>
          </div>

          <div class="detail-actions">
            <div class="price-block" style="margin-right:auto;">
              <span class="price-current" style="font-size:1.55rem;">${formatMoney(unitPrice * activeDetailQty)}</span>
              <span class="price-alt">≈ ${formatMoney(altPrice * activeDetailQty, altCurrency)} ${altCurrency}</span>
            </div>

            <div class="qty-stepper" aria-label="Select quantity">
              <button type="button" id="detail-qty-dec" aria-label="Decrease quantity">−</button>
              <span id="detail-qty-val">${activeDetailQty}</span>
              <button type="button" id="detail-qty-inc" aria-label="Increase quantity">+</button>
            </div>

            <button type="button" class="btn btn-primary" id="detail-add-cart-btn">Add to Bag</button>

            <button type="button" class="btn btn-surface btn-sm" id="detail-wish-btn" aria-pressed="${isWished}">
              ${isWished ? '♥ Saved' : '♡ Save'}
            </button>
          </div>
        </div>
      </div>
    `;

    $$('#detail-modal-content [data-detail-format]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDetailFormat = btn.dataset.detailFormat;
        state.selectedFormats[comic.id] = activeDetailFormat;
        renderDetailModal(comic.id);
        renderCatalog();
      });
    });

    $('#detail-qty-dec')?.addEventListener('click', () => {
      if (activeDetailQty > 1) {
        activeDetailQty -= 1;
        renderDetailModal(comic.id);
      }
    });

    $('#detail-qty-inc')?.addEventListener('click', () => {
      activeDetailQty += 1;
      renderDetailModal(comic.id);
    });

    $('#detail-add-cart-btn')?.addEventListener('click', () => {
      addToCart(comic.id, activeDetailFormat, activeDetailQty, true);
    });

    $('#detail-wish-btn')?.addEventListener('click', () => {
      toggleWishlist(comic.id);
    });
  }

  /* ---------- Demo Checkout Modal ---------- */
  function openCheckoutModal() {
    if (!state.cart.length) {
      showToast('Add a comic to your bag first!');
      return;
    }

    const totals = computeCartTotals();
    dom.checkoutModalTitle.textContent = 'Demo Checkout';
    dom.checkoutModalSubtitle.textContent = `Order total: ${formatMoney(totals.total)} (${state.currency})`;

    dom.checkoutModalContent.innerHTML = `
      <div class="demo-notice">
        Demo storefront — no payment is collected and no real order is placed.
      </div>

      <form id="demo-checkout-form" style="display:flex;flex-direction:column;gap:0.9rem;">
        <div class="form-grid-2">
          <div class="field-group">
            <label for="chk-name">Full Name</label>
            <input type="text" id="chk-name" placeholder="Aarav Sharma" required />
          </div>
          <div class="field-group">
            <label for="chk-email">Email Address</label>
            <input type="email" id="chk-email" placeholder="aarav@example.com" required />
          </div>
        </div>

        ${totals.hasPhysical ? `
          <div class="field-group">
            <label for="chk-address">Shipping Address</label>
            <input type="text" id="chk-address" placeholder="42 Indiranagar 100ft Rd" required />
          </div>
          <div class="form-grid-2">
            <div class="field-group">
              <label for="chk-city">City / State</label>
              <input type="text" id="chk-city" placeholder="Bengaluru, KA" required />
            </div>
            <div class="field-group">
              <label for="chk-country">Country</label>
              <select id="chk-country">
                <option ${state.currency === 'INR' ? 'selected' : ''}>India</option>
                <option ${state.currency === 'USD' ? 'selected' : ''}>United States</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>Singapore</option>
                <option>Other</option>
              </select>
            </div>
          </div>
        ` : `
          <p style="font-size:0.88rem;color:var(--ink-muted);">All items in your bag are <strong>Digital Editions</strong>—download links will appear on your instant demo receipt.</p>
        `}

        <div class="receipt-box">
          <div class="totals-row"><span>Subtotal</span><span>${formatMoney(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="totals-row discount"><span>Discount (${state.promoCode})</span><span>−${formatMoney(totals.discount)}</span></div>` : ''}
          <div class="totals-row"><span>Shipping</span><span>${totals.shipping === 0 ? 'FREE' : formatMoney(totals.shipping)}</span></div>
          <div class="totals-row grand"><span>Total Due</span><span>${formatMoney(totals.total)}</span></div>
        </div>

        <button type="submit" class="btn btn-primary btn-block" id="place-demo-order-btn">
          Place Demo Order · ${formatMoney(totals.total)}
        </button>
      </form>
    `;

    openOverlay(dom.checkoutModal);

    $('#demo-checkout-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const customerName = $('#chk-name').value.trim();
      const customerEmail = $('#chk-email').value.trim();
      const orderNum = `YAP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const itemsSnapshot = [...state.cart];

      // Clear cart after simulated order
      state.cart = [];
      state.promoCode = null;
      saveState();
      updateBadges();
      renderCart();

      dom.checkoutModalTitle.textContent = 'Order Confirmed!';
      dom.checkoutModalSubtitle.textContent = `Demo receipt ${orderNum}`;

      dom.checkoutModalContent.innerHTML = `
        <div class="receipt-box">
          <span class="receipt-stamp">PAID (DEMO) · ${orderNum}</span>
          <h3 style="font-family:var(--font-display);font-size:1.35rem;">Thanks for reading with YAPTOON, ${escapeHtml(customerName)}!</h3>
          <p style="font-size:0.9rem;color:var(--ink-soft);">A simulated confirmation would be sent to <strong>${escapeHtml(customerEmail)}</strong>. Here is what you picked up:</p>
          <ul style="list-style:none;display:flex;flex-direction:column;gap:0.4rem;font-size:0.88rem;padding:0.5rem 0;border-top:1.5px dashed rgba(20,17,24,0.2);border-bottom:1.5px dashed rgba(20,17,24,0.2);">
            ${itemsSnapshot.map((item) => {
              const comic = getComic(item.comicId);
              return comic ? `<li style="display:flex;justify-content:space-between;"><span>${item.qty}× ${escapeHtml(comic.title)} (${FORMAT_META[item.format].label})</span><strong>${formatMoney(getUnitPrice(comic, item.format) * item.qty)}</strong></li>` : '';
            }).join('')}
          </ul>
          <div class="totals-row grand" style="border-top:none;padding-top:0;margin-top:0;">
            <span>Total (${state.currency})</span>
            <span>${formatMoney(totals.total)}</span>
          </div>
        </div>
        <button type="button" class="btn btn-yellow btn-block" id="continue-shopping-btn">Back to YAPTOON Shelf</button>
      `;

      $('#continue-shopping-btn')?.addEventListener('click', closeAllOverlays);
      showToast(`Demo order ${orderNum} confirmed!`);
    });
  }

  /* ---------- Event Delegation & Listeners ---------- */
  function bindEvents() {
    // Currency switches
    dom.currencyInr.addEventListener('click', () => setCurrency('INR'));
    dom.currencyUsd.addEventListener('click', () => setCurrency('USD'));

    // Promo ribbon shortcut
    dom.copyPromoBtn.addEventListener('click', () => {
      state.promoCode = 'YAP10';
      saveState();
      renderCart();
      showToast('Promo code YAP10 applied (10% off)!');
    });

    // Mobile menu
    dom.mobileMenuBtn.addEventListener('click', () => {
      const open = dom.mobileNav.classList.toggle('open');
      dom.mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('#mobile-nav a').forEach((link) => {
      link.addEventListener('click', () => {
        dom.mobileNav.classList.remove('open');
        dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Header drawers
    $('#open-cart-btn').addEventListener('click', () => openOverlay(dom.cartDrawer));
    $('#close-cart-btn').addEventListener('click', closeAllOverlays);
    $('#open-wishlist-btn').addEventListener('click', () => openOverlay(dom.wishlistDrawer));
    $('#footer-wish-link').addEventListener('click', () => openOverlay(dom.wishlistDrawer));
    $('#close-wishlist-btn').addEventListener('click', closeAllOverlays);
    $('#close-detail-btn').addEventListener('click', closeAllOverlays);
    $('#close-checkout-btn').addEventListener('click', closeAllOverlays);
    $('#close-review-btn').addEventListener('click', closeAllOverlays);
    dom.backdrop.addEventListener('click', closeAllOverlays);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    // Search
    dom.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      dom.searchClearBtn.classList.toggle('visible', Boolean(state.searchQuery.trim()));
      renderCatalog();
    });

    dom.searchClearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.searchInput.value = '';
      dom.searchClearBtn.classList.remove('visible');
      dom.searchInput.focus();
      renderCatalog();
    });

    // Format view & Sort selects
    dom.formatFilter.addEventListener('change', (e) => {
      const val = e.target.value;
      state.defaultFormatView = val === 'all' ? 'print' : val;
      state.selectedFormats = {};
      renderCatalog();
    });

    dom.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    // Category pills delegation
    dom.categoryPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-field]');
      if (!btn) return;
      state.activeField = btn.dataset.field;
      renderCatalog();
    });

    // Field jump cards (from Browse by Field & Footer)
    document.addEventListener('click', (e) => {
      const jump = e.target.closest('[data-field-jump]');
      if (jump) {
        state.activeField = jump.dataset.fieldJump;
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const detailTrigger = e.target.closest('[data-open-detail]');
      if (detailTrigger && !e.target.closest('[data-toggle-wish]')) {
        openDetailModal(detailTrigger.dataset.openDetail);
        return;
      }

      const wishBtn = e.target.closest('[data-toggle-wish]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      const fmtBtn = e.target.closest('[data-select-format]');
      if (fmtBtn) {
        state.selectedFormats[fmtBtn.dataset.comic] = fmtBtn.dataset.selectFormat;
        renderCatalog();
        return;
      }

      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart);
        return;
      }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        addToCart(quickAdd.dataset.quickAdd, 'print', 1, true);
        return;
      }

      const tab = e.target.closest('[data-lookbook-idx]');
      if (tab) {
        state.lookbookIndex = Number(tab.dataset.lookbookIdx);
        renderLookbook();
        return;
      }

      const revFilter = e.target.closest('[data-review-filter]');
      if (revFilter) {
        state.reviewFilter = revFilter.dataset.reviewFilter;
        renderReviews();
        return;
      }

      const helpful = e.target.closest('[data-helpful]');
      if (helpful) {
        const revId = helpful.dataset.helpful;
        const review = state.reviews.find((r) => r.id === revId);
        if (!review) return;
        const idx = state.helpfulVotes.indexOf(revId);
        if (idx === -1) {
          state.helpfulVotes.push(revId);
          review.helpful += 1;
        } else {
          state.helpfulVotes.splice(idx, 1);
          review.helpful = Math.max(0, review.helpful - 1);
        }
        saveState();
        renderReviews();
      }
    });

    // Cart Drawer interactions
    dom.cartItemsContainer.addEventListener('click', (e) => {
      const dec = e.target.closest('[data-qty-dec]');
      if (dec) { updateCartQty(dec.dataset.qtyDec, dec.dataset.format, -1); return; }
      const inc = e.target.closest('[data-qty-inc]');
      if (inc) { updateCartQty(inc.dataset.qtyInc, inc.dataset.format, 1); return; }
      const rem = e.target.closest('[data-remove-cart]');
      if (rem) { removeFromCart(rem.dataset.removeCart, rem.dataset.format); }
    });

    // Wishlist Drawer interactions
    dom.wishlistItemsContainer.addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-wish]');
      if (rem) { toggleWishlist(rem.dataset.removeWish); return; }
      const move = e.target.closest('[data-move-wish-cart]');
      if (move) {
        const id = move.dataset.moveWishCart;
        addToCart(id, getComicFormat(id), 1, false);
        state.wishlist = state.wishlist.filter((w) => w !== id);
        saveState();
        updateBadges();
        renderCatalog();
        renderWishlist();
      }
    });

    dom.clearWishlistBtn.addEventListener('click', () => {
      state.wishlist = [];
      saveState();
      updateBadges();
      renderCatalog();
      renderWishlist();
      showToast('Cleared your saved list');
    });

    // Promo code form
    dom.promoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = dom.promoInput.value.trim().toUpperCase();
      if (!code) {
        state.promoCode = null;
        saveState();
        renderCart();
        return;
      }
      if (PROMO_CODES[code]) {
        state.promoCode = code;
        saveState();
        renderCart();
        showToast(`Code ${code} applied — ${PROMO_CODES[code].discountPct}% off!`);
      } else {
        dom.promoFeedback.textContent = 'Invalid code. Try YAP10 or FIRSTYAP.';
        dom.promoFeedback.className = 'promo-feedback err';
      }
    });

    // Checkout trigger
    dom.checkoutBtn.addEventListener('click', openCheckoutModal);

    // Review modal
    $('#open-review-btn').addEventListener('click', openReviewModal);

    dom.starPicker.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-star]');
      if (!btn) return;
      reviewStarRating = Number(btn.dataset.star);
      updateStarPicker();
    });

    dom.reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const comicId = dom.reviewComicSelect.value;
      const comic = getComic(comicId);
      const name = $('#reviewer-name').value.trim();
      const city = $('#reviewer-city').value.trim() || 'YAPTOON Reader';
      const headline = $('#review-headline-input').value.trim();
      const text = $('#review-body-input').value.trim();

      const newReview = {
        id: `rev-${Date.now()}`,
        comicId,
        comicTitle: comic ? `${comic.title}` : 'YAPTOON Comic',
        rating: reviewStarRating,
        name,
        city,
        headline,
        text,
        date: 'Just now',
        helpful: 0,
        verified: true,
      };

      state.reviews.unshift(newReview);
      state.reviewFilter = 'all';
      saveState();
      renderReviews();
      renderCatalog();
      closeAllOverlays();
      showToast('Thanks! Your review is live on the wall.');
    });

    // Newsletter form
    dom.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = dom.newsletterEmail.value.trim();
      if (!email || !email.includes('@')) {
        dom.newsletterMsg.textContent = 'Please enter a valid email address.';
        return;
      }
      dom.newsletterMsg.textContent = `Welcome aboard, ${email}! Check your inbox for YAP10.`;
      dom.newsletterEmail.value = '';
      showToast('Subscribed to the YAPTOON Dispatch!');
    });
  }

  /* ---------- Initialize ---------- */
  function init() {
    updateCurrencyUI();
    updateBadges();
    renderCatalog();
    renderLookbook();
    renderReviews();
    renderCart();
    renderWishlist();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
