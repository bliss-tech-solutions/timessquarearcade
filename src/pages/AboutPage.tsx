import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';
import { company, directorMessage, homeStats, pillars, testimonials, values } from '../data/company';
import { extraMedia, getProject, projects } from '../data/projects';
import { useScrollAnimations } from '../lib/motion';
import { usePageMeta } from '../lib/meta';
import { Img } from '../components/Media';
import { SplitText } from '../components/SplitText';
import { Marquee, PageHero, SectionHead } from '../components/Sections';
import { BrandMark } from '../components/BrandMark';

const marvel = getProject('times-marvel')!;
const trinity = getProject('times-trinity')!;
const t104 = getProject('times-104')!;

export function AboutPage() {
  const page = useRef<HTMLDivElement>(null);
  usePageMeta('About Us', `${company.name} — ${company.tagline}. Learn about our mission, vision, values and journey.`);
  useScrollAnimations(page);

  return (
    <div ref={page}>
      <PageHero
        eyebrow="About Times Group"
        title={'Eliteness just found\nits new estate'}
        accent={['estate']}
        image={marvel.hero.src}
        intro={company.tagline + '.'}
      />

      {/* Story */}
      <section className="section">
        <div className="container intro-grid">
          <div className="eyebrow" data-reveal="fade">
            <span className="eyebrow-index">01</span>Our story
          </div>
          <div>
            <SplitText
              as="p"
              mode="scrub"
              className="statement"
              text="Combined with architectural excellence and supreme innovation, Times Infrabuild LLP takes up the No.1 spot on the charts of major prime properties in the city."
              accent={['excellence', 'innovation,']}
            />
            <div className="two-col-text" data-stagger="0.1">
              <p>
                With plush corporate spaces and a unique amalgam of retail and residential line-up, Ahmedabad is at the
                crossroads of a major revamp with <strong>{company.legalName}</strong> at the heart of it.
              </p>
              <p>
                {company.legalName} has continually pushed the envelope in terms of quality and innovation. Our
                out-of-the-box approach ensures our projects exceed expectations and set a benchmark in engineering and
                design. Our commitment to build a better and sustainable future is what gives us a trusted name.
              </p>
            </div>
          </div>
        </div>

        <div className="container about-images">
          <figure data-clip>
            <Img src={trinity.gallery[1].src} alt="Times Trinity lobby" parallax={8} />
          </figure>
          <figure data-clip>
            <Img src={t104.gallery[0].src} alt="Times 104" parallax={8} />
          </figure>
        </div>

        <div className="container">
          <div className="stats stats-light" data-stagger="0.1">
            {homeStats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value">
                  <span data-counter={s.value}>{s.value.toLocaleString('en-IN')}</span>
                  <em>{s.suffix}</em>
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section section-dark" id="mission">
        <div className="container">
          <SectionHead index="02" eyebrow="What drives us" title={'Mission, vision\n& values'} accent={['values']} />
          <div className="mvv" data-stagger="0.12">
            {values.map((v, i) => (
              <article key={v.title} className="mvv-card">
                <span className="mvv-num">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Director */}
      <section className="section" id="director">
        <div className="container director">
          <div className="director-mark" data-reveal="scale">
            <BrandMark />
          </div>
          <div>
            <SectionHead index="03" eyebrow="Director’s message" title={'More than buildings —\nlasting value'} accent={['value']} />
            <Quote className="director-quote" size={40} />
            <div className="director-text" data-stagger="0.1">
              {directorMessage.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <div className="director-sign" data-reveal="fade">
              — Director, {company.name}
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section section-cream" id="why-us">
        <div className="container">
          <SectionHead index="04" eyebrow="Why choose us" title={'Where happiness\nlives'} accent={['happiness']} intro="We engage in what matters to individuals, families and communities through an uncompromising commitment to outstanding living, work and leisure environments." />
          <div className="pillars" data-stagger="0.08">
            {pillars.map((p, i) => (
              <article key={p.title} className="pillar">
                <span>0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio band */}
      <section className="section" id="merits">
        <div className="container">
          <SectionHead
            index="05"
            eyebrow="Merits earned"
            title={'A portfolio that\nstands tall'}
            accent={['tall']}
            intro="Every completed address is a promise kept — from sky residences to standalone corporate houses."
            action={
              <Link to="/projects" className="link-arrow">
                Explore projects <ArrowRight size={18} />
              </Link>
            }
          />
          <div className="merits">
            <figure data-clip>
              <Img src={extraMedia['merit-1'].src} alt="Times Group commercial arrival" />
            </figure>
            <figure data-clip>
              <Img src={extraMedia['merit-2'].src} alt="Times Group residential tower" />
            </figure>
            <figure data-clip className="merits-wide">
              <Img src={extraMedia['lifestyle-1'].src} alt="Landscaped amenities" parallax={6} />
            </figure>
          </div>
        </div>
      </section>

      <Marquee items={projects.map((p) => p.name)} outline />

      {/* Testimonials */}
      <section className="section section-dark" id="testimonials">
        <div className="container">
          <SectionHead index="06" eyebrow="Testimonials" title={'Clients who\ntrust us'} accent={['trust']} />
          <div className="quotes" data-stagger="0.12">
            {testimonials.map((t) => (
              <figure key={t.quote.slice(0, 20)} className="quote-card">
                <Quote size={30} />
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  {t.name} <span>· {t.project}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Partner */}
      <section className="section">
        <div className="container partner" data-stagger="0.1">
          <article>
            <h3>Invest in our projects</h3>
            <p>Investing in our projects can give you satisfying returns and strengthen our relationship.</p>
            <Link to="/contact-us" className="link-arrow">
              Talk to us <ArrowRight size={18} />
            </Link>
          </article>
          <article>
            <h3>Joint ventures</h3>
            <p>Joining hands with us can take your business concern to a greater level of prosperity.</p>
            <Link to="/contact-us" className="link-arrow">
              Partner with us <ArrowRight size={18} />
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}
