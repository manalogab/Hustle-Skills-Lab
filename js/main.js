// ─── PAGE TRANSITION OVERLAY ───
const overlayHTML = `
<div class="page-transition-overlay" id="ptOverlay">
  <div class="pt-logo">
    <div class="pt-logo-circle">
      <img src="hustle logo.jpg" alt="Hustle Basketball Skills Lab" style="width:64px;height:64px;border-radius:50%;">
    </div>
    <div class="pt-word">HUSTLE</div>
  </div>
  <div class="pt-bar"></div>
</div>`;
document.body.insertAdjacentHTML('beforeend', overlayHTML);

const overlay = document.getElementById('ptOverlay');
const ptLogo = overlay.querySelector('.pt-logo');
const ptBar = overlay.querySelector('.pt-bar');

// ─── PAGE ENTER (slide up out of view, reveal page) ───
function pageEnter() {
  document.body.classList.add('page-ready');

  // Overlay slides down off screen
  overlay.style.transition = 'transform 0.55s cubic-bezier(0.76, 0, 0.24, 1)';
  overlay.style.transform = 'translateY(-100%)';

  setTimeout(() => {
    overlay.style.transition = '';
    overlay.style.transform = 'translateY(100%)';
    ptLogo.style.opacity = '0';
    ptBar.style.transform = 'scaleX(0)';
  }, 600);
}

// ─── PAGE EXIT (overlay rises, then navigate) ───
function pageExit(href) {
  // Reset overlay position
  overlay.style.transition = '';
  overlay.style.transform = 'translateY(100%)';
  ptLogo.style.opacity = '0';
  ptLogo.style.transition = '';
  ptBar.style.transform = 'scaleX(0)';
  ptBar.style.transition = '';

  // Small delay then animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      // Slide overlay up
      overlay.style.transition = 'transform 0.5s cubic-bezier(0.76, 0, 0.24, 1)';
      overlay.style.transform = 'translateY(0%)';

      // Show logo after overlay arrives
      setTimeout(() => {
        ptLogo.style.transition = 'opacity 0.3s ease';
        ptLogo.style.opacity = '1';

        // Animate bar
        ptBar.style.transition = 'transform 0.4s ease';
        ptBar.style.transform = 'scaleX(1)';
      }, 350);

      // Navigate
      setTimeout(() => {
        window.location.href = href;
      }, 750);
    });
  });
}

// ─── INTERCEPT INTERNAL LINKS ───
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href) return;

  // Only intercept internal same-directory .html links
  const isInternal =
    !href.startsWith('http') &&
    !href.startsWith('//') &&
    !href.startsWith('#') &&
    !href.startsWith('mailto') &&
    !link.hasAttribute('target');

  if (isInternal) {
    e.preventDefault();
    pageExit(href);
  }
});

// ─── ON PAGE LOAD ───
window.addEventListener('load', pageEnter);

// ─── NAV SCROLL EFFECT ───
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (nav) {
    nav.style.background = window.scrollY > 60
      ? 'rgba(10,10,10,0.98)'
      : 'rgba(10,10,10,0.92)';
  }
});

// ─── ACTIVE NAV LINK ───
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();

// ─── SCROLL REVEAL ───
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.65s ease ${i * 0.07}s, transform 0.65s ease ${i * 0.07}s`;
    observer.observe(el);
  });
});

// ─── CONTACT FORM ───
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.submit-btn') || form.querySelector('.btn-primary');
    const original = btn.textContent;
    btn.textContent = 'Message Sent! ✓';
    btn.style.background = '#2e7d32';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}