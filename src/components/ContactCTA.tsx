import { ArrowUpRight, Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function ContactCTA() {
  return (
    <section id="contact" className="cta-section">
      <div className="container">
        <div className="cta-box reveal">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              LET&apos;S BUILD TOGETHER
            </span>
            <h2 className="section-heading" style={{ color: 'var(--zr-white)' }}>
              Ready to Discuss Your Next Digital Project?
            </h2>
            <p className="section-lead" style={{ color: '#D4D4D8', marginBottom: '2rem' }}>
              Whether you are launching a new product, redesigning your web presence, or scaling
              performance marketing, connect with our team in Bangalore.
            </p>

            <div className="cta-primary-actions">
              <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="btn btn-primary">
                <Mail size={18} aria-hidden="true" />
                Email Zenrise DigiTech
              </a>
              <a
                href={COMPANY_INFO.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-dark"
              >
                <Globe size={18} aria-hidden="true" />
                Visit Official Website
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-channels-grid">
            <div className="contact-channel-card">
              <div className="contact-channel-header">
                <Mail size={18} color="#FF522A" aria-hidden="true" />
                <span>Email Us Directly</span>
              </div>
              <div className="contact-channel-links">
                <a href={`mailto:${COMPANY_INFO.primaryEmail}`}>{COMPANY_INFO.primaryEmail}</a>
                <a href={`mailto:${COMPANY_INFO.secondaryEmail}`}>{COMPANY_INFO.secondaryEmail}</a>
              </div>
            </div>

            <div className="contact-channel-card">
              <div className="contact-channel-header">
                <Phone size={18} color="#FF522A" aria-hidden="true" />
                <span>Call Now</span>
              </div>
              <div className="contact-channel-links">
                <a href={COMPANY_INFO.phone1Href}>{COMPANY_INFO.phone1Display}</a>
                <a href={COMPANY_INFO.phone2Href}>{COMPANY_INFO.phone2Display}</a>
              </div>
            </div>

            <div className="contact-channel-card">
              <div className="contact-channel-header">
                <MessageCircle size={18} color="#FF522A" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </div>
              <div className="contact-channel-links">
                <a href={COMPANY_INFO.whatsapp1Href} target="_blank" rel="noopener noreferrer">
                  WhatsApp {COMPANY_INFO.phone1Display}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href={COMPANY_INFO.whatsapp2Href} target="_blank" rel="noopener noreferrer">
                  WhatsApp {COMPANY_INFO.phone2Display}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="contact-channel-card">
              <div className="contact-channel-header">
                <Globe size={18} color="#FF522A" aria-hidden="true" />
                <span>Official Website</span>
              </div>
              <div className="contact-channel-links">
                <a href={COMPANY_INFO.officialWebsite} target="_blank" rel="noopener noreferrer">
                  zenrisedigitech.com
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <span style={{ fontSize: '0.84rem', color: '#A1A1AA' }}>
                  {COMPANY_INFO.headquarters}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
