import { Venue, Product } from './types';

export const VENUES: Venue[] = [
  {
    id: 'v1',
    name: 'Gedung Auditorium Ali Hasjmy',
    description: 'Auditorium utama dengan kapasitas besar, cocok untuk wisuda, seminar internasional, dan acara besar kampus.',
    capacity: 2500,
    priceInternal: 3000000,
    priceExternal: 7500000,
    imageUrl: 'https://picsum.photos/800/600?random=1',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.923886574768!2d95.36709831476597!3d5.578333995955615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x304037a5f5f5f5f5%3A0x5f5f5f5f5f5f5f5f!2sAuditorium+Ali+Hasjmy!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid',
    googleMapsLink: 'https://maps.google.com/?q=Auditorium+Ali+Hasjmy+UIN+Ar-Raniry'
  },
  {
    id: 'v2',
    name: 'Gedung Museum/Teater',
    description: 'Fasilitas teater modern dengan akustik terbaik, ideal untuk pertunjukan seni, pemutaran film, dan kuliah umum.',
    capacity: 500,
    priceInternal: 1500000,
    priceExternal: 3500000,
    imageUrl: 'https://picsum.photos/800/600?random=2',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.9!2d95.36!3d5.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnNDguMCJOIDk1wrAyMSc1NC4wIkU!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid',
    googleMapsLink: 'https://maps.google.com/?q=Museum+UIN+Ar-Raniry'
  },
  {
    id: 'v3',
    name: 'Aula Lantai III Rektorat',
    description: 'Ruang pertemuan eksklusif di gedung rektorat, cocok untuk rapat pimpinan, jamuan resmi, dan workshop terbatas.',
    capacity: 200,
    priceInternal: 800000,
    priceExternal: 2000000,
    imageUrl: 'https://picsum.photos/800/600?random=3',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.9!2d95.36!3d5.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnNDguMCJOIDk1wrAyMSc1NC4wIkU!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid',
    googleMapsLink: 'https://maps.google.com/?q=Rektorat+UIN+Ar-Raniry'
  },
  {
    id: 'v4',
    name: 'Aula Gedung Psikologi',
    description: 'Aula serbaguna yang nyaman dengan pencahayaan alami, sering digunakan untuk seminar mahasiswa dan pelatihan.',
    capacity: 300,
    priceInternal: 600000,
    priceExternal: 1500000,
    imageUrl: 'https://picsum.photos/800/600?random=4',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.9!2d95.36!3d5.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnNDguMCJOIDk1wrAyMSc1NC4wIkU!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid',
    googleMapsLink: 'https://maps.google.com/?q=Fakultas+Psikologi+UIN+Ar-Raniry'
  },
  {
    id: 'v5',
    name: 'Gedung SBSN',
    description: 'Gedung perkuliahan dan serbaguna modern yang dibangun dengan dana SBSN, fasilitas lengkap dan pendingin ruangan.',
    capacity: 800,
    priceInternal: 2000000,
    priceExternal: 5000000,
    imageUrl: 'https://picsum.photos/800/600?random=5',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.9!2d95.36!3d5.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnNDguMCJOIDk1wrAyMSc1NC4wIkU!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid',
    googleMapsLink: 'https://maps.google.com/?q=UIN+Ar-Raniry+Banda+Aceh'
  },
  {
    id: 'v6',
    name: 'Lapangan Bola Kaki',
    description: 'Lapangan sepak bola standar dengan rumput alami berkualitas, tersedia untuk pertandingan turnamen atau latihan.',
    capacity: 5000,
    priceInternal: 500000,
    priceExternal: 1500000,
    imageUrl: 'https://picsum.photos/800/600?random=6',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.9!2d95.36!3d5.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnNDguMCJOIDk1wrAyMSc1NC4wIkU!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid',
    googleMapsLink: 'https://maps.google.com/?q=Lapangan+Bola+UIN+Ar-Raniry'
  },
  {
    id: 'v7',
    name: 'Sport Center',
    description: 'Pusat olahraga indoor untuk badminton, basket, futsal, dan voli. Dilengkapi tribun penonton dan ruang ganti.',
    capacity: 1500,
    priceInternal: 1000000,
    priceExternal: 3000000,
    imageUrl: 'https://picsum.photos/800/600?random=7',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.9!2d95.36!3d5.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnNDguMCJOIDk1wrAyMSc1NC4wIkU!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid',
    googleMapsLink: 'https://maps.google.com/?q=Sport+Center+UIN+Ar-Raniry'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Kaos Polo UIN Ar-Raniry',
    description: 'Kaos polo bahan lacoste berkualitas dengan bordir logo UIN Ar-Raniry.',
    price: 125000,
    category: 'Pakaian',
    imageUrl: 'https://picsum.photos/400/400?random=10'
  },
  {
    id: 'p2',
    name: 'Tumbler Eksklusif',
    description: 'Botol minum stainless steel tahan panas dan dingin dengan grafir nama kampus.',
    price: 85000,
    category: 'Aksesoris',
    imageUrl: 'https://picsum.photos/400/400?random=11'
  },
  {
    id: 'p3',
    name: 'Jaket Hoodie Alumni',
    description: 'Jaket hoodie nyaman dengan desain modern untuk mahasiswa dan alumni.',
    price: 250000,
    category: 'Pakaian',
    imageUrl: 'https://picsum.photos/400/400?random=12'
  },
  {
    id: 'p4',
    name: 'Notebook Hardcover',
    description: 'Buku catatan premium dengan kertas berkualitas tinggi.',
    price: 45000,
    category: 'Stationery',
    imageUrl: 'https://picsum.photos/400/400?random=13'
  }
];
