/* =========================
   PLAY & EARN - MAIN JS
   Modern, Trustworthy & Mobile-Optimized
========================= */

// Wait for DOM to be fully ready
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initializeApp();
  
  // Preload critical assets
  preloadAssets();
});

// Main initialization function
function initializeApp() {
  console.log('Play & Earn - Initializing...');
  
  // Initialize components in order of priority
  setupMobileNavigation();
  setupThemeToggle();
  setupVideoModal();
  setupSwiperSlider();
  setupFAQAccordion();
  setupBackToTop();
  setupEarningFeed();
  setupHeroWordRotation();
  setupScrollAnimations();
  setupTouchOptimizations();
  setupFormHandlers();
  setupPerformanceMonitoring();
  
  // Add loaded class for CSS transitions
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
}


/* =========================
   MODERN THEME TOGGLE
========================= */
function setupThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  
  if (!themeToggle) return;
  
  // Get saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  
  // Apply initial theme
  applyTheme(initialTheme);
  
  // Toggle theme on click
  themeToggle.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    applyTheme(newTheme);
    playToggleAnimation();
  });
  
  // Keyboard support
  themeToggle.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.click();
    }
  });
  
  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
      playToggleAnimation();
    }
  });
  
  // Apply theme function
  function applyTheme(theme) {
    // Add transition class for smooth change
    html.classList.add('theme-transition');
    
    // Set theme
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update ARIA label
    themeToggle.setAttribute('aria-label', 
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
    
    // Update body class for additional styling
    document.body.classList.toggle('dark-mode', theme === 'dark');
    
    // Remove transition class after animation
    setTimeout(() => {
      html.classList.remove('theme-transition');
    }, 300);
    
    // Announce to screen readers
    announceToScreenReader(`Theme changed to ${theme} mode`);
    
    // Track theme change
    trackEvent('theme', 'toggle', theme);
  }
  
  // Play toggle animation
  function playToggleAnimation() {
    themeToggle.classList.add('pulse');
    
    setTimeout(() => {
      themeToggle.classList.remove('pulse');
    }, 300);
  }
  
  // Add CSS for smooth theme transitions
  const style = document.createElement('style');
  style.textContent = `
    .theme-transition,
    .theme-transition *,
    .theme-transition *::before,
    .theme-transition *::after {
      transition: background-color 0.3s ease,
                  color 0.3s ease,
                  border-color 0.3s ease,
                  box-shadow 0.3s ease !important;
    }
    
    /* Smooth toggle animations */
    .theme-toggle .toggle-thumb {
      transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
    }
    
    .theme-toggle .toggle-track {
      transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
    }
  `;
  document.head.appendChild(style);
  
  // Add touch feedback for mobile
  themeToggle.addEventListener('touchstart', function() {
    this.style.transform = 'scale(0.95)';
  });
  
  themeToggle.addEventListener('touchend', function() {
    this.style.transform = '';
  });
}
/* =========================
   ASSET PRELOADING
========================= */
function preloadAssets() {
  // Preload critical images
  const criticalImages = [
    'assets/images/logo.png',
    'assets/images/home_page.png',
    'assets/images/games_page.png'
  ];
  
  criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });
  
  // Preload video metadata
  const video = document.getElementById('modal-video');
  if (video) {
    video.preload = 'metadata';
  }
}

