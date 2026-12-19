import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/faqs';
import './FaqSection.css';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">FAQ</span>
          <h2 className="section-title">Pertanyaan yang Sering Diajukan.</h2>
          <p className="section-subtitle">
            Informasi lengkap seputar persyaratan sewa, sistem pembayaran, hingga ketentuan
            perjalanan luar kota.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`faq-item ${isOpen ? 'faq-open' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <ChevronDown size={20} className="faq-chevron" />
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
