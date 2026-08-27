/**
 * FundaProperty Interactive Web Application Engine
 * Vanilla ES6+ Implementation
 * Single Source of Truth: fundaproperty-data-pool
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initSearchDrawer();
  initPersonaTabs();
  initFaqAccordion();
  initAskFundyAI();
  initDevSwitcher();
  initModals();
  initScrollReveals();
  initWalletDemo();
});

/* ==========================================================================
   1. Sticky Header & Scroll Handler
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ==========================================================================
   2. Mobile Hamburger Drawer
   ========================================================================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  if (!hamburger || !mobileDrawer) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileDrawer.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close when clicking any mobile link
  mobileDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileDrawer.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   3. Advanced Search Drawer
   ========================================================================== */
function initSearchDrawer() {
  const trigger = document.getElementById('searchDrawerTrigger');
  const drawer = document.getElementById('searchDrawer');
  const closeBtn = document.getElementById('searchDrawerClose');

  if (!trigger || !drawer) return;

  function toggleDrawer(e) {
    if (e) e.preventDefault();
    const isOpen = drawer.classList.toggle('open');
    trigger.classList.toggle('open', isOpen);
    trigger.setAttribute('aria-expanded', String(isOpen));
  }

  trigger.addEventListener('click', toggleDrawer);

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.remove('open');
      trigger.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    });
  }

  // Handle Search Form Submission (simulated filter apply)
  const searchForm = document.getElementById('advancedSearchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const strategy = document.getElementById('filterStrategy')?.value || 'All';
      const location = document.getElementById('filterLocation')?.value || 'Any Location';
      showToast(`Search applied: ${strategy} in ${location}`);
      drawer.classList.remove('open');
      trigger.classList.remove('open');
    });
  }
}

/* ==========================================================================
   4. Persona Tabs & Scroll Synchronization
   ========================================================================== */
function initPersonaTabs() {
  const tabButtons = document.querySelectorAll('.persona-tab-btn');
  const spreads = document.querySelectorAll('.persona-spread');

  if (!tabButtons.length || !spreads.length) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);

      if (targetEl) {
        const headerOffset = 140;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }

      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Sync active tab on scroll
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        tabButtons.forEach(btn => {
          if (btn.getAttribute('data-target') === id) {
            btn.classList.add('active');
          } else {
            btn.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  spreads.forEach(spread => observer.observe(spread));
}

/* ==========================================================================
   5. FAQ Category Filtering & Accordions
   ========================================================================== */
function initFaqAccordion() {
  const categoryButtons = document.querySelectorAll('.faq-cat-btn');
  const faqItems = document.querySelectorAll('.faq-item');

  // Category Filtering
  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      faqItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filter === 'all' || itemCategory === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Accordion Expand/Collapse
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Optional: close other accordions in the same list
      // faqItems.forEach(i => i.classList.remove('active'));

      if (isActive) {
        item.classList.remove('active');
        questionBtn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   6. Ask Fundy AI Assistant (Interactive Knowledge Engine)
   ========================================================================== */
function initAskFundyAI() {
  const launcher = document.getElementById('askFundyLauncher');
  const chatPopup = document.getElementById('askFundyPopup');
  const closeBtn = document.getElementById('askFundyClose');
  const chatBody = document.getElementById('askFundyBody');
  const chatInput = document.getElementById('askFundyInput');
  const sendBtn = document.getElementById('askFundySend');
  const quickChips = document.querySelectorAll('.quick-chip-btn');

  if (!launcher || !chatPopup) return;

  launcher.addEventListener('click', () => {
    const isOpen = chatPopup.classList.toggle('open');
    if (isOpen && chatInput) chatInput.focus();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      chatPopup.classList.remove('open');
    });
  }

  // Quick Chips
  quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const question = chip.getAttribute('data-question') || chip.textContent.trim();
      const answer = chip.getAttribute('data-answer');
      handleUserMessage(question, answer);
    });
  });

  // Chat Input Submit
  function submitInput() {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = '';
    handleUserMessage(text);
  }

  if (sendBtn) sendBtn.addEventListener('click', submitInput);
  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitInput();
      }
    });
  }

  function appendMessage(sender, text) {
    if (!chatBody) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.innerHTML = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function handleUserMessage(question, explicitAnswer) {
    appendMessage('user', escapeHtml(question));

    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-msg bot';
    typingDiv.innerHTML = '<em>Fundy is typing...</em>';
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      typingDiv.remove();
      const response = explicitAnswer || generateKnowledgeResponse(question);
      appendMessage('bot', response);
    }, 450);
  }

  function generateKnowledgeResponse(query) {
    const q = query.toLowerCase();

    if (q.includes('two-tier') || q.includes('tier') || q.includes('override') || q.includes('affiliate') || q.includes('commission')) {
      return "Our affiliate program offers a <strong>two-tier system</strong>: You earn <strong>30% commission</strong> on Tier 1 unlocks (borrowers who sign up with your direct link), and an additional <strong>10% override</strong> on Tier 2 (borrowers referred by agents under you). Because each borrower profile can be unlocked up to 10 times by different lenders, your earnings compound rapidly.";
    }
    if (q.includes('token') || q.includes('cost') || q.includes('price') || q.includes('wallet') || q.includes('buy')) {
      return "Tokens are FundaProperty's in-platform credits where <strong>1 token = $20 USD value</strong>. Unlocking a full borrower profile costs 10 tokens ($200 value), messaging costs 5 tokens, and phone reveal costs 5 tokens. We also offer bulk bundle discounts from 5% to 20% off!";
    }
    if (q.includes('hot lead') || q.includes('lead') || q.includes('unlock')) {
      return "A <strong>Hot Lead</strong> is an active borrower with a verified funding request. Lenders pay 10 tokens ($200 value) to unlock full borrower contact info and property data. When a lender unlocks one of your deals, they also get access to your entire active portfolio.";
    }
    if (q.includes('lender') || q.includes('verified') || q.includes('vet')) {
      return "FundaProperty uses a <strong>tiered trust model</strong>: Verified/Professional Lenders have licenses or business documentation reviewed and get a Verified badge. Private/Individual Lenders complete ID verification. New lenders receive <strong>20 free coins</strong> upon completing identity verification!";
    }
    if (q.includes('seller') || q.includes('list') || q.includes('agent')) {
      return "Sellers and real estate agents can <strong>list properties for free ($0 listing fee)</strong> and syndicate them with one click across 5 major social channels (Instagram, Facebook, X, LinkedIn, YouTube). Direct buyer matchmaking runs 24/7.";
    }
    if (q.includes('buyer') || q.includes('investor') || q.includes('borrower') || q.includes('request')) {
      return "Buyers and real estate investors can <strong>post funding requests for free</strong>. Instead of hunting down banks individually, post once and let thousands of private and hard money lenders compete to provide the best rates and terms.";
    }
    if (q.includes('training') || q.includes('learn') || q.includes('course')) {
      return "We offer <strong>Free Training</strong> for real estate investors! You can learn how to analyze deals, leverage private capital, and scale your portfolio with our comprehensive masterclass.";
    }

    return "FundaProperty is the leading marketplace connecting real estate sellers, buyers, and lenders. You can ask me about our <strong>Two-Tier Affiliate Program</strong>, <strong>Token Economics</strong>, <strong>Lender Verification</strong>, or <strong>Free Property Listings</strong>!";
  }
}

