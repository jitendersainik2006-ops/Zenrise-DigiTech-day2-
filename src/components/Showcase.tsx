import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SHOWCASE_BLUEPRINTS } from '../data/siteData';

export function Showcase() {
  const [selectedId, setSelectedId] = useState(SHOWCASE_BLUEPRINTS[0].id);
  const active = SHOWCASE_BLUEPRINTS.find((b) => b.id === selectedId) ?? SHOWCASE_BLUEPRINTS[0];

  return (
    <section className="showcase-section" aria-labelledby="showcase-heading">
      <div className="container">
        <div className="reveal">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            DIGITAL SOLUTIONS SHOWCASE
          </span>
          <h2 id="showcase-heading" className="section-heading">
            Interactive Solution Blueprints
          </h2>
          <p className="section-lead" style={{ color: 'var(--zr-text-secondary)', marginBottom: '2rem' }}>
            Explore how Zenrise DigiTech structures websites, AI automation workflows, and paid
            acquisition systems for modern businesses.
          </p>
        </div>

        <div className="showcase-tabs" role="tablist" aria-label="Solution Blueprints">
          {SHOWCASE_BLUEPRINTS.map((blueprint) => (
            <button
              key={blueprint.id}
              type="button"
              role="tab"
              aria-selected={blueprint.id === active.id}
              className={`showcase-tab ${blueprint.id === active.id ? 'is-active' : ''}`}
              onClick={() => setSelectedId(blueprint.id)}
            >
              {blueprint.tabLabel}
            </button>
          ))}
        </div>

        <div className="showcase-panel reveal" role="tabpanel">
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                margin: '0 0 0.85rem',
                lineHeight: 1.2,
              }}
            >
              {active.title}
            </h3>
            <p
              style={{
                color: 'var(--zr-text-secondary)',
                margin: '0 0 1.5rem',
                lineHeight: 1.65,
              }}
            >
              {active.description}
            </p>

            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              {active.highlights.map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    fontSize: '0.94rem',
                    fontWeight: 500,
                  }}
                >
                  <CheckCircle2 size={18} color="#FF522A" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="showcase-mockup">
            <div className="mockup-topbar">
              <span>{active.mockupHeader}</span>
              <span style={{ color: '#FF522A' }}>ARCHITECTURE PREVIEW</span>
            </div>
            <div className="mockup-nodes">
              {active.nodes.map((node) => (
                <div key={node.label} className="mockup-node">
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{node.label}</span>
                  <span className="mockup-node-pill">{node.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
