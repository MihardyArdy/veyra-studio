import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createWhatsAppIntent, type WhatsAppContext } from '../lib/whatsapp';
import { CONVERSION_CONTENT, SERVICES, SITE_CONFIG } from '../data/veyra-content';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(pointer: fine)').matches;

let lenisInstance: Lenis | null = null;
let openOverlays = 0;

function lockBodyScroll(): void {
  openOverlays += 1;
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  lenisInstance?.stop();
}

function unlockBodyScroll(): void {
  openOverlays = Math.max(0, openOverlays - 1);
  if (openOverlays === 0) {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    lenisInstance?.start();
  }
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'textarea:not([disabled])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter((el) => {
    if (el.closest('[hidden]')) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden' && el.getClientRects().length > 0;
  });
}

function trapFocus(event: KeyboardEvent, container: HTMLElement): void {
  if (event.key !== 'Tab') return;
  const focusables = getFocusableElements(container);
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (event.shiftKey) {
    if (active === first || !container.contains(active)) {
      event.preventDefault();
      last.focus();
    }
  } else if (active === last || !container.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}

/* --------------------------------------------------------------------------
   1. Smooth Scroll (Lenis — Desktop Fine Pointer Only, Disabled for Reduced Motion)
   -------------------------------------------------------------------------- */
function initSmoothScroll(): void {
  if (prefersReducedMotion || !isFinePointer) return;

  lenisInstance = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    syncTouch: false,
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time: number) => {
    lenisInstance?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling integrated with Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();
      lenisInstance?.scrollTo(target, {
        offset: href === '#top' ? 0 : -64,
        duration: 1.1,
      });
    });
  });
}

/* --------------------------------------------------------------------------
   2. Persistent Header Scroll State & Active Anchor Indication
   -------------------------------------------------------------------------- */
