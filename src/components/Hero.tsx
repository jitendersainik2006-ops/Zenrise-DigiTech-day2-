import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Layers, Sparkles, Zap } from 'lucide-react';
import { EmberCanvas } from './EmberCanvas';

export function Hero() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.transform = `perspective(1200px) rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
  };

  const handleHeroPointerLeave = () => {
    const stage = stageRef.current;
    if (stage) stage.style.transform = '';
  };

  return (
    <section
      id="home"
      className="hero-section"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
    >
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-atmosphere" aria-hidden="true" />
      <EmberCanvas />

      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="eyebrow-dot" aria-hidden="true" />
            ZENRISE DIGITECH PVT. LTD. — BANGALORE
          </div>

          <h1 className="hero-title">
            Turning Digital Ambitions Into{' '}
            <span className="hero-title-accent">Measurable Growth.</span>
          </h1>

          <p className="hero-subtitle">
            We combine technology, creativity and data-driven marketing to build powerful digital
            experiences and accelerate business growth.
          </p>

          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">
              Let&apos;s Build Together
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#services" className="btn btn-secondary-dark">
              Explore Our Services
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-pillars-strip">
            <div className="hero-pillar-item">
              <Zap size={16} aria-hidden="true" />
              <span>Technology-Led Execution</span>
            </div>
            <div className="hero-pillar-item">
              <Sparkles size={16} aria-hidden="true" />
              <span>Creative Excellence</span>
            </div>
            <div className="hero-pillar-item">
              <Layers size={16} aria-hidden="true" />
              <span>Data-Driven Marketing</span>
            </div>
          </div>
        </div>

        <div className="hero-visual-stage" aria-hidden="true">
          <div ref={stageRef} className="orbital-core hero-parallax-core">
            <div className="orbital-sun-glow" />
            <div className="orbital-ring orbital-ring--outer" />
            <div className="orbital-ring orbital-ring--mid" />

            <div className="floating-chip floating-chip--top">
              <Sparkles size={14} color="#FF522A" />
              <span>AI Marketing Automation</span>
            </div>

            <div className="hero-stage-card">
              <div className="hero-stage-header">
                <div className="hero-stage-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="hero-stage-tag">INTEGRATED GROWTH</span>
              </div>

              <div className="hero-stage-list">
                <div className="hero-stage-row">
                  <strong>Web Design &amp; Engineering</strong>
                  <span>Conversion-First</span>
                </div>
                <div className="hero-stage-row">
                  <strong>SEO, Google &amp; Meta Ads</strong>
                  <span>Full-Funnel</span>
                </div>
                <div className="hero-stage-row">
                  <strong>AI &amp; Lead Generation</strong>
                  <span>Automated</span>
                </div>
              </div>
            </div>

            <div className="floating-chip floating-chip--bottom">
              <Zap size={14} color="#FF522A" />
              <span>Performance-Driven</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
