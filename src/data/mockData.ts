import type { Teacher, Facility, News, Ekstrakurikuler } from '../types';

export const teachers: Teacher[] = [
  {
    id: 1,
    name: 'Dr. Ahmad Hidayat, S.Pd., M.Pd',
    position: 'Kepala Sekolah',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format&q=80',
    bio: 'Memimpin sekolah dengan visi pendidikan yang berkualitas dan berkarakter.',
  },
  {
    id: 2,
    name: 'Siti Nurhaliza, S.Pd',
    position: 'Wakil Kepala Sekolah',
    subject: 'Matematika',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&auto=format&q=80',
    bio: 'Berpengalaman lebih dari 15 tahun dalam dunia pendidikan.',
  },
  {
    id: 3,
    name: 'Budi Santoso, S.Pd., M.Pd',
    position: 'Guru',
    subject: 'Bahasa Indonesia',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 4,
    name: 'Dewi Lestari, S.Pd',
    position: 'Guru',
    subject: 'IPA',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 5,
    name: 'Rudi Hermawan, S.Pd',
    position: 'Guru',
    subject: 'IPS',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 6,
    name: 'Maya Sari, S.Pd',
    position: 'Guru',
    subject: 'Bahasa Inggris',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&auto=format&q=80',
  },
];

export const facilities: Facility[] = [
  {
    id: 1,
    name: 'Laboratorium Komputer',
    description: 'Laboratorium komputer modern dengan 40 unit PC untuk pembelajaran teknologi informasi.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 2,
    name: 'Laboratorium IPA',
    description: 'Laboratorium sains lengkap dengan peralatan praktikum untuk fisika, kimia, dan biologi.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 3,
    name: 'Perpustakaan',
    description: 'Perpustakaan dengan koleksi lebih dari 10.000 buku dan ruang baca yang nyaman.',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 4,
    name: 'Lapangan Olahraga',
    description: 'Lapangan olahraga multifungsi untuk sepak bola, basket, dan voli.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 5,
    name: 'Aula Serbaguna',
    description: 'Aula besar dengan kapasitas 500 orang untuk berbagai kegiatan sekolah.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 6,
    name: 'Ruang Musik',
    description: 'Ruang khusus untuk pembelajaran musik dengan berbagai alat musik.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop&auto=format&q=80',
  },
];

