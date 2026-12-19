import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import './TestimonialsSection.css';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[activeIndex];
  const nextItem = testimonials[(activeIndex + 1) % testimonials.length];

  return (
    <section id="testimonials" className="section section-alt">
      <div className="container">
        <div className="testimonials-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">Customer Testimonials</span>
            <h2 className="section-title">What Our Customers Say.</h2>
            <p className="section-subtitle">
              Ulasan pelanggan (contoh placeholder) mengenai pengalaman berkendara bersama armada
              kami.
            </p>
          </div>

          <div className="slider-controls">
            <button
              type="button"
              className="slider-btn"
              aria-label="Testimoni sebelumnya"
              onClick={handlePrev}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="slider-btn"
              aria-label="Testimoni berikutnya"
              onClick={handleNext}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="testimonials-slider-grid">
          {[current, nextItem].map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className={`testimonial-card ${idx === 1 ? 'testimonial-secondary' : ''}`}
            >
              <div className="testimonial-top">
                <div className="stars-row" aria-label={`Rating ${item.rating} dari 5`}>
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star key={starIdx} size={16} fill="#F5C518" color="#F5C518" />
                  ))}
                </div>
                <Quote size={24} className="quote-icon" />
              </div>

              <p className="testimonial-comment">“{item.comment}”</p>

              <div className="testimonial-author">
                <div className="author-avatar" aria-hidden="true">
                  {item.initials}
                </div>
                <div>
                  <strong className="author-name">{item.name}</strong>
                  <span className="author-meta">
                    {item.role} • Menyewa {item.carRented}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="slider-dots" role="tablist" aria-label="Pilih testimoni">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`Testimoni ${i + 1}`}
              className={`slider-dot ${i === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
