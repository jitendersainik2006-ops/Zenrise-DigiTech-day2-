import { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteData';

export function Process() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="section-header-row reveal">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              OUR PROCESS
            </span>
            <h2 className="section-heading">
              Six Structured Phases from Discovery to Growth
            </h2>
          </div>
          <p className="section-lead" style={{ color: 'var(--zr-text-secondary)' }}>
            A transparent execution framework that keeps strategy, creative production, engineering,
            and optimization moving in lockstep.
          </p>
        </div>

        <div className="process-timeline reveal">
          <div className="process-track" aria-hidden="true">
            <div
              className="process-track-fill"
              style={{ width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%` }}
            />
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                className={`process-step ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                style={{ textAlign: 'left' }}
              >
                <span className="process-step-num">STEP {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
