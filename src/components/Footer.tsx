import { NAV_ITEMS, SERVICES } from '../data/siteData';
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
                marginTop: '1.15rem',
                fontSize: '0.92rem',
                lineHeight: 1.65,
                color: '#A1A1AA',
                maxWidth: '34ch',
              }}
            >
              Zenrise DigiTech is a modern digital technology and growth agency engineering
              high-converting web experiences, performance marketing, and AI automation systems.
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
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-list">
              {SERVICES.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <a href="#services">{service.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Growth &amp; Automation</h3>
            <ul className="footer-list">
              {SERVICES.slice(4).map((service) => (
                <li key={service.id}>
                  <a href="#services">{service.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 Zenrise DigiTech. All rights reserved.</span>
          <span>Contact &amp; social links configurable per deployment environment.</span>
        </div>
      </div>
    </footer>
  );
}
