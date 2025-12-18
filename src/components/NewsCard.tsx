import { Link } from 'react-router-dom';
import type { News } from '../types';

interface NewsCardProps {
  news: News;
  featured?: boolean;
}

export default function NewsCard({ news, featured = false }: NewsCardProps) {
  return (
    <Link
      to={`/berita/${news.slug}`}
      className={`block group ${featured ? 'lg:col-span-2' : ''}`}
    >
      <div className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300 h-full">
        <div className={`relative ${featured ? 'h-64' : 'h-48'} overflow-hidden bg-gray-200`}>
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white text-sm">
            {new Date(news.date).toLocaleDateString('id-ID', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
            {news.title}
          </h3>
          <p className="text-gray-600 line-clamp-3">{news.excerpt}</p>
          <div className="mt-4 text-orange-500 font-semibold group-hover:underline">
            Baca selengkapnya →
          </div>
        </div>
      </div>
    </Link>
  );
}

