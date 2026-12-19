import React from 'react';
import { howItWorksSteps } from '../data/howItWorks';
import './HowItWorksSection.css';

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="section section-dark">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">How It Works</span>
          <h2 className="section-title">Book Your Car in 4 Easy Steps.</h2>
          <p className="section-subtitle">
            Proses pemesanan dirancang cepat dan transparan sehingga Anda bisa langsung fokus pada
            rencana perjalanan Anda.
          </p>
        </div>

        <div className="timeline-grid">
          {howItWorksSteps.map((item, idx) => (
            <div key={item.step} className="timeline-step">
              <div className="timeline-head">
                <span className="step-number">{item.step}</span>
                {idx < howItWorksSteps.length - 1 && <span className="step-connector" aria-hidden="true" />}
              </div>
              <h3 className="step-title">{item.title}</h3>
              <p className="step-subtitle">{item.subtitle}</p>
              <p className="step-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
