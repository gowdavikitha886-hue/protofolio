/* ============================================================
   VIKITHA A S — Portfolio Scripts
   ============================================================ */

/* ---------------- CONFIG (EDIT ME) ---------------- */
const CONFIG = {
  roles: [
    "AI/ML Student",
    "Full-Stack Developer",
    "Python Programmer",
    "Web Developer in Training"
  ],
  // Where the contact form sends messages (open your email app pre-filled).
  contactEmail: "gowdavikitha886@gmail.com",
  typeSpeed: 70,
  typePause: 1600,
  // How far down the page before the back-to-top button appears.
  toTopOffset: 420,
  toastDuration: 2400
};

/* ---------------- Helpers ---------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ---------------- Header: scrolled state ---------------- */
const nav = $("#nav");
const progress = $("#scrollProgress");
const toTop = $("#toTop");

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 10);

  if (toTop) {
    toTop.classList.toggle("is-visible", y > CONFIG.toTopOffset);
  }

  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (total > 0) {
    progress.style.width = `${(y / total) * 100}%`;
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------------- Mobile menu ---------------- */
const toggle = $("#navToggle");
const menu = $("#navMenu");

function closeMenu() {
  menu.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open menu");
}

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

$$(".nav__link", menu).forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains("is-open")) {
    closeMenu();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

/* ---------------- Active nav link ---------------- */
const sections = $$("section[id]");
const navLinks = $$(".nav__link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
);

sections.forEach((sec) => sectionObserver.observe(sec));

/* ---------------- Scroll reveal ---------------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

$$(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------------- Typing effect for hero roles ---------------- */
const typeWrap = $("#typeWrap");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

document.addEventListener("DOMContentLoaded", () => startTyping());

function typeStep() {
  if (!typeWrap) return;

  const word = CONFIG.roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typeWrap.textContent = word.slice(0, charIndex);
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeStep, CONFIG.typePause);
      return;
    }
    setTimeout(typeStep, CONFIG.typeSpeed);
  } else {
    charIndex--;
    typeWrap.textContent = word.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % CONFIG.roles.length;
      setTimeout(typeStep, 350);
      return;
    }
    setTimeout(typeStep, CONFIG.typeSpeed / 2);
  }
}

function startTyping() {
  if (typeWrap) setTimeout(typeStep, 600);
}

/* ---------------- Animated counters ---------------- */
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      animateCount(el);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);

$$(".stat__value[data-count]").forEach((el) => counterObserver.observe(el));

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1200;
  const start = performance.now();

  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
    el.textContent = Math.round(target * eased);
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------------- Contact form ---------------- */
const form = $("#contactForm");

