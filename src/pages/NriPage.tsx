import { useRef } from 'react';
import { Globe2, FileText, Video, KeyRound } from 'lucide-react';
import { getProject } from '../data/projects';
import { useScrollAnimations } from '../lib/motion';
import { usePageMeta } from '../lib/meta';
import { PageHero, SectionHead } from '../components/Sections';
import { EnquiryForm } from '../components/EnquiryForm';

const steps = [
  { icon: Globe2, title: 'Register your interest', text: 'Tell us your preferred project, budget and the best time to reach you in your time zone.' },
  { icon: Video, title: 'Virtual walkthrough', text: 'Explore the project, plans and sample homes with our team over a video call.' },
  { icon: FileText, title: 'Documentation support', text: 'We guide you through booking, agreements and the paperwork required for NRI purchases.' },
  { icon: KeyRound, title: 'Handover & beyond', text: 'From possession to property management — we stay with you even while you are away.' },
];

export function NriPage() {
  const page = useRef<HTMLDivElement>(null);
  usePageMeta('NRI Corner', 'Invest in Gujarat, invest in your future. Register to explore Times Group projects in Ahmedabad from anywhere in the world.');
  useScrollAnimations(page);
  const blueHaven = getProject('blue-haven')!;

  return (
    <div ref={page}>
      <PageHero
        eyebrow="NRI Corner"
        title={'Invest in Gujarat,\ninvest in your future'}
        accent={['future']}
        image={blueHaven.gallery[2].src}
        intro="Own a landmark address in Ahmedabad from anywhere in the world. Register to explore."
      />

      <section className="section">
        <div className="container">
          <SectionHead index="01" eyebrow="How it works" title={'Home, made simple\nfrom anywhere'} accent={['anywhere']} />
          <div className="steps" data-stagger="0.1">
            {steps.map((s, i) => (
              <article key={s.title} className="step">
                <span className="step-num">0{i + 1}</span>
                <s.icon size={28} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container pd-enquire">
          <div>
            <SectionHead index="02" eyebrow="Register" title={'Register to\nexplore'} accent={['explore']} />
            <p className="lead" data-reveal="up">
              Share your details and our NRI desk will contact you at a convenient time with project details, price sheets
              and a virtual tour.
            </p>
          </div>
          <div className="form-card" data-reveal="up">
            <EnquiryForm kind="nri" tone="light" extraFields="nri" submitLabel="Register Interest" />
          </div>
        </div>
      </section>
    </div>
  );
}
