import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { company } from '../data/company';
import { getLenis, scrollToY } from '../lib/motion';

/** WhatsApp button + scroll-progress ring that returns to top. */
export function FloatingActions() {
  const ring = useRef<SVGCircleElement>(null);
  const [visible, setVisible] = useState(false);
  const C = 2 * Math.PI * 22;

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setVisible(window.scrollY > 600);
      if (ring.current) ring.current.style.strokeDashoffset = String(C * (1 - p));
    };
    const lenis = getLenis();
    if (lenis) lenis.on('scroll', update);
    else window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      if (lenis) lenis.off('scroll', update);
      else window.removeEventListener('scroll', update);
    };
  }, [C]);

  return (
    <div className="floating">
      <a
        className="float-wa"
        href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hi, I would like to know more about your projects.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3.2 29l7.3-1.9c1.8 1 3.9 1.5 5.9 1.5 7 0 12.7-5.7 12.7-12.6C29.1 8.6 23.4 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.3 1.1 1.2-4.2-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.1 9.9 10 5.1 16 5.1c5.9 0 10.8 4.8 10.8 10.6 0 5.8-4.9 10.5-10.8 10.5zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2.1-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8 0 1.6 1.2 3.2 1.4 3.4.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
        </svg>
      </a>
      <button
        type="button"
        className={`float-top ${visible ? 'is-visible' : ''}`}
        onClick={() => scrollToY(0)}
        aria-label="Back to top"
      >
        <svg viewBox="0 0 50 50" aria-hidden="true">
          <circle cx="25" cy="25" r="22" className="ring-bg" />
          <circle ref={ring} cx="25" cy="25" r="22" className="ring-fg" strokeDasharray={C} strokeDashoffset={C} />
        </svg>
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