function initHeader(): void {
  const header = document.getElementById('site-header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 80);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  const sectionIds = navLinks.map((link) => link.dataset.navLink).filter(Boolean) as string[];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  if (sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length === 0) return;

      const activeId = visible[0].target.id;
      navLinks.forEach((link) => {
        if (link.dataset.navLink === activeId) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    },
    { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   3. GSAP Choreography & ScrollTrigger (Strict Reduced Motion Safeguards)
   -------------------------------------------------------------------------- */
function initAnimations(): void {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Hero Initial Load (within 1.4s image / 0.85s text)
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .to(
        '.hero-media-inner',
        {
          scale: 1,
          duration: 1.4,
          ease: 'power2.out',
        },
        0
      )
      .to(
        '.hero-reveal-line',
        {
          y: '0%',
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
        },
        0.04
      )
      .to(
        '.hero-reveal-cta',
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
        },
        0.18
      );

    // Hero Scroll-Linked Parallax (Image only, text anchored cleanly)
    const heroParallax = document.getElementById('hero-parallax');
    const heroSection = document.getElementById('top');
    if (heroParallax && heroSection) {
      gsap.to(heroParallax, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Manifesto Vertical Micro-Parallax
    const manifestoParallax = document.querySelector<HTMLElement>('.manifesto-parallax');
    if (manifestoParallax) {
      gsap.fromTo(
        manifestoParallax,
        { y: -24 },
        {
          y: 24,
          ease: 'none',
          scrollTrigger: {
            trigger: manifestoParallax.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Curtain Clip-Path Reveals (Manifesto + Concept Cards)
    gsap.utils.toArray<HTMLElement>('.curtain-reveal').forEach((el, index) => {
      gsap.to(el, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.05,
        delay: (index % 2) * 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      });
    });

    // Editorial Hairline Rule Draws
    gsap.utils.toArray<HTMLElement>('.rule-draw-x').forEach((el, index) => {
      gsap.to(el, {
        scaleX: 1,
        duration: 0.75,
        delay: (index % 4) * 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // General Scroll Fade-Up Reveals
    gsap.utils.toArray<HTMLElement>('.scroll-fade-up').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // Section 06 Process Scrubbed Progress Line
    const processTimeline = document.getElementById('process-timeline');
    const progressX = document.getElementById('process-progress-x');
    const progressY = document.getElementById('process-progress-y');
    const stages = Array.from(document.querySelectorAll<HTMLElement>('[data-process-stage]'));

    if (processTimeline && stages.length > 0) {
      const updateStages = (progress: number) => {
        stages.forEach((stage, i) => {
          const threshold = i / Math.max(1, stages.length - 1);
          const reached = progress >= Math.max(0, threshold - 0.08);
          stage.classList.toggle('is-reached', reached);
          const dot = stage.querySelector<HTMLElement>('.process-stage-dot');
          if (dot) {
            dot.style.backgroundColor = reached ? '#6D5438' : '#FAF8F4';
          }
        });
      };

      updateStages(0.05);

      const st = ScrollTrigger.create({
        trigger: processTimeline,
        start: 'top 76%',
        end: 'bottom 58%',
        scrub: true,
        onUpdate: (self) => {
          if (progressX) gsap.set(progressX, { scaleX: self.progress });
          if (progressY) gsap.set(progressY, { scaleY: self.progress });
          updateStages(self.progress);
        },
      });

      return () => {
        st.kill();
      };
    }
  });

  // Reduced-motion fallback: ensure progress line and stage colors remain readable
  mm.add('(prefers-reduced-motion: reduce)', () => {
    const progressX = document.getElementById('process-progress-x');
    const progressY = document.getElementById('process-progress-y');
    if (progressX) progressX.style.transform = 'scaleX(1)';
    if (progressY) progressY.style.transform = 'scaleY(1)';
    document.querySelectorAll<HTMLElement>('[data-process-stage]').forEach((stage) => {
      stage.classList.add('is-reached');
    });
  });

  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
}

/* --------------------------------------------------------------------------
   4. Section 03 Services Interactive Ruled Index & Sticky Preview
   -------------------------------------------------------------------------- */
function initServices(): void {
  const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-service-item]'));
  const previews = Array.from(document.querySelectorAll<HTMLElement>('[data-service-preview]'));
  const previewCode = document.getElementById('service-preview-code');
  const previewTitle = document.getElementById('service-preview-title');
  if (rows.length === 0) return;

  const isDesktopPointer = () => window.matchMedia('(min-width: 1024px)').matches;

  function setActiveService(serviceId: string): void {
    const meta = SERVICES.find((s) => s.id === serviceId);
    if (!meta) return;

    rows.forEach((row) => {
      const id = row.dataset.serviceItem;
      const active = id === serviceId;
      row.dataset.active = active ? 'true' : 'false';

      const trigger = row.querySelector<HTMLButtonElement>('[data-service-trigger]');
      const panel = row.querySelector<HTMLElement>('[data-service-panel]');
      const code = row.querySelector<HTMLElement>('[data-service-code]');

      trigger?.setAttribute('aria-expanded', active ? 'true' : 'false');
      if (panel) panel.dataset.open = active ? 'true' : 'false';
      if (code) {
        code.classList.toggle('text-[#6D5438]', active);
        code.classList.toggle('text-[#57524A]', !active);
      }
    });

    previews.forEach((layer) => {
      const active = layer.dataset.servicePreview === serviceId;
      layer.classList.toggle('is-active', active);
      layer.setAttribute('aria-hidden', active ? 'false' : 'true');
    });

    if (previewCode) previewCode.textContent = `${meta.code} / 04`;
    if (previewTitle) previewTitle.textContent = meta.title;
  }

  rows.forEach((row) => {
    const serviceId = row.dataset.serviceItem;
    if (!serviceId) return;
    const trigger = row.querySelector<HTMLButtonElement>('[data-service-trigger]');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isAlreadyOpen = row.dataset.active === 'true';
      if (!isDesktopPointer() && isAlreadyOpen) {
        // Allow touch users to collapse accordion cleanly
        row.dataset.active = 'false';
        trigger.setAttribute('aria-expanded', 'false');
        const panel = row.querySelector<HTMLElement>('[data-service-panel]');
        if (panel) panel.dataset.open = 'false';
        return;
      }
      setActiveService(serviceId);
    });

    // Hover preview on desktop fine pointers only
    row.addEventListener('mouseenter', () => {
      if (isDesktopPointer() && isFinePointer) {
        setActiveService(serviceId);
      }
    });

    trigger.addEventListener('focus', () => {
      if (isDesktopPointer()) {
        setActiveService(serviceId);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Mobile Full-Screen Menu Overlay (Focus Trap + Escape)
   -------------------------------------------------------------------------- */
function initMobileMenu(): void {
  const overlay = document.getElementById('mobile-menu-overlay');
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  if (!overlay || !openBtn || !closeBtn) return;

  let lastTrigger: HTMLElement | null = null;
  let isOpen = false;

  const openMenu = () => {
    if (isOpen) return;
    isOpen = true;
    lastTrigger = document.activeElement as HTMLElement | null;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    lockBodyScroll();
    window.setTimeout(() => closeBtn.focus(), 60);
  };

  const closeMenu = (restoreFocus = true) => {
    if (!isOpen) return;
    isOpen = false;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    unlockBodyScroll();
    if (restoreFocus && lastTrigger) {
      lastTrigger.focus();
    }
  };

  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', () => closeMenu(true));

  overlay.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-link]').forEach((link) => {
    link.addEventListener('click', () => closeMenu(false));
  });

  overlay.querySelectorAll<HTMLElement>('[data-close-mobile-menu]').forEach((btn) => {
    btn.addEventListener('click', () => closeMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu(true);
      return;
    }
    trapFocus(e, overlay);
  });
}

/* --------------------------------------------------------------------------
   6. Section 04 Concept Drawer (Gallery Switcher, Focus Trap, Escape)
   -------------------------------------------------------------------------- */
function initConceptDrawer(): { isOpen: () => boolean } {
  const drawer = document.getElementById('concept-drawer');
  const closeBtn = document.getElementById('concept-drawer-close');
  const scrollContainer = document.getElementById('concept-drawer-scroll');
  const codeBadge = document.getElementById('concept-drawer-code');
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-concept-panel]'));
  if (!drawer || !closeBtn || panels.length === 0) return { isOpen: () => false };

  let lastTrigger: HTMLElement | null = null;
  let isOpen = false;

  // Initialize inner multi-frame galleries
  panels.forEach((panel) => {
    const galleryRoot = panel.querySelector<HTMLElement>('[data-gallery-root]');
    if (!galleryRoot) return;
    const slides = Array.from(galleryRoot.querySelectorAll<HTMLElement>('[data-gallery-slide]'));
    if (slides.length <= 1) return;

    const prevBtn = galleryRoot.querySelector<HTMLButtonElement>('[data-gallery-prev]');
    const nextBtn = galleryRoot.querySelector<HTMLButtonElement>('[data-gallery-next]');
    const counter = galleryRoot.querySelector<HTMLElement>('[data-gallery-counter]');
    const captionEl = galleryRoot.querySelector<HTMLElement>('[data-gallery-caption]');
    const captionsData = galleryRoot.querySelector<HTMLElement>('[data-gallery-captions]');
    const captions: string[] = captionsData?.textContent
      ? JSON.parse(captionsData.textContent)
      : [];

    let current = 0;

    const showSlide = (nextIdx: number) => {
      current = (nextIdx + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('opacity-100', active);
        slide.classList.toggle('z-10', active);
        slide.classList.toggle('opacity-0', !active);
        slide.classList.toggle('z-0', !active);
        slide.classList.toggle('pointer-events-none', !active);
      });
      if (counter) counter.textContent = `0${current + 1} / 0${slides.length}`;
      if (captionEl && captions[current]) captionEl.textContent = captions[current];
    };

    prevBtn?.addEventListener('click', () => showSlide(current - 1));
    nextBtn?.addEventListener('click', () => showSlide(current + 1));
  });

  const openDrawer = (conceptId: string, trigger: HTMLElement) => {
    const targetPanel = panels.find((p) => p.dataset.conceptPanel === conceptId);
    if (!targetPanel) return;

    panels.forEach((p) => {
      p.hidden = p !== targetPanel;
    });

    if (codeBadge) {
      codeBadge.textContent = targetPanel.dataset.conceptCode ?? 'VS—01';
    }
    if (scrollContainer) {
      scrollContainer.scrollTop = 0;
    }

    lastTrigger = trigger;
    if (!isOpen) {
      isOpen = true;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      lockBodyScroll();
    }
    window.setTimeout(() => closeBtn.focus(), 80);
  };

  const closeDrawer = () => {
    if (!isOpen) return;
    isOpen = false;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    unlockBodyScroll();
    lastTrigger?.focus();
  };

  document.querySelectorAll<HTMLButtonElement>('[data-concept-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const conceptId = btn.dataset.conceptOpen;
      if (conceptId) openDrawer(conceptId, btn);
    });
  });

  closeBtn.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    // Allow modal stacked on top of drawer to handle Escape/Tab first
    if (document.getElementById('wa-sim-modal')?.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer();
      return;
    }
    trapFocus(e, drawer);
  });

  return { isOpen: () => isOpen };
}

/* --------------------------------------------------------------------------
   7. Simulated WhatsApp Modal (Zero Fake Numbers in Demo Mode)
   -------------------------------------------------------------------------- */
function initWhatsAppSimulation(): void {
  const modal = document.getElementById('wa-sim-modal');
  const closeBtn = document.getElementById('wa-sim-close');
  const dismissBtn = document.getElementById('wa-sim-dismiss');
  const contextEl = document.getElementById('wa-sim-context');
  const messageEl = document.getElementById('wa-sim-message');
  const copyBtn = document.getElementById('wa-sim-copy');
  const copyLabel = document.getElementById('wa-sim-copy-label');
  const copyDefaultIcon = copyBtn?.querySelector<HTMLElement>('.wa-copy-default');
  const copyDoneIcon = copyBtn?.querySelector<HTMLElement>('.wa-copy-done');
  const liveEl = document.getElementById('wa-sim-live');
  if (!modal || !closeBtn || !contextEl || !messageEl) return;

  let lastTrigger: HTMLElement | null = null;
  let currentMessage = '';
  let isOpen = false;
  let resetTimer: number | undefined;

  const resetCopyState = () => {
    if (copyLabel) copyLabel.textContent = 'Salin Draf Pesan';
    copyDefaultIcon?.classList.remove('hidden');
    copyDoneIcon?.classList.add('hidden');
  };

  const openModal = (context: WhatsAppContext, trigger: HTMLElement) => {
    const intent = createWhatsAppIntent(context);
    if (intent.mode === 'live' && intent.href) {
      window.open(intent.href, '_blank', 'noopener,noreferrer');
      return;
    }

    currentMessage = intent.message;
    contextEl.textContent = intent.contextLabel;
    messageEl.textContent = intent.message;
    resetCopyState();

    lastTrigger = trigger;
    if (!isOpen) {
      isOpen = true;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      lockBodyScroll();
    }
    window.setTimeout(() => closeBtn.focus(), 60);
  };

  const closeModal = () => {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    unlockBodyScroll();
    lastTrigger?.focus();
  };

  document.querySelectorAll<HTMLElement>('[data-wa-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const kind = trigger.dataset.waTrigger;
      if (kind === 'service') {
        openModal({ type: 'service', name: trigger.dataset.waName ?? 'Konsultasi Desain' }, trigger);
      } else if (kind === 'concept') {
        openModal(
          {
            type: 'concept',
            name: trigger.dataset.waName ?? 'Studi Konsep',
            code: trigger.dataset.waCode,
          },
          trigger
        );
      } else {
        openModal({ type: 'general', label: trigger.dataset.waLabel }, trigger);
      }
    });
  });

  copyBtn?.addEventListener('click', async () => {
    const ok = await copyText(currentMessage);
    if (!ok) {
      if (liveEl) {
        liveEl.textContent = 'Papan klip tidak tersedia. Silakan salin draf pesan secara manual.';
      }
      if (copyLabel) copyLabel.textContent = 'Salin Manual';
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(resetCopyState, 2400);
      return;
    }

    if (copyLabel) copyLabel.textContent = CONVERSION_CONTENT.copiedLabel;
    copyDefaultIcon?.classList.add('hidden');
    copyDoneIcon?.classList.remove('hidden');
    if (liveEl) liveEl.textContent = 'Draf pesan konsultasi disalin ke papan klip.';

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(resetCopyState, 2200);
  });

  closeBtn.addEventListener('click', closeModal);
  dismissBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    trapFocus(e, modal);
  });
}

