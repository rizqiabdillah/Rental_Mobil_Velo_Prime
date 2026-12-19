import React from 'react';
import { Tag, MessageCircle } from 'lucide-react';
import { specialOffers } from '../data/offers';
import { getWhatsAppUrl } from '../utils/whatsapp';
import './OffersSection.css';

export const OffersSection: React.FC = () => {
  return (
    <section id="offers" className="section section-alt">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Special Offers</span>
          <h2 className="section-title">Exclusive Deals for Your Next Trip.</h2>
          <p className="section-subtitle">
            Dapatkan penawaran spesial untuk sewa akhir pekan, bulanan, kontrak jangka panjang,
            hingga kebutuhan korporat.
          </p>
        </div>

        <div className="offers-grid">
          {specialOffers.map((offer) => {
            const waLink = getWhatsAppUrl(
              {
                serviceType: offer.title,
                extraNote: `Tertarik dengan promo ${offer.title} (${offer.discountLabel})`,
              }
            );

            return (
              <article
                key={offer.id}
                className={`offer-card ${offer.highlighted ? 'offer-highlighted' : ''}`}
              >
                <div className="offer-top">
                  <span className="offer-badge">
                    <Tag size={13} />
                    {offer.badge}
                  </span>
                  <span className="offer-validity">{offer.validUntil}</span>
                </div>

                <h3 className="offer-title">{offer.title}</h3>
                <div className="offer-discount">{offer.discountLabel}</div>
                <p className="offer-price">{offer.promoPriceLabel}</p>
                <p className="offer-desc">{offer.description}</p>
                <p className="offer-terms">{offer.terms}</p>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${offer.highlighted ? 'btn-accent' : 'btn-primary'} offer-cta`}
                >
                  <MessageCircle size={16} />
                  Klaim Promo via WhatsApp
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
