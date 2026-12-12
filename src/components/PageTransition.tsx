import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gsap, reducedMotion, refreshTriggers, scrollToTarget, scrollToY } from '../lib/motion';
import { BrandMark } from './BrandMark';

/**
 * Intercepts clicks on internal links, plays a curtain wipe, navigates,
 * then lifts the curtain on the new page. Works with every <Link> automatically.
 */
export function PageTransition() {
  const navigate = useNavigate();
  const location = useLocation();
  const curtain = useRef<HTMLDivElement>(null);
  const covering = useRef(false);
  const firstRender = useRef(true);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      if (/^\/(media|api)\//.test(href) || /\.(pdf|jpe?g|png|webp)$/i.test(href)) return;

      const url = new URL(href, window.location.origin);
      e.preventDefault();

      // Same page: just scroll (to hash or top)
      if (url.pathname === window.location.pathname) {
        if (url.search !== window.location.search) navigate(url.pathname + url.search + url.hash);
        if (url.hash) scrollToTarget(url.hash);
        else scrollToY(0);
        return;
      }
      if (covering.current) return;

      const target = url.pathname + url.search + url.hash;
      if (reducedMotion || !curtain.current) {
        navigate(target);
        return;
      }
      covering.current = true;
      gsap
        .timeline()
        .set(curtain.current, { display: 'flex', yPercent: 100 })
        .to(curtain.current, { yPercent: 0, duration: 0.7, ease: 'expo.inOut' })
        .fromTo('.pt-mark', { autoAlpha: 0, rotate: -90, scale: 0.6 }, { autoAlpha: 1, rotate: 0, scale: 1, duration: 0.5 }, '-=0.35')
        .add(() => navigate(target));
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);

  // New route rendered: jump to top (or hash) and lift the curtain.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      // Direct visit to a URL with #section: wait for layout, then scroll there
      if (location.hash) window.setTimeout(() => scrollToTarget(location.hash), 900);
      return;
    }
    scrollToY(0, true);
    refreshTriggers(60);
    if (location.hash) window.setTimeout(() => scrollToTarget(location.hash), 700);

    if (!covering.current || !curtain.current) return;
    gsap
      .timeline({
        onComplete: () => {
          covering.current = false;
          gsap.set(curtain.current, { display: 'none' });
        },
      })
      .to('.pt-mark', { autoAlpha: 0, rotate: 90, duration: 0.35, ease: 'power2.in' }, 0.1)
      .to(curtain.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, 0.2);
  }, [location.pathname, location.hash]);

  return (
    <div ref={curtain} className="page-curtain" aria-hidden="true">
      <BrandMark className="pt-mark" />
    </div>
  );
}
