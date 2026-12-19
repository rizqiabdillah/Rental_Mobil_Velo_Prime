export interface HowItWorksStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Choose Your Car',
    subtitle: 'Pilih Armada Terbaik',
    description:
      'Jelajahi koleksi kendaraan kami dan filter berdasarkan kategori, kapasitas, transmisi, atau anggaran Anda.',
  },
  {
    step: '02',
    title: 'Select Rental Date',
    subtitle: 'Tentukan Jadwal & Layanan',
    description:
      'Masukkan tanggal pengambilan, tanggal pengembalian, lokasi penjemputan, serta opsi lepas kunci atau dengan sopir.',
  },
  {
    step: '03',
    title: 'Confirm Your Booking',
    subtitle: 'Konfirmasi via WhatsApp',
    description:
      'Kirim detail pemesanan otomatis ke WhatsApp kami untuk konfirmasi ketersediaan unit dan total biaya.',
  },
  {
    step: '04',
    title: 'Enjoy Your Journey',
    subtitle: 'Nikmati Perjalanan Anda',
    description:
      'Kendaraan siap diantar atau diambil dalam kondisi bersih, prima, dan siap melaju tanpa batas.',
  },
];
