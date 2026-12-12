import { useRef } from 'react';
import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { company, telHref } from '../data/company';
import { projects, extraMedia } from '../data/projects';
import { useScrollAnimations } from '../lib/motion';
import { usePageMeta } from '../lib/meta';
import { PageHero, SectionHead } from '../components/Sections';
import { EnquiryForm } from '../components/EnquiryForm';

export function ContactPage() {
  const page = useRef<HTMLDivElement>(null);
  usePageMeta('Contact Us', `Contact ${company.name}: ${company.address.title}, ${company.address.lines.join(', ')}. Call ${company.phones[0]}.`);
  useScrollAnimations(page);

  return (
    <div ref={page}>
      <PageHero
        eyebrow="Contact"
        title={'Let’s start\na conversation'}
        accent={['conversation']}
        image={extraMedia['lifestyle-1'].src}
        intro="Visit our corporate office, call our sales team, or send an enquiry — we’ll get back to you shortly."
      />

      <section className="section">
        <div className="container contact-grid">
          <div>
            <SectionHead index="01" eyebrow="Corporate office" title={company.address.title} />
            <div className="contact-cards" data-stagger="0.08">
              <div className="contact-card">
                <MapPin size={22} />
                <div>
                  <small>Address</small>
                  <p>
                    {company.address.title}
                    <br />
                    {company.address.lines.join(', ')}
                  </p>
                  <a
                    className="link-arrow"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.mapQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Navigation size={15} /> Get directions
                  </a>
                </div>
              </div>
              <div className="contact-card">
                <Phone size={22} />
                <div>
                  <small>Call us</small>
                  {company.phones.map((ph) => (
                    <a key={ph} href={telHref(ph)}>
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
              <div className="contact-card">
                <Mail size={22} />
                <div>
                  <small>Email</small>
                  <a href={`mailto:${company.emails.info}`}>{company.emails.info}</a>
                  <a href={`mailto:${company.emails.sales}`}>{company.emails.sales}</a>
                </div>
              </div>
            </div>
          </div>
          <div className="form-card form-card--paper" data-reveal="up">
            <div className="eyebrow">Request a call back</div>
            <h3 className="form-card-title">Send us an enquiry</h3>
            <EnquiryForm kind="callback" />
          </div>
        </div>
      </section>

      <section className="contact-map" data-clip>
        <iframe
          title="Times Square Corporate House map"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHead index="02" eyebrow="Project sales offices" title={'Talk to a\nproject team'} accent={['project']} />
          <div className="sales-list" data-stagger="0.06">
            {projects.map((p) => (
              <div key={p.slug} className="sales-row">
                <div>
                  <strong>{p.name}</strong>
                  <small>{p.address.join(', ')}</small>
                </div>
                <div className="sales-phones">
                  {p.phones.map((ph) => (
                    <a key={ph} href={telHref(ph)}>
                      <Phone size={14} /> {ph}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
