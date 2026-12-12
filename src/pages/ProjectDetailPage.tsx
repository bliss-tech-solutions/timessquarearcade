import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileCheck2,
  MapPin,
  Navigation,
  Phone,
  Maximize2,
  Check,
} from 'lucide-react';
import { getProject, nextProject } from '../data/projects';
import { telHref } from '../data/company';
import { useApp } from '../lib/app-context';
import { gsap, reducedMotion, scrollToTarget, useScrollAnimations } from '../lib/motion';
import { usePageMeta } from '../lib/meta';
import { Img, Magnetic } from '../components/Media';
import { SplitText } from '../components/SplitText';
import { SectionHead } from '../components/Sections';
import { Lightbox } from '../components/Lightbox';
import { EnquiryForm } from '../components/EnquiryForm';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) return <NotFoundPage />;
  return <ProjectView key={slug} slug={slug} />;
}

function ProjectView({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const next = nextProject(slug);
  const { openEnquiry } = useApp();
  const page = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const [lightbox, setLightbox] = useState<{ set: 'gallery' | 'plans'; index: number } | null>(null);
  const [plan, setPlan] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');

  usePageMeta(`${p.name} — ${p.tagline}`, `${p.name}, ${p.locality}, Ahmedabad. ${p.intro}`);
  useScrollAnimations(page, [slug]);

  const sections = useMemo(
    () =>
      [
        { id: 'overview', label: 'Overview' },
        p.configurations || p.manifesto ? { id: 'highlights', label: 'Highlights' } : null,
        { id: 'gallery', label: 'Gallery' },
        p.plans.length ? { id: 'plans', label: 'Plans' } : null,
        p.amenities ? { id: 'amenities', label: 'Amenities' } : null,
        { id: 'location', label: 'Location' },
        { id: 'enquire', label: 'Enquire' },
      ].filter(Boolean) as { id: string; label: string }[],
    [p]
  );

  const num = (id: string) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0');

  // Hero entrance + scroll-out
  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap
        .timeline({ delay: 0.2 })
        .fromTo(
          '.pd-hero-frame',
          { clipPath: 'inset(20% 24% 20% 24% round 28px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.9, ease: 'expo.inOut' }
        )
        .fromTo('.pd-hero-img', { scale: 1.55 }, { scale: 1, duration: 2.6, ease: 'expo.inOut' }, 0)
        .fromTo('.pd-hero .sw-i', { yPercent: 115 }, { yPercent: 0, duration: 1.3, stagger: 0.06, ease: 'power4.out' }, 1.05)
        .fromTo('.pd-hero-anim', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 1.25)
        .fromTo('.pd-facts > div', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 1.4);

      // Scroll: image drifts and slowly zooms, copy lifts away
      gsap.to('.pd-hero-media', {
        yPercent: 22,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.pd-hero-content, .pd-facts', {
        yPercent: -35,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom 25%', scrub: true },
      });
    },
    { scope: hero, dependencies: [slug] }
  );

  // Scroll-spy for the sticky sub-navigation
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  // Plan switch animation
  useEffect(() => {
    if (reducedMotion) return;
    gsap.fromTo('.plan-stage img', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' });
  }, [plan]);

  const lbImages =
    lightbox?.set === 'plans'
      ? p.plans.map((m, i) => ({ src: m.src, caption: p.planLabels[i] }))
      : p.gallery.map((m) => ({ src: m.src, caption: p.name }));

  return (
    <div ref={page} className="project-page">
      {/* ---------------- Hero ---------------- */}
      <section className="pd-hero" ref={hero}>
        <div className="pd-hero-media">
          <div className="pd-hero-frame">
            <img className="pd-hero-img" src={p.hero.src} alt={p.name} fetchPriority="high" />
          </div>
        </div>
        <div className="pd-hero-shade" />
        <div className="container pd-hero-content">
          <div className="pd-hero-top pd-hero-anim">
            <span className={`chip chip-${p.status}`}>{p.statusLabel}</span>
            <span className="pd-hero-loc">
              <MapPin size={15} /> {p.locality}
            </span>
          </div>
          <SplitText as="h1" text={p.name} className="pd-title" mode="static" />
          <p className="pd-tagline pd-hero-anim">{p.tagline}</p>
          <div className="pd-hero-actions pd-hero-anim">
            <Magnetic>
              <button type="button" className="btn btn-gold" onClick={() => openEnquiry({ project: p.name })}>
                Book a Site Visit <ArrowUpRight size={18} />
              </button>
            </Magnetic>
            {p.brochure && (
              <a className="btn btn-ghost" href={p.brochure} target="_blank" rel="noreferrer">
                <Download size={17} /> Brochure
              </a>
            )}
          </div>
        </div>
        <div className="container pd-facts">
          {p.facts.map((f) => (
            <div key={f.label}>
              <small>{f.label}</small>
              <strong>{f.value}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Sticky sub-nav ---------------- */}
      <nav className="pd-subnav" aria-label="Project sections">
        <div className="container pd-subnav-inner">
          <strong className="pd-subnav-name">{p.name}</strong>
          <div className="pd-subnav-links">
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                className={activeSection === s.id ? 'is-active' : ''}
                onClick={() => scrollToTarget(`#${s.id}`, -130)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-gold btn-sm" onClick={() => openEnquiry({ project: p.name })}>
            Enquire
          </button>
        </div>
      </nav>

      {/* ---------------- Overview ---------------- */}
      <section className="section" id="overview">
        <div className="container overview-grid">
          <div>
            <div className="eyebrow" data-reveal="fade">
              <span className="eyebrow-index">01</span>Overview
            </div>
            <SplitText as="p" mode="scrub" className="statement statement-sm" text={p.intro} />
            <div className="overview-text" data-stagger="0.1">
              {p.description.map((d) => (
                <p key={d.slice(0, 20)}>{d}</p>
              ))}
            </div>
          </div>
          <figure className="overview-media" data-clip>
            <Img src={(p.gallery[1] || p.gallery[0]).src} alt={`${p.name} view`} parallax={8} />
          </figure>
        </div>

        {p.stats.length > 0 && (
          <div className="container">
            <div className="stats stats-light" data-stagger="0.1">
              {p.stats.map((s) => (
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
        )}
      </section>

      {/* ---------------- Highlights ---------------- */}
      {(p.configurations || p.manifesto) && (
        <section className="section section-dark" id="highlights">
          <div className="container">
            {p.configurations && (
              <>
                <SectionHead
                  index={num('highlights')}
                  eyebrow="Configurations"
                  title={p.category === 'Luxury Villas' ? 'Land measured\ngenerously' : 'Homes planned\nfor more'}
                  accent={['generously', 'more']}
                />
                <div className="config-list" data-stagger="0.08">
                  {p.configurations.map((c, i) => (
                    <button
                      type="button"
                      className="config-row"
                      key={c.name}
                      onClick={() => openEnquiry({ project: p.name, intent: 'Price & Availability' })}
                      data-cursor="Enquire"
                    >
                      <span className="config-num">0{i + 1}</span>
                      <span className="config-name">{c.name}</span>
                      <span className="config-size">{c.size}</span>
                      <span className="config-cta">
                        Price on request <ArrowUpRight size={18} />
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {p.manifesto && (
              <>
                <SectionHead index={num('highlights')} eyebrow="The Marvel manifesto" title={'Six letters.\nOne ambition.'} accent={['ambition.']} />
                <div className="manifesto" data-stagger="0.08">
                  {p.manifesto.map((m) => (
                    <div className="manifesto-item" key={m.letter}>
                      <span className="manifesto-letter">{m.letter}</span>
                      <span className="manifesto-word">{m.word}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* ---------------- Gallery ---------------- */}
      <section className="section" id="gallery">
        <div className="container">
          <SectionHead
            index={num('gallery')}
            eyebrow="Gallery"
            title={'A closer look'}
            accent={['look']}
            intro={<span className="muted">All images are artistic impressions.</span>}
          />
          <div className="gallery-grid">
            {p.gallery.map((g, i) => (
              <button
                type="button"
                key={g.src}
                className={`gallery-item ${i % 5 === 0 ? 'is-wide' : ''}`}
                onClick={() => setLightbox({ set: 'gallery', index: i })}
                data-cursor="Zoom"
                data-clip
              >
                <Img src={g.thumb || g.src} alt={`${p.name} image ${i + 1}`} />
                <span className="gallery-zoom">
                  <Maximize2 size={18} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Plans ---------------- */}
      {p.plans.length > 0 && (
        <section className="section section-cream" id="plans">
          <div className="container">
            <SectionHead index={num('plans')} eyebrow="Plans & layouts" title={'Every square foot,\nconsidered'} accent={['considered']} />
            <div className="plans">
              <div className="plan-tabs" data-stagger="0.05" data-lenis-prevent>
                {p.planLabels.map((label, i) => (
                  <button
                    type="button"
                    key={label}
                    className={`plan-tab ${plan === i ? 'is-active' : ''}`}
                    onClick={() => setPlan(i)}
                  >
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="plan-stage"
                onClick={() => setLightbox({ set: 'plans', index: plan })}
                data-cursor="Zoom"
                data-reveal="up"
              >
                <img src={p.plans[plan].src} alt={p.planLabels[plan]} loading="lazy" />
                <span className="plan-hint">
                  <Maximize2 size={15} /> Click to enlarge
                </span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Amenities ---------------- */}
      {p.amenities && (
        <section className="section section-dark" id="amenities">
          <div className="container">
            <SectionHead
              index={num('amenities')}
              eyebrow="Amenities"
              title={'Everything a life\nwell lived needs'}
              accent={['well']}
            />
            <div className="amenity-groups">
              {p.amenities.map((g) => (
                <div className="amenity-group" key={g.group}>
                  <h3 data-reveal="fade">
                    {g.group} <small>{g.items.length}</small>
                  </h3>
                  <ul data-stagger="0.03">
                    {g.items.map((a) => (
                      <li key={a}>
                        <Check size={15} /> {a}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Location + downloads ---------------- */}
      <section className="section" id="location">
        <div className="container location-grid">
          <div>
            <SectionHead index={num('location')} eyebrow="Location" title={'Find us\nhere'} accent={['here']} />
            <address className="location-address" data-reveal="up">
              <MapPin size={20} />
              <span>
                <strong>{p.name}</strong>
                {p.address.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </span>
            </address>
            <div className="location-actions" data-stagger="0.08">
              <a
                className="btn btn-dark"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                <Navigation size={17} /> Get Directions
              </a>
              {p.phones.map((ph) => (
                <a key={ph} className="btn btn-outline" href={telHref(ph)}>
                  <Phone size={17} /> {ph}
                </a>
              ))}
            </div>

            {(p.brochure || p.rera) && (
              <div className="downloads" data-stagger="0.08">
                {p.brochure && (
                  <a href={p.brochure} target="_blank" rel="noreferrer" className="download">
                    <Download size={22} />
                    <span>
                      <strong>Project Brochure</strong>
                      <small>PDF download</small>
                    </span>
                    <ArrowUpRight size={18} />
                  </a>
                )}
                {p.rera && (
                  <a href={p.rera} target="_blank" rel="noreferrer" className="download">
                    <FileCheck2 size={22} />
                    <span>
                      <strong>RERA Certificate</strong>
                      <small>View document</small>
                    </span>
                    <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="map-frame" data-clip>
            <LazyMap query={p.mapQuery} title={`${p.name} location map`} />
          </div>
        </div>
      </section>

      {/* ---------------- Enquiry ---------------- */}
      <section className="section section-dark" id="enquire">
        <div className="container pd-enquire">
          <div>
            <SectionHead index={num('enquire')} eyebrow="Enquire" title={`Interested in\n${p.name}?`} accent={[p.name.split(' ').pop()!]} />
            <p className="lead" data-reveal="up">
              Get the price sheet, check availability or book a private site visit. Our team responds within working hours.
            </p>
          </div>
          <div className="form-card" data-reveal="up">
            <EnquiryForm tone="light" defaultProject={p.name} />
          </div>
        </div>
      </section>

      {/* ---------------- Next project ---------------- */}
      <Link to={`/${next.slug}`} className="next-project" data-cursor="Next">
        <img src={next.hero.thumb} alt="" loading="lazy" data-parallax="10" />
        <div className="next-project-shade" />
        <div className="container next-project-inner">
          <span className="eyebrow">Next project</span>
          <strong>{next.name}</strong>
          <span className="link-arrow">
            {next.category} · {next.locality} <ArrowRight size={18} />
          </span>
        </div>
      </Link>

      <Lightbox
        images={lbImages}
        index={lightbox?.index ?? null}
        onClose={() => setLightbox(null)}
        onChange={(i) => setLightbox((l) => (l ? { ...l, index: i } : l))}
      />
    </div>
  );
}

/** Google Map that only loads its iframe when scrolled near. */
function LazyMap({ query, title }: { query: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="map-inner" data-lenis-prevent>
      {show && (
        <iframe
          title={title}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}
