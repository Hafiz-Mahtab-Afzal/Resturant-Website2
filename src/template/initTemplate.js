/**
 * Port of the original template's `assets/js/main.js`.
 *
 * The original ran once on DOMContentLoaded. In the SPA the DOM is rebuilt on
 * every route change, so this is a re-runnable `initTemplate()` that returns a
 * disposer. Every slider config below is copied verbatim from the template so
 * the behaviour and layout stay identical.
 */

const noop = () => {};

/* global Swiper, Splide, SlimSelect, WOW, mixitup, flatpickr, noUiSlider */

export function initTemplate() {
  const disposers = [];
  const add = (fn) => disposers.push(fn);

  const onWindow = (type, handler, options) => {
    window.addEventListener(type, handler, options);
    add(() => window.removeEventListener(type, handler, options));
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /** Create a Swiper only when the element exists, and tear it down on dispose. */
  const swiper = (selector, options) => {
    const el = $(selector);
    if (!el) return null;
    if (el.swiper) el.swiper.destroy(true, true);
    const instance = new Swiper(selector, options);
    const list = Array.isArray(instance) ? instance : [instance];
    add(() => list.forEach((s) => s && !s.destroyed && s.destroy(true, false)));
    return Array.isArray(instance) ? instance[0] : instance;
  };

  const slimSelect = (config) => {
    const target = typeof config.select === 'string' ? $(config.select) : config.select;
    // SlimSelect hides the <select> and inserts its own .ss-main next to it,
    // which is also how we tell an already-wrapped select apart.
    if (!target || target.nextElementSibling?.classList.contains('ss-main')) return null;
    const instance = new SlimSelect(config);
    add(() => {
      try {
        instance.destroy();
      } catch {
        /* element already removed by React */
      }
    });
    return instance;
  };

  // ----------------------------------------------------------------- preloader
  const preloader = document.getElementById('preloader');
  if (preloader) preloader.style.display = 'none';
  document.body.style.position = 'static';

  // -------------------------------------------------- header nav (mobile menu)
  if ($('.ul-header-nav')) {
    const ulSidebar = $('.ul-sidebar');
    const ulSidebarOpener = $('.ul-header-sidebar-opener');
    const ulSidebarCloser = $('.ul-sidebar-closer');
    const ulMobileMenuContent = $('.to-go-to-sidebar-in-mobile');
    const ulHeaderNavMobileWrapper = $('.ul-sidebar-header-nav-wrapper');
    const ulHeaderNavOgWrapper = $('.ul-header-nav-wrapper');

    const updateMenuPosition = () => {
      if (!ulMobileMenuContent) return;
      if (window.innerWidth < 992 && ulHeaderNavMobileWrapper) {
        ulHeaderNavMobileWrapper.appendChild(ulMobileMenuContent);
      }
      if (window.innerWidth >= 992 && ulHeaderNavOgWrapper) {
        ulHeaderNavOgWrapper.appendChild(ulMobileMenuContent);
      }
    };

    updateMenuPosition();
    onWindow('resize', updateMenuPosition);

    if (ulSidebarOpener && ulSidebar) {
      const open = () => ulSidebar.classList.add('active');
      ulSidebarOpener.addEventListener('click', open);
      add(() => ulSidebarOpener.removeEventListener('click', open));
    }
    if (ulSidebarCloser && ulSidebar) {
      const close = () => ulSidebar.classList.remove('active');
      ulSidebarCloser.addEventListener('click', close);
      add(() => ulSidebarCloser.removeEventListener('click', close));
    }

    // menu dropdown/submenu in mobile
    const ulHeaderNavMobile = $('.ul-header-nav');
    if (ulHeaderNavMobile) {
      $$('.has-sub-menu', ulHeaderNavMobile).forEach((item) => {
        if (window.innerWidth < 992) {
          const toggle = () => item.classList.toggle('active');
          item.addEventListener('click', toggle);
          add(() => item.removeEventListener('click', toggle));
        }
      });
    }
  }

  // ------------------------------------------------------ header search modal
  const ulHeaderSearchOpener = $('.ul-header-search-opener');
  const ulHeaderSearchCloser = $('.ul-search-closer');
  if (ulHeaderSearchOpener) {
    const open = () => $('.ul-search-form-wrapper')?.classList.add('active');
    ulHeaderSearchOpener.addEventListener('click', open);
    add(() => ulHeaderSearchOpener.removeEventListener('click', open));
  }
  if (ulHeaderSearchCloser) {
    const close = () => $('.ul-search-form-wrapper')?.classList.remove('active');
    ulHeaderSearchCloser.addEventListener('click', close);
    add(() => ulHeaderSearchCloser.removeEventListener('click', close));
  }

  // ------------------------------------------------------------ sticky header
  const ulHeader = $('.to-be-sticky');
  if (ulHeader) {
    const onScroll = () => {
      if (window.scrollY > 80) ulHeader.classList.add('sticky');
      else ulHeader.classList.remove('sticky');
    };
    onScroll();
    onWindow('scroll', onScroll);
  }

  // ----------------------------------------------------------- search category
  slimSelect({
    select: '#ul-header-search-category',
    settings: { showSearch: false },
  });

  // -------------------------------------------------------- products filtering
  if ($('.ul-filter-products-wrapper')) {
    const mixer = mixitup('.ul-filter-products-wrapper');
    add(() => {
      try {
        mixer.destroy();
      } catch {
        /* container already unmounted */
      }
    });
  }

  // ---------------------------------------------------------- product sliders
  const productsSliderBreakpoints = {
    0: { slidesPerView: 1 },
    480: { slidesPerView: 2 },
    992: { slidesPerView: 3 },
    1200: { spaceBetween: 20 },
    1400: { spaceBetween: 22 },
    1600: { spaceBetween: 26 },
    1700: { spaceBetween: 30 },
  };

  swiper('.ul-products-slider-1', {
    slidesPerView: 3,
    loop: true,
    autoplay: true,
    spaceBetween: 15,
    navigation: {
      nextEl: '.ul-products-slider-1-nav .next',
      prevEl: '.ul-products-slider-1-nav .prev',
    },
    breakpoints: productsSliderBreakpoints,
  });

  swiper('.ul-products-slider-2', {
    slidesPerView: 3,
    loop: true,
    autoplay: true,
    spaceBetween: 15,
    navigation: {
      nextEl: '.ul-products-slider-2-nav .next',
      prevEl: '.ul-products-slider-2-nav .prev',
    },
    breakpoints: productsSliderBreakpoints,
  });

  // flash sale slider
  swiper('.ul-flash-sale-slider', {
    slidesPerView: 1,
    loop: true,
    autoplay: true,
    spaceBetween: 15,
    breakpoints: {
      480: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
      992: { slidesPerView: 4 },
      1200: { spaceBetween: 20, slidesPerView: 4 },
      1680: { spaceBetween: 26, slidesPerView: 4 },
      1700: { spaceBetween: 30, slidesPerView: 4 },
    },
  });

  // gallery slider
  swiper('.ul-gallery-slider', {
    slidesPerView: 2.2,
    loop: true,
    autoplay: true,
    centeredSlides: true,
    spaceBetween: 15,
    breakpoints: {
      480: { slidesPerView: 3.4 },
      576: { slidesPerView: 4 },
      768: { slidesPerView: 5 },
      992: { spaceBetween: 20, slidesPerView: 5.5 },
      1680: { spaceBetween: 26, slidesPerView: 5.5 },
      1700: { spaceBetween: 30, slidesPerView: 5.5 },
    },
  });

  // product page price filter
  const priceFilterSlider = document.getElementById('ul-products-price-filter-slider');
  if (priceFilterSlider && typeof noUiSlider !== 'undefined') {
    noUiSlider.create(priceFilterSlider, {
      start: [20, 80],
      connect: true,
      range: { min: 0, max: 100 },
    });
    add(() => priceFilterSlider.noUiSlider?.destroy());
  }

  // product details slider
  swiper('.ul-product-details-img-slider', {
    slidesPerView: 1,
    loop: true,
    autoplay: true,
    spaceBetween: 0,
    navigation: {
      nextEl: '#ul-product-details-img-slider-nav .next',
      prevEl: '#ul-product-details-img-slider-nav .prev',
    },
  });

  // checkout country select
  if ($('#ul-checkout-country')) {
    slimSelect({
      select: '#ul-checkout-country',
      settings: {
        showSearch: false,
        contentLocation: $('.ul-checkout-country-wrapper'),
      },
    });
  }

  // sidebar products slider
  swiper('.ul-sidebar-products-slider', {
    slidesPerView: 1,
    loop: true,
    autoplay: true,
    spaceBetween: 30,
    navigation: {
      nextEl: '.ul-sidebar-products-slider-nav .next',
      prevEl: '.ul-sidebar-products-slider-nav .prev',
    },
    breakpoints: { 1400: { slidesPerView: 2 } },
  });

  // -------------------------------------------------------- quantity stepper
  $$('.ul-product-quantity-wrapper').forEach((item) => {
    const quantityInput = $('.ul-product-quantity', item);
    const increase = $('.quantityIncreaseButton', item);
    const decrease = $('.quantityDecreaseButton', item);
    if (!quantityInput || !increase || !decrease) return;

    const up = () => {
      quantityInput.value = parseInt(quantityInput.value, 10) + 1;
    };
    const down = () => {
      if (quantityInput.value > 1) quantityInput.value = parseInt(quantityInput.value, 10) - 1;
    };
    increase.addEventListener('click', up);
    decrease.addEventListener('click', down);
    add(() => {
      increase.removeEventListener('click', up);
      decrease.removeEventListener('click', down);
    });
  });

  // ---------------------------------------------------------- parallax cover
  const parallaxImage = $('.ul-video-cover');
  if (parallaxImage) {
    const parallaxEffect = () => {
      const rect = parallaxImage.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const imageCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const offset = (imageCenter - viewportCenter) * -0.5;
      parallaxImage.style.transform = `translateY(${offset}px)`;
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          window.addEventListener('scroll', parallaxEffect);
          parallaxEffect();
        } else {
          window.removeEventListener('scroll', parallaxEffect);
        }
      });
    });
    observer.observe(parallaxImage);
    add(() => {
      observer.disconnect();
      window.removeEventListener('scroll', parallaxEffect);
    });
  }

  // ------------------------------------------------------- inner testimonials
  swiper('.ul-inner-testimonial-slider', {
    slidesPerView: 1,
    loop: true,
    autoplay: true,
    spaceBetween: 15,
    pagination: {
      el: '.ul-inner-testimonial-slider-pagination',
      type: 'progressbar',
    },
    navigation: {
      prevEl: '.ul-inner-testimonial-slider-prev',
      nextEl: '.ul-inner-testimonial-slider-next',
    },
    breakpoints: {
      576: { slidesPerView: 2 },
      992: { spaceBetween: 20, slidesPerView: 3 },
      1200: { spaceBetween: 20, slidesPerView: 3 },
      1680: { slidesPerView: 3, spaceBetween: 26 },
      1700: { slidesPerView: 3, spaceBetween: 30 },
    },
  });

  // --------------------------------------------------- wow.js (scroll reveal)
  if (typeof WOW !== 'undefined') {
    const wow = new WOW({ live: false });
    wow.init();
    add(() => {
      try {
        wow.stop();
      } catch {
        /* wow.js has nothing to stop */
      }
    });
  }

  swiper('.ul-features-slider', {
    slidesPerView: 1,
    loop: true,
    autoplay: true,
    spaceBetween: 15,
    pagination: { el: '.ul-features-slider-pagination', type: 'progressbar' },
    navigation: {
      prevEl: '.ul-features-slider-prev',
      nextEl: '.ul-features-slider-next',
    },
    breakpoints: {
      480: { slidesPerView: 2 },
      576: { spaceBetween: 15, slidesPerView: 3 },
      1200: { spaceBetween: 20, slidesPerView: 3 },
      1680: { slidesPerView: 3, spaceBetween: 26 },
      1700: { slidesPerView: 3, spaceBetween: 30 },
    },
  });

  // --------------------------------------------------------- project filters
  $$('.ul-projects-search-filters select').forEach((selectInput) => {
    slimSelect({
      select: selectInput,
      settings: {
        showSearch: false,
        contentLocation: $('.ul-projects-search-filters'),
      },
    });
  });

  const projectSearchFiltersExpandBtn = $('.ul-projects-search-filters-expand-btn');
  if (projectSearchFiltersExpandBtn) {
    const toggle = () => $('.ul-projects-search-filters')?.classList.toggle('expanded');
    projectSearchFiltersExpandBtn.addEventListener('click', toggle);
    add(() => projectSearchFiltersExpandBtn.removeEventListener('click', toggle));
  }

  // project details sliders
  const ulProjectDetailsImgSlider = swiper('.ul-project-details-img-slider-thumb', {
    spaceBetween: 24,
    slidesPerView: 4,
    freeMode: true,
    watchSlidesProgress: true,
    autoplay: true,
    loop: true,
    navigation: {
      nextEl: '.ul-project-details-img-slider-thumb-nav .next',
      prevEl: '.ul-project-details-img-slider-thumb-nav .prev',
    },
    breakpoints: {
      0: { spaceBetween: 15, slidesPerView: 2 },
      480: { slidesPerView: 3, spaceBetween: 15 },
      768: { slidesPerView: 4, spaceBetween: 15 },
      992: { spaceBetween: 16 },
      1200: { spaceBetween: 18 },
      1600: { spaceBetween: 24 },
    },
  });

  swiper('.ul-project-details-img-slider', {
    autoplay: true,
    loop: true,
    thumbs: { swiper: ulProjectDetailsImgSlider },
  });

  const reviewHighlightSelect = $('.review-highlight-point');
  if (reviewHighlightSelect) {
    slimSelect({
      select: reviewHighlightSelect.querySelector('select'),
      settings: { showSearch: false, contentLocation: reviewHighlightSelect },
      cssClasses: { option: 'ul-option' },
    });
  }

  // ----------------------------------------------------------- banner sliders
  const bannerAddressSlider = swiper('.ul-banner-address-slider', {
    slidesPerView: 1,
    loop: true,
    autoplay: true,
  });

  swiper('.ul-banner-slider', {
    slidesPerView: 1,
    loop: true,
    spaceBetween: 0,
    navigation: {
      nextEl: '.ul-banner-slider-nav .next',
      prevEl: '.ul-banner-slider-nav .prev',
    },
    pagination: {
      el: '.ul-banner-slider-pagination',
      clickable: true,
      renderBullet: (index, className) =>
        `<span class="${className}">${String(index + 1).padStart(2, '0')}</span>`,
    },
    thumbs: { swiper: bannerAddressSlider },
  });

  $$('.ul-property-filter-search-form .form-group').forEach((formGroup) => {
    slimSelect({
      select: formGroup.querySelector('select'),
      settings: { showSearch: false },
      cssClasses: { option: 'ul-option' },
    });
  });

  swiper('.ul-featured-properties-slider', {
    slidesPerView: 4,
    loop: true,
    autoplay: true,
    navigation: {
      nextEl: '.ul-featured-properties-slider-nav .next',
      prevEl: '.ul-featured-properties-slider-nav .prev',
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      480: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
      1400: { slidesPerView: 4 },
    },
  });

  swiper('.ul-facilities-img-slider', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    loop: true,
    autoplay: true,
    navigation: {
      nextEl: '.ul-facilities-img-slider-nav .next',
      prevEl: '.ul-facilities-img-slider-nav .prev',
    },
  });

  swiper('.ul-sidebar-slider', {
    slidesPerView: 1.8,
    spaceBetween: 30,
    loop: true,
    autoplay: true,
    navigation: {
      nextEl: '.ul-sidebar-slider-nav .next',
      prevEl: '.ul-sidebar-slider-nav .prev',
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      1400: { slidesPerView: 1.8, spaceBetween: 30 },
    },
  });

  // ------------------------------------------------------------- restics area
  const bannerImgSlider = swiper('.ul-banner-img-slider', {
    slidesPerView: 1,
    loop: true,
    autoplay: true,
    effect: 'fade',
    spaceBetween: 0,
    navigation: {
      nextEl: '.ul-banner-img-slider-nav .next',
      prevEl: '.ul-banner-img-slider-nav .prev',
    },
    pagination: {
      el: '.ul-banner-img-slider-dots',
      clickable: true,
      renderBullet: (index, className) =>
        `<span class="${className}">${String(index + 1).padStart(2, '0')}</span>`,
    },
  });

  swiper('.ul-banner-txt-slider', {
    slidesPerView: 1,
    loop: true,
    autoplay: true,
    spaceBetween: 0,
    pagination: { el: '.ul-banner-txt-slider-pagination', type: 'progressbar' },
    navigation: {
      nextEl: '.ul-banner-txt-slider-nav .next',
      prevEl: '.ul-banner-txt-slider-nav .prev',
    },
    controller: { control: bannerImgSlider },
  });

  // foods slider
  swiper('.ul-foods-slider', {
    slidesPerView: 6,
    spaceBetween: 20,
    autoplay: true,
    loop: true,
    pagination: { el: '.ul-foods-slider-pagination', clickable: true },
    breakpoints: {
      0: { slidesPerView: 1.2, centeredSlides: true },
      480: { slidesPerView: 1.7, centeredSlides: true },
      576: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
      1200: { slidesPerView: 4, spaceBetween: 20 },
      1400: { slidesPerView: 4 },
      1680: { slidesPerView: 4, spaceBetween: 27 },
      1700: { slidesPerView: 4, spaceBetween: 30 },
    },
  });

  // menus title marquee
  if ($('.ul-menus-title-slider')) {
    const splide = new Splide('.ul-menus-title-slider', {
      arrows: false,
      pagination: false,
      type: 'loop',
      drag: 'free',
      focus: 'center',
      perPage: 9,
      autoWidth: true,
      gap: 'clamp(12px,2.89vw,55px)',
      autoScroll: { speed: 1.5 },
    });
    splide.mount(window.splide.Extensions);
    add(() => splide.destroy(true));
  }

  // booking form service type
  const bookingServiceTypeWrapper = $('.service-type-wrapper');
  if (bookingServiceTypeWrapper) {
    slimSelect({
      select: bookingServiceTypeWrapper.querySelector('select'),
      settings: { showSearch: false },
      cssClasses: { option: 'ul-option' },
    });
  }

  // Testimonial sliders: reviewer avatars act as thumbs for the quote slider.
  // The template's main.js built these before its content.json script had any
  // slides, then threw them away and rebuilt them with the config below, so
  // this is the config the pages actually ended up running.
  const testimonialReviewerSlider = swiper('.ul-testimonial-reviewer-slider', {
    slidesPerView: 4,
    spaceBetween: 16,
    watchSlidesProgress: true,
  });

  swiper('.ul-testimonial-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: {
      nextEl: '.ul-testimonial-slider-nav .next',
      prevEl: '.ul-testimonial-slider-nav .prev',
    },
    thumbs: { swiper: testimonialReviewerSlider },
  });

  // partners slider
  swiper('.ul-partners-slider', {
    slidesPerView: 2,
    loop: true,
    autoplay: true,
    spaceBetween: 30,
    breakpoints: {
      480: { slidesPerView: 3 },
      768: { slidesPerView: 4 },
      992: { slidesPerView: 5 },
      1200: { slidesPerView: 5, spaceBetween: 90 },
    },
  });

  // booking guest select
  if ($('#booking-guest-select')) {
    slimSelect({
      select: '#booking-guest-select',
      settings: { showSearch: false },
      cssClasses: { option: 'ul-option' },
    });
  }

  // contact page subject select
  if ($('#jo-contact-subject')) {
    slimSelect({
      select: '#jo-contact-subject',
      settings: { showSearch: false, contentLocation: $('.select-wrapper') },
    });
  }

  // date + time pickers
  if ($('.date-input') || $('.time-input')) {
    const datePickers = flatpickr('.date-input', {});
    const timePickers = flatpickr('.time-input', {
      enableTime: true,
      noCalendar: true,
      dateFormat: 'H:i',
    });
    const all = [datePickers, timePickers].flat().filter(Boolean);
    add(() => all.forEach((p) => p.destroy?.()));
  }

  return () => {
    disposers.reverse().forEach((fn) => {
      try {
        fn();
      } catch {
        noop();
      }
    });
  };
}