/* =========================
   MOBILE NAVIGATION (TOUCH FRIENDLY)
========================= */
function setupMobileNavigation() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav a');
  
  if (!hamburger || !nav) return;
  
  // Toggle menu
  hamburger.addEventListener('click', function(e) {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    
    // Update ARIA attributes
    const isExpanded = nav.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isExpanded);
    
    // Announce to screen readers
    announceToScreenReader(isExpanded ? 'Menu opened' : 'Menu closed');
  });
  
  // Close menu when clicking links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        hamburger.classList.remove('active');
        nav.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (nav.classList.contains('open') && 
        !nav.contains(e.target) && 
        !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
  
  // Close on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
  
  // Handle orientation changes
  window.addEventListener('orientationchange', function() {
    if (window.innerWidth >= 768) {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* =========================
   THEME TOGGLE (WITH PERSISTENCE)
========================= */
function setupThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  
  if (!themeToggle) return;
  
  // Get saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  
  // Apply initial theme
  applyTheme(initialTheme);
  
  // Toggle theme on click
  themeToggle.addEventListener('click', function() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    applyTheme(newTheme);
    playToggleAnimation();
  });
  
  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
  
  // Apply theme function
  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update ARIA label
    themeToggle.setAttribute('aria-label', 
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
    
    // Announce to screen readers
    announceToScreenReader(`Theme changed to ${theme} mode`);
  }
  
  // Play toggle animation
  function playToggleAnimation() {
    themeToggle.classList.add('animating');
    setTimeout(() => {
      themeToggle.classList.remove('animating');
    }, 300);
  }
}

/* =========================
   VIDEO MODAL (MOBILE OPTIMIZED)
========================= */
function setupVideoModal() {
  const videoModal = document.getElementById('video-modal');
  const modalVideo = document.getElementById('modal-video');
  const videoClose = document.getElementById('video-close');
  const openVideoBtn = document.getElementById('open-video');
  const videoThumbnail = document.getElementById('video-thumbnail');
  
  if (!videoModal || !modalVideo) return;
  
  // Open modal from button
  if (openVideoBtn) {
    openVideoBtn.addEventListener('click', openVideoModal);
  }
  
  // Open modal from thumbnail
  if (videoThumbnail) {
    videoThumbnail.addEventListener('click', openVideoModal);
  }
  
  // Close modal
  if (videoClose) {
    videoClose.addEventListener('click', closeVideoModal);
  }
  
  // Close on background click
  videoModal.addEventListener('click', function(e) {
    if (e.target === videoModal) {
      closeVideoModal();
    }
  });
  
  // Close on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && videoModal.style.display === 'flex') {
      closeVideoModal();
    }
  });
  
  // Handle video events
  modalVideo.addEventListener('loadeddata', function() {
    console.log('Video loaded successfully');
  });
  
  modalVideo.addEventListener('error', function() {
    console.error('Video failed to load');
    alert('Sorry, the video could not be loaded. Please try again later.');
  });
  
  // Pause video when modal closes
  modalVideo.addEventListener('pause', function() {
    if (videoModal.style.display === 'none') {
      modalVideo.currentTime = 0;
    }
  });
  
  function openVideoModal() {
    videoModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Try to play video
    const playPromise = modalVideo.play();
    
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.log('Auto-play prevented:', error);
        // User interaction required, just show controls
        modalVideo.controls = true;
      });
    }
    
    // Focus close button for accessibility
    setTimeout(() => {
      if (videoClose) videoClose.focus();
    }, 100);
    
    // Track video play event
    trackEvent('video', 'play');
  }
  
  function closeVideoModal() {
    videoModal.style.display = 'none';
    document.body.style.overflow = '';
    modalVideo.pause();
    modalVideo.currentTime = 0;
    
    // Return focus to open button
    setTimeout(() => {
      if (openVideoBtn) openVideoBtn.focus();
    }, 100);
  }
}

/* =========================
   SWIPER SLIDER (RESPONSIVE)
========================= */
function setupSwiperSlider() {
  if (typeof Swiper === 'undefined') {
    console.warn('Swiper not loaded');
    return;
  }
  
  const swiperEl = document.querySelector('.screenshot-swiper');
  if (!swiperEl) return;
  
  const swiper = new Swiper('.screenshot-swiper', {
    loop: true,
    spaceBetween: 20,
    grabCursor: true,
    centeredSlides: true,
    speed: 500,
    
    // Responsive slides per view
    slidesPerView: 'auto',
    centeredSlidesBounds: true,
    
    // Pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    
    // Navigation
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    
    // Breakpoints
    breakpoints: {
      0: {
        spaceBetween: 10,
        centeredSlides: true,
      },
      480: {
        spaceBetween: 15,
      },
      768: {
        spaceBetween: 20,
        centeredSlides: false,
      },
      1024: {
        spaceBetween: 30,
      }
    },
    
    // Accessibility
    a11y: {
      prevSlideMessage: 'Previous screenshot',
      nextSlideMessage: 'Next screenshot',
      firstSlideMessage: 'This is the first screenshot',
      lastSlideMessage: 'This is the last screenshot',
      paginationBulletMessage: 'Go to screenshot {{index}}',
    },
    
    // Events
    on: {
      init: function() {
        console.log('Swiper initialized');
      }
    }
  });
  
  // Handle window resize
  window.addEventListener('resize', function() {
    swiper.update();
  });
}

/* =========================
   FAQ ACCORDION
========================= */
function setupFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', function() {
      // Toggle active class
      item.classList.toggle('active');
      
      // Close other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
        }
      });
      
      // Announce to screen readers
      const isExpanded = item.classList.contains('active');
      const questionText = this.querySelector('h4').textContent;
      announceToScreenReader(
        isExpanded ? `Expanded: ${questionText}` : `Collapsed: ${questionText}`
      );
    });
    
    // Keyboard support
    question.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });
}

