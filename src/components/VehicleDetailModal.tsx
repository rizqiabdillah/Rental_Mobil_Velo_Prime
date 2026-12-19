import React, { useEffect } from 'react';
import {
  X,
  Users,
  DoorClosed,
  Settings2,
  Briefcase,
  Fuel,
  Calendar,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { type Vehicle } from '../data/vehicles';
import { formatIDR } from '../utils/formatCurrency';
import './VehicleDetailModal.css';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onBookNow: (vehicle: Vehicle) => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  vehicle,
  onClose,
  onBookNow,
}) => {
  useEffect(() => {
    if (!vehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel detail-modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Tutup detail kendaraan"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="detail-modal-grid">
          <div className="detail-media">
            <img src={vehicle.image} alt={vehicle.name} className="detail-img" />
            <div className="detail-media-meta">
              <span className="vehicle-category-pill">{vehicle.category}</span>
              <span className="detail-year-pill">Tahun {vehicle.year}</span>
            </div>
          </div>

          <div className="detail-content">
            <div className="detail-header">
              <p className="detail-type">{vehicle.type}</p>
              <h2 id="detail-modal-title" className="detail-title">
                {vehicle.name}
              </h2>
            </div>

            <p className="detail-description">{vehicle.description}</p>

            <div className="detail-specs">
              <div className="detail-spec-box">
                <Users size={16} />
                <div>
                  <small>Penumpang</small>
                  <strong>{vehicle.passengers} Orang</strong>
                </div>
              </div>
              <div className="detail-spec-box">
                <DoorClosed size={16} />
                <div>
                  <small>Pintu</small>
                  <strong>{vehicle.doors} Pintu</strong>
                </div>
              </div>
              <div className="detail-spec-box">
                <Settings2 size={16} />
                <div>
                  <small>Transmisi</small>
                  <strong>{vehicle.transmission}</strong>
                </div>
              </div>
              <div className="detail-spec-box">
                <Briefcase size={16} />
                <div>
                  <small>Bagasi</small>
                  <strong>{vehicle.luggage}</strong>
                </div>
              </div>
              <div className="detail-spec-box">
                <Fuel size={16} />
                <div>
                  <small>Bahan Bakar</small>
                  <strong>{vehicle.fuelType}</strong>
                </div>
              </div>
              <div className="detail-spec-box">
                <Calendar size={16} />
                <div>
                  <small>Tahun</small>
                  <strong>{vehicle.year}</strong>
                </div>
              </div>
            </div>

            <div className="detail-highlights">
              <h4>Fitur &amp; Keunggulan Unit</h4>
              <ul>
                {vehicle.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-footer">
              <div>
                <span className="price-label">Estimasi Tarif Sewa</span>
                <div className="detail-price">
                  <strong>{formatIDR(vehicle.pricePerDay)}</strong>
                  <span>/hari</span>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-accent"
                onClick={() => {
                  onClose();
                  onBookNow(vehicle);
                }}
              >
                <MessageCircle size={18} />
                Book via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