/* ==========================================================================
   7. Dev Switcher Testing Widget
   ========================================================================== */
function initDevSwitcher() {
  const launcher = document.getElementById('devSwitcherLauncher');
  const dropdown = document.getElementById('devSwitcherDropdown');
  const options = document.querySelectorAll('.dev-account-option');

  if (!launcher || !dropdown) return;

  launcher.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && !launcher.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });

  options.forEach(opt => {
    opt.addEventListener('click', () => {
      const role = opt.getAttribute('data-role');
      const name = opt.getAttribute('data-name');
      showToast(`Switched active context to: ${role} (${name})`);
      dropdown.classList.remove('open');
    });
  });
}

/* ==========================================================================
   8. Modal Dialog Controllers (Video & Wallet)
   ========================================================================== */
function initModals() {
  // Video Modal
  const videoTriggers = document.querySelectorAll('[data-open-modal="videoModal"]');
  const videoModal = document.getElementById('videoModal');
  const videoFrame = document.getElementById('videoIframe');

  videoTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (videoModal) {
        if (videoFrame) videoFrame.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
        videoModal.classList.add('open');
      }
    });
  });

  // Wallet Modal
  const walletTriggers = document.querySelectorAll('[data-open-modal="walletModal"]');
  const walletModal = document.getElementById('walletModal');

  walletTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (walletModal) {
        walletModal.classList.add('open');
      }
    });
  });

  // Generic Modal Close Handlers
  const allModals = document.querySelectorAll('.modal-backdrop');
  allModals.forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(modal));
    }
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // ESC Key Listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      allModals.forEach(modal => closeModal(modal));
      const chatPopup = document.getElementById('askFundyPopup');
      if (chatPopup) chatPopup.classList.remove('open');
    }
  });

  function closeModal(modal) {
    modal.classList.remove('open');
    if (modal.id === 'videoModal' && videoFrame) {
      videoFrame.src = '';
    }
  }
}

/* ==========================================================================
   9. Scroll Reveal Animations & Number Counters
   ========================================================================== */
function initScrollReveals() {
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}

/* ==========================================================================
   10. Wallet Demo & Bundle Purchase Simulator
   ========================================================================== */
function initWalletDemo() {
  const buyButtons = document.querySelectorAll('.btn-buy-bundle');
  const balanceDisplay = document.getElementById('walletBalanceNumber');

  buyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tokens = parseInt(btn.getAttribute('data-tokens') || '10', 10);
      const price = btn.getAttribute('data-price') || '200';

      if (balanceDisplay) {
        let current = parseInt(balanceDisplay.textContent || '175', 10);
        current += tokens;
        balanceDisplay.textContent = current;
      }

      showToast(`Success! Purchased ${tokens} tokens for $${price}. New balance updated.`);
    });
  });
}

/* ==========================================================================
   Utilities: Toast Notification & HTML Escaper
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('fpToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'fpToast';
    toast.style.cssText = `
      position: fixed;
      top: 24px;
      right: 24px;
      z-index: 3000;
      background: var(--pine, #063d27);
      color: var(--white, #fff);
      padding: 12px 20px;
      border-radius: 8px;
      font-family: Arial, sans-serif;
      font-size: 13.5px;
      font-weight: 600;
      box-shadow: 0 8px 24px rgba(6, 61, 39, 0.35);
      border: 1px solid var(--lime, #c9ff67);
      display: flex;
      align-items: center;
      gap: 10px;
      transition: opacity 0.3s ease, transform 0.3s ease;
      opacity: 0;
      transform: translateY(-10px);
    `;
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span style="color:var(--lime, #c9ff67)">●</span> ${escapeHtml(message)}`;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
  }, 3500);
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, (m) => {
    switch (m) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#039;';
      default: return m;
    }
  });
}
