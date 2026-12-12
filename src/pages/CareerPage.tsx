import { useRef } from 'react';
import { company } from '../data/company';
import { getProject } from '../data/projects';
import { useScrollAnimations } from '../lib/motion';
import { usePageMeta } from '../lib/meta';
import { PageHero, SectionHead } from '../components/Sections';
import { SplitText } from '../components/SplitText';
import { EnquiryForm } from '../components/EnquiryForm';

const perks = [
  { title: 'Grow with landmarks', text: 'Work on residential towers, corporate campuses and villa communities that shape the city.' },
  { title: 'Learn every day', text: 'A culture of collaboration and continuous learning that accelerates your professional growth.' },
  { title: 'Make an impact', text: 'Be part of a team driving meaningful change in the real estate industry and beyond.' },
];

export function CareerPage() {
  const page = useRef<HTMLDivElement>(null);
  usePageMeta('Career', `Join the ${company.shortName} team and build a rewarding career in real estate.`);
  useScrollAnimations(page);
  const marvel = getProject('times-marvel')!;

  return (
    <div ref={page}>
      <PageHero
        eyebrow="Career"
        title={'Shaping futures,\ntogether'}
        accent={['together']}
        image={marvel.gallery[2].src}
        intro="Join the Times team and embark on a rewarding journey in the world of real estate."
      />

      <section className="section">
        <div className="container intro-grid">
          <div className="eyebrow" data-reveal="fade">
            <span className="eyebrow-index">01</span>Life at Times
          </div>
          <div>
            <SplitText
              as="p"
              mode="scrub"
              className="statement"
              text="At Times, every day brings new chances for growth, learning and development. Together, let’s build a brighter, better future."
              accent={['growth,', 'future.']}
            />
            <div className="pillars pillars-3" data-stagger="0.1">
              {perks.map((p, i) => (
                <article key={p.title} className="pillar">
                  <span>0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container pd-enquire">
          <div>
            <SectionHead index="02" eyebrow="Apply" title={'Start your\njourney'} accent={['journey']} />
            <p className="lead" data-reveal="up">
              Tell us about yourself and the role you’re interested in. Email your resume to{' '}
              <a href={`mailto:${company.emails.info}`}>{company.emails.info}</a>.
            </p>
          </div>
          <div className="form-card" data-reveal="up">
            <EnquiryForm
              kind="career"
              tone="light"
              extraFields="career"
              showProject={false}
              showIntent={false}
              submitLabel="Send Application"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
