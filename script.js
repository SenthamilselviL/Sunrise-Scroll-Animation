gsap.registerPlugin(ScrollTrigger);

// Animate sun rising from mountain center
gsap.to('.sun', {
  y: -240, // Moves sun straight up
  duration: 1.2,
  ease: "power1.inOut",
  scrollTrigger: {
    trigger: '.pinned-section',
    start: 'top top',
    end: '+=800',
    scrub: true,
    pin: '.pinned-section',
    anticipatePin: 1,
  }
});

// Animate quotes moving slightly up
gsap.to('.side-content', {
  y: -90,
  duration: 1.2,
  scrollTrigger: {
    trigger: '.pinned-section',
    start: 'top top',
    end: '+=800',
    scrub: true,
  }
});
