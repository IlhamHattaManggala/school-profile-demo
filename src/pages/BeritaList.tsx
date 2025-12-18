import NewsCard from '../components/NewsCard';
import { news } from '../data/mockData';

export default function BeritaList() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Berita Sekolah</h1>
        <div className="w-20 h-1 bg-orange-500 mb-4" />
        <p className="text-gray-600 mb-12 max-w-7xl">
          Informasi terbaru seputar kegiatan, prestasi, dan perkembangan sekolah. Dapatkan update terbaru 
          tentang berbagai aktivitas dan program sekolah.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

