import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gsap, lockScroll } from '../lib/motion';

interface LightboxProps {
  images: { src: string; caption?: string }[];
  index: number | null;
  onClose: () => void;
  onChange: (next: number) => void;
}

export function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const touchX = useRef(0);
  const open = index !== null;
  const count = images.length;

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChange((index! - 1 + count) % count);
      if (e.key === 'ArrowRight') onChange((index! + 1) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, count, onClose, onChange]);

  useEffect(() => {
    if (open && imgRef.current) {
      gsap.fromTo(imgRef.current, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power3.out' });
    }
  }, [open, index]);

  if (!open || !images[index]) return null;
  const current = images[index];

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) onChange(dx < 0 ? (index + 1) % count : (index - 1 + count) % count);
      }}
    >
      <div className="lightbox-top">
        <span>
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          {current.caption && <em> — {current.caption}</em>}
        </span>
        <button type="button" className="lb-btn" onClick={onClose} aria-label="Close">
          <X size={22} />
        </button>
      </div>
      {count > 1 && (
        <>
          <button
            type="button"
            className="lb-btn lb-prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + count) % count);
            }}
          >
            <ChevronLeft size={26} />
          </button>
          <button
            type="button"
            className="lb-btn lb-next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % count);
            }}
          >
            <ChevronRight size={26} />
          </button>
        </>
      )}
      <img ref={imgRef} src={current.src} alt={current.caption || ''} onClick={(e) => e.stopPropagation()} />
    </div>
  );
}