/* =========================
   BACK TO TOP BUTTON
========================= */
function setupBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  
  if (!backToTopBtn) return;
  
  // Show/hide button on scroll
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  // Scroll to top on click
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    // Focus on header for accessibility
    setTimeout(() => {
      document.querySelector('.header').setAttribute('tabindex', '-1');
      document.querySelector('.header').focus();
    }, 500);
  });
}

/* =========================
   EARNING FEED NOTIFICATIONS
========================= */
function setupEarningFeed() {
  const earningFeed = document.getElementById('earning-feed');
  const feedText = document.getElementById('feed-text');
  const feedClose = document.getElementById('feed-close');
  
  if (!earningFeed || !feedText) return;
  
  const messages = [
    "Aman earned ₹120 playing Puzzle Rush!",
    "Priya just withdrew ₹500 to her Paytm!",
    "Rohit claimed his daily bonus of 200 coins!",
    "Sneha reached Level 10! 🎉",
    "New user bonus: Get 100 free coins!",
    "Weekend special: Double coins on all games!",
    "Akash redeemed a Amazon gift card!",
    "Neha earned 500 coins in 30 minutes!"
  ];
  
  let currentIndex = 0;
  let rotationInterval;
  
  // Initialize first message
  feedText.textContent = messages[0];
  
  // Start rotation
  function startRotation() {
    rotationInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % messages.length;
      updateFeedMessage(messages[currentIndex]);
    }, 4000);
  }
  
  // Update message with animation
  function updateFeedMessage(message) {
    feedText.style.opacity = '0';
    
    setTimeout(() => {
      feedText.textContent = message;
      feedText.style.opacity = '1';
    }, 300);
  }
  
  // Close feed
  if (feedClose) {
    feedClose.addEventListener('click', function() {
      earningFeed.style.transform = 'translateY(100px)';
      earningFeed.style.opacity = '0';
      
      setTimeout(() => {
        earningFeed.style.display = 'none';
        clearInterval(rotationInterval);
        localStorage.setItem('feedClosed', 'true');
      }, 300);
    });
  }
  
  // Check if user previously closed feed
  if (localStorage.getItem('feedClosed') === 'true') {
    earningFeed.style.display = 'none';
  } else {
    earningFeed.style.display = 'flex';
    startRotation();
    
    // Auto-hide on mobile after 15 seconds
    if (window.innerWidth < 768) {
      setTimeout(() => {
        if (earningFeed.style.display !== 'none') {
          feedClose.click();
        }
      }, 15000);
    }
  }
}

/* =========================
   HERO WORD ROTATION
========================= */
function setupHeroWordRotation() {
  const heroWordEl = document.getElementById('hero-word');
  if (!heroWordEl) return;
  
  const words = ["Earn Rewards", "Earn Coins", "Earn Cash", "Have Fun"];
  let currentWordIndex = 0;
  let rotationInterval;
  
  function rotateWord() {
    // Fade out
    heroWordEl.style.opacity = '0';
    
    setTimeout(() => {
      // Update word
      currentWordIndex = (currentWordIndex + 1) % words.length;
      heroWordEl.textContent = words[currentWordIndex];
      
      // Fade in
      heroWordEl.style.opacity = '1';
    }, 400);
  }
  
  // Start rotation
  rotationInterval = setInterval(rotateWord, 2500);
  
  // Pause on hover
  heroWordEl.addEventListener('mouseenter', () => {
    clearInterval(rotationInterval);
  });
  
  heroWordEl.addEventListener('mouseleave', () => {
    rotationInterval = setInterval(rotateWord, 2500);
  });
  
  // Pause when tab is not visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(rotationInterval);
    } else {
      rotationInterval = setInterval(rotateWord, 2500);
    }
  });
}

/* =========================
   SCROLL ANIMATIONS (PERFORMANCE OPTIMIZED)
========================= */
function setupScrollAnimations() {
  // Only run if GSAP is available and user doesn't prefer reduced motion
  if (typeof gsap === 'undefined' || 
      typeof ScrollTrigger === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  
  gsap.registerPlugin(ScrollTrigger);
  
  // Set reduced performance on mobile
  const isMobile = window.innerWidth < 768;
  
  // Hero animations
  gsap.from('.hero-content', {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power3.out',
    delay: 0.3
  });
  
  gsap.from('.hero-media', {
    opacity: 0,
    scale: 0.8,
    duration: 1,
    ease: 'power3.out',
    delay: 0.5
  });
  
  // Section animations
  const sections = document.querySelectorAll('section');
  
  sections.forEach(section => {
    if (section.id) {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power2.out'
      });
    }
  });
  
  // Feature card animations
  const cards = document.querySelectorAll('.feature-card, .step, .testimonial-card');
  
  cards.forEach(card => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out'
    });
  });
}

