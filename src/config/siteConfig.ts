export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  brandDescription: string;
  whatsappNumber: string; // Format internasional tanpa '+', misal: 6281234567890
  whatsappDisplay: string;
  email: string;
  address: string;
  cityArea: string;
  operatingHours: string;
  googleMapsEmbedUrl: string;
  googleMapsLink: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
    linkedin: string;
  };
  copyrightYear: number;
}

/**
 * Konfigurasi utama website.
 * Ubah informasi kontak, nomor WhatsApp, alamat, dan tautan sosial media di sini.
 */
export const siteConfig: SiteConfig = {
  brandName: 'VeloPrime',
  brandTagline: 'Premium Car Rental Experience',
  brandDescription:
    'Mitra mobilitas modern yang menghadirkan armada terawat, harga transparan, dan layanan pelanggan responsif untuk perjalanan bisnis maupun keluarga.',
  whatsappNumber: '6281200000000', // Placeholder: Ganti dengan nomor WhatsApp bisnis Anda
  whatsappDisplay: '+62 812-0000-0000',
  email: 'booking@veloprime-rental.example', // Placeholder: Ganti dengan email resmi Anda
  address: 'Jl. Contoh Utama No. 88, Kawasan Bisnis, Kota Anda', // Placeholder: Ganti dengan alamat kantor Anda
  cityArea: 'Area Layanan Utama & Sekitarnya (Dapat Disesuaikan)',
  operatingHours: 'Senin – Minggu: 07.00 – 22.00 WIB (Support Darurat 24/7)',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.24097828342!2d106.759478!3d-6.2297465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta!5e0!3m2!1sid!2sid!4v1700000000000',
  googleMapsLink: 'https://maps.google.com/?q=Jakarta',
  socialLinks: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    tiktok: 'https://tiktok.com/',
    linkedin: 'https://linkedin.com/',
  },
  copyrightYear: 2026,
};