/* --------------------------------------------------------------------------
   8. Demo Notice Modal (Privacy Policy & Instagram Placeholder)
   -------------------------------------------------------------------------- */
function initNoticeModal(): void {
  const modal = document.getElementById('notice-modal');
  const closeBtn = document.getElementById('notice-modal-close');
  const dismissBtn = document.getElementById('notice-modal-dismiss');
  const labelEl = document.getElementById('notice-modal-label');
  const headingEl = document.getElementById('notice-modal-heading');
  const bodyEl = document.getElementById('notice-modal-body');
  if (!modal || !closeBtn || !labelEl || !headingEl || !bodyEl) return;

  let lastTrigger: HTMLElement | null = null;
  let isOpen = false;

  const notices: Record<string, { label: string; heading: string; body: string }> = {
    privacy: {
      label: 'Mode Demonstrasi',
      heading: 'Kebijakan Privasi',
      body: 'Veyra Studio adalah website demonstrasi portofolio fiktif. Situs ini tidak mengumpulkan data pribadi, tidak memasang pelacak pihak ketiga, dan tidak menyimpan formulir konsultasi. Dokumen kebijakan privasi final wajib ditambahkan sebelum peluncuran produksi.',
    },
    instagram: {
      label: 'Tautan Placeholder',
      heading: 'Akun Instagram Belum Ditautkan',
      body: `${SITE_CONFIG.demoDisclaimer} Tidak ada akun media sosial fiktif yang ditautkan pada mode demonstrasi ini.`,
    },
  };

  const openNotice = (key: string, trigger: HTMLElement) => {
    const content = notices[key];
    if (!content) return;
    labelEl.textContent = content.label;
    headingEl.textContent = content.heading;
    bodyEl.textContent = content.body;
    lastTrigger = trigger;
    isOpen = true;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    lockBodyScroll();
    window.setTimeout(() => closeBtn.focus(), 60);
  };

  const closeNotice = () => {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    unlockBodyScroll();
    lastTrigger?.focus();
  };

  document.querySelectorAll<HTMLElement>('[data-notice-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.noticeOpen;
      if (key) openNotice(key, btn);
    });
  });

  closeBtn.addEventListener('click', closeNotice);
  dismissBtn?.addEventListener('click', closeNotice);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeNotice();
  });
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeNotice();
      return;
    }
    trapFocus(e, modal);
  });
}

