import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { getProject, completedProjects, ongoingProjects, extraMedia, projects } from '../data/projects';
import { homeStats, pillars, testimonials, company, telHref } from '../data/company';
import { useApp } from '../lib/app-context';
import { gsap, ScrollTrigger, reducedMotion, useScrollAnimations } from '../lib/motion';
import { usePageMeta } from '../lib/meta';
import { Img } from '../components/Media';
import { SplitText } from '../components/SplitText';
import { Marquee, ProjectCard, SectionHead } from '../components/Sections';
import { EnquiryForm } from '../components/EnquiryForm';

const trinity = getProject('times-trinity')!;
const marvel = getProject('times-marvel')!;
const blueHaven = getProject('blue-haven')!;

export const HERO_SLIDES = [
  {
    project: trinity,
    image: trinity.hero.src,
    eyebrow: 'Ongoing · Thaltej – Shilaj Main Road',
    title: 'Spacious homes,\nabove it all',
    accent: ['above'],
    sub: 'Times Trinity — only 116 exclusive 4 BHK residences rising 32 storeys.',
  },
  {
    project: marvel,
    image: marvel.hero.src,
    eyebrow: 'Ongoing · Zydus Road, Thaltej',
    title: 'Redefining the\nrules of business',
    accent: ['business'],
    sub: 'Times Marvel — 35 storeys and 191 elite corporate offices.',
  },
  {
    project: blueHaven,
    image: blueHaven.hero.src,
    eyebrow: 'Ongoing · Pipan, Sanand',
    title: 'The true villa\nexperience',
    accent: ['villa'],
    sub: 'Times Blue Haven — luxury villas around six circular gardens and a natural lake.',
  },
];

const SLIDE_MS = 7000;

export function HomePage() {
  const page = useRef<HTMLDivElement>(null);
  usePageMeta('Luxury Residences & Corporate Spaces in Ahmedabad');
  useScrollAnimations(page);

  return (
    <div ref={page}>
      <Hero />
      <Intro />
      <OngoingShowcase />
      <ExpandingBand />
      <WhyUs />
      <Completed />
      <Marquee items={projects.map((p) => p.name)} outline />
      <Testimonials />
      <HomeContact />
    </div>
  );
}

/* ================================================================== */
/* Hero — image film + flying logo that docks into the header          */
/* ================================================================== */

