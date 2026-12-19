export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apa saja persyaratan rental mobil?',
    answer:
      'Untuk layanan lepas kunci, pelanggan umumnya perlu menyiapkan e-KTP, SIM A yang masih berlaku, serta dokumen pendukung verifikasi (seperti NPWP/ID Kerja atau bukti domisili/tiket perjalanan). Untuk layanan dengan sopir, Anda cukup mengisi data pemesanan melalui WhatsApp.',
  },
  {
    id: 'faq-2',
    question: 'Apakah tersedia layanan lepas kunci?',
    answer:
      'Ya, kami menyediakan layanan Self Drive (lepas kunci) untuk berbagai kategori kendaraan mulai dari City Car, Hatchback, MPV, SUV, hingga Electric Vehicle setelah proses verifikasi singkat selesai.',
  },
  {
    id: 'faq-3',
    question: 'Apakah tersedia rental dengan sopir?',
    answer:
      'Tersedia. Anda dapat memilih layanan With Driver dengan pengemudi berpengalaman, berpenampilan rapi, dan memahami rute dalam maupun luar kota dengan baik.',
  },
  {
    id: 'faq-4',
    question: 'Bagaimana sistem pembayaran?',
    answer:
      'Konfirmasi jadwal dan pembayaran dilakukan secara langsung setelah tim kami memverifikasi ketersediaan unit melalui WhatsApp. Pembayaran dapat dilakukan melalui transfer bank resmi perusahaan sesuai kesepakatan DP atau pelunasan.',
  },
  {
    id: 'faq-5',
    question: 'Apakah harga sudah termasuk BBM?',
    answer:
      'Tarif standar sewa unit belum termasuk bahan bakar (BBM), tol, parkir, dan akomodasi sopir (jika luar kota). Namun, kami juga menyediakan paket All-In sesuai kebutuhan perjalanan Anda.',
  },
  {
    id: 'faq-6',
    question: 'Apakah bisa rental untuk luar kota?',
    answer:
      'Bisa. Seluruh armada kami dirawat secara rutin dan siap digunakan untuk perjalanan luar kota maupun antar provinsi. Informasikan tujuan perjalanan Anda saat melakukan pemesanan agar kami siapkan unit terbaik.',
  },
  {
    id: 'faq-7',
    question: 'Bagaimana jika ingin memperpanjang masa sewa?',
    answer:
      'Anda dapat mengajukan perpanjangan masa sewa dengan menghubungi tim kami via WhatsApp minimal 6–12 jam sebelum masa sewa berakhir, selama unit tidak sedang dijadwalkan untuk pelanggan lain.',
  },
  {
    id: 'faq-8',
    question: 'Bagaimana proses pembatalan booking?',
    answer:
      'Pembatalan atau perubahan jadwal dapat diajukan melalui WhatsApp dengan menginformasikan kode/detail pemesanan Anda. Ketentuan pengembalian dana atau reschedule mengikuti kebijakan waktu pembatalan yang diinformasikan saat konfirmasi.',
  },
];
