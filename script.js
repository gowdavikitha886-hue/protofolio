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
  typePause: 1600
};

/* ---------------- Helpers ---------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ---------------- Header: scrolled state ---------------- */
const nav = $("#nav");
const progress = $("#scrollProgress");

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 10);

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

/* ---------------- Footer year ---------------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());