import React from 'react';
import {
  Users,
  DoorClosed,
  Settings2,
  Briefcase,
  Eye,
  MessageCircle,
  Calendar,
} from 'lucide-react';
import { type Vehicle } from '../data/vehicles';
import { formatIDR } from '../utils/formatCurrency';
import './VehicleCard.css';

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails: (vehicle: Vehicle) => void;
  onBookVehicle: (vehicle: Vehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onViewDetails,
  onBookVehicle,
}) => {
  const statusClass =
    vehicle.availability === 'Tersedia'
      ? 'status-available'
      : vehicle.availability === 'Terbatas'
      ? 'status-limited'
      : 'status-confirm';

  return (
    <article className="vehicle-card">
      <div className="vehicle-card-media">
        <img
          src={vehicle.image}
          alt={`${vehicle.name} - ${vehicle.type}`}
          className="vehicle-card-img"
          loading="lazy"
        />
        <div className="vehicle-card-badges">
          <span className="vehicle-category-pill">{vehicle.category}</span>
          <span className={`status-badge ${statusClass}`}>{vehicle.availability}</span>
        </div>
      </div>

      <div className="vehicle-card-body">
        <div className="vehicle-card-header">
          <div>
            <h3 className="vehicle-name">{vehicle.name}</h3>
            <p className="vehicle-type">{vehicle.type}</p>
          </div>
          <span className="vehicle-year">
            <Calendar size={13} />
            {vehicle.year}
          </span>
        </div>

        <div className="vehicle-specs-grid">
          <div className="spec-item" title="Kapasitas Penumpang">
            <Users size={15} />
            <span>{vehicle.passengers} Kursi</span>
          </div>
          <div className="spec-item" title="Jumlah Pintu">
            <DoorClosed size={15} />
            <span>{vehicle.doors} Pintu</span>
          </div>
          <div className="spec-item" title="Transmisi">
            <Settings2 size={15} />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="spec-item" title="Kapasitas Bagasi">
            <Briefcase size={15} />
            <span>{vehicle.luggage}</span>
          </div>
        </div>

        <div className="vehicle-card-footer">
          <div className="vehicle-price-block">
            <span className="price-label">Mulai dari</span>
            <div className="price-value">
              <strong>{formatIDR(vehicle.pricePerDay)}</strong>
              <span>/hari</span>
            </div>
          </div>

          <div className="vehicle-card-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onViewDetails(vehicle)}
            >
              <Eye size={15} />
              View Details
            </button>
            <button
              type="button"
              className="btn btn-accent btn-sm"
              onClick={() => onBookVehicle(vehicle)}
            >
              <MessageCircle size={15} />
              Book via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
