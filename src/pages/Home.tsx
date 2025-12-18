import Button from '../components/Button';
import NewsCard from '../components/NewsCard';
import FacilityCard from '../components/FacilityCard';
import { news, facilities, ekstrakurikuler } from '../data/mockData';

export default function Home() {
  const latestNews = news.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1613896527026-f195d5c818ed?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Sekolah"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
          loading="eager"
        />
        {/* Orange Overlay - opacity dikurangi agar gambar terlihat */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(255, 106, 0, 0.4), rgba(255, 138, 0, 0.3))',
            zIndex: 1
          }}
        />
        
        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-lg">
            Selamat Datang di Sekolah Kita
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-10 max-w-7xl mx-auto drop-shadow-md leading-relaxed">
            Mencerdaskan kehidupan bangsa melalui pendidikan yang berkualitas dan berkarakter
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" to="/ppdb">
              Daftar PPDB
            </Button>
            <Button size="lg" variant="outline-white" to="/profil">
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>
      </section>

      {/* Sambutan Kepala Sekolah */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
              Sambutan Kepala Sekolah
            </h2>
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start mb-6">
                <div className="w-32 h-32 rounded-full bg-gray-200 mb-4 md:mb-0 md:mr-6 border-2 border-gray-300 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Dr. Ahmad Hidayat, S.Pd., M.Pd
                  </h3>
                  <p className="text-orange-500 font-semibold">Kepala Sekolah</p>
                </div>
              </div>
              <div className="text-gray-700 leading-relaxed space-y-4">
                <p>
                  Assalamualaikum Warahmatullahi Wabarakatuh
                </p>
                <p>
                  Dengan penuh rasa syukur, saya mengucapkan selamat datang di website resmi Sekolah Kita. 
                  Sekolah ini telah berkomitmen untuk memberikan pendidikan terbaik bagi generasi penerus bangsa.
                </p>
                <p>
                  Kami percaya bahwa setiap anak memiliki potensi yang luar biasa. Melalui pendekatan pendidikan 
                  yang holistik, kami berusaha mengembangkan tidak hanya aspek akademik, tetapi juga karakter, 
                  kreativitas, dan kepemimpinan siswa.
                </p>
                <p>
                  Mari bersama-sama kita wujudkan generasi yang cerdas, berkarakter, dan siap menghadapi 
                  tantangan masa depan.
                </p>
                <p className="font-semibold">
                  Wassalamualaikum Warahmatullahi Wabarakatuh
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fasilitas Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Fasilitas Sekolah</h2>
            <p className="text-gray-600 max-w-7xl mx-auto">
              Fasilitas modern dan lengkap untuk mendukung proses pembelajaran yang optimal
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {facilities.slice(0, 3).map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
          <div className="text-center">
            <Button to="/profil/fasilitas">Lihat Semua Fasilitas</Button>
          </div>
        </div>
      </section>

      {/* Ekstrakurikuler Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Ekstrakurikuler</h2>
            <p className="text-gray-600 max-w-7xl mx-auto">
              Kembangkan bakat dan minat melalui berbagai kegiatan ekstrakurikuler
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {ekstrakurikuler.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md overflow-hidden border-t-4 border-orange-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button to="/akademik/ekstrakurikuler">Lihat Semua Ekstrakurikuler</Button>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Berita Terbaru</h2>
            <p className="text-gray-600 max-w-7xl mx-auto">
              Informasi terbaru seputar kegiatan dan prestasi sekolah
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {latestNews.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
          <div className="text-center">
            <Button to="/berita">Lihat Semua Berita</Button>
          </div>
        </div>
      </section>

      {/* PPDB CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Penerimaan Peserta Didik Baru</h2>
          <p className="text-xl mb-8 max-w-7xl mx-auto">
            Daftarkan putra-putri Anda sekarang dan bergabunglah dengan keluarga besar Sekolah Kita
          </p>
          <Button size="lg" variant="secondary" to="/ppdb">
            Daftar Sekarang
          </Button>
        </div>
      </section>
    </div>
  );
}

