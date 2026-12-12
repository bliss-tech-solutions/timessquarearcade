import { useEffect, useRef, useState } from 'react';
import { X, Phone, Mail } from 'lucide-react';
import { gsap, lockScroll } from '../lib/motion';
import { company, telHref } from '../data/company';
import { extraMedia } from '../data/projects';
import { EnquiryForm } from './EnquiryForm';

interface EnquiryModalProps {
  open: boolean;
  project?: string;
  intent?: string;
  onClose: () => void;
}

export function EnquiryModal({ open, project = '', intent, onClose }: EnquiryModalProps) {
  const root = useRef<HTMLDivElement>(null);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    if (open) setFormKey((k) => k + 1);
  }, [open]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    lockScroll(open);
    if (open) {
      gsap
        .timeline()
        .set(el, { display: 'flex' })
        .fromTo(el.querySelector('.modal-backdrop'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
        .fromTo(
          el.querySelector('.modal-panel'),
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' },
          0
        )
        .fromTo(el.querySelectorAll('.modal-anim'), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.6 }, 0.45);
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    } else if (getComputedStyle(el).display !== 'none') {
      gsap
        .timeline()
        .to(el.querySelector('.modal-panel'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.7, ease: 'expo.inOut' })
        .to(el.querySelector('.modal-backdrop'), { autoAlpha: 0, duration: 0.3 }, '-=0.3')
        .set(el, { display: 'none' });
    }
  }, [open, onClose]);

  return (
    <div ref={root} className="modal" role="dialog" aria-modal="true" aria-label="Enquiry form">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-panel" data-lenis-prevent>
        <div className="modal-visual">
          <img src={extraMedia['lifestyle-1'].thumb} alt="" />
          <div className="modal-visual-text">
            <div className="eyebrow modal-anim">Times Square Arcade Group</div>
            <h3 className="modal-anim">
              Let’s plan your <em>visit.</em>
            </h3>
            <a className="modal-anim" href={telHref(company.phones[0])}>
              <Phone size={15} /> {company.phones[0]}
            </a>
            <a className="modal-anim" href={`mailto:${company.emails.sales}`}>
              <Mail size={15} /> {company.emails.sales}
            </a>
          </div>
        </div>
        <div className="modal-body">
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            <X size={22} />
          </button>
          <div className="modal-anim">
            <div className="eyebrow">Enquire now</div>
            <h3 className="modal-title">{project ? project : 'Tell us what you’re looking for'}</h3>
          </div>
          <div className="modal-anim">
            <EnquiryForm key={formKey} defaultProject={project} defaultIntent={intent} />
          </div>
        </div>
      </div>
    </div>
  );
}
