(() => {
  const navbar = document.querySelector('.navbar');
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const setNavState = () => {
    if (!navbar) return;
    const scrolled = window.scrollY > 12;
    navbar.classList.toggle('nav-scrolled', scrolled);
  };

  setNavState();
  window.addEventListener('scroll', setNavState, { passive: true });

  const getNavOffset = () => {
    if (!navbar) return 0;
    const rect = navbar.getBoundingClientRect();
    return Math.ceil(rect.height + 10);
  };

  const collapseMenuIfOpen = () => {
    const menu = document.getElementById('navMenu');
    if (!menu) return;
    if (!menu.classList.contains('show')) return;
    const collapse = bootstrap.Collapse.getOrCreateInstance(menu);
    collapse.hide();
  };

  document.querySelectorAll('[data-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = getNavOffset();
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      collapseMenuIfOpen();
    });
  });

  const featureData = {
    'smart-connect': {
      icon: 'bi-diagram-3',
      title: 'Smart Connect',
      text: 'Integrate systems, unify data, and automate workflows across teams with secure connectors.',
      progress: 78,
      bullets: [
        { icon: 'bi-link-45deg', title: 'Unified Integrations', text: 'Connect apps, APIs, and services with minimal configuration.' },
        { icon: 'bi-fingerprint', title: 'Secure by Default', text: 'Encryption, audit logs, and role-based access built in.' },
        { icon: 'bi-lightning', title: 'Fast Automation', text: 'Reduce manual tasks with triggers and smart routing rules.' },
        { icon: 'bi-graph-up', title: 'Operational Insights', text: 'Dashboards that highlight trends and bottlenecks.' }
      ]
    },
    'digital-desk': {
      icon: 'bi-window',
      title: 'Digital Desk',
      text: 'Centralize support, streamline tickets, and keep stakeholders informed with a unified service desk.',
      progress: 84,
      bullets: [
        { icon: 'bi-inboxes', title: 'Unified Requests', text: 'One intake channel for issues, tasks, and service requests.' },
        { icon: 'bi-clock-history', title: 'Faster Resolution', text: 'SLA-aware routing and escalation reduce response times.' },
        { icon: 'bi-person-check', title: 'Self-Service', text: 'Knowledge base and automated answers for common issues.' },
        { icon: 'bi-clipboard-data', title: 'Clear Reporting', text: 'Real-time metrics for workload, performance, and trends.' }
      ]
    },
    'modern-route': {
      icon: 'bi-signpost-split',
      title: 'Modern Route',
      text: 'Optimize delivery pipelines and infrastructure paths with observability and automated policies.',
      progress: 72,
      bullets: [
        { icon: 'bi-git', title: 'CI/CD Ready', text: 'Build, test, and deploy with consistent pipelines and guardrails.' },
        { icon: 'bi-activity', title: 'Observability', text: 'Tracing, logs, and metrics that explain what’s happening fast.' },
        { icon: 'bi-shield-check', title: 'Policy Automation', text: 'Compliance and security checks built into every release.' },
        { icon: 'bi-speedometer2', title: 'Performance Tuning', text: 'Reduce latency with caching, scaling, and infrastructure optimization.' }
      ]
    }
  };

  const featureTitle = document.getElementById('featureTitle');
  const featureText = document.getElementById('featureText');
  const featureBullets = document.getElementById('featureBullets');
  const featureProgressBar = document.getElementById('featureProgressBar');
  const featureProgressLabel = document.getElementById('featureProgressLabel');
  const featurePanelIcon = document.querySelector('.feature-panel-icon i');

  const renderFeature = (key) => {
    const data = featureData[key];
    if (!data) return;

    if (featureTitle) featureTitle.textContent = data.title;
    if (featureText) featureText.textContent = data.text;
    if (featurePanelIcon) featurePanelIcon.className = `bi ${data.icon}`;

    if (featureProgressBar) {
      featureProgressBar.style.width = '0%';
      requestAnimationFrame(() => {
        featureProgressBar.style.width = `${data.progress}%`;
      });
    }
    if (featureProgressLabel) featureProgressLabel.textContent = `${data.progress}%`;

    if (featureBullets) {
      featureBullets.innerHTML = data.bullets
        .map(
          (b) =>
            `<div class="col-md-6">
              <div class="bullet-card">
                <div class="bullet-icon"><i class="bi ${b.icon}"></i></div>
                <div>
                  <div class="bullet-title">${b.title}</div>
                  <div class="bullet-text">${b.text}</div>
                </div>
              </div>
            </div>`
        )
        .join('');
    }
  };

  document.querySelectorAll('[data-feature-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-feature-tab]').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      const key = btn.getAttribute('data-feature-tab');
      if (key) renderFeature(key);
    });
  });

  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');

  let slideIndex = 0;
  let slideStepPx = 0;

  const computeStep = () => {
    if (!track) return;
    const first = track.querySelector('.testimonial-card');
    if (!first) return;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
    slideStepPx = first.getBoundingClientRect().width + gap;
  };

  const maxIndex = () => {
    if (!track) return 0;
    const cards = track.querySelectorAll('.testimonial-card');
    if (!cards.length) return 0;
    const slider = track.parentElement;
    if (!slider) return Math.max(0, cards.length - 1);

    const visibleCount = Math.max(1, Math.floor(slider.getBoundingClientRect().width / (slideStepPx || 1)));
    return Math.max(0, cards.length - visibleCount);
  };

  const renderSlider = () => {
    if (!track) return;
    computeStep();
    const m = maxIndex();
    slideIndex = Math.min(Math.max(slideIndex, 0), m);
    const x = -(slideIndex * (slideStepPx || 0));
    track.style.transform = `translateX(${x}px)`;
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      slideIndex -= 1;
      renderSlider();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      slideIndex += 1;
      renderSlider();
    });
  }

  window.addEventListener('resize', () => {
    renderSlider();
  });

  renderFeature('smart-connect');
  renderSlider();
})();
