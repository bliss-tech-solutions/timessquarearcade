import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import { company, telHref } from '../data/company';
import { completedProjects, ongoingProjects, projects } from '../data/projects';
import { useApp } from '../lib/app-context';
import { gsap, getLenis, lockScroll } from '../lib/motion';
import { Magnetic } from './Media';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About' },
  { to: '/projects', label: 'Projects', mega: true },
  { to: '/nri', label: 'NRI' },
  { to: '/career', label: 'Career' },
  { to: '/contact-us', label: 'Contact' },
];

export function Header() {
  const { pathname } = useLocation();
  const { openEnquiry } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [preview, setPreview] = useState(projects[0]);
  const menuRef = useRef<HTMLDivElement>(null);
  const megaTimer = useRef<number>(0);

  // Solid background after scrolling; hide on scroll down, reveal on scroll up.
  // On the home page the header stays put and transparent while the hero logo
  // flies into it, so the landing spot doesn't move.
  useEffect(() => {
    const isHome = pathname === '/';
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // The home hero is pinned while the logo flies, so measure where it
      // really ends (including its pin spacer) instead of guessing.
      const hero = isHome ? document.querySelector<HTMLElement>('.hero') : null;
      const heroBox = hero?.parentElement?.classList.contains('pin-spacer') ? hero.parentElement : hero;
      const heroEnd = heroBox ? heroBox.getBoundingClientRect().bottom + y : 0;
      const solidAt = heroBox ? heroEnd - 90 : 40;
      const hideAt = heroBox ? heroEnd + 120 : 320;
      setScrolled(y > solidAt);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > hideAt);
        last = y;
      }
    };
    const lenis = getLenis();
    if (lenis) lenis.on('scroll', onScroll);
    else window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      if (lenis) lenis.off('scroll', onScroll);
      else window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  // Full-screen menu animation
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    lockScroll(menuOpen);
    if (menuOpen) {
      gsap
        .timeline()
        .set(el, { display: 'block' })
        .fromTo(el, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'expo.inOut' })
        .fromTo(el.querySelectorAll('.mm-link .sw-i'), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.05, ease: 'power4.out' }, '-=0.45')
        .fromTo(el.querySelectorAll('.mm-fade'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.6 }, '-=0.6');
    } else if (getComputedStyle(el).display !== 'none') {
      gsap
        .timeline()
        .to(el, { clipPath: 'circle(0% at 100% 0%)', duration: 0.7, ease: 'expo.inOut' })
        .set(el, { display: 'none' });
    }
  }, [menuOpen]);

  const openMega = () => {
    window.clearTimeout(megaTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    megaTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${hidden && !megaOpen && !menuOpen ? 'is-hidden' : ''} ${
          menuOpen ? 'is-menu' : ''
        }`}
      >
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label={company.name}>
            <img src={company.logo} alt={company.name} width={500} height={235} />
          </Link>

          <nav className="nav" aria-label="Primary">
            {NAV.map((item) =>
              item.mega ? (
                <div key={item.to} className="nav-item" onMouseEnter={openMega} onMouseLeave={closeMega}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `nav-link ${isActive || projects.some((p) => pathname === `/${p.slug}`) ? 'active' : ''}`
                    }
                    onFocus={openMega}
                  >
                    {item.label}
                  </NavLink>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="header-actions">
            <a href={telHref(company.phones[0])} className="header-phone">
              <Phone size={15} /> <span>{company.phones[0]}</span>
            </a>
            <Magnetic>
              <button type="button" className="btn btn-gold btn-sm" onClick={() => openEnquiry()}>
                Enquire Now
              </button>
            </Magnetic>
            <button
              type="button"
              className={`burger ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Projects mega menu */}
        <div
          className={`mega ${megaOpen ? 'is-open' : ''}`}
          onMouseEnter={openMega}
          onMouseLeave={closeMega}
          aria-hidden={!megaOpen}
        >
          <div className="container mega-inner">
            <div className="mega-col">
              <Link to="/projects?status=ongoing" className="mega-heading">
                Ongoing <ArrowUpRight size={14} />
              </Link>
              {ongoingProjects.map((p) => (
                <Link key={p.slug} to={`/${p.slug}`} className="mega-link" onMouseEnter={() => setPreview(p)}>
                  <span>{p.name}</span>
                  <small>{p.category}</small>
                </Link>
              ))}
            </div>
            <div className="mega-col">
              <Link to="/projects?status=completed" className="mega-heading">
                Completed <ArrowUpRight size={14} />
              </Link>
              {completedProjects.map((p) => (
                <Link key={p.slug} to={`/${p.slug}`} className="mega-link" onMouseEnter={() => setPreview(p)}>
                  <span>{p.name}</span>
                  <small>{p.category}</small>
                </Link>
              ))}
            </div>
            <Link to={`/${preview.slug}`} className="mega-preview">
              {projects.map((p) => (
                <img
                  key={p.slug}
                  src={p.hero.thumb}
                  alt=""
                  loading="lazy"
                  className={p.slug === preview.slug ? 'is-active' : ''}
                />
              ))}
              <div className="mega-preview-meta">
                <span className="eyebrow">{preview.statusLabel}</span>
                <strong>{preview.name}</strong>
                <small>{preview.locality}</small>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Full-screen menu (mobile + tablet) */}
      <div ref={menuRef} className="menu-overlay" data-lenis-prevent>
        <div className="container menu-grid">
          <nav className="mm-nav" aria-label="Mobile">
            {NAV.map((item, i) => (
              <Link key={item.to} to={item.to} className="mm-link">
                <small className="mm-fade">0{i + 1}</small>
                <span className="sw-o">
                  <span className="sw-i">{item.label}</span>
                </span>
              </Link>
            ))}
          </nav>
          <div className="mm-side">
            <div className="mm-fade">
              <div className="eyebrow">Projects</div>
              <div className="mm-projects">
                {projects.map((p) => (
                  <Link key={p.slug} to={`/${p.slug}`}>
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mm-fade">
              <div className="eyebrow">Talk to us</div>
              {company.phones.map((ph) => (
                <a key={ph} href={telHref(ph)} className="mm-contact">
                  {ph}
                </a>
              ))}
              <a href={`mailto:${company.emails.info}`} className="mm-contact">
                {company.emails.info}
              </a>
            </div>
            <button
              type="button"
              className="btn btn-gold mm-fade"
              onClick={() => {
                setMenuOpen(false);
                openEnquiry();
              }}
            >
              Book a Site Visit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