/* --------------------------------------------------------------------------
   9. Section 07 FAQ Single-Open Accordion
   -------------------------------------------------------------------------- */
function initFaq(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-faq-item]'));
  if (items.length === 0) return;

  items.forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-faq-trigger]');
    const panel = item.querySelector<HTMLElement>('[data-faq-panel]');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const willOpen = trigger.getAttribute('aria-expanded') !== 'true';

      items.forEach((other) => {
        const otherTrigger = other.querySelector<HTMLButtonElement>('[data-faq-trigger]');
        const otherPanel = other.querySelector<HTMLElement>('[data-faq-panel]');
        otherTrigger?.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.dataset.open = 'false';
      });

      if (willOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.dataset.open = 'true';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. Copy Studio Email Inline Feedback (2200ms)
   -------------------------------------------------------------------------- */
function initCopyEmail(): void {
  const btn = document.getElementById('copy-email-btn');
  const label = document.getElementById('copy-email-label');
  const live = document.getElementById('copy-email-live');
  const defaultIcon = btn?.querySelector<HTMLElement>('.copy-icon-default');
  const doneIcon = btn?.querySelector<HTMLElement>('.copy-icon-done');
  if (!btn || !label) return;

  let timer: number | undefined;

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email ?? SITE_CONFIG.emailPlaceholder;
    const ok = await copyText(email);
    if (!ok) {
      label.textContent = email;
      if (live) live.textContent = `Silakan salin manual alamat email ${email}.`;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        label.textContent = CONVERSION_CONTENT.copyEmailCta;
      }, 3200);
      return;
    }

    label.textContent = CONVERSION_CONTENT.copiedLabel;
    defaultIcon?.classList.add('hidden');
    doneIcon?.classList.remove('hidden');
    if (live) live.textContent = `Email studio ${email} disalin.`;

    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      label.textContent = CONVERSION_CONTENT.copyEmailCta;
      defaultIcon?.classList.remove('hidden');
      doneIcon?.classList.add('hidden');
    }, 2200);
  });
}

