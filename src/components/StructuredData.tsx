import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { news } from '../data/mockData';

export default function StructuredData() {
  const location = useLocation();

  useEffect(() => {
    // Remove existing structured data
    const existingScript = document.getElementById('structured-data');
    if (existingScript) {
      existingScript.remove();
    }

    const baseUrl = window.location.origin;

    // Organization Schema
    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'Sekolah Kita',
      url: baseUrl,
      logo: `${baseUrl}/logo.svg`,
      description: 'Sekolah yang berkomitmen untuk memberikan pendidikan terbaik dan membentuk karakter siswa yang unggul.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Pendidikan No. 123',
        addressLocality: 'Jakarta Selatan',
        postalCode: '12345',
        addressCountry: 'ID',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+62-21-1234-5678',
        contactType: 'customer service',
        email: 'info@sekolah.sch.id',
      },
      sameAs: [
        'https://www.facebook.com/sekolahkita',
        'https://www.twitter.com/sekolahkita',
        'https://www.instagram.com/sekolahkita',
      ],
    };

    // Article Schema for news detail pages
    let articleSchema: Record<string, unknown> | null = null;
    if (location.pathname.startsWith('/berita/')) {
      const slug = location.pathname.split('/berita/')[1];
      const article = news.find((n) => n.slug === slug);
      
      if (article) {
        articleSchema = {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.excerpt,
          image: article.image,
          datePublished: article.date,
          dateModified: article.date,
          author: {
            '@type': 'Organization',
            name: 'Sekolah Kita',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Sekolah Kita',
            logo: {
              '@type': 'ImageObject',
              url: `${baseUrl}/logo.svg`,
            },
          },
        };
      }
    }

    // Breadcrumb Schema
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: baseUrl,
        },
        ...location.pathname.split('/').filter(Boolean).map((segment, index) => ({
          '@type': 'ListItem',
          position: index + 2,
          name: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
          item: `${baseUrl}/${location.pathname.split('/').slice(0, index + 2).join('/')}`,
        })),
      ],
    };

    // Combine all schemas
    const schemas: unknown[] = [organizationSchema, breadcrumbSchema];
    if (articleSchema) {
      schemas.push(articleSchema);
    }

    // Create and append script tag
    const script = document.createElement('script');
    script.id = 'structured-data';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById('structured-data');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [location.pathname]);

  return null;
}