/* =========================
   TOUCH OPTIMIZATIONS
========================= */
function setupTouchOptimizations() {
  // Add touch device class
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    document.documentElement.classList.add('touch-device');
  } else {
    document.documentElement.classList.add('no-touch');
  }
  
  // Improve button touch targets
  const buttons = document.querySelectorAll('.btn, .nav a');
  
  buttons.forEach(button => {
    button.addEventListener('touchstart', function() {
      this.classList.add('touch-active');
    });
    
    button.addEventListener('touchend', function() {
      this.classList.remove('touch-active');
    });
  });
  
  // Prevent zoom on double tap
  let lastTouchEnd = 0;
  
  document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      event.preventDefault();
    }
    lastTouchEnd = now;
  }, false);
}

/* =========================
   FORM HANDLERS (FOR FUTURE USE)
========================= */
function setupFormHandlers() {
  // Contact form if added in future
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Add loading state
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      // Simulate API call
      setTimeout(() => {
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }
}

/* =========================
   PERFORMANCE MONITORING
========================= */
function setupPerformanceMonitoring() {
  // Log page load performance
  window.addEventListener('load', function() {
    if ('performance' in window) {
      const perfData = window.performance.timing;
      const loadTime = perfData.loadEventEnd - perfData.navigationStart;
      
      console.log(`Page loaded in ${loadTime}ms`);
      
      // Show warning if load time is too long
      if (loadTime > 3000) {
        console.warn('Page load time is above 3 seconds');
      }
    }
  });
  
  // Monitor memory usage (if supported)
  if ('memory' in performance) {
    setInterval(() => {
      const usedMemory = performance.memory.usedJSHeapSize;
      const limitMemory = performance.memory.jsHeapSizeLimit;
      
      if (usedMemory > limitMemory * 0.8) {
        console.warn('High memory usage detected');
      }
    }, 30000);
  }
}

/* =========================
   UTILITY FUNCTIONS
========================= */
function announceToScreenReader(message) {
  // Create aria-live region if it doesn't exist
  let liveRegion = document.getElementById('sr-announce');
  
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'sr-announce';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.style.position = 'absolute';
    liveRegion.style.width = '1px';
    liveRegion.style.height = '1px';
    liveRegion.style.padding = '0';
    liveRegion.style.margin = '-1px';
    liveRegion.style.overflow = 'hidden';
    liveRegion.style.clip = 'rect(0, 0, 0, 0)';
    liveRegion.style.whiteSpace = 'nowrap';
    liveRegion.style.border = '0';
    
    document.body.appendChild(liveRegion);
  }
  
  // Update message
  liveRegion.textContent = message;
  
  // Clear after 2 seconds
  setTimeout(() => {
    liveRegion.textContent = '';
  }, 2000);
}

function trackEvent(category, action, label = '') {
  // Replace with your analytics code
  console.log(`Event tracked: ${category} - ${action} ${label ? '- ' + label : ''}`);
  
  // Example: Google Analytics
  // if (typeof gtag !== 'undefined') {
  //   gtag('event', action, {
  //     'event_category': category,
  //     'event_label': label
  //   });
  // }
}

/* =========================
   ERROR HANDLING
========================= */
window.addEventListener('error', function(e) {
  console.error('Unhandled error:', e.error);
  
  // You can send this to your error tracking service
  // Example: Sentry, LogRocket, etc.
});

window.addEventListener('unhandledrejection', function(e) {
  console.error('Unhandled promise rejection:', e.reason);
});

/* =========================
   RESIZE HANDLER (DEBOUNCED)
========================= */
let resizeTimeout;

window.addEventListener('resize', function() {
  clearTimeout(resizeTimeout);
  
  resizeTimeout = setTimeout(function() {
    // Update any layout-dependent elements
    const swiper = document.querySelector('.screenshot-swiper')?.swiper;
    if (swiper) {
      swiper.update();
    }
    
    // Close mobile menu if open on desktop
    const nav = document.querySelector('.nav');
    const hamburger = document.getElementById('hamburger');
    
    if (window.innerWidth >= 768 && nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    }
  }, 250);
});

/* =========================
   LAZY LOADING
========================= */
function setupLazyLoading() {
  // Use native lazy loading if supported
  if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[data-src]');
    
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  } else {
    // Fallback to Intersection Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          observer.unobserve(img);
        }
      });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
      observer.observe(img);
    });
  }
}

// Initialize lazy loading
setupLazyLoading();

// Export for debugging
window.PlayEarnApp = {
  version: '1.0.0',
  initialize: initializeApp
};

console.log('Play & Earn App initialized successfully!');