/* --------------------------------------------------------------------------
   11. Mobile Sticky Bottom CTA Bar (IntersectionObserver: after Hero, before Sec 07)
   -------------------------------------------------------------------------- */
function initMobileStickyBar(): void {
  const bar = document.getElementById('mobile-sticky-cta');
  const hero = document.getElementById('top');
  const footerSection = document.getElementById('kontak');
  if (!bar || !hero || !footerSection) return;

  let heroVisible = true;
  let footerVisible = false;

  const updateBar = () => {
    const show = !heroVisible && !footerVisible;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', show ? 'false' : 'true');
  };

  const heroObserver = new IntersectionObserver(
    ([entry]) => {
      heroVisible = entry.isIntersecting;
      updateBar();
    },
    { threshold: 0.1 }
  );

  const footerObserver = new IntersectionObserver(
    ([entry]) => {
      footerVisible = entry.isIntersecting;
      updateBar();
    },
    { threshold: 0 }
  );

  heroObserver.observe(hero);
  footerObserver.observe(footerSection);
}

// Boot all modules cleanly
initSmoothScroll();
initHeader();
initAnimations();
initServices();
initMobileMenu();
initConceptDrawer();
initWhatsAppSimulation();
initNoticeModal();
initFaq();
initCopyEmail();
initMobileStickyBar();
