import { useSEO, schemas } from '../lib/seo';
import { blogArticles } from '../data/blogArticles';

export default function BlogPage({ setCurrentPage, navigate }) {
  useSEO({
    title: 'Blog — Guides Vins, Cafés & Cigares',
    description: 'Guides, conseils et articles sur les vins, cafés de spécialité et cigares. Apprenez à choisir, déguster et apprécier les meilleurs produits.',
    canonical: 'https://pinchacoffee.com/blog',
    jsonLd: [
      schemas.breadcrumb([
        { name: 'Accueil', url: 'https://pinchacoffee.com/' },
        { name: 'Blog', url: 'https://pinchacoffee.com/blog' },
      ]),
    ],
  });

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Le Journal</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mt-3 mb-4">
            Blog <span className="font-elegant italic font-light">Pin Cha</span>
          </h1>
          <p className="font-elegant text-lg text-[var(--color-smoke)] max-w-2xl mx-auto italic">
            Guides, conseils et inspirations pour les amateurs de vins, cafés de spécialité et cigares premium.
          </p>
        </div>

        {/* Featured Article */}
        <article className="mb-16">
          <a
            href={`#/blog/${blogArticles[0].slug}`}
            className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-[var(--color-espresso)]/5"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img
                  src={blogArticles[0].image}
                  alt={blogArticles[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-[var(--color-gold)]/10 text-[var(--color-gold-dark)] text-xs uppercase tracking-wider px-3 py-1 rounded-full font-medium">
                    {blogArticles[0].category}
                  </span>
                  <span className="text-[var(--color-smoke-light)] text-sm">{blogArticles[0].readTime} de lecture</span>
                </div>
                <h2 className="font-display text-2xl lg:text-3xl font-bold mb-4 group-hover:text-[var(--color-gold)] transition-colors">
                  {blogArticles[0].title}
                </h2>
                <p className="text-[var(--color-smoke)] leading-relaxed mb-6">{blogArticles[0].excerpt}</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[var(--color-gold)] flex items-center justify-center text-[var(--color-espresso)] font-bold text-xs">P</div>
                  <div>
                    <p className="text-sm font-medium">{blogArticles[0].author}</p>
                    <p className="text-xs text-[var(--color-smoke-light)]">{new Date(blogArticles[0].date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </article>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogArticles.slice(1).map(article => (
            <article key={article.slug}>
              <a
                href={`#/blog/${article.slug}`}
                className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[var(--color-espresso)]/5 h-full"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-[var(--color-gold)]/10 text-[var(--color-gold-dark)] text-xs uppercase tracking-wider px-3 py-1 rounded-full font-medium">
                      {article.category}
                    </span>
                    <span className="text-[var(--color-smoke-light)] text-sm">{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-[var(--color-gold)] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[var(--color-smoke)] line-clamp-2">{article.excerpt}</p>
                  <p className="text-xs text-[var(--color-smoke-light)] mt-4">
                    {new Date(article.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </a>
            </article>
          ))}
        </div>

        {/* SEO Content */}
        <section className="mt-20 text-center">
          <h2 className="font-display text-2xl font-bold mb-4">Votre guide pour les vins, cafés et cigares</h2>
          <p className="text-[var(--color-smoke)] max-w-3xl mx-auto leading-relaxed">
            Le blog Pin Cha Coffee est votre ressource pour tout savoir sur les vins, cafés de spécialité et cigares premium. 
            Nos guides vous aident à choisir, déguster et apprécier les meilleurs produits. 
            Que vous soyez débutant ou connaisseur, retrouvez nos sélections de la semaine, nos accords mets-boissons et les recommandations de notre communauté.
          </p>
        </section>
      </div>
    </main>
  );
}
