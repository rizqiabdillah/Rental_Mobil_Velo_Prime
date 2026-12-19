import React, { useMemo, useState } from 'react';
import { Filter, RotateCcw, CarFront } from 'lucide-react';
import {
  vehicles,
  VEHICLE_CATEGORIES,
  type Vehicle,
  type VehicleCategory,
  type TransmissionType,
} from '../data/vehicles';
import { VehicleCard } from './VehicleCard';
import './FleetSection.css';

interface FleetSectionProps {
  selectedCategory: VehicleCategory | 'All';
  onCategoryChange: (category: VehicleCategory | 'All') => void;
  onViewDetails: (vehicle: Vehicle) => void;
  onBookVehicle: (vehicle: Vehicle) => void;
}

type PriceRange = 'All' | 'budget' | 'mid' | 'premium';
type PassengerFilter = 'All' | '4' | '5' | '7';

export const FleetSection: React.FC<FleetSectionProps> = ({
  selectedCategory,
  onCategoryChange,
  onViewDetails,
  onBookVehicle,
}) => {
  const [priceRange, setPriceRange] = useState<PriceRange>('All');
  const [transmission, setTransmission] = useState<TransmissionType | 'All'>('All');
  const [minPassengers, setMinPassengers] = useState<PassengerFilter>('All');

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((car) => {
      if (selectedCategory !== 'All' && car.category !== selectedCategory) return false;
      if (transmission !== 'All' && car.transmission !== transmission) return false;
      if (minPassengers !== 'All' && car.passengers < Number(minPassengers)) return false;

      if (priceRange === 'budget' && car.pricePerDay > 500000) return false;
      if (priceRange === 'mid' && (car.pricePerDay <= 500000 || car.pricePerDay > 1000000)) {
        return false;
      }
      if (priceRange === 'premium' && car.pricePerDay <= 1000000) return false;

      return true;
    });
  }, [selectedCategory, priceRange, transmission, minPassengers]);

  const hasActiveFilter =
    selectedCategory !== 'All' ||
    priceRange !== 'All' ||
    transmission !== 'All' ||
    minPassengers !== 'All';

  const resetFilters = () => {
    onCategoryChange('All');
    setPriceRange('All');
    setTransmission('All');
    setMinPassengers('All');
  };

  return (
    <section id="fleet" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Our Fleet</span>
          <h2 className="section-title">Choose Your Perfect Ride.</h2>
          <p className="section-subtitle">
            Pilihan armada lengkap dan terawat untuk setiap kebutuhan perjalanan Anda. Tarif yang
            tertera merupakan estimasi placeholder dan dapat dikonfirmasi langsung via WhatsApp.
          </p>
        </div>

        {/* Category Pills */}
        <div className="fleet-category-tabs" role="tablist" aria-label="Kategori Kendaraan">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            className={`category-tab ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => onCategoryChange('All')}
          >
            Semua Armada
          </button>
          {VEHICLE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Multi-filter Toolbar */}
        <div className="fleet-filter-bar">
          <div className="filter-label">
            <Filter size={16} />
            <span>Filter Lanjutan:</span>
          </div>

          <div className="filter-controls">
            <select
              aria-label="Filter Harga"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
            >
              <option value="All">Semua Rentang Harga</option>
              <option value="budget">≤ Rp 500.000 / hari</option>
              <option value="mid">Rp 500.000 – Rp 1.000.000</option>
              <option value="premium">&gt; Rp 1.000.000 / hari</option>
            </select>

            <select
              aria-label="Filter Transmisi"
              value={transmission}
              onChange={(e) => setTransmission(e.target.value as TransmissionType | 'All')}
            >
              <option value="All">Semua Transmisi</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>

            <select
              aria-label="Filter Kapasitas Penumpang"
              value={minPassengers}
              onChange={(e) => setMinPassengers(e.target.value as PassengerFilter)}
            >
              <option value="All">Semua Kapasitas</option>
              <option value="4">4+ Penumpang</option>
              <option value="5">5+ Penumpang</option>
              <option value="7">7+ Penumpang</option>
            </select>

            {hasActiveFilter && (
              <button type="button" className="btn btn-outline btn-sm" onClick={resetFilters}>
                <RotateCcw size={14} />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Vehicle Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="fleet-grid">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onViewDetails={onViewDetails}
                onBookVehicle={onBookVehicle}
              />
            ))}
          </div>
        ) : (
          <div className="fleet-empty">
            <CarFront size={42} />
            <h3>Tidak ada kendaraan yang sesuai filter</h3>
            <p>Silakan ubah atau reset filter untuk melihat seluruh koleksi armada kami.</p>
            <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
              Tampilkan Semua Armada
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
