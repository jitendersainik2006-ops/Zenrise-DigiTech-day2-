import { ArrowRight, ArrowUpRight, Layers, Sparkles, Zap } from 'lucide-react';
import { EmberCanvas } from './EmberCanvas';

export function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-atmosphere" aria-hidden="true" />
      <EmberCanvas />

      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="eyebrow-dot" aria-hidden="true" />
            DIGITAL TECHNOLOGY &amp; GROWTH AGENCY
          </div>

          <h1 className="hero-title">
            Engineering Digital Growth.{' '}
            <span className="hero-title-accent">Igniting</span> Modern Brands.
          </h1>

          <p className="hero-subtitle">
            Zenrise DigiTech builds high-converting websites, precision performance marketing, and
            AI-powered lead generation systems designed to help ambitious businesses scale with clarity.
          </p>

          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">
              Start Your Project
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#services" className="btn btn-secondary-dark">
              Explore Services
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-pillars-strip">
            <div className="hero-pillar-item">
              <Zap size={16} aria-hidden="true" />
              <span>Full-Stack Web Engineering</span>
            </div>
            <div className="hero-pillar-item">
              <Sparkles size={16} aria-hidden="true" />
              <span>AI Marketing Automation</span>
            </div>
            <div className="hero-pillar-item">
              <Layers size={16} aria-hidden="true" />
              <span>Performance &amp; Lead Systems</span>
            </div>
          </div>
        </div>

        <div className="hero-visual-stage" aria-hidden="true">
          <div className="orbital-core">
            <div className="orbital-sun-glow" />
            <div className="orbital-ring orbital-ring--outer" />
            <div className="orbital-ring orbital-ring--mid" />

            <div className="floating-chip floating-chip--top">
              <Sparkles size={14} color="#FF522A" />
              <span>AI-Driven Pipelines</span>
            </div>

            <div className="hero-stage-card">
              <div className="hero-stage-header">
                <div className="hero-stage-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="hero-stage-tag">ZENRISE GROWTH SYSTEM</span>
              </div>

              <div className="hero-stage-list">
                <div className="hero-stage-row">
                  <strong>Web Experience &amp; UX</strong>
                  <span>Conversion-First</span>
                </div>
                <div className="hero-stage-row">
                  <strong>Search &amp; Paid Media</strong>
                  <span>SEO + Google/Meta</span>
                </div>
                <div className="hero-stage-row">
                  <strong>Automation &amp; Leads</strong>
                  <span>24/7 Routing</span>
                </div>
              </div>
            </div>

            <div className="floating-chip floating-chip--bottom">
              <Zap size={14} color="#FF522A" />
              <span>Built for Speed &amp; Scale</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
