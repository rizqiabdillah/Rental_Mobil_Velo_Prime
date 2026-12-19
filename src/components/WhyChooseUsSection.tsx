import React from 'react';
import {
  ShieldCheck,
  BadgeDollarSign,
  Zap,
  Award,
  SlidersHorizontal,
  Headset,
} from 'lucide-react';
import { whyChooseUsItems, type WhyChooseUsItem } from '../data/whyChooseUs';
import './WhyChooseUsSection.css';

const ICON_MAP: Record<WhyChooseUsItem['iconName'], React.ReactNode> = {
  ShieldCheck: <ShieldCheck size={24} />,
  BadgeDollarSign: <BadgeDollarSign size={24} />,
  Zap: <Zap size={24} />,
  Award: <Award size={24} />,
  SlidersHorizontal: <SlidersHorizontal size={24} />,
  Headset: <Headset size={24} />,
};

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">Your Journey, Our Priority.</h2>
          <p className="section-subtitle">
            Standar kualitas armada dan pelayanan yang konsisten untuk memberikan rasa aman di
            setiap kilometer perjalanan Anda.
          </p>
        </div>

        <div className="why-grid">
          {whyChooseUsItems.map((item) => (
            <div key={item.id} className="why-card">
              <div className="why-icon">{ICON_MAP[item.iconName]}</div>
              <div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
