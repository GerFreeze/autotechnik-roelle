document.addEventListener('DOMContentLoaded', function () {
  // --- Scroll Reveal (Intersection Observer) ---
  var revealElements = document.querySelectorAll('.reveal, .stagger-item');
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('stagger-item')) {
          var parent = entry.target.closest('.stagger-container') || entry.target.parentElement;
          var siblings = parent.querySelectorAll('.stagger-item');
          siblings.forEach(function (el, i) {
            setTimeout(function () {
              el.classList.add('visible');
            }, i * 150);
          });
        } else {
          entry.target.classList.add('visible');
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // --- Navbar scroll ---
  var nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  }

  // --- Mobile nav toggle ---
  var toggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- FAQ Accordion ---
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', function () {
        var wasOpen = item.classList.contains('open');
        faqItems.forEach(function (other) {
          other.classList.remove('open');
        });
        if (!wasOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  // --- Magnetic Buttons ---
  var magneticBtns = document.querySelectorAll('.btn-primary');
  magneticBtns.forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = 'translate(' + x * 0.15 + 'px, ' + y * 0.15 + 'px)';
    });

    btn.addEventListener('mouseleave', function () {
      btn.style.transform = '';
    });
  });

  // --- Contact Form Validation ---
  var form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var privacy = form.querySelector('#privacy');
      if (!privacy || !privacy.checked) {
        alert('Bitte stimmen Sie der Datenschutzerklärung zu.');
        return;
      }
      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = 'Wird gesendet...';
        submitBtn.disabled = true;
      }
      setTimeout(function () {
        form.reset();
        if (submitBtn) {
          submitBtn.textContent = 'Gesendet!';
          setTimeout(function () {
            submitBtn.textContent = 'Nachricht senden';
            submitBtn.disabled = false;
          }, 2000);
        }
      }, 1000);
    });
  }

  // --- Active nav link ---
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var navAnchors = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  navAnchors.forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
});
