/**
 * MAHA ENVIRO SERVICES - Main UI & Navigation Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initBackToTop();
  initFlipCards();
  initModals();
  initGlobalButtons();
});

// 1. Navigation & Header
function initNavbar() {
  const header = document.querySelector('.main-header');
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  // Create backdrop element if it doesn't exist
  let backdrop = document.querySelector('.nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);
  }

  // Sticky header class
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (toggleBtn && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('open');
      backdrop.classList.remove('active');
      document.body.classList.remove('menu-open');
      const icon = toggleBtn.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    const openMenu = () => {
      navMenu.classList.add('open');
      backdrop.classList.add('active');
      document.body.classList.add('menu-open');
      const icon = toggleBtn.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-xmark';
      toggleBtn.setAttribute('aria-expanded', 'true');
    };

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navMenu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close when clicking backdrop
    backdrop.addEventListener('click', closeMenu);

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target) && navMenu.classList.contains('open')) {
        closeMenu();
      }
    });

    // Close when clicking a nav link
    navMenu.querySelectorAll('.nav-link, .btn').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Escape key closes menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }
}

// 2. Back to Top Button
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// 3. Interactive Flip Cards (Touch and Click Toggle)
function initFlipCards() {
  const flipCards = document.querySelectorAll('.flip-card');
  flipCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't toggle flip if clicking an internal action button
      if (e.target.closest('.btn')) return;
      card.classList.toggle('flipped');
    });
  });
}

// 4. Modal Manager
const ModalManager = {
  activeModal: null,

  open(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    this.activeModal = modal;
  },

  close(modalElement) {
    const target = modalElement || this.activeModal;
    if (target) {
      target.classList.remove('active');
      document.body.style.overflow = '';
      this.activeModal = null;
    }
  }
};

function initModals() {
  // Close buttons inside modals
  document.querySelectorAll('.modal-close-btn, [data-modal-close]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal-overlay');
      ModalManager.close(modal);
    });
  });

  // Click outside modal box to close
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        ModalManager.close(overlay);
      }
    });
  });

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ModalManager.activeModal) {
      ModalManager.close(ModalManager.activeModal);
    }
  });

  // Modal triggers with data-modal-target
  document.querySelectorAll('[data-modal-target]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute('data-modal-target');
      ModalManager.open(targetId);
    });
  });
}

// 5. Toast Notification Manager
const Toast = {
  show(type = 'info', title = '', message = '', duration = 4000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let iconClass = 'fa-solid fa-circle-info';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check';
    if (type === 'error') iconClass = 'fa-solid fa-circle-exclamation';

    toast.innerHTML = `
      <div class="toast-icon"><i class="${iconClass}"></i></div>
      <div class="toast-message">
        <div class="toast-title">${title}</div>
        <p class="toast-desc">${message}</p>
      </div>
      <button class="toast-close" aria-label="Close">&times;</button>
    `;

    container.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 20);

    // Close button
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    });

    // Auto remove
    setTimeout(() => {
      if (toast.parentElement) {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
      }
    }, duration);
  }
};

// 6. Global Buttons (Ensure Every Button Has Visible Reaction)
function initGlobalButtons() {
  // Quote / Consultation CTA buttons
  document.querySelectorAll('.btn-quote-action, [data-action="quote"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // If contact form is on this page, scroll to it smoothly and focus
      const enquiryForm = document.getElementById('enquiryForm') || document.querySelector('.form-card');
      if (enquiryForm) {
        enquiryForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const firstInput = enquiryForm.querySelector('input');
        if (firstInput) firstInput.focus();
      } else {
        // Open quote modal
        ModalManager.open('quoteModal');
      }
    });
  });

  // Diagram nodes interactivity (Page 10)
  document.querySelectorAll('.diagram-node').forEach(node => {
    node.addEventListener('click', () => {
      const solutionName = node.querySelector('h5')?.innerText || 'Solution';
      const solutionDesc = node.querySelector('p')?.innerText || '';
      
      // Open detail modal with this solution
      const modalTitle = document.getElementById('quickViewTitle');
      const modalBody = document.getElementById('quickViewBody');
      if (modalTitle && modalBody) {
        modalTitle.innerText = solutionName;
        modalBody.innerHTML = `
          <div style="text-align: center; margin-bottom: 1.5rem;">
            <div style="width: 70px; height: 70px; border-radius: 50%; background: #e0f2fe; color: #0284c7; display: inline-flex; align-items: center; justify-content: center; font-size: 2rem; margin-bottom: 1rem;">
              <i class="fa-solid fa-water"></i>
            </div>
            <h4>${solutionName}</h4>
            <p style="color: #64748b; font-size: 1.05rem; margin-top: 0.5rem;">${solutionDesc}</p>
          </div>
          <div style="background: #f8fafc; border-radius: 8px; padding: 1.25rem; border: 1px solid #e2e8f0;">
            <h5 style="color: #0f172a; margin-bottom: 0.5rem; font-size: 0.95rem;">Key Engineering Capabilities:</h5>
            <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: #475569; display: flex; flex-direction: column; gap: 0.4rem;">
              <li>Customized design compliant with CPCB and local pollution control board guidelines.</li>
              <li>High energy efficiency and automated PLC/SCADA control options.</li>
              <li>Engineered for maximum lifecycle durability and minimized operating costs.</li>
              <li>Complete turnkey commissioning and round-the-clock maintenance support.</li>
            </ul>
          </div>
        `;
        ModalManager.open('quickViewModal');
      } else {
        Toast.show('info', solutionName, solutionDesc);
      }
    });
  });
}

// Export for other scripts
window.ModalManager = ModalManager;
window.Toast = Toast;