function Hero() {
  const { introDone } = useApp();
  const root = useRef<HTMLElement>(null);
  const flyer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const prev = useRef(0);
  const first = useRef(true);

  // Autoplay the background film
  useEffect(() => {
    if (!introDone) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [active, introDone]);

  // Slow crossfade + Ken Burns between slides
  useGSAP(
    () => {
      if (!introDone || reducedMotion) return;
      const slides = root.current!.querySelectorAll<HTMLElement>('.hero-slide');
      const next = slides[active];
      const img = next.querySelector('img');
      if (first.current) {
        first.current = false;
        gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: SLIDE_MS / 1000 + 2.5, ease: 'power2.out' });
        return;
      }
      const old = slides[prev.current];
      prev.current = active;
      gsap.set(slides, { zIndex: 0 });
      gsap.set(old, { zIndex: 1 });
      gsap.set(next, { zIndex: 2 });
      gsap.fromTo(next, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.8, ease: 'power2.inOut' });
      gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: SLIDE_MS / 1000 + 2, ease: 'power1.out' });
    },
    { scope: root, dependencies: [active, introDone] },
  );

  // Logo intro once the splash has lifted
  useGSAP(
    () => {
      if (reducedMotion) return;
      const logo = flyer.current!.querySelector('.hero-flyer-img');
      if (!introDone) {
        gsap.set(logo, { autoAlpha: 0 });
        gsap.set('.hero-ui', { autoAlpha: 0 });
        return;
      }
      const shine = flyer.current!.querySelector('.hero-flyer-shine');
      gsap
        .timeline({ delay: 0.15 })
        .fromTo(
          '.hero-glow',
          { autoAlpha: 0, scale: 0.7 },
          { autoAlpha: 1, scale: 1, duration: 2, ease: 'expo.out' },
          0,
        )
        .fromTo(
          logo,
          { autoAlpha: 0, y: 26, filter: 'blur(14px)' },
          { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.6, ease: 'expo.out' },
          0.2,
        )
        // Hairlines draw outwards from the logo
        .fromTo('.hero-line', { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'expo.inOut' }, 0.55)
        .fromTo('.hero-ui', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 1.1)
        // A soft light glides across the gold, then returns every few seconds
        .fromTo(
          shine,
          { backgroundPosition: '100% 0' },
          {
            backgroundPosition: '0% 0',
            duration: 1.5,
            ease: 'power2.inOut',
            repeat: -1,
            repeatDelay: 5.5,
          },
          1.3,
        );
    },
    { scope: root, dependencies: [introDone] },
  );

  // Fly the logo from the centre of the hero into the header slot
  useGSAP(
    () => {
      const el = flyer.current!;
      const headerLogo = document.querySelector<HTMLElement>('.site-header .brand img');
      const headerBrand = headerLogo?.closest<HTMLElement>('.brand');
      if (!headerLogo || !headerBrand) return;

      const ease = gsap.parseEase('power2.inOut');
      const startWidth = () => Math.min(320, window.innerWidth * (window.innerWidth < 760 ? 0.6 : 0.24));
      const lines = root.current!.querySelector<HTMLElement>('.hero-lines');

      const render = (p: number) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const target = headerLogo.getBoundingClientRect();
        const W = startWidth();
        const ratio = target.height / target.width || 235 / 500;
        const H = W * ratio;
        const e = reducedMotion ? 1 : ease(p);
        const x = (vw - W) / 2 + (target.left - (vw - W) / 2) * e;
        const y = (vh - H) / 2 + (target.top - (vh - H) / 2) * e;
        const s = 1 + (target.width / W - 1) * e;
        el.style.width = `${W}px`;
        root.current!.style.setProperty('--lw', `${W}px`);
        if (lines) lines.style.opacity = String(Math.max(0, 1 - e * 3));
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
        const docked = e >= 0.999;
        el.style.visibility = docked ? 'hidden' : 'visible';
        headerBrand.style.opacity = docked ? '1' : '0';
        // Fade the background film away as the logo leaves
        gsap.set('.hero-glow', { opacity: 1 - e });
      };

      // The hero holds still (pinned) while the logo glides up into the header
      const pinDist = () => window.innerHeight * (window.innerWidth < 760 ? 0.6 : 0.85);
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: () => `+=${pinDist()}`,
        pin: !reducedMotion,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      });
      render(st.progress);

      if (!reducedMotion) {
        // While pinned: the film eases back and dims slightly
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${pinDist()}`,
              scrub: 0.6,
            },
          })
          .fromTo('.hero-slides', { scale: 1.1 }, { scale: 1, ease: 'none' }, 0)
          .fromTo('.hero-dim', { opacity: 0.1 }, { opacity: 0.35, ease: 'none' }, 0)
          .fromTo('.hero-ui', { autoAlpha: 1 }, { autoAlpha: 0, ease: 'none', duration: 0.3, immediateRender: false }, 0);

        // After the pin releases: background drifts down and darkens as the page scrolls on
        gsap
          .timeline({
            scrollTrigger: {
              start: () => pinDist(),
              end: () => pinDist() + window.innerHeight,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to('.hero-slides', { yPercent: 22, ease: 'none' }, 0)
          .to('.hero-dim', { opacity: 0.8, ease: 'none' }, 0);
      }

      return () => {
        headerBrand.style.opacity = '';
      };
    },
    { scope: root },
  );

  return (
    <>
      <div className="hero-flyer" ref={flyer} aria-hidden="true">
        <img className="hero-flyer-img" src={company.logo} alt="" />
        <span
          className="hero-flyer-shine"
          style={{ WebkitMaskImage: `url(${company.logo})`, maskImage: `url(${company.logo})` }}
        />
      </div>
      <section className={`hero ${introDone ? 'is-ready' : ''}`} ref={root} aria-label={company.name}>
        <h1 className="sr-only">{company.name} — luxury residences, corporate offices and villas in Ahmedabad</h1>
        <div className="hero-slides">
          {HERO_SLIDES.map((s, i) => (
            <div key={s.project.slug} className={`hero-slide ${i === active ? 'is-active' : ''}`} aria-hidden="true">
              <img src={s.image} alt="" fetchPriority={i === 0 ? 'high' : 'low'} />
            </div>
          ))}
        </div>
        <div className="hero-shade" />
        <div className="hero-dim" />
        <div className="hero-glow" />
        <div className="hero-lines" aria-hidden="true">
          <span className="hero-line hero-line-l" />
          <span className="hero-line hero-line-r" />
        </div>

        <div className="hero-progress hero-ui">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.project.slug}
              type="button"
              className={i === active ? 'is-active' : ''}
              onClick={() => setActive(i)}
              aria-label={`Show ${s.project.name}`}
            >
              <i key={`${active}-${introDone}`} style={{ animationDuration: `${SLIDE_MS}ms` }} />
            </button>
          ))}
        </div>

        <a href="#intro" className="hero-scroll hero-ui" aria-label="Scroll down">
          <span className="hero-scroll-line" />
        </a>
      </section>
    </>
  );
}

/* ================================================================== */
/* Intro statement + counters                                          */
/* ================================================================== */

function Intro() {
  return (
    <section className="section intro" id="intro">
      <div className="container">
        <div className="intro-grid">
          <div className="eyebrow" data-reveal="fade">
            <span className="eyebrow-index">01</span>Who we are
          </div>
          <div>
            <SplitText
              as="p"
              mode="scrub"
              className="statement"
              text="With plush corporate spaces and a unique amalgam of retail and residential line-up, Ahmedabad is at the crossroads of a major revamp — with Times Infrabuild LLP at the heart of it."
              accent={['Ahmedabad', 'heart']}
            />
            <div className="intro-foot">
              <p className="lead" data-reveal="up">
                Combining architectural excellence with supreme innovation, we envision a fruitful future for the next
                generation while fulfilling the needs of the present — making dreams take the shape of exquisite realty.
              </p>
              <div data-reveal="up" data-delay="0.15">
                <Link to="/about-us" className="link-arrow">
                  Our story <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="intro-collage">
          <figure className="collage-a" data-clip>
            <Img src={extraMedia['merit-1'].src} alt="Times Group commercial project arrival" />
          </figure>
          <figure className="collage-b" data-clip>
            <Img src={trinity.gallery[1].src} alt="Times Trinity lobby" parallax={8} />
          </figure>
          <figure className="collage-c" data-clip>
            <Img src={extraMedia['merit-2'].src} alt="Times Group residential tower" />
          </figure>
        </div>

        <div className="stats" data-stagger="0.12">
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
  );
}

/* ================================================================== */
/* Ongoing projects — full-screen stacked cards                        */
/* ================================================================== */

function OngoingShowcase() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const current = useRef<HTMLSpanElement>(null);
  const { openEnquiry } = useApp();
  const total = ongoingProjects.length;

  useGSAP(
    () => {
      if (reducedMotion) return;
      const tr = track.current!;
      const bar = root.current!.querySelector('.hs-progress i');
      const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth);

      // Vertical scroll drives the track sideways while the section is pinned
      const move = gsap.to(tr, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress });
            if (current.current) {
              const n = Math.min(total, Math.max(1, Math.round(self.progress * (total + 0.6) + 0.2)));
              current.current.textContent = `0${n}`;
            }
          },
        },
      });

      // Intro copy rises as the section arrives
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%' } })
        .fromTo('.hs-intro .sw-i', { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.06, ease: 'power4.out' })
        .fromTo(
          '.hs-intro-reveal',
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' },
          0.2,
        );

      gsap.utils.toArray<HTMLElement>('.hs-card').forEach((card) => {
        const ca = { containerAnimation: move, trigger: card };
        // Window opens as the card slides in from the right
        gsap.fromTo(
          card,
          { clipPath: 'inset(9% 7% 9% 7% round 28px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 28px)',
            ease: 'none',
            scrollTrigger: { ...ca, start: 'left right', end: 'center 55%', scrub: true },
          },
        );
        // Image drifts against the scroll direction for depth
        gsap.fromTo(
          card.querySelector('.hs-img'),
          { xPercent: -8, scale: 1.12 },
          {
            xPercent: 8,
            scale: 1,
            ease: 'none',
            scrollTrigger: { ...ca, start: 'left right', end: 'right left', scrub: true },
          },
        );
        // Copy reveals once the card is in view
        gsap
          .timeline({ scrollTrigger: { ...ca, start: 'left 62%', toggleActions: 'play none none reverse' } })
          .fromTo(
            card.querySelectorAll('.hs-title .sw-i'),
            { yPercent: 115 },
            { yPercent: 0, duration: 1.1, stagger: 0.06, ease: 'power4.out' },
          )
          .fromTo(
            card.querySelectorAll('.hs-reveal'),
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out' },
            0.15,
          );
      });
    },
    { scope: root },
  );

  return (
    <section className={`hs ${reducedMotion ? 'is-static' : ''}`} ref={root} data-anim-skip>
      <div className="hs-stage">
        <div className="hs-track" ref={track}>
          <div className="hs-intro">
            <div className="eyebrow hs-intro-reveal">
              <span className="eyebrow-index">02</span>Ongoing projects
            </div>
            <SplitText text={'Now rising\nacross Ahmedabad'} className="h2" accent={['Ahmedabad']} mode="static" />
            <p className="lead hs-intro-reveal">
              Three new addresses — a residential tower, a corporate landmark and a villa community — each built to set
              a new benchmark.
            </p>
            <div className="hs-hint hs-intro-reveal">
              Scroll to explore <ArrowRight size={16} />
            </div>
          </div>

          {ongoingProjects.map((p, i) => (
            <article className="hs-card" key={p.slug}>
              <div className="hs-media">
                <img className="hs-img" src={p.hero.src} alt={p.name} loading="lazy" />
                <div className="hs-shade" />
              </div>
              <div className="hs-content">
                <div className="hs-top hs-reveal">
                  <span className="hs-count">
                    <b>0{i + 1}</b> / 0{total}
                  </span>
                  <span className={`chip chip-${p.status}`}>{p.statusLabel}</span>
                </div>
                <div className="hs-bottom">
                  <div>
                    <div className="hs-cat hs-reveal">
                      {p.category} · {p.locality}
                    </div>
                    <SplitText as="h3" text={p.name} className="hs-title" mode="static" />
                    <p className="hs-tagline hs-reveal">{p.tagline}</p>
                  </div>
                  <div>
                    <ul className="hs-facts">
                      {p.facts.slice(0, 2).map((f) => (
                        <li key={f.label} className="hs-reveal">
                          <small>{f.label}</small>
                          <strong>{f.value}</strong>
                        </li>
                      ))}
                    </ul>
                    <div className="hs-actions hs-reveal">
                      <Link to={`/${p.slug}`} className="btn btn-gold" data-cursor="Explore">
                        Explore <ArrowUpRight size={17} />
                      </Link>
                      <button type="button" className="btn btn-ghost" onClick={() => openEnquiry({ project: p.name })}>
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="hs-end">
            <Link to="/projects?status=ongoing" className="hs-all" data-cursor="View">
              <span>All projects</span>
              <ArrowUpRight size={26} />
            </Link>
          </div>
        </div>

        <div className="container hs-bar" aria-hidden="true">
          <span className="hs-num">
            <span ref={current}>01</span> / 0{total}
          </span>
          <span className="hs-progress">
            <i />
          </span>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Expanding image band                                                */
/* ================================================================== */

function ExpandingBand() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top 85%',
          end: 'center center',
          scrub: 0.6,
        },
      });
      tl.fromTo(
        '.band-frame',
        { clipPath: 'inset(14% 22% 14% 22% round 28px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' },
      ).fromTo('.band-frame img', { scale: 1.3 }, { scale: 1, ease: 'none' }, 0);
    },
    { scope: root },
  );

  return (
    <section className="band" ref={root}>
      <div className="band-frame">
        <img src={blueHaven.gallery[1].src} alt="Times Blue Haven aerial view" loading="lazy" />
        <div className="band-shade" />
      </div>
      <div className="container band-content">
        <div className="eyebrow" data-reveal="fade">
          Our promise
        </div>
        <SplitText
          as="h2"
          className="band-title"
          text={'Envisioning a fruitful future\nfor the next generation.'}
          accent={['future']}
        />
      </div>
    </section>
  );
}

/* ================================================================== */
/* Why choose us                                                       */
/* ================================================================== */

function WhyUs() {
  return (
    <section className="section why">
      <div className="container why-grid">
        <div className="why-sticky">
          <SectionHead
            index="03"
            eyebrow="Why Times"
            title={'Built on trust,\ndelivered with care'}
            accent={['trust,']}
          />
          <figure className="why-media" data-clip>
            <Img src={extraMedia['lifestyle-2'].src} alt="Landscaped gardens at a Times Group project" parallax={8} />
          </figure>
        </div>
        <ol className="why-list">
          {pillars.map((p, i) => (
            <li key={p.title} className="why-item" data-reveal="up">
              <span className="why-num">0{i + 1}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
              <span className="why-line" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Completed landmarks                                                 */
/* ================================================================== */

function Completed() {
  return (
    <section className="section section-dark completed">
      <div className="container">
        <SectionHead
          index="04"
          eyebrow="Completed landmarks"
          title={'Addresses that\nspeak for us'}
          accent={['speak']}
          intro="From ready-to-move sky residences to corporate campuses and retail districts — delivered, occupied and loved."
          action={
            <Link to="/projects?status=completed" className="link-arrow">
              View all <ArrowRight size={18} />
            </Link>
          }
        />
        <div className="completed-grid" data-stagger="0.1">
          {completedProjects.slice(0, 6).map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} tall={i % 3 === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Testimonials                                                        */
/* ================================================================== */

function Testimonials() {
  const [i, setI] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % testimonials.length), 8000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!quoteRef.current || reducedMotion) return;
    gsap.fromTo(quoteRef.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' });
  }, [i]);

  const t = testimonials[i];
  return (
    <section className="section testimonials">
      <div className="container testimonials-inner">
        <div className="eyebrow" data-reveal="fade">
          <span className="eyebrow-index">05</span>In their words
        </div>
        <Quote className="testimonial-icon" size={46} data-reveal="scale" />
        <div ref={quoteRef} className="testimonial">
          <blockquote>“{t.quote}”</blockquote>
          <cite>
            {t.name} <span>· {t.project}</span>
          </cite>
        </div>
        <div className="testimonial-dots">
          {testimonials.map((_, n) => (
            <button
              key={n}
              type="button"
              className={n === i ? 'is-active' : ''}
              onClick={() => setI(n)}
              aria-label={`Testimonial ${n + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Contact block                                                       */
/* ================================================================== */

function HomeContact() {
  return (
    <section className="section section-dark home-contact" id="enquire">
      <div className="container home-contact-grid">
        <div>
          <SectionHead index="06" eyebrow="Plan your visit" title={'Let’s find\nyour address'} accent={['address']} />
          <p className="lead" data-reveal="up">
            Share a few details and a relationship manager will call you to plan a private site visit, share price
            sheets and answer every question.
          </p>
          <div className="contact-list" data-stagger="0.08">
            {company.phones.map((ph) => (
              <a key={ph} href={telHref(ph)}>
                <small>Call</small>
                {ph}
              </a>
            ))}
            <a href={`mailto:${company.emails.sales}`}>
              <small>Sales</small>
              {company.emails.sales}
            </a>
            <a href={`mailto:${company.emails.info}`}>
              <small>General</small>
              {company.emails.info}
            </a>
          </div>
        </div>
        <div className="form-card" data-reveal="up">
          <EnquiryForm tone="light" />
        </div>
      </div>
    </section>
  );
}
