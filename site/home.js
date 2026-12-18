(() => {
  const slides = [
    {
      eyebrow: "Integrated Warehousing & Transportation Solutions",
      title: "One Partner. From Warehousing to Final Delivery.",
      desc: "One team for storage, fulfillment, and transportation—so your freight moves from the rack to the door without handoffs.",
    },
    {
      eyebrow: "Flexible Transportation for Every Shipment",
      title: "The Right Vehicle for Your Delivery.",
      desc: "From box trucks to last-mile vans, we match the equipment to the freight—daily lanes, dedicated drivers, and clear ETAs.",
    },
    {
      eyebrow: "Final Delivery & Last-Mile Solutions",
      title: "From Cartons to Full Loads.",
      desc: "Residential, commercial, and facility deliveries with trained crews who treat every stop like it belongs to their own route.",
    },
    {
      eyebrow: "Smart Warehousing & Inventory Control",
      title: "Carton-Level Accuracy.",
      desc: "Barcode scanning and carton-level tracking keep inventory tight and fulfillment accurate across every dock and aisle.",
    },
  ];

  const INTERVAL = 7000;
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const slideEls = [...hero.querySelectorAll(".hero-slide")];
  const copy = document.getElementById("hero-copy");
  const eyebrow = document.getElementById("hero-eyebrow");
  const title = document.getElementById("hero-title");
  const desc = document.getElementById("hero-desc");
  const dotsWrap = hero.querySelector(".hero-dots");
  const progress = hero.querySelector(".hero-progress");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let index = 0;
  let timer = null;
  let paused = false;

  slides.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-label", `Show slide ${i + 1}`);
    if (i === 0) btn.setAttribute("aria-current", "true");
    btn.addEventListener("click", () => go(i, true));
    dotsWrap.appendChild(btn);
  });
  const dots = [...dotsWrap.querySelectorAll("button")];

  function setCopy(i) {
    const s = slides[i];
    const apply = () => {
      eyebrow.textContent = s.eyebrow;
      title.textContent = s.title;
      desc.textContent = s.desc;
      copy.classList.remove("is-switching");
    };
    if (reduceMotion) {
      apply();
      return;
    }
    copy.classList.add("is-switching");
    window.setTimeout(apply, 280);
  }

  function restartProgress() {
    if (!progress || reduceMotion) return;
    progress.classList.remove("is-running");
    void progress.offsetWidth;
    progress.classList.add("is-running");
  }

  function go(i, user) {
    index = (i + slides.length) % slides.length;
    slideEls.forEach((el, n) => el.classList.toggle("is-active", n === index));
    dots.forEach((d, n) => {
      if (n === index) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
    setCopy(index);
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
