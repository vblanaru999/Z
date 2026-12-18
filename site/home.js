(() => {
  const INTERVAL = 7000;
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const slideEls = [...hero.querySelectorAll(".hero-slide")];
  const dotsWrap = hero.querySelector(".hero-dots");
  const progress = hero.querySelector(".hero-progress");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = slideEls.length;

  let index = 0;
  let timer = null;
  let paused = false;

  for (let i = 0; i < count; i += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-label", `Show slide ${i + 1}`);
    if (i === 0) btn.setAttribute("aria-current", "true");
    btn.addEventListener("click", () => go(i, true));
    dotsWrap.appendChild(btn);
  }
  const dots = [...dotsWrap.querySelectorAll("button")];

  function restartProgress() {
    if (!progress || reduceMotion) return;
    progress.classList.remove("is-running");
    void progress.offsetWidth;
    progress.classList.add("is-running");
  }

  function go(i, user) {
    index = (i + count) % count;
    slideEls.forEach((el, n) => el.classList.toggle("is-active", n === index));
    dots.forEach((d, n) => {
      if (n === index) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
    restartProgress();
    if (user) arm();
  }

  function next() {
    go(index + 1, false);
  }

  function arm() {
    clearInterval(timer);
    if (reduceMotion || paused) return;
    timer = setInterval(next, INTERVAL);
    restartProgress();
  }

  hero.addEventListener("mouseenter", () => {
    paused = true;
    clearInterval(timer);
    progress?.classList.remove("is-running");
  });
  hero.addEventListener("mouseleave", () => {
    paused = false;
    arm();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(timer);
      progress?.classList.remove("is-running");
    } else if (!paused) {
      arm();
    }
  });

  const burger = document.querySelector(".burger");
  burger?.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".menu a").forEach((a) => {
    a.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
      burger?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  go(0, false);
  arm();
})();
