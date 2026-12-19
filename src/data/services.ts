export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName:
    | 'KeyRound'
    | 'UserCheck'
    | 'Clock'
    | 'CalendarDays'
    | 'CalendarRange'
    | 'Building2'
    | 'Plane'
    | 'Route';
}

export const services: ServiceItem[] = [
  {
    id: 'self-drive',
    title: 'Self Drive',
    subtitle: 'Rental Mobil Lepas Kunci',
    description:
      'Kebebasan penuh mengemudi sendiri dengan unit terawat dan syarat verifikasi yang praktis.',
    iconName: 'KeyRound',
  },
  {
    id: 'with-driver',
    title: 'With Driver',
    subtitle: 'Rental dengan Sopir Profesional',
    description:
      'Nikmati perjalanan tanpa lelah bersama pengemudi berpengalaman, ramah, dan menguasai rute.',
    iconName: 'UserCheck',
  },
  {
    id: 'daily-rental',
    title: 'Daily Rental',
    subtitle: 'Penyewaan Harian',
    description:
      'Solusi fleksibel untuk kebutuhan mobilitas harian, acara keluarga, maupun kunjungan singkat.',
    iconName: 'Clock',
  },
  {
    id: 'weekly-rental',
    title: 'Weekly Rental',
    subtitle: 'Penyewaan Mingguan',
    description:
      'Paket sewa 7 hari dengan tarif lebih hemat untuk liburan panjang atau proyek kerja.',
    iconName: 'CalendarDays',
  },
  {
    id: 'monthly-rental',
    title: 'Monthly Rental',
    subtitle: 'Penyewaan Bulanan',
    description:
      'Solusi mobilitas jangka panjang bebas biaya perawatan, pajak, dan asuransi kendaraan.',
    iconName: 'CalendarRange',
  },
  {
    id: 'corporate-rental',
    title: 'Corporate Rental',
    subtitle: 'Layanan Rental Perusahaan',
    description:
      'Armada operasional dan eksekutif untuk perusahaan dengan dukungan kontrak fleksibel.',
    iconName: 'Building2',
  },
  {
    id: 'airport-transfer',
    title: 'Airport Transfer',
    subtitle: 'Antar Jemput Bandara',
    description:
      'Penjemputan dan pengantaran bandara tepat waktu sesuai jadwal penerbangan Anda.',
    iconName: 'Plane',
  },
  {
    id: 'long-distance',
    title: 'Long Distance Trip',
    subtitle: 'Perjalanan Luar Kota',
    description:
      'Armada prima yang siap menemani perjalanan antar kota dengan kenyamanan maksimal.',
    iconName: 'Route',
  },
];
