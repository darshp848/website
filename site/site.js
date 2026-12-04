/* Single source of truth for contact links. Leave linkedin blank to hide it. */
window.SITE = {
  name: "Darsh Patel",
  email: "darshpatel469@gmail.com",
  github: "https://github.com/darshp848",
  linkedin: "https://www.linkedin.com/in/darshpatel469/",
  year: new Date().getFullYear(),
};

(function wireSite() {
  const { email, github, linkedin, year } = window.SITE;

  const pretty = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  document.querySelectorAll("[data-email]").forEach((el) => {
    if (el.tagName === "A") {
      el.href = "mailto:" + email;
      if (!el.textContent.trim()) el.textContent = email;
    } else {
      el.textContent = email;
    }
  });

  document.querySelectorAll("[data-github]").forEach((el) => {
    if (el.tagName === "A") {
      el.href = github;
      if (el.hasAttribute("data-show-url")) el.textContent = pretty(github);
    }
  });

  document.querySelectorAll("[data-linkedin]").forEach((el) => {
    if (!linkedin) {
      el.hidden = true;
      return;
    }
    if (el.tagName === "A") {
      el.href = linkedin;
      if (el.hasAttribute("data-show-url")) el.textContent = pretty(linkedin);
    }
  });

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(year);
  });

  document.querySelectorAll("[data-print]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      window.print();
    });
  });
})();

/* Section navigation for the homepage and project pages. */
(function wireNav() {
  const nav = document.getElementById("side-nav");
  const toggle = document.querySelector(".nav-toggle");
  if (!nav || !toggle) return;
  const scrim = document.querySelector(".nav-scrim");
  const root = document.documentElement;

  const setOpen = (open) => {
    root.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    if (scrim) scrim.hidden = !open;
  };

  toggle.addEventListener("click", () => setOpen(!root.classList.contains("nav-open")));
  if (scrim) scrim.addEventListener("click", () => setOpen(false));
  const wide = window.matchMedia("(min-width: 1200px)");
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a") && !wide.matches) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && root.classList.contains("nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  if (!("IntersectionObserver" in window)) return;
  const links = new Map();
  nav.querySelectorAll('a[href^="#"]').forEach((a) => {
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (target) links.set(target, a);
  });
  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
      let current = null;
      links.forEach((a, target) => {
        if (visible.has(target)) current = current || [];
        if (visible.has(target)) current.push(a);
      });
      links.forEach((a) => a.removeAttribute("aria-current"));
      if (current) {
        // Mark the first visible section, plus the first visible project group inside it.
        const top = current.find((a) => !a.closest("ul ul"));
        const sub = current.find((a) => a.closest("ul ul"));
        if (top) top.setAttribute("aria-current", "true");
        if (sub) sub.setAttribute("aria-current", "true");
      }
    },
    { rootMargin: "-20% 0px -60% 0px" }
  );
  links.forEach((_, target) => observer.observe(target));
})();

(() => {
  document.querySelectorAll(".studies").forEach((box) => {
    const btn = box.querySelector(".studies-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const open = box.classList.toggle("expanded");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Collapse" : "Expand";
    });
  });
})();
