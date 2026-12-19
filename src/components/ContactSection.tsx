import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getWhatsAppUrl } from '../utils/whatsapp';
import './ContactSection.css';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Mohon lengkapi nama, nomor WhatsApp/telepon, dan pesan Anda.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Format alamat email tidak valid.');
      return;
    }

    setError('');
    setSubmitted(true);

    const customText = [
      'Halo, saya mengirim pertanyaan melalui halaman Kontak website.',
      '',
      `Nama: ${name.trim()}`,
      `Email: ${email.trim() || '-'}`,
      `No. Telepon/WA: ${phone.trim()}`,
      `Pesan: ${message.trim()}`,
    ].join('\n');

    window.open(getWhatsAppUrl(undefined, customText), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Contact Us</span>
          <h2 className="section-title">Hubungi Tim Reservasi Kami.</h2>
          <p className="section-subtitle">
            Ada pertanyaan seputar armada, jadwal ketersediaan, atau penawaran korporat? Tim kami
            siap membantu Anda.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-col">
            <div className="contact-cards">
              <div className="contact-info-card">
                <div className="contact-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <h3>WhatsApp &amp; Telepon</h3>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h3>Email Resmi</h3>
                  <a href={`mailto:${siteConfig.email}`} className="contact-link">
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3>Alamat Kantor</h3>
                  <p>{siteConfig.address}</p>
                  <a
                    href={siteConfig.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-external-link"
                  >
                    Buka di Google Maps <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon">
                  <Clock size={20} />
                </div>
                <div>
                  <h3>Jam Operasional</h3>
                  <p>{siteConfig.operatingHours}</p>
                </div>
              </div>
            </div>

            <div className="contact-map-wrap">
              <iframe
                title="Lokasi Kantor Rental Mobil"
                src={siteConfig.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="contact-form-card">
            <h3>Kirim Pesan Cepat</h3>
            <p className="contact-form-sub">
              Isi formulir di bawah ini untuk langsung terhubung dengan admin kami via WhatsApp.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="contact-name">Nama Lengkap *</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Nama Anda"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="contact-phone">No. WhatsApp / Telepon *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="0812xxxxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email (Opsional)</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="nama@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Pesan / Kebutuhan Sewa *</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tuliskan jenis mobil, tanggal, atau pertanyaan Anda..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error && (
                <div className="booking-error" role="alert">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              {submitted && !error && (
                <div className="contact-success" role="status">
                  <CheckCircle2 size={16} />
                  <span>Pesan Anda siap dikirim melalui WhatsApp.</span>
                </div>
              )}

              <button type="submit" className="btn btn-primary contact-submit-btn">
                <Send size={17} />
                Kirim Pesan via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
