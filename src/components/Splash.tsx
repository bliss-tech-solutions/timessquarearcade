import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/motion';
import { BrandMark } from './BrandMark';

interface SplashProps {
  /** images to warm the cache with while the intro plays */
  preload: string[];
  onExitStart: () => void;
  onDone: () => void;
}

const WORDS = ['Times', 'Square', 'Arcade', 'Group'];

export function Splash({ preload, onExitStart, onDone }: SplashProps) {
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [count, setCount] = useState(0);

  useGSAP(
    () => {
      preload.forEach((src) => {
        const img = new Image();
        img.src = src;
      });

      const counter = { v: 0 };
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tlRef.current = tl;

      tl.from('.splash-mark', { scale: 0.4, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)' })
        .to(counter, { v: 100, duration: 2.6, ease: 'power2.inOut', onUpdate: () => setCount(Math.round(counter.v)) }, 0.2)
        .to('.splash-mark', { rotate: 180, duration: 1.1, ease: 'power4.inOut' }, 0.9)
        .from('.splash-word .sw-i', { yPercent: 120, duration: 1, stagger: 0.08, ease: 'power4.out' }, 0.6)
        .from('.splash-tag', { autoAlpha: 0, y: 14, duration: 0.8 }, 1.2)
        .from('.splash-bar-fill', { scaleX: 0, duration: 2.6, ease: 'power2.inOut' }, 0.2)
        .to('.splash-mark', { rotate: 360, duration: 1.1, ease: 'power4.inOut' }, 2.0)
        .addLabel('exit', 3.0)
        .to('.splash-inner', { autoAlpha: 0, y: -40, duration: 0.6, ease: 'power2.in' }, 'exit')
        .add(() => onExitStart(), 'exit+=0.35')
        .to('.splash-panel', { yPercent: -100, duration: 1.1, ease: 'expo.inOut', stagger: 0.08 }, 'exit+=0.25')
        .add(() => onDone());
    },
    { scope: root }
  );

  const skip = () => {
    const tl = tlRef.current;
    if (!tl) return onDone();
    tl.seek('exit');
  };

  return (
    <div className="splash" ref={root} role="presentation">
      <div className="splash-panel splash-panel--a" />
      <div className="splash-panel splash-panel--b" />
      <div className="splash-inner">
        <BrandMark className="splash-mark" />
        <div className="splash-title" aria-label="Times Square Arcade Group">
          {WORDS.map((w) => (
            <span className="splash-word sw-o" key={w}>
              <span className="sw-i">{w}</span>
            </span>
          ))}
        </div>
        <p className="splash-tag">Crafting Ahmedabad’s landmarks</p>
        <div className="splash-bar">
          <span className="splash-bar-fill" />
        </div>
        <div className="splash-count">
          {String(count).padStart(3, '0')}
          <small>%</small>
        </div>
      </div>
      <button type="button" className="splash-skip" onClick={skip}>
        Skip intro
      </button>
    </div>
  );
}
