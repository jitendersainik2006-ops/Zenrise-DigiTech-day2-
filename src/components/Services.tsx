import {
  ArrowUpRight,
  Bot,
  Globe,
  Magnet,
  Search,
  Share2,
  Target,
  TrendingUp,
  Video,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';
import { TiltCard } from './TiltCard';

const ICON_MAP: Record<ServiceItem['iconName'], typeof Globe> = {
  globe: Globe,
  search: Search,
  trendingUp: TrendingUp,
  target: Target,
  share2: Share2,
  video: Video,
  bot: Bot,
  magnet: Magnet,
};

export function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header-row reveal">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              OUR SERVICES
            </span>
            <h2 className="section-heading">
              Integrated Digital Capabilities Built for Growth
            </h2>
          </div>
          <p className="section-lead" style={{ color: 'var(--zr-text-secondary)' }}>
            From foundational web engineering to AI-assisted acquisition workflows, every service
            is structured to work together as a unified growth engine.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.iconName];
            return (
              <TiltCard key={service.id} className="service-card reveal">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <span className="service-icon-wrap">
                      <IconComponent size={22} aria-hidden="true" />
                    </span>
                    <span className="service-index">{service.index}</span>
                  </div>

                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                </div>

                <div className="service-meta">
                  <span>{service.category}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
