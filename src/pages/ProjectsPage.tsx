import { useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projects, ongoingProjects } from '../data/projects';
import { gsap, reducedMotion, refreshTriggers, useScrollAnimations } from '../lib/motion';
import { usePageMeta } from '../lib/meta';
import { PageHero, ProjectCard } from '../components/Sections';

const STATUS = [
  { key: 'all', label: 'All Projects' },
  { key: 'ongoing', label: 'Ongoing' },
  { key: 'completed', label: 'Completed' },
];

const TYPES = ['All', 'Residential', 'Commercial', 'Villas'];

function matchesType(category: string, type: string) {
  if (type === 'All') return true;
  if (type === 'Villas') return category.includes('Villa');
  return category.includes(type);
}

export function ProjectsPage() {
  const page = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [params, setParams] = useSearchParams();
  const status = params.get('status') || 'all';
  const type = params.get('type') || 'All';

  usePageMeta(
    status === 'ongoing' ? 'Ongoing Projects' : status === 'completed' ? 'Completed Projects' : 'Our Projects',
    'Explore residential towers, corporate offices, retail districts and luxury villas by Times Square Arcade Group in Ahmedabad.'
  );
  useScrollAnimations(page);

  const list = projects.filter((p) => (status === 'all' || p.status === status) && matchesType(p.category, type));

  useLayoutEffect(() => {
    if (!grid.current || reducedMotion) return;
    gsap.fromTo(
      grid.current.children,
      { autoAlpha: 0, y: 50 },
      { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out' }
    );
    refreshTriggers();
  }, [status, type]);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === 'all' || value === 'All') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <div ref={page}>
      <PageHero
        eyebrow="Our portfolio"
        title={'Landmarks across\nAhmedabad'}
        accent={['Ahmedabad']}
        image={ongoingProjects[0].hero.src}
        intro="Residential towers, corporate campuses, retail districts and villa communities — each one an address with a story."
      />

      <section className="section">
        <div className="container">
          <div className="filters" data-reveal="up">
            <div className="filter-group" role="tablist" aria-label="Project status">
              {STATUS.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={status === s.key}
                  className={`filter ${status === s.key ? 'is-active' : ''}`}
                  onClick={() => update('status', s.key)}
                >
                  {s.label}
                  <sup>
                    {s.key === 'all' ? projects.length : projects.filter((p) => p.status === s.key).length}
                  </sup>
                </button>
              ))}
            </div>
            <div className="filter-group filter-group--types" aria-label="Project type">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`chip-filter ${type === t ? 'is-active' : ''}`}
                  onClick={() => update('type', t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid" ref={grid} data-anim-skip>
            {list.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
          {list.length === 0 && <p className="empty">No projects match this filter yet.</p>}
        </div>
      </section>
    </div>
  );
}
