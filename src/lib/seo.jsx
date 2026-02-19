import { useEffect } from 'react';

// Dynamic SEO meta tags manager
export function useSEO({ title, description, canonical, type = 'website', image, jsonLd }) {
  useEffect(() => {
    // Title
    document.title = title ? `${title} | Pin Cha Coffee` : 'Pin Cha Coffee — Vins, Cafés & Cigares d\'Exception';

    // Meta description
    setMeta('description', description || 'Découvrez Pin Cha Coffee : votre plateforme communautaire pour acheter vins, cafés de spécialité et cigares premium en ligne. Livraison France.');

    // Open Graph
    setMeta('og:title', title || 'Pin Cha Coffee', 'property');
    setMeta('og:description', description || 'Vins, cafés de spécialité et cigares premium — sélection curatée pour les palais exigeants.', 'property');
    setMeta('og:type', type, 'property');
    setMeta('og:site_name', 'Pin Cha Coffee', 'property');
    setMeta('og:locale', 'fr_FR', 'property');
    if (image) setMeta('og:image', image, 'property');
    if (canonical) setMeta('og:url', canonical, 'property');

    // Twitter Card
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title || 'Pin Cha Coffee');
    setMeta('twitter:description', description || 'Vins, cafés de spécialité et cigares premium en ligne.');

    // Canonical
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    }

    // JSON-LD structured data
    if (jsonLd) {
      // Remove previous
      document.querySelectorAll('script[data-seo="jsonld"]').forEach(el => el.remove());
      const ldArray = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      ldArray.forEach(ld => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo', 'jsonld');
        script.textContent = JSON.stringify(ld);
        document.head.appendChild(script);
      });
    }

    return () => {
      document.querySelectorAll('script[data-seo="jsonld"]').forEach(el => el.remove());
    };
  }, [title, description, canonical, type, image, jsonLd]);
}

function setMeta(name, content, attr = 'name') {
  if (!content) return;
  let meta = document.querySelector(`meta[${attr}="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attr, name);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

// Schema.org templates
export const schemas = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Pin Cha Coffee',
    url: 'https://pinchacoffee.com',
    logo: 'https://pinchacoffee.com/logo.png',
    description: 'Plateforme e-commerce communautaire dédiée aux vins, cafés de spécialité et cigares premium.',
    foundingDate: '2024',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '42 Rue du Faubourg Saint-Honoré',
      addressLocality: 'Paris',
      postalCode: '75008',
      addressCountry: 'FR',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+33-1-42-65-00-00',
      contactType: 'customer service',
      availableLanguage: 'French',
    },
    sameAs: [
      'https://www.instagram.com/pinchacoffee',
      'https://www.facebook.com/pinchacoffee',
    ],
  },

  website: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Pin Cha Coffee',
    url: 'https://pinchacoffee.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://pinchacoffee.com/boutique?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  },

  breadcrumb: (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }),

  product: (product) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    brand: {
      '@type': 'Brand',
      name: product.origin || 'Pin Cha Coffee',
    },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'EUR',
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: 'Pin Cha Coffee' },
    },
    aggregateRating: product.rating ? {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      bestRating: '5',
      reviewCount: product.reviews || '12',
    } : undefined,
  }),

  faq: (questions) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(q => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  }),

  article: (article) => ({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: article.date,
    author: {
      '@type': 'Organization',
      name: 'Pin Cha Coffee',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Pin Cha Coffee',
      logo: { '@type': 'ImageObject', url: 'https://pinchacoffee.com/logo.png' },
    },
  }),
};
