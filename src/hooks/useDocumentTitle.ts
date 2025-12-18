import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pageData: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Home',
    description: 'Selamat datang di Sekolah Kita - Sekolah yang berkomitmen untuk memberikan pendidikan terbaik dan membentuk karakter siswa yang unggul. Mencerdaskan kehidupan bangsa melalui pendidikan yang berkualitas dan berkarakter.',
  },
  '/profil': {
    title: 'Profil Sekolah',
    description: 'Pelajari lebih lanjut tentang Sekolah Kita - sejarah, visi & misi, guru & staff, serta fasilitas yang tersedia.',
  },
  '/profil/sejarah': {
    title: 'Sejarah',
    description: 'Sejarah panjang Sekolah Kita sejak didirikan pada tahun 1985. Pelajari perjalanan sekolah kami dalam memberikan pendidikan terbaik.',
  },
  '/profil/visi-misi': {
    title: 'Visi & Misi',
    description: 'Visi dan misi Sekolah Kita dalam menghasilkan lulusan berkarakter, berprestasi, dan siap menghadapi tantangan global.',
  },
  '/profil/guru-staff': {
    title: 'Guru & Staff',
    description: 'Kenali tim pengajar profesional dan berpengalaman di Sekolah Kita yang berkomitmen untuk memberikan pendidikan terbaik.',
  },
  '/profil/fasilitas': {
    title: 'Fasilitas',
    description: 'Fasilitas modern dan lengkap di Sekolah Kita untuk mendukung proses pembelajaran yang optimal, termasuk laboratorium, perpustakaan, dan lapangan olahraga.',
  },
  '/akademik': {
    title: 'Akademik',
    description: 'Informasi tentang kurikulum dan kegiatan ekstrakurikuler di Sekolah Kita untuk mengembangkan potensi siswa secara holistik.',
  },
  '/akademik/kurikulum': {
    title: 'Kurikulum',
    description: 'Kurikulum Merdeka yang diterapkan di Sekolah Kita untuk mengembangkan kemampuan siswa secara holistik dengan pendekatan student-centered learning.',
  },
  '/akademik/ekstrakurikuler': {
    title: 'Ekstrakurikuler',
    description: 'Berbagai kegiatan ekstrakurikuler di Sekolah Kita untuk mengembangkan bakat, minat, dan karakter siswa seperti Pramuka, Basket, Futsal, dan lainnya.',
  },
  '/berita': {
    title: 'Berita Sekolah',
    description: 'Informasi terbaru seputar kegiatan, prestasi, dan perkembangan Sekolah Kita. Dapatkan update terbaru tentang berbagai aktivitas dan program sekolah.',
  },
  '/ppdb': {
    title: 'PPDB',
    description: 'Penerimaan Peserta Didik Baru (PPDB) Sekolah Kita. Daftarkan putra-putri Anda sekarang dan bergabunglah dengan keluarga besar Sekolah Kita.',
  },
  '/kontak': {
    title: 'Kontak',
    description: 'Hubungi Sekolah Kita untuk informasi lebih lanjut. Alamat: Jl. Pendidikan No. 123, Jakarta Selatan. Telepon: (021) 1234-5678. Email: info@sekolah.sch.id',
  },
};

export function useDocumentTitle() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let pageInfo = pageData[path];
    
    // Check for dynamic routes (berita detail)
    if (!pageInfo && path.startsWith('/berita/')) {
      pageInfo = {
        title: 'Detail Berita',
        description: 'Baca artikel lengkap berita terbaru dari Sekolah Kita.',
      };
    }
    
    // If no match found, use default
    if (!pageInfo) {
      const title = path.split('/').pop() || 'Home';
      pageInfo = {
        title: title.charAt(0).toUpperCase() + title.slice(1),
        description: 'Website resmi Sekolah Kita - Mencerdaskan kehidupan bangsa melalui pendidikan yang berkualitas dan berkarakter',
      };
    }
    
    const fullTitle = `${pageInfo.title} | Sekolah Kita`;
    document.title = fullTitle;
    
    // Update meta description
    const updateMetaTag = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };
    
    updateMetaTag('description', pageInfo.description);
  }, [location.pathname]);
}

