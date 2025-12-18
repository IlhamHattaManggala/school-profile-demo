import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { news } from '../data/mockData';

export default function BeritaDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = news.find((n) => n.slug === slug);
  
  useEffect(() => {
    if (article) {
      // Update meta tags for article
      const updateMetaTag = (name: string, content: string, attribute: string = 'name') => {
        let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
        if (!element) {
          element = document.createElement('meta');
          element.setAttribute(attribute, name);
          document.head.appendChild(element);
        }
        element.setAttribute('content', content);
      };

      updateMetaTag('og:title', `${article.title} | Sekolah Kita`, 'property');
      updateMetaTag('og:description', article.excerpt, 'property');
      updateMetaTag('og:image', article.image, 'property');
      updateMetaTag('og:type', 'article', 'property');
      updateMetaTag('article:published_time', article.date, 'property');
      
      updateMetaTag('twitter:title', `${article.title} | Sekolah Kita`);
      updateMetaTag('twitter:description', article.excerpt);
      updateMetaTag('twitter:image', article.image);
    }
  }, [article]);

  if (!article) {
    return (
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Artikel Tidak Ditemukan</h1>
          <Link to="/berita" className="text-orange-500 hover:underline">
            Kembali ke Daftar Berita
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/berita"
            className="text-orange-500 hover:text-orange-600 mb-4 inline-flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Daftar Berita
          </Link>

          <article className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="relative h-96 overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="p-8 md:p-12">
              <div className="text-orange-500 text-sm font-semibold mb-4">
                {new Date(article.date).toLocaleDateString('id-ID', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>

              <h1 className="text-4xl font-bold text-gray-800 mb-6">{article.title}</h1>

              <div
                className="prose prose-lg max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
          </article>

          {/* Related News */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Berita Lainnya</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {news
                .filter((n) => n.id !== article.id)
                .slice(0, 2)
                .map((item) => (
                  <Link
                    key={item.id}
                    to={`/berita/${item.slug}`}
                    className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-orange-500 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{item.excerpt}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

