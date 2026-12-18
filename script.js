/* Muhammad Asyraf — e-Portfolio interactions (vanilla JS) */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* Mobile sidebar */
  const btn = $("#menuBtn");
  if (btn) btn.addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
    btn.textContent = document.body.classList.contains("nav-open") ? "✕" : "Menu";
  });
  $$(".side nav a").forEach(a => a.addEventListener("click", () => {
    document.body.classList.remove("nav-open"); if (btn) btn.textContent = "Menu";
  }));

  /* Hero headline reveal */
  requestAnimationFrame(() => setTimeout(() => $(".hero")?.classList.add("in"), 80));

  /* Scroll reveal (staggered within parent) */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, sib = $$(":scope > .rv", el.parentElement);
      el.style.transitionDelay = `${Math.min(Math.max(sib.indexOf(el), 0), 5) * 80}ms`;
      el.classList.add("in"); io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".rv").forEach(el => io.observe(el));

  /* Terminal: SIEM alert feed (lab demo) */
  const term = $("#termBody");
  if (term) {
    const lines = $$(".ln", term);
    const show = (i) => {
      if (i >= lines.length) return;
      lines[i].classList.add("on");
      setTimeout(() => show(i + 1), reduce ? 0 : 520);
    };
    setTimeout(() => show(0), reduce ? 0 : 900);
  }

  /* Count-up */
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
      cio.unobserve(el);
      if (reduce) { el.textContent = to.toFixed(dec); return; }
      const t0 = performance.now(), dur = 1400;
      const step = t => {
        const k = Math.min((t - t0) / dur, 1), v = to * (1 - Math.pow(1 - k, 4));
        el.textContent = v.toFixed(dec);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$(".count").forEach(el => cio.observe(el));

  /* Skill meters */
  const mio = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); mio.unobserve(e.target); } });
  }, { threshold: 0.25 });
  $$(".meters").forEach(el => mio.observe(el));

  /* Scroll: progress bar, roadmap fill */
  const prog = $("#progress"), road = $(".road"), fill = $(".road-fill");
  let ticking = false;
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1);
    if (prog) prog.style.width = `${p * 100}%`;
    if (road && fill) {
      const r = road.getBoundingClientRect(), vh = window.innerHeight;
      const k = Math.min(Math.max((vh * 0.7 - r.top) / r.height, 0), 1);
      fill.style.height = `${k * (r.height - 12)}px`;
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* Active sidebar link */
  const links = $$(".side nav a");
  const sio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  $$("section[id]").forEach(s => sio.observe(s));
})();
