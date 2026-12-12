import { type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger };

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isTouch =
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis) wired into GSAP's ticker and ScrollTrigger     */
/* ------------------------------------------------------------------ */

let lenis: Lenis | null = null;

export function initSmoothScroll() {
  if (lenis || reducedMotion) return lenis;
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

export function scrollToY(y: number, immediate = false) {
  if (lenis) lenis.scrollTo(y, { immediate, duration: 1.4 });
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
}

export function scrollToTarget(target: string | HTMLElement, offset = -90) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' });
}

export function lockScroll(lock: boolean) {
  document.documentElement.classList.toggle('is-locked', lock);
  if (!lenis) return;
  if (lock) lenis.stop();
  else lenis.start();
}

/* ------------------------------------------------------------------ */
/* Declarative scroll animations                                       */
/*                                                                     */
/*  data-reveal="up|fade|left|right|scale"  data-delay="0.2"           */
/*  data-stagger="0.1"        children animate one after another       */
/*  data-split                headline words rise from a mask          */
/*  data-scrub-words          words brighten as you scroll             */
/*  data-parallax="12"        element drifts while its parent scrolls  */
/*  data-clip                 image wipes in from bottom               */
/*  data-counter="1500"       number counts up                         */
/*  data-line                 rule draws left to right                 */
/* ------------------------------------------------------------------ */

const revealFrom: Record<string, gsap.TweenVars> = {
  up: { y: 70, autoAlpha: 0 },
  fade: { autoAlpha: 0 },
  left: { x: -80, autoAlpha: 0 },
  right: { x: 80, autoAlpha: 0 },
  scale: { scale: 0.9, autoAlpha: 0 },
};

export function useScrollAnimations(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const all = <T extends HTMLElement = HTMLElement>(sel: string) =>
        Array.from(root.querySelectorAll<T>(sel)).filter((el) => !el.closest('[data-anim-skip]'));

      all('[data-counter]').forEach((el) => {
        const end = Number(el.dataset.counter || 0);
        const format = (n: number) => Math.round(n).toLocaleString('en-IN');
        if (reducedMotion) {
          el.textContent = format(end);
          return;
        }
        const obj = { v: 0 };
        el.textContent = '0';
        gsap.to(obj, {
          v: end,
          duration: 2.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => (el.textContent = format(obj.v)),
        });
      });

      if (reducedMotion) return;

      all('[data-reveal]').forEach((el) => {
        const from = revealFrom[el.dataset.reveal || 'up'] || revealFrom.up;
        gsap.from(el, {
          ...from,
          duration: 1.2,
          ease: 'power3.out',
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      all('[data-stagger]').forEach((group) => {
        gsap.from(group.children, {
          y: 60,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: Number(group.dataset.stagger) || 0.1,
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        });
      });

      all('[data-split]').forEach((el) => {
        gsap.from(el.querySelectorAll('.sw-i'), {
          yPercent: 115,
          rotate: 3,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.045,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      all('[data-scrub-words]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll('.sw'),
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: 0.6 },
          }
        );
      });

      all('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax || 12);
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      all('[data-clip]').forEach((el) => {
        const st = { trigger: el, start: 'top 86%', once: true };
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: st }
        );
        const img = el.querySelector('img');
        if (img && !img.hasAttribute('data-parallax')) {
          gsap.from(img, { scale: 1.35, duration: 2, ease: 'expo.out', scrollTrigger: st });
        }
      });

      all('[data-line]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}

/** Re-measure all triggers once images and fonts have settled. */
export function refreshTriggers(delay = 120) {
  window.setTimeout(() => ScrollTrigger.refresh(), delay);
}
