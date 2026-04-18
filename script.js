/**
 * VOYA LUXURY EXPEDITIONS - script.js
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar & Scroll Progress
  const navbar = document.getElementById('navbar');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  
  window.addEventListener('scroll', () => {
    // Navbar background
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgressBar.style.width = scrolled + '%';

    // Scroll Top Button
    if (winScroll > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 2. Mobile Menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    // Basic toggle for mobile (could be enhanced)
    if (navLinks.style.display === 'flex') {
      navLinks.style.display = 'none';
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.background = 'rgba(10,10,10,0.95)';
      navLinks.style.padding = '2rem';
    }
  });

  // 3. Search Dropdown
  const heroSearch = document.getElementById('heroSearch');
  const searchDropdown = document.getElementById('searchDropdown');
  const searchItems = document.querySelectorAll('.search-item');

  if (heroSearch && searchDropdown) {
    heroSearch.addEventListener('focus', () => {
      searchDropdown.classList.add('active');
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!heroSearch.contains(e.target) && !searchDropdown.contains(e.target)) {
        searchDropdown.classList.remove('active');
      }
    });

    searchItems.forEach(item => {
      item.addEventListener('click', () => {
        heroSearch.value = item.getAttribute('data-dest');
        searchDropdown.classList.remove('active');
      });
    });
  }

  // 4. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after revealing for better performance
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -100px 0px', threshold: 0.1 });

  revealElements.forEach(el => revealObserver.observe(el));

  // 5. Package Filtering
  const filterTabs = document.querySelectorAll('.ftab');
  const journeyCards = document.querySelectorAll('.journey-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      journeyCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = '';
          // Retrigger reveal animation gracefully
          setTimeout(() => card.classList.add('active'), 50);
        } else {
          card.style.display = 'none';
          card.classList.remove('active');
        }
      });
    });
  });

  // 6. Number Counter Animation
  const metricNums = document.querySelectorAll('.metric-num');
  let metricsAnimated = false;

  const metricsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !metricsAnimated) {
      metricsAnimated = true;
      metricNums.forEach(num => {
        const target = +num.getAttribute('data-target');
        const duration = 2000; // ms
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            num.innerText = Math.ceil(current).toLocaleString();
            requestAnimationFrame(updateCounter);
          } else {
            num.innerText = target.toLocaleString();
          }
        };
        updateCounter();
      });
    }
  }, { threshold: 0.5 });

  const metricsSection = document.querySelector('.metrics-section');
  if (metricsSection) metricsObserver.observe(metricsSection);

  // 7. Destination Tabs
  const destTabs = document.querySelectorAll('.dest-tab');
  const destPanels = document.querySelectorAll('.dest-panel');

  destTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      destTabs.forEach(t => t.classList.remove('active'));
      destPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const region = tab.getAttribute('data-region');
      const panel = document.getElementById(`panel-${region}`);
      if (panel) panel.classList.add('active');
    });
  });

  // 8. Testimonials Carousel
  const slides = document.querySelectorAll('.testi-slide');
  const dots = document.querySelectorAll('.testi-dot');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  let currentSlide = 0;
  let slideInterval;

  const showSlide = (index) => {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  const nextSlide = () => showSlide(currentSlide + 1);
  const prevSlide = () => showSlide(currentSlide - 1);

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
    prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
    
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => { showSlide(idx); resetInterval(); });
    });

    const resetInterval = () => {
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 5000);
    };
    resetInterval(); // Start autoplay
  }

  // 9. Multi-Step Form Logic
  const steps = [
    document.getElementById('fstep1'),
    document.getElementById('fstep2'),
    document.getElementById('fstep3'),
    document.getElementById('fstep4')
  ];
  const stepIndicators = document.querySelectorAll('.fstep');
  const progressFill = document.getElementById('formProgressFill');
  
  let currentFormStep = 0;

  const updateFormView = () => {
    // Hide all, show current
    steps.forEach((s, idx) => {
      if(s) {
        if (idx === currentFormStep) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      }
    });

    // Update Progress Bar
    if (progressFill) {
      progressFill.style.width = ((currentFormStep + 1) / steps.length) * 100 + '%';
    }

    // Update Indicators
    stepIndicators.forEach((ind, idx) => {
      ind.classList.remove('active', 'completed');
      if (idx === currentFormStep) {
        ind.classList.add('active');
      } else if (idx < currentFormStep) {
        ind.classList.add('completed');
      }
    });
  };

  // Next Buttons
  const nextBtns = [
    document.getElementById('next1'),
    document.getElementById('next2'),
    document.getElementById('next3')
  ];
  nextBtns.forEach((btn, idx) => {
    if (btn) {
      btn.addEventListener('click', () => {
        // Optional: add validation here before proceeding
        currentFormStep = idx + 1;
        updateFormView();
      });
    }
  });

  // Prev Buttons
  const prevBtns = [
    null,
    document.getElementById('prev2'),
    document.getElementById('prev3'),
    document.getElementById('prev4')
  ];
  prevBtns.forEach((btn, idx) => {
    if (btn) {
      btn.addEventListener('click', () => {
        currentFormStep = idx - 1;
        updateFormView();
      });
    }
  });

  // Form Submit
  const voyaForm = document.getElementById('voyaForm');
  const formSuccessMsg = document.getElementById('formSuccessMsg');
  
  if (voyaForm) {
    voyaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic validation for step 4
      const name = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      let valid = true;

      if (!name) { document.getElementById('nameErr').innerText = 'Required'; valid = false; } else { document.getElementById('nameErr').innerText = ''; }
      if (!phone) { document.getElementById('phoneErr').innerText = 'Required'; valid = false; } else { document.getElementById('phoneErr').innerText = ''; }
      if (!email || !email.includes('@')) { document.getElementById('emailErr').innerText = 'Valid email required'; valid = false; } else { document.getElementById('emailErr').innerText = ''; }

      if (valid) {
        // Hide form, show success
        steps.forEach(s => s.classList.remove('active'));
        document.querySelector('.form-progress').style.display = 'none';
        formSuccessMsg.classList.add('active');
      }
    });
  }

  // 10. Modal Logic
  const packagesData = {
    "1": {
      title: "Maldives Private Atoll",
      region: "Asia Pacific",
      price: "₹3,20,000",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85&auto=format&fit=crop",
      desc: "Escape to a completely private overwater villa accessible only by seaplane. Your personal butler anticipates every need.",
      duration: "7 Nights",
      type: "Private Island",
      accomm: "5-Star Overwater Villa",
      highlights: [
        "Private seaplane transfer",
        "Personal 24/7 butler service",
        "Private sandbank dining experience",
        "Guided coral reef diving"
      ]
    },
    "2": {
      title: "Swiss Alps Ski Chalet",
      region: "Europe",
      price: "₹5,80,000",
      image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=1200&q=85&auto=format&fit=crop",
      desc: "A sprawling private chalet in Zermatt featuring an indoor heated pool, panoramic Matterhorn views, and an in-house Michelin-trained chef.",
      duration: "5 Nights",
      type: "Alpine Retreat",
      accomm: "Luxury Private Chalet",
      highlights: [
        "In-house private chef",
        "Heliskiing drop-offs",
        "Heated indoor infinity pool",
        "Private sommelier-hosted wine tasting"
      ]
    },
    // Add dummy data for others to prevent errors
    "3": { title: "Kenya Glamping Safari", region: "Africa", price: "₹4,50,000", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=85", desc: "Experience the ultimate African safari...", duration: "6 Nights", type: "Safari", accomm: "Luxury Tented Camp", highlights: ["Private Game Drives"] },
    "4": { title: "Santorini Villa Retreat", region: "Europe", price: "₹4,10,000", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=85", desc: "A whitewashed cliff-side villa...", duration: "5 Nights", type: "Honeymoon", accomm: "Cliff-top Villa", highlights: ["Private Catamaran Cruise"] },
    "5": { title: "Patagonia Expedition", region: "Americas", price: "₹7,20,000", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=85", desc: "A robust yet luxurious expedition...", duration: "10 Nights", type: "Expedition", accomm: "Private Eco-Lodge", highlights: ["Slightly dangerous hiking"] },
    "6": { title: "Bali Jungle Retreat", region: "Asia Pacific", price: "₹2,80,000", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=85", desc: "Deep in the jungle...", duration: "8 Nights", type: "Cultural", accomm: "Private Villa", highlights: ["Wellness treatments"] },
  };

  const modalOverlay = document.getElementById('voyaModalOverlay');
  const modalClose = document.getElementById('voyaModalClose');
  const modalContent = document.getElementById('voyaModalContent');
  const discoverBtns = document.querySelectorAll('.btn-discover');

  if (modalOverlay && modalClose) {
    discoverBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Prevent default if it's in an anchor
        e.preventDefault();
        const id = btn.getAttribute('data-id');
        const data = packagesData[id];
        
        if (data) {
          modalContent.innerHTML = `
            <div class="modal-header">
              <img src="${data.image}" alt="${data.title}">
              <div class="modal-header-overlay">
                <span style="color:var(--accent-gold); font-size:0.9rem; text-transform:uppercase; letter-spacing:2px;">${data.region}</span>
                <h2>${data.title}</h2>
              </div>
            </div>
            <div class="modal-body">
              <div class="modal-main">
                <h4>The Experience</h4>
                <p>${data.desc}</p>
                <ul class="modal-highlights">
                  ${data.highlights.map(h => `<li><i class="fas fa-check"></i> ${h}</li>`).join('')}
                </ul>
              </div>
              <div class="modal-sidebar">
                <div class="modal-price">
                  <span>Starting From</span>
                  <strong>${data.price}</strong>
                  <span style="display:inline; font-size:0.8rem;">/ couple</span>
                </div>
                <div class="modal-meta-box">
                  <div class="modal-meta-item">
                    <i class="fas fa-clock"></i> <span>${data.duration}</span>
                  </div>
                  <div class="modal-meta-item">
                    <i class="fas fa-bed"></i> <span>${data.accomm}</span>
                  </div>
                  <div class="modal-meta-item">
                    <i class="fas fa-compass"></i> <span>${data.type}</span>
                  </div>
                </div>
                <a href="#inquiry" class="btn-gold" style="width:100%;" onclick="document.getElementById('voyaModalOverlay').classList.remove('active')">Design This Journey</a>
              </div>
            </div>
          `;
          modalOverlay.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
  
  // Footer Newsletter
  const nlForm = document.getElementById('newsletterForm');
  if(nlForm) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      nlForm.style.display = 'none';
      document.getElementById('newsletterOk').style.display = 'block';
    });
  }
});
