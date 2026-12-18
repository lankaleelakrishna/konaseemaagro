/* Konaseema Agro Products: behaviour and motion. No build step, no framework. */
{
  // Company contact points. Change them here and in index.html only.
  const CONTACT = { whatsapp: '918555944844', email: 'info@konaseemaagro.in' };

  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wa = t => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t)}`;
  const top = $('#top'), menu = $('#menu'), burger = $('#burger'), dock = $('#dock');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  $('#yr').textContent = new Date().getFullYear();
  $$('.wa-link').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- Menu ---------- */
  const setMenu = open => {
    menu.hidden = !open; document.body.classList.toggle('lock', open); top.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    $('#main').inert = open; $('.foot').inert = open;
    if (open && window.gsap && !reduce.matches) gsap.from('.menu nav a', { yPercent: 60, autoAlpha: 0, duration: .7, stagger: .05, ease: 'power3.out' });
  };
  burger.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
  matchMedia('(min-width:1024px)').addEventListener('change', e => e.matches && setMenu(false));

  /* ---------- Header and phone bar follow the scroll ---------- */
  let last = scrollY, queued = false;
  const onScroll = () => {
    queued = false; const y = scrollY, h = innerHeight;
    top.classList.toggle('solid', y > h * .82);
    top.classList.toggle('away', y > h && y > last + 2 || (y > h && top.classList.contains('away') && y >= last - 2));
    const c = $('.con-r').getBoundingClientRect();
    dock.classList.toggle('show', y > h * .7 && !(c.top < h * .75 && c.bottom > h * .3));
    last = y;
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.links a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50%' });
  $$('main > section').forEach(s => spy.observe(s));

  /* ---------- Enquiry: product buttons fill the form, the form writes the message ---------- */
  const form = $('#form'), ready = $('#ready'), F = id => $('#f-' + id);
  const showForm = on => { form.hidden = !on; form.style.display = on ? '' : 'none'; ready.hidden = on; };
  $$('.enquire').forEach(b => b.addEventListener('click', () => {
    const p = b.closest('[data-product]');
    F('product').value = b.dataset.for || p.dataset.product;
    if (p) F('size').value = $('input:checked', p)?.value || '';
    showForm(true);
  }));
  const bad = (id, is) => { F(id).setAttribute('aria-invalid', is); $('#e-' + id).hidden = !is; F(id).toggleAttribute('aria-describedby', false); if (is) F(id).setAttribute('aria-describedby', 'e-' + id); return is; };
  const digits = () => F('phone').value.replace(/\D/g, '').length;
  F('name').addEventListener('input', () => F('name').value.trim() && bad('name', false));
  F('phone').addEventListener('input', () => digits() >= 10 && bad('phone', false));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = bad('name', !F('name').value.trim()), p = bad('phone', digits() < 10);
    if (n || p) { F(n ? 'name' : 'phone').focus(); return; }
    const v = id => F(id).value.trim();
    const text = ['Hello Konaseema Agro Products,', '', 'I would like to enquire about: ' + v('product'), v('size') && 'Pack and quantity: ' + v('size'), v('msg') && 'Message: ' + v('msg'), '', 'Name: ' + v('name'), 'Phone: ' + v('phone')].filter((l, i, a) => l || (l === '' && a[i - 1] !== '')).join('\n');
    $('#preview').textContent = text;
    $('#go-wa').href = wa(text);
    $('#go-mail').href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Enquiry: ' + v('product'))}&body=${encodeURIComponent(text)}`;
    $('#copy').textContent = 'Copy message';
    // Go straight to WhatsApp with the message filled in. The panel below stays as a fallback (email, copy, resend).
    window.open(wa(text), '_blank', 'noopener');
    showForm(false); ready.focus({ preventScroll: true });
    ready.scrollIntoView({ block: 'start' });
  });
  $('#edit').addEventListener('click', () => { showForm(true); F('name').focus(); });
  $('#copy').addEventListener('click', async e => {
    try { await navigator.clipboard.writeText($('#preview').textContent); e.target.textContent = 'Copied'; }
    catch { const r = document.createRange(); r.selectNodeContents($('#preview')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); e.target.textContent = 'Selected, now press copy'; }
  });

  /* ---------- Motion. Everything below is optional: the page is complete without it. ---------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    gsap.defaults({ ease: 'power3.out' });
    ScrollTrigger.config({ ignoreMobileResize: true });
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Opening: light settles, then the headline rises. Section headings get one quiet line reveal each.
      SplitText.create('h1', { type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true, onSplit: s => gsap.from(s.lines, { yPercent: 125, duration: 1.5, stagger: .13, ease: 'power4.out', delay: .15 }) });
      $$('[data-split]').forEach(h => SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true, onSplit: s => gsap.from(s.lines, { yPercent: 125, duration: 1.15, stagger: .1, scrollTrigger: { trigger: h, start: 'top 88%', once: true } }) }));
      gsap.from('.hero-pic img', { scale: 1.14, duration: 3.6, ease: 'power2.out' });
      gsap.from('.hero-side > *', { autoAlpha: 0, y: 18, duration: 1.2, stagger: .14, delay: .75 });
      // Slow drift of the dawn, then parallax as you leave
      gsap.to('.hero-pic picture', { xPercent: -1.6, scale: 1.04, duration: 16, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.set('.hero-pic picture', { display: 'block', height: '100%' });
      gsap.to('.hero-pic', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-in', { yPercent: -16, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '35% top', end: 'bottom top', scrub: true } });
      // Pictures open like a shutter
      $$('[data-reveal]').forEach(f => {
        gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 82%', once: true } })
          .from(f, { clipPath: 'inset(18% 0% 18% 0%)', duration: 1.6, ease: 'power3.inOut', clearProps: 'clipPath' })
          .from($('img', f), { scale: 1.22, duration: 2, ease: 'power3.out', clearProps: 'transform' }, 0);
      });
      gsap.fromTo('.intro-b', { y: 70 }, { y: -50, ease: 'none', scrollTrigger: { trigger: '.intro', start: 'top bottom', end: 'bottom top', scrub: true } });
      // Icons draw themselves
      $$('.reasons svg').forEach(s => {
        const ps = $$('path', s); ps.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
        gsap.to(ps, { strokeDashoffset: 0, duration: 1.8, stagger: .2, ease: 'power2.inOut', scrollTrigger: { trigger: s, start: 'top 85%', once: true } });
      });
      // Story: the land moves slower than its name
      gsap.fromTo('.story-pic img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.story-pic', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('.te', { yPercent: 46, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.story-pic', start: 'top 60%', end: 'center 45%', scrub: true } });
      gsap.from('.years li', { autoAlpha: 0, y: 26, duration: 1.1, stagger: .16, scrollTrigger: { trigger: '.years', start: 'top 85%', once: true } });
    });

    // 4. The process: a sideways scene on wide screens
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const sec = $('.journey'), track = $('.track'), steps = $$('.step'), btns = $$('.stages button'); sec.classList.add('is-h');
      const mark = i => btns.forEach((b, k) => b.classList.toggle('on', k === i)); mark(0);
      const run = gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '.jpin', pin: true, scrub: .6, start: 'top top', end: () => '+=' + innerWidth * 2.9, invalidateOnRefresh: true, refreshPriority: 1, onUpdate: s => mark(Math.round(s.progress * 3)) } });
      gsap.to('.bar i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.jpin', start: 'top top', end: () => '+=' + innerWidth * 2.9, scrub: .6 } });
      steps.forEach((s, i) => {
        gsap.fromTo($('img', s), { xPercent: i ? -5 : 0 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: s, containerAnimation: run, start: i ? 'left right' : 'left left', end: 'right left', scrub: true } });
        if (i) gsap.from($('.step-t', s).children, { x: 90, autoAlpha: 0, stagger: .08, duration: .9, scrollTrigger: { trigger: s, containerAnimation: run, start: 'left 62%', toggleActions: 'play none none reverse' } });
      });
      const jump = btns.map((b, i) => { const f = () => { const t = run.scrollTrigger; scrollTo({ top: t.start + (t.end - t.start) * i / 3, behavior: 'smooth' }); }; b.addEventListener('click', f); return () => b.removeEventListener('click', f); });
      // Keyboard focus inside an off-screen step brings that step into view
      const onFocus = e => { const i = steps.findIndex(s => s.contains(e.target)); $('.jpin').scrollLeft = 0; if (i > -1) btns[i].click(); };
      track.addEventListener('focusin', onFocus); jump.push(() => track.removeEventListener('focusin', onFocus));
      return () => { jump.forEach(f => f()); sec.classList.remove('is-h'); };
    });

    // ...and a vertical story, threaded by a line of oil, on phones and tablets
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      $$('.step').forEach(s => {
        const t = $('.step-t', s);
        gsap.fromTo(t, { '--oil': 0 }, { '--oil': 1, ease: 'none', scrollTrigger: { trigger: t, start: 'top 78%', end: 'bottom 55%', scrub: true } });
        gsap.fromTo($('img', s), { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'center center', scrub: true } });
      });
    });
    addEventListener('load', () => ScrollTrigger.refresh());
  }
}
