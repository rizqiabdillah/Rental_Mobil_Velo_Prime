import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Car,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { VEHICLE_CATEGORIES, type VehicleCategory } from '../data/vehicles';
import './Hero.css';

const TODAY = new Date().toISOString().split('T')[0];

export interface SearchCriteria {
  pickupLocation: string;
  startDate: string;
  returnDate: string;
  category: VehicleCategory | 'All';
}

interface HeroProps {
  onSearchFleet: (criteria: SearchCriteria) => void;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearchFleet, onOpenBooking }) => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [startDate, setStartDate] = useState(TODAY);
  const [returnDate, setReturnDate] = useState('');
  const [category, setCategory] = useState<VehicleCategory | 'All'>('All');
  const [dateError, setDateError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (startDate && returnDate && returnDate < startDate) {
      setDateError('Tanggal pengembalian harus sama atau setelah tanggal mulai.');
      return;
    }
    setDateError('');
    onSearchFleet({
      pickupLocation: pickupLocation.trim(),
      startDate,
      returnDate,
      category,
    });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={15} />
              <span>Easy Booking | Best Service</span>
            </div>

            <h1 className="hero-title">
              Find Your Perfect Ride.{' '}
              <span className="hero-title-accent">Drive Without Limits.</span>
            </h1>

            <p className="hero-subtitle">
              Temukan kendaraan terbaik untuk setiap perjalanan Anda. Nikmati pengalaman rental
              mobil yang nyaman, aman, fleksibel, dan terpercaya.
            </p>

            <div className="hero-cta-group">
              <a href="#fleet" className="btn btn-accent">
                Explore Our Fleet
                <ArrowRight size={18} />
              </a>
              <button type="button" className="btn btn-outline-light" onClick={onOpenBooking}>
                Book Now
              </button>
            </div>

            <div className="hero-trust-strip">
              <div className="trust-item">
                <ShieldCheck size={18} className="trust-icon" />
                <span>Unit Terawat &amp; Bersih</span>
              </div>
              <div className="trust-divider" />
              <div className="trust-item">
                <Car size={18} className="trust-icon" />
                <span>Lepas Kunci &amp; Dengan Sopir</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <div className="hero-speed-lines" aria-hidden="true" />
              <img
                src="/images/hero-car.jpg"
                alt="Armada SUV Premium Modern"
                className="hero-car-img"
                loading="eager"
              />
              <div className="hero-floating-tag">
                <span className="tag-dot" />
                <div>
                  <strong>Premium Fleet</strong>
                  <small>Siap Jalan Dalam &amp; Luar Kota</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Search Bar */}
        <form className="hero-search-bar" onSubmit={handleSubmit} noValidate>
          <div className="search-field">
            <label htmlFor="hero-location">
              <MapPin size={15} />
              Lokasi Penjemputan
            </label>
            <input
              id="hero-location"
              type="text"
              placeholder="Contoh: Bandara / Stasiun / Kantor"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
            />
          </div>

          <div className="search-field">
            <label htmlFor="hero-start-date">
              <Calendar size={15} />
              Tanggal Mulai Rental
            </label>
            <input
              id="hero-start-date"
              type="date"
              min={TODAY}
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setDateError('');
              }}
            />
          </div>

          <div className="search-field">
            <label htmlFor="hero-return-date">
              <Calendar size={15} />
              Tanggal Pengembalian
            </label>
            <input
              id="hero-return-date"
              type="date"
              min={startDate || TODAY}
              value={returnDate}
              onChange={(e) => {
                setReturnDate(e.target.value);
                setDateError('');
              }}
            />
          </div>

          <div className="search-field">
            <label htmlFor="hero-category">
              <Car size={15} />
              Jenis Mobil
            </label>
            <select
              id="hero-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as VehicleCategory | 'All')}
            >
              <option value="All">Semua Kategori</option>
              {VEHICLE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="search-submit-wrap">
            <button type="submit" className="btn btn-accent search-submit-btn">
              <Search size={18} />
              Find Your Car
            </button>
          </div>

          {dateError && (
            <p className="search-error" role="alert">
              {dateError}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
