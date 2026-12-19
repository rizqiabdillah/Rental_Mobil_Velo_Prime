export type VehicleCategory =
  | 'City Car'
  | 'Hatchback'
  | 'MPV'
  | 'SUV'
  | 'Premium Car'
  | 'Electric Vehicle';

export type TransmissionType = 'Automatic' | 'Manual';

export type AvailabilityStatus = 'Tersedia' | 'Terbatas' | 'Konfirmasi WA';

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  type: string;
  category: VehicleCategory;
  year: number;
  passengers: number;
  doors: number;
  transmission: TransmissionType;
  luggage: string;
  fuelType: string;
  pricePerDay: number; // Placeholder tarif per hari (IDR) — sesuaikan dengan tarif aktual Anda
  availability: AvailabilityStatus;
  image: string;
  featured?: boolean;
  description: string;
  highlights: string[];
}

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  'City Car',
  'Hatchback',
  'MPV',
  'SUV',
  'Premium Car',
  'Electric Vehicle',
];

/**
 * Data armada kendaraan (Placeholder — mudah diperbarui sesuai unit & harga aktual bisnis Anda).
 */
export const vehicles: Vehicle[] = [
  {
    id: 'city-compact-at',
    name: 'Compact Urban 1.2',
    brand: 'City Series',
    type: 'Compact City Car',
    category: 'City Car',
    year: 2024,
    passengers: 5,
    doors: 5,
    transmission: 'Automatic',
    luggage: '2 Koper Kabin',
    fuelType: 'Bensin',
    pricePerDay: 350000,
    availability: 'Tersedia',
    image: '/images/car-city.jpg',
    description:
      'Lincah di jalanan perkotaan, hemat bahan bakar, dan mudah diparkir. Ideal untuk mobilitas harian maupun perjalanan bisnis singkat.',
    highlights: ['Konsumsi BBM Irit', 'Apple CarPlay & Android Auto', 'Kamera Parkir Belakang', 'AC Dual Zone'],
  },
  {
    id: 'hatchback-sport-at',
    name: 'Metro Sport RS',
    brand: 'Hatchback Series',
    type: 'Modern Hatchback',
    category: 'Hatchback',
    year: 2024,
    passengers: 5,
    doors: 5,
    transmission: 'Automatic',
    luggage: '2 Koper Medium',
    fuelType: 'Bensin',
    pricePerDay: 450000,
    availability: 'Tersedia',
    image: '/images/car-hatchback.jpg',
    description:
      'Desain dinamis dengan handling responsif dan kabin ergonomis. Cocok untuk profesional muda dan perjalanan dalam maupun luar kota.',
    highlights: ['Paddle Shift & Sport Mode', 'Keyless Entry & Push Start', '6 Airbags & ABS', 'Audio Premium'],
  },
  {
    id: 'mpv-family-mt',
    name: 'Grand Comfort MPV',
    brand: 'MPV Series',
    type: 'Family MPV',
    category: 'MPV',
    year: 2024,
    passengers: 7,
    doors: 5,
    transmission: 'Manual',
    luggage: '3 Koper Medium',
    fuelType: 'Bensin',
    pricePerDay: 400000,
    availability: 'Tersedia',
    image: '/images/car-mpv.jpg',
    description:
      'Kabin luas untuk 7 penumpang dengan suspensi nyaman dan AC merata hingga baris ketiga. Pilihan tepat untuk keluarga dan rombongan.',
    highlights: ['Kapasitas 7 Penumpang', 'AC Double Blower', 'Kursi Lipat Fleksibel', 'Bagasi Luas'],
  },
  {
    id: 'mpv-executive-at',
    name: 'Grand Comfort MPV AT',
    brand: 'MPV Series',
    type: 'Executive Family MPV',
    category: 'MPV',
    year: 2025,
    passengers: 7,
    doors: 5,
    transmission: 'Automatic',
    luggage: '4 Koper Medium',
    fuelType: 'Hybrid / Bensin',
    pricePerDay: 550000,
    availability: 'Tersedia',
    image: '/images/car-mpv.jpg',
    featured: true,
    description:
      'Kenyamanan ekstra dengan transmisi otomatis halus, captain seat opsional, dan fitur keselamatan modern untuk perjalanan jauh.',
    highlights: ['Transmisi CVT Halus', 'Cruise Control', 'USB Charging Setiap Baris', 'Sensor Parkir 360°'],
  },
  {
    id: 'suv-adventure-at',
    name: 'Apex Tourer SUV',
    brand: 'SUV Series',
    type: '7-Seater SUV',
    category: 'SUV',
    year: 2025,
    passengers: 7,
    doors: 5,
    transmission: 'Automatic',
    luggage: '4 Koper Besar',
    fuelType: 'Diesel',
    pricePerDay: 950000,
    availability: 'Tersedia',
    image: '/images/car-suv.jpg',
    featured: true,
    description:
      'SUV tangguh berkarakter tegas dengan ground clearance tinggi dan torsi bertenaga. Siap melibas rute perkotaan hingga medan luar kota.',
    highlights: ['Ground Clearance Tinggi', 'Interior Kulit Premium', 'Hill Start Assist', 'Bagasi Ekstra Luas'],
  },
  {
    id: 'premium-executive-sedan',
    name: 'Sovereign Executive Sedan',
    brand: 'Premium Series',
    type: 'Luxury Business Sedan',
    category: 'Premium Car',
    year: 2025,
    passengers: 4,
    doors: 4,
    transmission: 'Automatic',
    luggage: '3 Koper Besar',
    fuelType: 'Bensin',
    pricePerDay: 1850000,
    availability: 'Konfirmasi WA',
    image: '/images/car-premium.jpg',
    featured: true,
    description:
      'Simbol prestise dan ketenangan berkendara. Dilengkapi peredaman kabin terbaik, jok kulit elektrik, dan layanan sopir profesional opsional.',
    highlights: ['Kabin Senyap & Mewah', 'Panoramic Sunroof', 'Rear Executive Control', 'Tersedia Sopir VIP'],
  },
  {
    id: 'ev-future-crossover',
    name: 'Voltura EV Crossover',
    brand: 'Electric Series',
    type: 'Full Electric SUV',
    category: 'Electric Vehicle',
    year: 2025,
    passengers: 5,
    doors: 5,
    transmission: 'Automatic',
    luggage: '3 Koper Besar',
    fuelType: 'Listrik (EV)',
    pricePerDay: 1250000,
    availability: 'Terbatas',
    image: '/images/car-ev.jpg',
    featured: true,
    description:
      'Pengalaman berkendara nol emisi yang senyap, akselerasi instan, dan teknologi kokpit digital futuristik untuk mobilitas modern.',
    highlights: ['100% Electric Zero Emission', 'Fast Charging Ready', 'ADAS Safety Suite', 'Bebas Ganjil-Genap (Area Tertentu)'],
  },
];
