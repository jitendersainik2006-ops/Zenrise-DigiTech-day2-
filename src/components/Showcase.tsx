import { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { SHOWCASE_CONCEPTS } from '../data/siteData';
import { GlassShatterLayer } from './GlassShatterLayer';

export function Showcase() {
  const [selectedId, setSelectedId] = useState(SHOWCASE_CONCEPTS[0].id);
  const [shatterKey, setShatterKey] = useState(0);

  const active = SHOWCASE_CONCEPTS.find((b) => b.id === selectedId) ?? SHOWCASE_CONCEPTS[0];

  const handleSelectTab = (id: string) => {
    if (id === selectedId) return;
    setSelectedId(id);
    setShatterKey((k) => k + 1);
  };

  return (
    <section id="showcase" className="showcase-section" aria-labelledby="showcase-heading">
      <div className="container">
        <div className="section-header-row reveal" style={{ marginBottom: '2rem' }}>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              CREATIVE SHOWCASE
            </span>
            <h2 id="showcase-heading" className="section-heading">
              Interactive Solution Previews
            </h2>
          </div>
          <p className="section-lead" style={{ color: 'var(--zr-text-secondary)' }}>
            Explore how Zenrise DigiTech architects web experiences, AI automation workflows, and
            paid acquisition systems. Switch tabs to trigger the glass-shatter transition.
          </p>
        </div>

        <div className="showcase-controls">
          <div className="showcase-tabs" role="tablist" aria-label="Creative Exploration Concepts">
            {SHOWCASE_CONCEPTS.map((concept) => (
              <button
                key={concept.id}
                type="button"
                role="tab"
                aria-selected={concept.id === active.id}
                className={`showcase-tab ${concept.id === active.id ? 'is-active' : ''}`}
                onClick={() => handleSelectTab(concept.id)}
              >
                {concept.tabLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-secondary-light"
            style={{ padding: '0.6rem 1.15rem', minHeight: '40px', fontSize: '0.85rem' }}
            onClick={() => setShatterKey((k) => k + 1)}
          >
            <Sparkles size={15} color="#FF522A" aria-hidden="true" />
            Replay Glass Shatter
          </button>
        </div>

        <div className="showcase-panel reveal" role="tabpanel">
          <GlassShatterLayer shatterKey={shatterKey} />

          <div>
            <span className="showcase-concept-badge">{active.badge}</span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                margin: '0.65rem 0 0.85rem',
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
              <span style={{ color: '#FF522A' }}>{active.badge.toUpperCase()}</span>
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
