import { ArrowUpRight, BarChart3, Compass, Cpu, Layers, Sparkles } from 'lucide-react';
import { WHY_PILLARS, type WhyPillar } from '../data/siteData';

const WHY_ICONS: Record<WhyPillar['iconName'], typeof Cpu> = {
  cpu: Cpu,
  layers: Layers,
  compass: Compass,
  sparkles: Sparkles,
  barChart3: BarChart3,
};

export function WhyZenrise() {
  return (
    <section id="about" className="why-section">
      <div className="container why-grid">
        <div className="why-sticky reveal">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            WHY ZENRISE DIGITECH
          </span>
          <h2 className="section-heading">
            Strategy, Craft, and Technology Under One Roof
          </h2>
          <p className="section-lead" style={{ color: '#D4D4D8', marginBottom: '2rem' }}>
            Modern brands cannot afford disconnected websites, ad campaigns, and manual follow-ups.
            We align design, engineering, and performance marketing so every visitor has a clear path
            to action.
          </p>
          <a href="#process" className="btn btn-primary">
            See How We Work
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="why-cards">
          {WHY_PILLARS.map((pillar) => {
            const Icon = WHY_ICONS[pillar.iconName];
            return (
              <article key={pillar.title} className="why-card reveal">
                <span className="why-icon">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
