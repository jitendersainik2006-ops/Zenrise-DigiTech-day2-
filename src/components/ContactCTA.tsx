import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/siteData';

export function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="cta-section">
      <div className="container">
        <div className="cta-box reveal">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              START A CONVERSATION
            </span>
            <h2 className="section-heading" style={{ color: 'var(--zr-white)' }}>
              Ready to Build Something Extraordinary?
            </h2>
            <p className="section-lead" style={{ color: '#D4D4D8', marginBottom: '1.5rem' }}>
              Share your goals with Zenrise DigiTech. Whether you need a high-converting website,
              performance ad campaigns, or AI-powered lead automation, we will map out a clear
              next step.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: '#A1A1AA',
                margin: 0,
              }}
            >
              Direct contact channels (email, phone, and booking URL) can be connected to your
              preferred CRM or webhook endpoint.
            </p>
          </div>

          {submitted ? (
            <div className="cta-form" role="status" aria-live="polite">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#FF8E72' }}>
                <CheckCircle2 size={22} aria-hidden="true" />
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                  Inquiry Draft Prepared
                </strong>
              </div>
              <p style={{ margin: 0, color: '#D4D4D8', fontSize: '0.94rem', lineHeight: 1.6 }}>
                Thank you, {name}. Your request for <strong>{service}</strong> is ready. Connect
                this form to your preferred backend or email handler to receive submissions live.
              </p>
              <button
                type="button"
                className="btn btn-secondary-dark"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form className="cta-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="contact-name">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Your Name"
                className="cta-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label className="sr-only" htmlFor="contact-email">
                Work Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="Work Email"
                className="cta-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <label className="sr-only" htmlFor="contact-service">
                Service of Interest
              </label>
              <select
                id="contact-service"
                className="cta-input"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor="contact-message">
                Project Brief
              </label>
              <textarea
                id="contact-message"
                rows={3}
                placeholder="Tell us about your project or growth goals..."
                className="cta-input"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Request Consultation
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
