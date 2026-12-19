export interface Testimonial {
  id: string;
  name: string;
  role: string;
  carRented: string;
  rating: number;
  comment: string;
  initials: string;
}

/**
 * Testimoni pelanggan (Placeholder — ganti dengan testimoni pelanggan asli Anda).
 */
export const testimonials: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Rizky Pratama',
    role: 'Pelanggan Bisnis (Contoh)',
    carRented: 'Apex Tourer SUV',
    rating: 5,
    comment:
      'Unit mobil sangat bersih, wangi, dan terasa seperti baru. Proses pemesanan via WhatsApp juga cepat dan tidak berbelit-belit.',
    initials: 'RP',
  },
  {
    id: 'testi-2',
    name: 'Nadia Kusuma',
    role: 'Perjalanan Keluarga (Contoh)',
    carRented: 'Grand Comfort MPV AT',
    rating: 5,
    comment:
      'Sewa untuk perjalanan keluarga ke luar kota. Sopirnya sangat ramah, tepat waktu, dan mengemudi dengan halus sehingga anak-anak nyaman.',
    initials: 'NK',
  },
  {
    id: 'testi-3',
    name: 'Dimas Wijaya',
    role: 'Sewa Mingguan (Contoh)',
    carRented: 'Voltura EV Crossover',
    rating: 5,
    comment:
      'Pengalaman pertama mencoba mobil listrik untuk mobilitas kerja seminggu penuh. Kondisinya prima dan tim support sangat responsif.',
    initials: 'DW',
  },
  {
    id: 'testi-4',
    name: 'Siti Rahmawati',
    role: 'Korporat & Event (Contoh)',
    carRented: 'Sovereign Executive Sedan',
    rating: 5,
    comment:
      'Kami memesan armada eksekutif untuk penjemputan tamu perusahaan di bandara. Pelayanan profesional dan sangat bisa diandalkan.',
    initials: 'SR',
  },
];
