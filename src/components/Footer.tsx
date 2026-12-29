import { COMPANY_INFO, NAV_ITEMS, SERVICES } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#home" aria-label="Zenrise DigiTech Home">
              <BrandLogo variant="dark" />
            </a>
            <p
              style={{
                marginTop: '1rem',
                marginBottom: '0.4rem',
                fontWeight: 700,
                fontFamily: 'var(--font-display)',
                color: 'var(--zr-white)',
              }}
            >
              {COMPANY_INFO.name}
            </p>
            <p
              style={{
                marginTop: 0,
                fontSize: '0.9rem',
                lineHeight: 1.65,
                color: '#A1A1AA',
                maxWidth: '34ch',
              }}
            >
              {COMPANY_INFO.footerDescription}
            </p>
            <p style={{ fontSize: '0.85rem', color: '#D4D4D8', margin: '0.75rem 0 0' }}>
              {COMPANY_INFO.headquarters}
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href={COMPANY_INFO.aboutUsWebsite} target="_blank" rel="noopener noreferrer">
                  About Us Website
                </a>
              </li>
              <li>
                <a href={COMPANY_INFO.officialWebsite} target="_blank" rel="noopener noreferrer">
                  Official Website
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-list">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services">{service.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact Bangalore Team</h3>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${COMPANY_INFO.primaryEmail}`}>{COMPANY_INFO.primaryEmail}</a>
              </li>
              <li>
                <a href={`mailto:${COMPANY_INFO.secondaryEmail}`}>{COMPANY_INFO.secondaryEmail}</a>
              </li>
              <li>
                <a href={COMPANY_INFO.phone1Href}>{COMPANY_INFO.phone1Display}</a>
              </li>
              <li>
                <a href={COMPANY_INFO.phone2Href}>{COMPANY_INFO.phone2Display}</a>
              </li>
              <li>
                <a href={COMPANY_INFO.whatsapp1Href} target="_blank" rel="noopener noreferrer">
                  WhatsApp ({COMPANY_INFO.phone1Display})
                </a>
              </li>
              <li>
                <a href={COMPANY_INFO.whatsapp2Href} target="_blank" rel="noopener noreferrer">
                  WhatsApp ({COMPANY_INFO.phone2Display})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{COMPANY_INFO.copyright}</span>
          <span>
            <a href={COMPANY_INFO.officialWebsite} target="_blank" rel="noopener noreferrer">
              {COMPANY_INFO.officialWebsite}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
