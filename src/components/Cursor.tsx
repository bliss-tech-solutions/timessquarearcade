import { useEffect, useRef, useState } from 'react';
import { gsap, isTouch, reducedMotion } from '../lib/motion';

/**
 * Desktop-only cursor: a dot plus a trailing ring.
 * Add data-cursor="View" (any label) to an element to show a label bubble on hover.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [hover, setHover] = useState(false);
  const enabled = !isTouch && !reducedMotion;

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    document.documentElement.classList.add('has-cursor');
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element;
      const labelled = t.closest<HTMLElement>('[data-cursor]');
      setLabel(labelled?.dataset.cursor || '');
      setHover(!!t.closest('a, button, input, select, textarea, label, [role="button"]'));
    };
    const leave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 });

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    document.documentElement.addEventListener('pointerenter', enter);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
      document.documentElement.removeEventListener('pointerenter', enter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dot} className={`cursor-dot ${label ? 'is-hidden' : ''}`} aria-hidden="true" />
      <div
        ref={ring}
        className={`cursor-ring ${hover ? 'is-hover' : ''} ${label ? 'is-label' : ''}`}
        aria-hidden="true"
      >
        <span>{label}</span>
      </div>
    </>
  );
}
