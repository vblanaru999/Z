{
  // mobile menu
  const hdr = document.querySelector('.hdr');
  const burger = document.querySelector('.burger');
  if (burger) burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
  });

  // header turns solid after scrolling past the top of the home hero
  const hdr2 = document.querySelector('.hdr.over');
  if (hdr2) { const f = () => hdr2.classList.toggle('solid', scrollY > 60); f(); addEventListener('scroll', f, { passive: true }); }

  // reveal on scroll
  const io = new IntersectionObserver((es) => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.classList.contains('steps')) e.target.style.setProperty('--p', '100%');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px 25% 0px' });
  document.querySelectorAll('.rv,.steps').forEach(el => io.observe(el));

  // launch card progress
  const bar = document.querySelector('.card-launch .bar i');
  if (bar) setTimeout(() => { bar.style.width = '74%'; }, 400);

  // US map
  const NS = 'http://www.w3.org/2000/svg';
  document.querySelectorAll('svg.usmap').forEach(svg => {
    if (!window.MAP) return;
    const labels = svg.dataset.labels === 'all';
    const lanes = svg.dataset.lanes !== 'off';
    let s = '';
    for (const [x, y] of MAP.dots) s += `<circle class="dot" cx="${x}" cy="${y}" r="3.2" style="--d:${(x / 950 * .9 + (y / 500) * .25).toFixed(2)}s"/>`;
    const hubs = MAP.hubs;
    if (lanes) {
      const from = { aub: hubs[0], lv: hubs[1], bt: hubs[2], st: hubs[3], hou: hubs[4], chi: hubs[5], la: hubs[8] };
      const pairs = [[from.aub, from.bt], [from.aub, from.st], [from.st, from.la], [from.la, from.lv], [from.lv, from.hou], [from.bt, from.chi], [from.hou, from.chi], [from.chi, {x: 870, y: 168}], [from.hou, {x: 760, y: 330}], [from.chi, {x: 700, y: 300}], [from.lv, {x: 330, y: 200}], [from.hou, {x: 640, y: 420}], [from.bt, {x: 330, y: 120}], [from.chi, {x: 520, y: 250}]];
      pairs.forEach(([a, b], i) => {
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - Math.abs(b.x - a.x) * 0.14 - 18;
        const d = `M${a.x},${a.y} Q${mx.toFixed(0)},${my.toFixed(0)} ${b.x},${b.y}`;
        const dl = (0.9 + i * 0.09).toFixed(2);
        s += `<path class="lane" d="${d}"/><path class="lane-draw" pathLength="1" d="${d}" style="--d:${dl}s"/>`;
        if (i < 8) {
          const dur = (3.2 + (i % 4) * 0.7).toFixed(1);
          s += `<circle class="pkt" r="3.4" style="--d:${(+dl + 1).toFixed(2)}s"><animateMotion dur="${dur}s" begin="${(i * 0.45).toFixed(2)}s" repeatCount="indefinite" keyPoints="${i % 2 ? '1;0' : '0;1'}" keyTimes="0;1" calcMode="linear" path="${d}"/></circle>`;
        }
      });
    }
    // LA basin hubs are close together: draw them, label once
    hubs.forEach((h, i) => {
      const cd = h.t === 'Cross-dock';
      const pd = (0.6 + h.x / 950 * .8).toFixed(2);
      s += `<circle class="halo" cx="${h.x}" cy="${h.y}" r="12" style="animation-delay:${(i * 0.3).toFixed(1)}s"/>`;
      s += `<circle class="pin${cd ? ' cd' : ''}" cx="${h.x}" cy="${h.y}" r="${cd ? 6 : 7.5}" style="--d:${pd}s"><title>${h.n} · ${h.t}</title></circle>`;
    });
    const lbl = labels
      ? [['Auburn, WA', 52, 49, 14, -10], ['Butte, MT', 208, 74, 14, -8], ['Stockton, CA', 67, 231, 14, 0], ['Las Vegas, NV', 166, 266, 14, -6], ['Los Angeles basin', 119, 309, -8, 30], ['Houston, TX', 482, 391, 14, 20], ['Franklin Park, IL', 602, 154, 14, -10]]
      : [['Seattle', 52, 49, 14, -10], ['Los Angeles', 119, 309, -8, 30], ['Houston', 482, 391, 14, 20], ['Chicago', 602, 154, 14, -10]];
    for (const [t, x, y, dx, dy] of lbl) s += `<text class="lbl" x="${x + dx}" y="${y + dy}">${t}</text>`;
    svg.innerHTML = s;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { svg.classList.add('live'); return; }
    const mo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { svg.classList.add('live'); mo.disconnect(); } }), { threshold: .05, rootMargin: '0px 0px 10% 0px' });
    mo.observe(svg);
  });

  // services sub-nav highlight
  const subnav = document.querySelectorAll('.svc-nav a');
  if (subnav.length) {
    const map = new Map([...subnav].map(a => [a.getAttribute('href').slice(1), a]));
    const so = new IntersectionObserver(es => {
      es.forEach(e => {
        if (!e.isIntersecting) return;
        subnav.forEach(a => a.classList.remove('on'));
        const a = map.get(e.target.id);
        if (a) { a.classList.add('on'); a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.svc[id]').forEach(el => so.observe(el));
  }

  // forms: send to the lead inbox; fall back to a pre-filled email if that fails
  const loadedAt = Date.now();
  document.querySelectorAll('form[data-kind]').forEach(f => {
    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (!f.reportValidity()) return;
      const fields = {};
      f.querySelectorAll('[data-k]').forEach(el => {
        const k = el.dataset.k;
        const v = el.classList.contains('opts')
          ? [...el.querySelectorAll('input:checked')].map(i => i.value).join(', ')
          : el.value.trim();
        if (v) fields[k] = v;
      });
      const btn = f.querySelector('button[type=submit]');
      btn.disabled = true;
      f.classList.remove('failed');
      try {
        const r = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ kind: f.dataset.kind, fields, page: location.pathname, website: f.querySelector('[name=website]')?.value || '', t: Date.now() - loadedAt })
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.ok) throw new Error(j.error || r.status);
        f.classList.add('sent');
        f.scrollIntoView({ block: 'center', behavior: 'smooth' });
      } catch (err) {
        f.classList.add('failed');
        const body = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join('\n');
        const subject = f.dataset.subject + (fields.Company ? ` - ${fields.Company}` : '');
        location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      } finally {
        btn.disabled = false;
      }
    });
  });

  // year
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
}

