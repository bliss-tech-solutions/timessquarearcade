import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Project } from '../data/projects';
import { Img } from './Media';
import { SplitText } from './SplitText';

/* ---------------- Section heading ---------------- */

interface SectionHeadProps {
  index?: string;
  eyebrow: string;
  title: string;
  accent?: string[];
  intro?: ReactNode;
  align?: 'left' | 'center';
  action?: ReactNode;
}

export function SectionHead({ index, eyebrow, title, accent, intro, align = 'left', action }: SectionHeadProps) {
  return (
    <div className={`section-head align-${align}`}>
      <div className="section-head-main">
        <div className="eyebrow" data-reveal="fade">
          {index && <span className="eyebrow-index">{index}</span>}
          {eyebrow}
        </div>
        <SplitText text={title} className="h2" accent={accent} />
      </div>
      {(intro || action) && (
        <div className="section-head-side" data-reveal="up" data-delay="0.2">
          {intro && <div className="lead">{intro}</div>}
          {action}
        </div>
      )}
    </div>
  );
}

/* ---------------- Inner-page hero ---------------- */

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accent?: string[];
  image: string;
  intro?: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, accent, image, intro, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-media">
        <Img src={image} alt="" eager parallax={10} />
      </div>
      <div className="page-hero-shade" />
      <div className="container page-hero-content">
        <div className="eyebrow" data-reveal="fade">
          {eyebrow}
        </div>
        <SplitText as="h1" text={title} className="h1" accent={accent} />
        {intro && (
          <p className="lead page-hero-intro" data-reveal="up" data-delay="0.3">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/* ---------------- Project card ---------------- */

export function ProjectCard({ project, index, tall }: { project: Project; index?: number; tall?: boolean }) {
  return (
    <Link to={`/${project.slug}`} className={`project-card ${tall ? 'is-tall' : ''}`} data-cursor="View">
      <div className="project-card-media">
        <Img src={project.hero.thumb || project.hero.src} alt={project.name} />
        <span className={`chip chip-${project.status}`}>{project.statusLabel}</span>
      </div>
      <div className="project-card-body">
        {index !== undefined && <span className="project-card-index">{String(index + 1).padStart(2, '0')}</span>}
        <div>
          <div className="project-card-cat">{project.category}</div>
          <h3>{project.name}</h3>
          <p>
            <MapPin size={14} /> {project.locality}
          </p>
        </div>
        <span className="project-card-arrow">
          <ArrowUpRight size={22} />
        </span>
      </div>
    </Link>
  );
}

/* ---------------- Marquee ---------------- */

export function Marquee({ items, outline }: { items: string[]; outline?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${outline ? 'is-outline' : ''}`} aria-hidden="true">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i}>
            {t}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
