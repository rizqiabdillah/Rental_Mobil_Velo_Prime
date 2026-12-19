import React from 'react';
import { CheckCircle2, MapPin, Shield, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import './AboutSection.css';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      title: 'Profil & Pengalaman Bisnis',
      text: `${siteConfig.brandName} hadir sebagai penyedia layanan transportasi modern yang mengutamakan keandalan operasional, transparansi tarif, dan kemudahan akses untuk pelanggan individu maupun korporat.`,
    },
    {
      title: 'Komitmen Pelayanan & Kualitas Armada',
      text: 'Setiap unit menjalani pemeriksaan teknis berkala, sanitasi kabin menyeluruh, dan perawatan bengkel resmi sebelum diserahkan kepada pelanggan.',
    },
    {
      title: 'Area Layanan Fleksibel',
      text: `Melayani penjemputan dan pengantaran di ${siteConfig.cityArea}, termasuk bandara, stasiun, hotel, serta perjalanan luar kota.`,
    },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <img
              src="/images/about-fleet.jpg"
              alt="Showroom dan Armada Rental Mobil Terawat"
              className="about-img"
              loading="lazy"
            />
            <div className="about-highlight-card">
              <Sparkles size={20} className="about-highlight-icon" />
              <div>
                <strong>Inspeksi Pra-Sewa</strong>
                <small>Kebersihan &amp; kelayakan unit dicek sebelum berangkat</small>
              </div>
            </div>
          </div>

          <div className="about-content">
            <span className="section-eyebrow">About Us</span>
            <h2 className="section-title">Driving Trust, Delivering Comfort.</h2>
            <p className="about-lead">
              Kami percaya bahwa pengalaman berkendara yang berkesan dimulai dari kendaraan yang
              terawat dan layanan yang dapat diandalkan sejak kontak pertama.
            </p>

            <div className="about-pillars">
              {pillars.map((item) => (
                <div key={item.title} className="about-pillar-item">
                  <CheckCircle2 size={20} className="pillar-icon" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-badges">
              <span className="about-badge-item">
                <Shield size={16} />
                Perawatan Rutin Terjadwal
              </span>
              <span className="about-badge-item">
                <MapPin size={16} />
                Antar Jemput Fleksibel
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
