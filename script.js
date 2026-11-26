document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Trigger Hero load animation cleanly
  if (!prefersReducedMotion) {
    document.body.classList.add("hero-animate");
  }

  // 2. Mobile navigation drawer
  const hamburger = document.querySelector(".nav-hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  if (hamburger && mobileMenu) {
    const closeMenu = () => {
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Open navigation menu");
      mobileMenu.hidden = true;
    };

    hamburger.addEventListener("click", () => {
      const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-expanded", String(!isExpanded));
      hamburger.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && hamburger.getAttribute("aria-expanded") === "true") {
        closeMenu();
        hamburger.focus();
      }
    });
  }

  // 3. Scroll reveal (IntersectionObserver, runs once)
  const revealTargets = document.querySelectorAll(".reveal, #timeline, #funnel-graph, #prelaunch-timeline");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -32px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  // 4. Interactive Example Ad Tabs + Phone Highlight Sync
  const tabs = Array.from(document.querySelectorAll(".ad-tab"));
  const panels = Array.from(document.querySelectorAll(".ad-panel"));
  const iphoneFrame = document.querySelector(".iphone-frame");
  const adZones = Array.from(document.querySelectorAll(".ad-zone"));

  const activateTab = (tab) => {
    const targetKey = tab.dataset.target;

    tabs.forEach((t) => {
      const selected = t === tab;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", String(selected));
      t.setAttribute("tabindex", selected ? "0" : "-1");
    });

    panels.forEach((panel) => {
      const match = panel.id === `panel-${targetKey}`;
      if (match) {
        panel.hidden = false;
        requestAnimationFrame(() => panel.classList.add("is-active"));
      } else {
        panel.classList.remove("is-active");
        panel.hidden = true;
      }
    });

    if (iphoneFrame) {
      iphoneFrame.setAttribute("data-active-part", targetKey);
    }

    adZones.forEach((zone) => {
      zone.classList.toggle("is-highlighted", zone.dataset.adPart === targetKey);
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));

    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex]);
      }
    });
  });

  // 5. Accessible Smooth FAQ Accordion
  const faqTriggers = Array.from(document.querySelectorAll(".faq-trigger"));

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (item) {
        item.classList.toggle("is-open", !isExpanded);
      }
    });
  });

  // 6. Interactive Funnel Graph Readout
  const funnelStages = Array.from(document.querySelectorAll(".funnel-stage"));
  const funnelReadout = document.getElementById("funnel-readout");
  const funnelMessages = {
    targeting: "City targeting — Shown only to active local buyers near Cape Coral + Fort Myers.",
    hook: "Hook — City, day, and open house hours stop buyers scrolling.",
    creative: "Creative — Real listing photos, price, and street address earn the tap.",
    outcome: "Goal — Buyers message directly or show up at your open house."
  };

  funnelStages.forEach((stage) => {
    stage.addEventListener("click", () => {
      const key = stage.dataset.funnel;
      funnelStages.forEach((item) => {
        const active = item === stage;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      if (funnelReadout && funnelMessages[key]) {
        funnelReadout.textContent = funnelMessages[key];
      }
    });
  });

  // 7. Click-to-expand Listing Gallery (no autoplay)
  const galleryTriggers = Array.from(document.querySelectorAll(".gallery-trigger"));
  galleryTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const wasExpanded = btn.classList.contains("is-expanded");
      galleryTriggers.forEach((item) => {
        item.classList.remove("is-expanded");
        item.setAttribute("aria-pressed", "false");
      });
      if (!wasExpanded) {
        btn.classList.add("is-expanded");
        btn.setAttribute("aria-pressed", "true");
      }
    });
  });
});

