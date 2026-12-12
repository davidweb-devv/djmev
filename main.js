(function () {
  const root = document.documentElement;

  // If GSAP did not load (slow or blocked connection), just show everything
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('GSAP failed to load.');
    root.classList.remove('js');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Respect reduced-motion settings: no animation, everything visible
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    root.classList.remove('js');
    return;
  }

  // =================================
  // HERO INTRODUCTION
  // =================================

  const hero = gsap.timeline({
    defaults: {
      ease: 'power3.out'
    }
  });

  hero
    .from('.hero .kicker', {
      opacity: 0,
      y: 15,
      duration: 0.7
    })
    .from('.stage', {
      opacity: 0,
      scale: 0.85,
      duration: 1.1
    }, '-=0.3')
    .from('.brand-lockup', {
      opacity: 0,
      y: 45,
      duration: 0.9
    }, '-=0.55')
    .from('.tagline', {
      opacity: 0,
      y: 20,
      duration: 0.7
    }, '-=0.45')
    .from('.hero .cta', {
      opacity: 0,
      y: 15,
      duration: 0.6,
      clearProps: 'transform'   // hands the button back to CSS so its hover lift works
    }, '-=0.3');

  // =================================
  // SCROLL REVEALS
  // =================================

  gsap.set('.reveal', { opacity: 0, y: 35 });

  function reveal(batch) {
    gsap.to(batch, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.12   // items that arrive together appear one after another
    });
  }

  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    onEnter: reveal,
    onEnterBack: reveal   // also works if someone jumps down the page and scrolls back up
  });

  // Photos load late and shift the layout, so measure again once everything is in
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();