export const news: News[] = [
  {
    id: 1,
    title: 'Penerimaan Peserta Didik Baru Tahun Ajaran 2024/2025 Dibuka',
    slug: 'ppdb-2024-dibuka',
    date: '2024-01-15',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Pendaftaran PPDB untuk tahun ajaran baru telah dibuka. Segera daftarkan putra-putri Anda.',
    content: `
      <p>Kami dengan bangga mengumumkan bahwa Penerimaan Peserta Didik Baru (PPDB) untuk Tahun Ajaran 2024/2025 telah dibuka. Pendaftaran akan berlangsung mulai tanggal 15 Januari hingga 28 Februari 2024.</p>
      <p>Persyaratan pendaftaran meliputi:</p>
      <ul>
        <li>Fotokopi akta kelahiran</li>
        <li>Fotokopi kartu keluarga</li>
        <li>Pas foto 3x4 (2 lembar)</li>
        <li>Rapor kelas 5 dan 6 SD (untuk SMP)</li>
      </ul>
      <p>Untuk informasi lebih lanjut, silakan hubungi panitia PPDB di nomor 081234567890 atau datang langsung ke sekolah.</p>
    `,
  },
  {
    id: 2,
    title: 'Siswa Berprestasi Raih Juara Olimpiade Matematika Tingkat Provinsi',
    slug: 'juara-olimpiade-matematika',
    date: '2024-01-10',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Siswa kita berhasil meraih juara 1 dalam Olimpiade Matematika tingkat provinsi.',
    content: `
      <p>Kami mengucapkan selamat kepada Ananda Rizki Pratama, siswa kelas 9, yang berhasil meraih juara 1 dalam Olimpiade Matematika tingkat Provinsi yang diselenggarakan di Jakarta pada tanggal 8 Januari 2024.</p>
      <p>Prestasi ini merupakan hasil dari kerja keras dan dedikasi yang tinggi dari siswa, didukung oleh bimbingan guru pembimbing dan dukungan penuh dari sekolah.</p>
      <p>Semoga prestasi ini dapat menjadi motivasi bagi siswa lain untuk terus berprestasi dan mengharumkan nama sekolah.</p>
    `,
  },
  {
    id: 3,
    title: 'Kegiatan Ekstrakurikuler Semester Genap Dimulai',
    slug: 'ekstrakurikuler-semester-genap',
    date: '2024-01-05',
    image: 'https://images.unsplash.com/photo-1529390079861-2de6cb85e1d3?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Berbagai kegiatan ekstrakurikuler telah dimulai untuk semester genap tahun ajaran 2023/2024.',
    content: `
      <p>Kegiatan ekstrakurikuler untuk semester genap tahun ajaran 2023/2024 telah dimulai. Berbagai kegiatan tersedia untuk mengembangkan bakat dan minat siswa.</p>
      <p>Ekstrakurikuler yang tersedia meliputi:</p>
      <ul>
        <li>Pramuka</li>
        <li>Paskibra</li>
        <li>Basket</li>
        <li>Futsal</li>
        <li>Pencak Silat</li>
        <li>Paduan Suara</li>
        <li>Teater</li>
        <li>KIR (Karya Ilmiah Remaja)</li>
      </ul>
      <p>Siswa dapat mendaftar melalui wali kelas masing-masing.</p>
    `,
  },
  {
    id: 4,
    title: 'Workshop Peningkatan Kompetensi Guru',
    slug: 'workshop-kompetensi-guru',
    date: '2023-12-20',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Sekolah mengadakan workshop untuk meningkatkan kompetensi guru dalam pembelajaran abad 21.',
    content: `
      <p>Dalam rangka meningkatkan kualitas pendidikan, sekolah mengadakan workshop peningkatan kompetensi guru yang diikuti oleh seluruh guru dan staff pengajar.</p>
      <p>Workshop ini membahas berbagai topik penting seperti:</p>
      <ul>
        <li>Pembelajaran berbasis teknologi</li>
        <li>Metode pembelajaran aktif dan kreatif</li>
        <li>Penilaian autentik</li>
        <li>Pengembangan kurikulum</li>
      </ul>
      <p>Workshop diharapkan dapat meningkatkan kualitas pembelajaran di kelas dan memberikan pengalaman belajar yang lebih baik bagi siswa.</p>
    `,
  },
  {
    id: 5,
    title: 'Peresmian Laboratorium Komputer Baru',
    slug: 'peresmian-lab-komputer',
    date: '2023-12-15',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Laboratorium komputer baru dengan teknologi terbaru telah diresmikan.',
    content: `
      <p>Laboratorium komputer baru dengan 40 unit PC terbaru telah diresmikan oleh Bapak Kepala Dinas Pendidikan. Laboratorium ini dilengkapi dengan teknologi terkini untuk mendukung pembelajaran teknologi informasi.</p>
      <p>Fasilitas yang tersedia meliputi:</p>
      <ul>
        <li>40 unit PC dengan spesifikasi tinggi</li>
        <li>Jaringan internet berkecepatan tinggi</li>
        <li>Software pembelajaran terbaru</li>
        <li>AC dan pencahayaan yang memadai</li>
      </ul>
      <p>Laboratorium ini akan digunakan untuk pembelajaran TIK, pemrograman, dan berbagai kegiatan ekstrakurikuler berbasis teknologi.</p>
    `,
  },
];

export const ekstrakurikuler: Ekstrakurikuler[] = [
  {
    id: 1,
    name: 'Pramuka',
    description: 'Mengembangkan karakter kepemimpinan, kedisiplinan, dan kemandirian melalui kegiatan kepramukaan.',
    image: 'https://images.unsplash.com/photo-1543269664-7eef42226a21?w=600&h=400&fit=crop&auto=format&q=80',
  },
  {
    id: 2,
    name: 'Paskibra',
    description: 'Mengasah kedisiplinan dan rasa nasionalisme melalui latihan baris-berbaris dan pengibaran bendera.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'Basket',
    description: 'Mengembangkan kemampuan fisik, kerja sama tim, dan sportivitas melalui olahraga basket.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Futsal',
    description: 'Mengasah keterampilan sepak bola dalam ruangan dan membangun kerja sama tim.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop',
  },
  {
    id: 5,
    name: 'Pencak Silat',
    description: 'Mengembangkan kemampuan bela diri tradisional Indonesia dan karakter yang kuat.',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&h=400&fit=crop',
  },
  {
    id: 6,
    name: 'Paduan Suara',
    description: 'Mengembangkan bakat seni suara dan kemampuan bermusik melalui paduan suara sekolah.',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=400&fit=crop',
  },
  {
    id: 7,
    name: 'Teater',
    description: 'Mengembangkan kreativitas, percaya diri, dan kemampuan berkomunikasi melalui seni teater.',
    image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=600&h=400&fit=crop',
  },
  {
    id: 8,
    name: 'KIR (Karya Ilmiah Remaja)',
    description: 'Mengembangkan kemampuan penelitian dan berpikir kritis melalui karya ilmiah.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&auto=format&q=80',
  },
];

