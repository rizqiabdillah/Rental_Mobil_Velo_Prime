import React from 'react';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';
import './CtaSection.css';

interface CtaSectionProps {
  onOpenBooking: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenBooking }) => {
  return (
    <section className="cta-section">
      <img
        src="/images/cta-car.jpg"
        alt="Mobil Premium Siap Perjalanan"
        className="cta-bg-img"
        loading="lazy"
      />
      <div className="cta-overlay" aria-hidden="true" />

      <div className="container cta-inner">
        <span className="section-eyebrow">Ready to Drive</span>
        <h2 className="cta-title">Ready for Your Next Adventure?</h2>
        <p className="cta-desc">
          Temukan mobil yang tepat dan nikmati perjalanan dengan lebih nyaman. Booking kendaraan
          Anda sekarang!
        </p>

        <div className="cta-actions">
          <button type="button" className="btn btn-accent" onClick={onOpenBooking}>
            <CalendarCheck size={18} />
            Book Your Car Now
          </button>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            <MessageCircle size={18} />
            Chat via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
