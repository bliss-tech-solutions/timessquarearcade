import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { company, telHref } from '../data/company';
import { completedProjects, ongoingProjects } from '../data/projects';
import { useApp } from '../lib/app-context';
import { useScrollAnimations } from '../lib/motion';

const companyLinks: [string, string][] = [
  ['/about-us', 'About Us'],
  ['/about-us#director', 'Director’s Message'],
  ['/about-us#why-us', 'Why Choose Us'],
  ['/projects', 'All Projects'],
  ['/nri', 'NRI Corner'],
  ['/career', 'Career'],
  ['/faq', 'FAQ'],
  ['/contact-us', 'Contact'],
];

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { openEnquiry } = useApp();
  useScrollAnimations(ref);

  return (
    <footer className="site-footer" ref={ref}>
      <div className="container">
        <div className="footer-top" data-stagger="0.1">
          <div className="footer-brand">
            <img src={company.logo} alt={company.name} width={500} height={235} loading="lazy" />
            <p>
              {company.tagline}. Plush corporate spaces, iconic residences and luxury villas across Ahmedabad by{' '}
              {company.legalName}.
            </p>
          </div>

          <div className="footer-visit">
            <p className="footer-visit-text">
              Plan a private walkthrough of any <em>Times</em> address with our team.
            </p>
            <div className="footer-visit-actions">
              <button type="button" className="btn btn-gold" onClick={() => openEnquiry()} data-cursor="Enquire">
                Book a site visit <ArrowUpRight size={16} />
              </button>
              <a className="btn btn-ghost" href={telHref(company.phones[0])}>
                <Phone size={15} /> {company.phones[0]}
              </a>
            </div>
          </div>
        </div>

        <div className="footer-rule" data-line />

        <div className="footer-grid" data-stagger="0.08">
          <div className="footer-col">
            <div className="footer-title">Ongoing</div>
            <ul className="footer-links">
              {ongoingProjects.map((p) => (
                <li key={p.slug}>
                  <Link to={`/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-title">Completed</div>
            <ul className="footer-links">
              {completedProjects.map((p) => (
                <li key={p.slug}>
                  <Link to={`/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-title">Company</div>
            <ul className="footer-links">
              {companyLinks.map(([to, label]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col-office">
            <div className="footer-title">Corporate Office</div>
            <div className="footer-contact">
              <p>
                <MapPin size={16} />
                <span>
                  {company.address.title}
                  <br />
                  {company.address.lines.join(', ')}
                </span>
              </p>
              {company.phones.map((ph) => (
                <a key={ph} href={telHref(ph)}>
                  <Phone size={16} /> {ph}
                </a>
              ))}
              <a href={`mailto:${company.emails.info}`}>
                <Mail size={16} /> {company.emails.info}
              </a>
              <a href={`mailto:${company.emails.sales}`}>
                <Mail size={16} /> {company.emails.sales}
              </a>
            </div>
            <div className="footer-social">
              <a href={company.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href={company.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {company.copyrightYear} {company.legalName}. All rights reserved.
        </span>
        <span className="footer-disclaimer">
          All images are artistic impressions. Plans, specifications and amenities are indicative and subject to change.
        </span>
      </div>

      <div className="footer-credit">
        <div className="container footer-credit-inner">
          <span>Designed &amp; Developed by</span>
          <img src="/media/brand/tbs-logo.png" alt="TBS" width={400} height={133} loading="lazy" />
        </div>
      </div>
    </footer>
  );
}
