import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../data/company';
import { getProject } from '../data/projects';
import { useScrollAnimations } from '../lib/motion';
import { usePageMeta } from '../lib/meta';
import { PageHero, SectionHead } from '../components/Sections';

export function FaqPage() {
  const page = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string>('0-0');
  usePageMeta('FAQ', 'Answers to common questions about buying, site visits, RERA, home loans and NRI investment with Times Group.');
  useScrollAnimations(page);

  return (
    <div ref={page}>
      <PageHero
        eyebrow="FAQ"
        title={'Questions,\nanswered'}
        accent={['answered']}
        image={getProject('times-104')!.gallery[1].src}
      />
      <section className="section">
        <div className="container faq">
          {faqs.map((g, gi) => (
            <div key={g.group} className="faq-group">
              <SectionHead index={`0${gi + 1}`} eyebrow="FAQ" title={g.group} />
              <div className="faq-list" data-stagger="0.06">
                {g.items.map((item, ii) => {
                  const id = `${gi}-${ii}`;
                  const isOpen = open === id;
                  return (
                    <div key={id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button type="button" onClick={() => setOpen(isOpen ? '' : id)} aria-expanded={isOpen}>
                        <span>{item.q}</span>
                        <Plus size={22} />
                      </button>
                      <div className="faq-answer">
                        <div>
                          <p>{item.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
