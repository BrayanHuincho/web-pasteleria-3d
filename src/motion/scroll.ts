import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { qsa } from '../lib/dom';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const lenis = new Lenis({ lerp: 0.09 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

export const lockScroll = (locked: boolean) => {
  document.documentElement.classList.toggle('is-locked', locked);
  if (locked) lenis.stop();
  else lenis.start();
};

export const initAnchors = () => {
  qsa<HTMLAnchorElement>('a[href^="#"]').forEach((link) =>
    link.addEventListener('click', (event) => {
      const target = link.getAttribute('href')!;
      if (target.length < 2) return;
      event.preventDefault();
      lenis.scrollTo(target, { duration: 1.6 });
    }),
  );
};

export { gsap, ScrollTrigger, SplitText };