/** Port of `assets/js/tab.js`. */
export function initTabs() {
  const tabButtons = Array.from(document.querySelectorAll('.tab-nav'));
  const tabs = Array.from(document.querySelectorAll('.ul-tab'));
  const handlers = [];

  tabButtons.forEach((button) => {
    const onClick = () => {
      const tabId = button.getAttribute('data-tab');
      tabs.forEach((tab) => tab.classList.toggle('active', tab.id === tabId));
      tabButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
    };
    button.addEventListener('click', onClick);
    handlers.push(() => button.removeEventListener('click', onClick));
  });

  return () => handlers.forEach((fn) => fn());
}

/** Port of `assets/js/accordion.js`. */
export function initAccordion() {
  document.querySelectorAll('.ul-accordion').forEach((accordionContainer) => {
    accordionContainer.querySelectorAll('.ul-single-accordion-item').forEach((accordionItem) => {
      accordionItem.onclick = () => {
        const openedItem = accordionContainer.querySelector('.ul-single-accordion-item.open');
        if (accordionItem.classList.contains('open')) {
          openedItem?.classList.remove('open');
        } else {
          accordionItem.classList.toggle('open');
          openedItem?.classList.remove('open');
        }
      };
    });
  });
  return noop;
}

/** Port of `assets/js/countdown.js` (a looping 20d 19h 16m 38s countdown). */
export function initCountdown(selector = '.ul-countdown', days = 20, hours = 19, minutes = 16, seconds = 38) {
  if (!document.querySelector(selector)) return noop;

  const duration =
    days * 24 * 60 * 60 * 1000 + hours * 60 * 60 * 1000 + minutes * 60 * 1000 + seconds * 1000;
  let countdownDate = Date.now() + duration;

  const render = () => {
    const el = document.querySelector(selector);
    if (!el) return;
    const distance = countdownDate - Date.now();
    const set = (cls, value) => {
      const node = el.querySelector(cls);
      if (node) node.innerHTML = value;
    };
    set('.days', Math.floor(distance / (1000 * 60 * 60 * 24)));
    set('.hours', Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
    set('.minutes', Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
    set('.seconds', Math.floor((distance % (1000 * 60)) / 1000));
    if (distance < 0) countdownDate = Date.now() + duration;
  };

  render();
  const id = setInterval(render, 1000);
  return () => clearInterval(id);
}

/** Port of `assets/js/progress.js`. */
export function initProgressBars() {
  const observers = [];
  document.querySelectorAll('.ul-progressbar').forEach((progressBar) => {
    const targetValue = parseInt(progressBar.getAttribute('data-ul-progress-value'), 10);
    const progressLabel = progressBar.querySelector('.ul-progress-label');
    let currentValue = 0;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const step = () => {
          if (currentValue < targetValue) {
            currentValue += 1;
            progressBar.style.width = `${currentValue}%`;
            if (progressLabel) progressLabel.textContent = `${currentValue}%`;
            requestAnimationFrame(step);
          }
        };
        step();
        observer.unobserve(progressBar);
      });
    });

    observer.observe(progressBar);
    observers.push(observer);
  });
  return () => observers.forEach((o) => o.disconnect());
}
