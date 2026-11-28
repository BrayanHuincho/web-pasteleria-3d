import { gsap, lenis, ScrollTrigger, SplitText } from './scroll';
import type { Stage } from '../scene/pose';
import { prefersReducedMotion, qsa } from '../lib/dom';

export const playIntro = ({ pose }: Stage) => {
  const reduce = prefersReducedMotion();
  const percent = document.getElementById('loader-percent')!;
  const progress = { value: 0 };
  const headline = SplitText.create('.hero__title', { type: 'words', mask: 'words' });

  lenis.stop();
  gsap.timeline({ onComplete: () => lenis.start() })
    .to(progress, {
      value: 100, duration: reduce ? 0.1 : 1.3, ease: 'power2.inOut',
      onUpdate: () => (percent.textContent = String(Math.round(progress.value))),
    })
    .to('#loader', { clipPath: 'circle(0% at 50% 50%)', duration: 1.1, ease: 'expo.inOut' })
    .set('#loader', { display: 'none' })
    .to(pose, { intro: 1, duration: reduce ? 0.1 : 1.8, ease: 'elastic.out(1, .7)' }, '-=0.6')
    .from(headline.words, { yPercent: 110, stagger: 0.05, duration: 1, ease: 'expo.out' }, '<0.1')
    .from('.hero__lead, .hero__actions, .hero__facts, .site-nav', { y: 24, opacity: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out' }, '<0.2');
};

export const choreographCake = ({ pose, mobile }: Stage, setOnScreen: (onScreen: boolean) => void) => {
  const layerItems = qsa('.layers__item');

  gsap.to(pose, {
    x: mobile ? 0 : -2.9, y: mobile ? 1.6 : -1.5, scale: mobile ? 0.55 : 0.72, tilt: 0.18, turn: Math.PI * 0.5, macarons: 0.35, ease: 'none',
    scrollTrigger: { trigger: '#capas', start: 'top bottom', end: 'top top', scrub: 1 },
  });

  gsap.timeline({
    scrollTrigger: {
      trigger: '#capas', start: 'top top', end: 'bottom bottom', scrub: 1,
      onUpdate: ({ progress }) => {
        const active = Math.min(layerItems.length - 1, Math.floor(progress * layerItems.length * 1.15));
        layerItems.forEach((item, i) => item.classList.toggle('is-active', i <= active));
      },
    },
  })
    .to(pose, { explode: 1, turn: Math.PI * 1.4, ease: 'power1.inOut', duration: 0.6 })
    .to(pose, { explode: 1, duration: 0.25 })
    .to(pose, { explode: 0, turn: Math.PI * 2, ease: 'power1.inOut', duration: 0.4 });

  gsap.to(pose, {
    turn: Math.PI * 3, macarons: 1, scale: mobile ? 0.7 : 1.08, ease: 'none',
    scrollTrigger: { trigger: '#tienda', start: 'top bottom', end: 'top top', scrub: 1 },
  });
  gsap.to('#scene', {
    autoAlpha: 0, ease: 'none',
    scrollTrigger: {
      trigger: '#tienda', start: 'top 70%', end: 'top 20%', scrub: true,
      onLeave: () => setOnScreen(false), onEnterBack: () => setOnScreen(true),
    },
  });
};

export const revealOnScroll = () => {
  if (prefersReducedMotion()) return;
  ScrollTrigger.batch('.step', {
    start: 'top 88%', once: true,
    onEnter: (batch) => gsap.from(batch, { y: 40, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out' }),
  });
  qsa('[data-reveal-title]').forEach((title) => {
    const split = SplitText.create(title, { type: 'words', mask: 'words' });
    gsap.from(split.words, { yPercent: 110, stagger: 0.06, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: title, start: 'top 85%' } });
  });
};