if (form) {
  const status = document.createElement("p");
  status.className = "form__status";
  status.setAttribute("role", "status");
  form.appendChild(status);

  const setStatus = (msg, ok) => {
    status.textContent = msg;
    status.classList.add("is-visible");
    status.classList.toggle("form__status--ok", ok);
    status.classList.toggle("form__status--err", !ok);
  };

  const markInvalid = (field) => field.classList.add("invalid");

  $('input[type="email"]', form).addEventListener("blur", (e) => {
    const input = e.target;
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
    if (input.value && !ok) {
      markInvalid(input);
      setStatus("Please enter a valid email address.", false);
    } else {
      input.classList.remove("invalid");
      status.classList.remove("is-visible");
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.elements.name;
    const email = form.elements.email;
    const message = form.elements.message;
    let valid = true;

    [name, email, message].forEach((f) => f.classList.remove("invalid"));

    if (!name.value.trim()) {
      markInvalid(name);
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      markInvalid(email);
      valid = false;
    }
    if (!message.value.trim()) {
      markInvalid(message);
      valid = false;
    }

    if (!valid) {
      setStatus("Please fill in all fields correctly.", false);
      const firstInvalid = $(".invalid", form);
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name.value.trim()}`);
    const body = encodeURIComponent(
      `Hi Vikitha,\n\n${message.value.trim()}\n\n— ${name.value.trim()} (${email.value.trim()})`
    );
    window.location.href = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;

    setStatus("Opening your email app… if nothing happens, contact me directly at " + CONFIG.contactEmail + ".", true);
    form.reset();
  });
}

/* ---------------- Back to top ---------------- */
if (toTop) {
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------- Light / dark theme ---------------- */
const themeToggle = $("#themeToggle");
const root = document.documentElement;

function currentTheme() {
  return root.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme, persist) {
  root.setAttribute("data-theme", theme);

  if (themeToggle) {
    const isLight = theme === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  }

  if (persist) {
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* private browsing: ignore */
    }
  }
}

function applyThemeAnimated(theme, persist) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!document.startViewTransition || reduceMotion || !themeToggle) {
    applyTheme(theme, persist);
    return;
  }

  const rect = themeToggle.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = document.startViewTransition(() => applyTheme(theme, persist));

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 620,
          easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    })
    .catch(() => {});
}

if (themeToggle) {
  applyTheme(currentTheme(), false);

  themeToggle.addEventListener("click", () => {
    applyThemeAnimated(currentTheme() === "light" ? "dark" : "light", true);
  });

  // Follow the OS setting only while the visitor has not chosen a theme.
  const scheme = window.matchMedia("(prefers-color-scheme: light)");
  const onSchemeChange = (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (err) {
      /* ignore */
    }
    if (!saved) applyTheme(e.matches ? "light" : "dark", false);
  };

  if (scheme.addEventListener) scheme.addEventListener("change", onSchemeChange);
  else if (scheme.addListener) scheme.addListener(onSchemeChange);
}

/* ---------------- Project filter + search ---------------- */
const projectGrid = $("#projectsGrid");
const filterChips = $$(".filter-chip");
const searchInput = $("#projectSearch");
const emptyState = $("#projectEmpty");

if (projectGrid && filterChips.length) {
  const projects = $$(".project", projectGrid).map((el) => ({
    el,
    cats: (el.dataset.cats || "").split(/\s+/).filter(Boolean),
    haystack: [
      $("h3", el),
      $(".project__body p", el),
      $(".project__tags", el)
    ]
      .filter(Boolean)
      .map((node) => node.textContent)
      .join(" ")
      .toLowerCase()
  }));

  let activeFilter = "all";

  function renderProjects() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visible = 0;

    projects.forEach(({ el, cats, haystack }) => {
      const matchesFilter = activeFilter === "all" || cats.includes(activeFilter);
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesFilter && matchesQuery;

      el.hidden = !show;
      if (show) visible++;
    });

    if (emptyState) emptyState.hidden = visible !== 0;
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";

      filterChips.forEach((other) => {
        const isActive = other === chip;
        other.classList.toggle("is-active", isActive);
        other.setAttribute("aria-pressed", String(isActive));
      });

      renderProjects();
    });
  });

  if (searchInput) {
    let debounce;
    searchInput.addEventListener("input", () => {
      clearTimeout(debounce);
      debounce = setTimeout(renderProjects, 120);
    });
  }

  renderProjects();
}

/* ---------------- Copy to clipboard + toast ---------------- */
const toast = $("#toast");
const toastText = $("#toastText");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  if (toastText) toastText.textContent = message;

  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), CONFIG.toastDuration);
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  // Fallback for file:// and older browsers.
  return new Promise((resolve, reject) => {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();

    try {
      document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
    } catch (err) {
      reject(err);
    } finally {
      document.body.removeChild(helper);
    }
  });
}

$$("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await copyText(value);
      showToast("Copied to clipboard");
    } catch (err) {
      showToast(`Copy failed - please email ${value} directly`);
    }
  });
});

/* ---------------- Print resume ---------------- */
const printBtn = $("#printResume");
if (printBtn) {
  printBtn.addEventListener("click", () => window.print());
}

/* ---------------- Footer year ---------------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------------- Staggered card reveals ---------------- */
const staggerGroups = $$(".projects__grid, .skills__grid, .achievements__grid, .testimonials__grid, .timeline");

staggerGroups.forEach((group) => {
  const items = Array.from(group.children).filter((el) => el.classList.contains("reveal"));
  items.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 55, 550)}ms`;
  });
});

/* ---------------- Hero pointer spotlight ---------------- */
const hero = $(".hero");

if (hero && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty("--hero-x", `${e.clientX - rect.left}px`);
    hero.style.setProperty("--hero-y", `${e.clientY - rect.top}px`);
  });
}

/* ---------------- Button ripple ---------------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn) return;

  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement("span");

  ripple.className = "ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

  btn.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
});