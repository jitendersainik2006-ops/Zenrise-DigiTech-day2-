import { ArrowUpRight, BarChart3, Cpu, Layers, Sparkles, Target, TrendingUp } from 'lucide-react';
import { WHY_PILLARS, type WhyPillar } from '../data/siteData';

const WHY_ICONS: Record<WhyPillar['iconName'], typeof Cpu> = {
  cpu: Cpu,
  sparkles: Sparkles,
  barChart3: BarChart3,
  target: Target,
  layers: Layers,
  trendingUp: TrendingUp,
};

export function WhyZenrise() {
  return (
    <section id="why-zenrise" className="why-section">
      <div className="container why-grid">
        <div className="why-sticky reveal">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            WHY CHOOSE ZENRISE
          </span>
          <h2 className="section-heading">
            Technology, Creativity, and Data Under One Roof
          </h2>
          <p className="section-lead" style={{ color: '#D4D4D8', marginBottom: '2rem' }}>
            Modern brands cannot afford disconnected websites, ad campaigns, and manual follow-ups.
            We align engineering, design, and performance marketing so every visitor has a clear path
            to action.
          </p>
          <a href="#process" className="btn btn-primary">
            Explore Our Process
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
