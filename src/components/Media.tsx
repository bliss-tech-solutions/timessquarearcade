import { useRef, useState, type CSSProperties, type ReactNode, type MouseEvent } from 'react';
import { gsap, isTouch } from '../lib/motion';

interface ImgProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  parallax?: number;
  style?: CSSProperties;
  sizes?: string;
}

/** Image that fades in once loaded; optional parallax drift. */
export function Img({ src, alt, className = '', eager, parallax, style }: ImgProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`img ${loaded ? 'is-loaded' : ''} ${parallax ? 'img--parallax' : ''} ${className}`}
      onLoad={() => setLoaded(true)}
      data-parallax={parallax || undefined}
      style={style}
      // eslint-disable-next-line react/no-unknown-property
      fetchPriority={eager ? 'high' : undefined}
    />
  );
}

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/** Wrapper that gently pulls its child towards the pointer. */
export function Magnetic({ children, strength = 0.35, className = '' }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const move = (e: MouseEvent) => {
    if (isTouch || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
      duration: 0.5,
      ease: 'power3.out',
    });
  };
  const leave = () => {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' });
  };

  return (
    <span ref={ref} className={`magnetic ${className}`} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </span>
  );
}
