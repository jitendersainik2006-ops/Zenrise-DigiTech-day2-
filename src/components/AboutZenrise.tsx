import { ArrowUpRight, MapPin } from 'lucide-react';
import { ABOUT_EXTERNAL_LINKS, COMPANY_INFO } from '../data/siteData';

export function AboutZenrise() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="container about-grid reveal">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            ABOUT ZENRISE DIGITECH
          </span>
          <h2 id="about-heading" className="section-heading" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            Technology + Creativity + Data-Driven Growth
          </h2>
          <p className="section-lead" style={{ color: 'var(--zr-text-secondary)', marginBottom: '1.25rem' }}>
            {COMPANY_INFO.name} is a digital technology and marketing agency headquartered in{' '}
            <strong>{COMPANY_INFO.headquarters}</strong>. We partner with growth-focused businesses to
            engineer modern web experiences, performance marketing campaigns, and intelligent
            automation systems.
          </p>
          <div className="about-hq-pill">
            <MapPin size={16} color="#FF522A" aria-hidden="true" />
            <span>Headquarters: {COMPANY_INFO.headquarters}</span>
          </div>
        </div>

        <div className="about-links-card">
          <p style={{ margin: '0 0 1rem', fontWeight: 600, fontSize: '0.95rem', color: 'var(--zr-text-primary)' }}>
            Explore Our Company Story &amp; Values
          </p>
          <div className="about-external-grid">
            {ABOUT_EXTERNAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="about-external-link"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
          <a
            href={COMPANY_INFO.aboutUsWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary-light"
            style={{ width: '100%', marginTop: '1rem' }}
          >
            Visit Dedicated About Us Website
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
