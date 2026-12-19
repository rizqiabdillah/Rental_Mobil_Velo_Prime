import React, { useState, useEffect } from 'react';
import { X, MessageCircle, CalendarCheck, AlertCircle } from 'lucide-react';
import { vehicles, type Vehicle } from '../data/vehicles';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { formatIDR } from '../utils/formatCurrency';
import './BookingModal.css';

const TODAY = new Date().toISOString().split('T')[0];

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialVehicle?: Vehicle | null;
  initialPickupLocation?: string;
  initialStartDate?: string;
  initialReturnDate?: string;
}

const SERVICE_OPTIONS = [
  'Self Drive (Lepas Kunci)',
  'With Driver (Dengan Sopir)',
  'Daily Rental (Harian)',
  'Weekly Rental (Mingguan)',
  'Monthly Rental (Bulanan)',
  'Corporate Rental',
  'Airport Transfer',
  'Long Distance Trip (Luar Kota)',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialVehicle,
  initialPickupLocation = '',
  initialStartDate = '',
  initialReturnDate = '',
}) => {
  const [customerName, setCustomerName] = useState('');
  const [vehicleName, setVehicleName] = useState(
    initialVehicle ? initialVehicle.name : vehicles[0]?.name || ''
  );
  const [pickupDate, setPickupDate] = useState(initialStartDate || TODAY);
  const [returnDate, setReturnDate] = useState(initialReturnDate || '');
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [pickupLocation, setPickupLocation] = useState(initialPickupLocation);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Mohon masukkan nama lengkap Anda.');
      return;
    }
    if (!vehicleName) {
      setErrorMsg('Mohon pilih kendaraan yang diinginkan.');
      return;
    }
    if (!pickupDate || !returnDate) {
      setErrorMsg('Mohon lengkapi tanggal pengambilan dan pengembalian.');
      return;
    }
    if (returnDate < pickupDate) {
      setErrorMsg('Tanggal pengembalian tidak boleh lebih awal dari tanggal pengambilan.');
      return;
    }
    if (!pickupLocation.trim()) {
      setErrorMsg('Mohon masukkan lokasi penjemputan.');
      return;
    }

    setErrorMsg('');
    const waUrl = getWhatsAppUrl({
      customerName: customerName.trim(),
      vehicleName,
      pickupDate,
      returnDate,
      serviceType,
      pickupLocation: pickupLocation.trim(),
    });

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel booking-modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Tutup form booking"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="booking-modal-header">
          <span className="section-eyebrow">
            <CalendarCheck size={14} />
            Fast WhatsApp Booking
          </span>
          <h2 id="booking-modal-title">Formulir Pemesanan Mobil</h2>
          <p>
            Lengkapi detail perjalanan Anda. Data akan otomatis diteruskan ke tim reservasi kami
            melalui WhatsApp.
          </p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="booking-name">Nama Lengkap *</label>
            <input
              id="booking-name"
              type="text"
              placeholder="Masukkan nama Anda"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="booking-vehicle">Pilih Kendaraan *</label>
            <select
              id="booking-vehicle"
              value={vehicleName}
              onChange={(e) => setVehicleName(e.target.value)}
            >
              {vehicles.map((car) => (
                <option key={car.id} value={car.name}>
                  {car.name} ({car.category} • {formatIDR(car.pricePerDay)}/hari)
                </option>
              ))}
            </select>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="booking-pickup-date">Tanggal Pengambilan *</label>
              <input
                id="booking-pickup-date"
                type="date"
                min={TODAY}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="booking-return-date">Tanggal Pengembalian *</label>
              <input
                id="booking-return-date"
                type="date"
                min={pickupDate || TODAY}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="booking-service">Jenis Layanan *</label>
            <select
              id="booking-service"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="booking-location">Lokasi Penjemputan *</label>
            <input
              id="booking-location"
              type="text"
              placeholder="Contoh: Bandara / Hotel / Alamat Rumah"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
            />
          </div>

          {errorMsg && (
            <div className="booking-error" role="alert">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          <button type="submit" className="btn btn-accent booking-submit-btn">
            <MessageCircle size={18} />
            Kirim Pemesanan via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};
