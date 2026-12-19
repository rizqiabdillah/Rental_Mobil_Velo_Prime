export interface SpecialOffer {
  id: string;
  title: string;
  badge: string;
  discountLabel: string;
  originalPriceNote?: string;
  promoPriceLabel: string;
  description: string;
  terms: string;
  validUntil: string;
  highlighted?: boolean;
}

/**
 * Data promo & penawaran spesial (Placeholder — harga diskon dan promosi dapat diperbarui dengan mudah di sini).
 */
export const specialOffers: SpecialOffer[] = [
  {
    id: 'weekend-special',
    title: 'Weekend Special',
    badge: 'Akhir Pekan',
    discountLabel: 'Hemat hingga 15%',
    originalPriceNote: 'Tarif Normal 3 Hari',
    promoPriceLabel: 'Mulai Rp 900.000 / 3 Hari',
    description:
      'Nikmati liburan akhir pekan lebih hemat untuk pemesanan Jumat hingga Minggu pada kategori City Car & MPV.',
    terms: 'Berlaku untuk pemesanan minimal 2–3 hari di akhir pekan (Placeholder).',
    validUntil: 'Periode Promo Berlaku',
  },
  {
    id: 'monthly-discount',
    title: 'Monthly Rental Discount',
    badge: 'Paling Populer',
    discountLabel: 'Diskon hingga 25%',
    originalPriceNote: 'Tarif Harian x 30',
    promoPriceLabel: 'Mulai Rp 6.500.000 / Bulan',
    description:
      'Solusi ekonomis untuk kebutuhan mobilitas bulanan pribadi atau ekspatriat, sudah termasuk perawatan berkala.',
    terms: 'Minimal sewa 30 hari, belum termasuk BBM & tol (Placeholder).',
    validUntil: 'Kuota Terbatas',
    highlighted: true,
  },
  {
    id: 'long-term-package',
    title: 'Long-Term Rental Package',
    badge: 'Jangka Panjang',
    discountLabel: 'Tarif Khusus 3–12 Bulan',
    promoPriceLabel: 'Penawaran Custom',
    description:
      'Fleksibilitas armada untuk kontrak jangka panjang dengan unit pengganti jika kendaraan dalam masa servis.',
    terms: 'Tersedia opsi unit baru & paket maintenance lengkap (Placeholder).',
    validUntil: 'Hubungi Tim Sales',
  },
  {
    id: 'corporate-special',
    title: 'Corporate Special Package',
    badge: 'Bisnis & B2B',
    discountLabel: 'Prioritas Armada + Invoicing',
    promoPriceLabel: 'Paket Korporat Fleksibel',
    description:
      'Dukungan transportasi resmi untuk direksi, tamu VIP, dan operasional perusahaan dengan billing bulanan.',
    terms: 'Mendukung kontrak perusahaan & sopir bersertifikat layanan (Placeholder).',
    validUntil: 'Khusus Mitra Perusahaan',
  },
];