// scroll-linked motion: tile parallax + launch line
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tiles = [...document.querySelectorAll('.tile img')];
  const ls = document.querySelector('.launch-steps');
  const items = ls ? [...ls.children] : [];
  let tick = false;
  const run = () => {
    tick = false;
    const vh = innerHeight;
    tiles.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      img.style.setProperty('--py', (p * -7).toFixed(2) + '%');
    });
    if (ls) {
      const r = ls.getBoundingClientRect();
      const mark = vh * 0.62;
      const lp = Math.max(0, Math.min(1, (mark - r.top - 14) / (r.height - 28)));
      ls.style.setProperty('--lp', lp.toFixed(4));
      items.forEach(li => li.classList.toggle('hit', li.getBoundingClientRect().top + 14 <= mark));
    }
  };
  const q = () => { if (!tick) { tick = true; requestAnimationFrame(run); } };
  addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); run();
})();

// ---- motion components (patterns from Magic UI / Aceternity, rebuilt in vanilla JS) ----
{
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const splitWords = (el, cls) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(t => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.append(t); return; }
            const s = document.createElement('span'); s.className = cls; s.textContent = t; s.style.setProperty('--i', i++); frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el); return i;
  };

  // 1. Hero headline: word-by-word blur-in (Magic UI "Text Animate", blurInUp)
  const h1 = document.querySelector('.hero2 h1');
  if (h1 && !RM) { splitWords(h1, 'wd'); h1.classList.add('split'); }

  // 2. Stat numbers count up once (Magic UI "Number Ticker"); ranges like 1–7 stay put
  const stats = document.querySelector('.hstats');
  if (stats && !RM) {
    const els = [];
    stats.querySelectorAll('b').forEach(b => {
      if (/[–-]/.test(b.textContent)) return;
      b.innerHTML = b.innerHTML.replace(/\b(\d+)\b(?!.*\d)/, (m) => `<em class="tick" data-to="${m}">${m}</em>`);
      const e = b.querySelector('.tick'); if (e) els.push(e);
    });
    els.forEach(e => { e.style.minWidth = e.offsetWidth + 'px'; const to = +e.dataset.to; e.dataset.from = to > 1000 ? to - 18 : 0; e.textContent = e.dataset.from; });
    const run = () => {
      const t0 = performance.now(), dur = 1600;
      const f = (t) => {
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 4);
        els.forEach(e => { const to = +e.dataset.to, from = +e.dataset.from; e.textContent = Math.round(from + (to - from) * k); });
        if (p < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
      setTimeout(() => els.forEach(e => e.textContent = e.dataset.to), dur + 400);
    };
    if (els.length) { const so = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setTimeout(run, 550); so.disconnect(); } }); so.observe(stats); }
  }

  // 3. Logo marquee: progressive blur at both edges (Magic UI "Progressive Blur")
  document.querySelectorAll('.marquee').forEach(m => {
    ['l', 'r'].forEach(side => {
      const d = document.createElement('div'); d.className = 'pblur pblur-' + side; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<i></i><i></i><i></i><i></i>';
      m.append(d);
    });
  });

  // 4. Testimonial: words light up as you scroll (Magic UI "Text Reveal")
  const bq = document.querySelector('.quote blockquote');
  if (bq && !RM) {
    const n = splitWords(bq, 'rw');
    const words = bq.querySelectorAll('.rw');
    bq.classList.add('reveal-on');
    let ticking = false;
    const upd = () => {
      ticking = false;
      const r = bq.getBoundingClientRect(), vh = innerHeight;
      // 0 when the quote's top hits 88% of the viewport, 1 when its bottom reaches 45%
      const p = Math.min(1, Math.max(0, (vh * .88 - r.top) / (vh * .88 - vh * .45 + r.height)));
      const x = p * (n + 2);
      words.forEach((w, i) => w.style.opacity = (0.16 + 0.84 * Math.min(1, Math.max(0, x - i))).toFixed(3));
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); upd();
  }

  // 5. Timeline: glowing head rides the progress line (Aceternity "Timeline")
  const ls = document.querySelector('.launch-steps');
  if (ls) { const h = document.createElement('span'); h.className = 'lhead-dot'; h.setAttribute('aria-hidden', 'true'); ls.append(h); }

  // 6. Service tiles: cursor spotlight (Magic UI "Magic Card")
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.tile').forEach(t => {
      t.addEventListener('pointermove', e => {
        const r = t.getBoundingClientRect();
        t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }
}
