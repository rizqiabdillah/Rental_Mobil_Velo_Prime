export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'ShieldCheck'
    | 'BadgeDollarSign'
    | 'Zap'
    | 'Award'
    | 'SlidersHorizontal'
    | 'Headset';
}

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: 'well-maintained',
    title: 'Well-Maintained Vehicles',
    description:
      'Setiap unit menjalani inspeksi berkala, servis rutin resmi, dan pembersihan menyeluruh sebelum serah terima.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'competitive-prices',
    title: 'Competitive Prices',
    description:
      'Struktur tarif transparan tanpa biaya tersembunyi, dengan pilihan paket harian hingga bulanan yang kompetitif.',
    iconName: 'BadgeDollarSign',
  },
  {
    id: 'easy-booking',
    title: 'Easy Booking Process',
    description:
      'Pesan kendaraan dalam hitungan menit langsung terhubung dengan tim reservasi kami melalui WhatsApp.',
    iconName: 'Zap',
  },
  {
    id: 'professional-drivers',
    title: 'Professional Drivers',
    description:
      'Tim pengemudi terlatih, berpenampilan rapi, tepat waktu, dan mengutamakan keselamatan berkendara.',
    iconName: 'Award',
  },
  {
    id: 'flexible-options',
    title: 'Flexible Rental Options',
    description:
      'Tersedia opsi lepas kunci maupun dengan sopir, serta fleksibilitas perpanjangan masa sewa.',
    iconName: 'SlidersHorizontal',
  },
  {
    id: 'support-24-7',
    title: '24/7 Customer Support',
    description:
      'Tim layanan pelanggan siap membantu kapan saja selama masa sewa untuk memastikan perjalanan Anda lancar.',
    iconName: 'Headset',
  },
];
