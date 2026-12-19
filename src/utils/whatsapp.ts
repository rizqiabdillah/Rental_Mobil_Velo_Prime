import { siteConfig } from '../config/siteConfig';

export interface WhatsAppBookingPayload {
  customerName?: string;
  vehicleName?: string;
  pickupDate?: string;
  returnDate?: string;
  serviceType?: string;
  pickupLocation?: string;
  extraNote?: string;
}

export function buildWhatsAppBookingMessage(payload: WhatsAppBookingPayload = {}): string {
  const {
    customerName = '',
    vehicleName = '',
    pickupDate = '',
    returnDate = '',
    serviceType = '',
    pickupLocation = '',
    extraNote = '',
  } = payload;

  const lines = [
    'Halo, saya ingin melakukan pemesanan rental mobil.',
    '',
    `Nama: ${customerName || '-'}`,
    `Mobil: ${vehicleName || '-'}`,
    `Tanggal Pengambilan: ${pickupDate || '-'}`,
    `Tanggal Pengembalian: ${returnDate || '-'}`,
    `Jenis Layanan: ${serviceType || '-'}`,
    `Lokasi Penjemputan: ${pickupLocation || '-'}`,
  ];

  if (extraNote) {
    lines.push(`Catatan Tambahan: ${extraNote}`);
  }

  lines.push('', 'Mohon informasi ketersediaan dan total biaya rental. Terima kasih.');

  return lines.join('\n');
}

export function getWhatsAppUrl(payload?: WhatsAppBookingPayload, customText?: string): string {
  const text = customText ?? buildWhatsAppBookingMessage(payload);
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}
