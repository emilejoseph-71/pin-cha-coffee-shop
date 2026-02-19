import { useSEO, schemas } from '../lib/seo';
import { blogArticles } from '../data/blogArticles';

export default function BlogArticlePage({ slug, setCurrentPage, navigate }) {
  const article = blogArticles.find(a => a.slug === slug);

  useSEO({
    title: article?.title || 'Article',
    description: article?.metaDesc || article?.excerpt,
    canonical: `https://pinchacoffee.com/blog/${slug}`,
    type: 'article',
    image: article?.image,
    jsonLd: article ? [
      schemas.breadcrumb([
        { name: 'Accueil', url: 'https://pinchacoffee.com/' },
        { name: 'Blog', url: 'https://pinchacoffee.com/blog' },
        { name: article.title, url: `https://pinchacoffee.com/blog/${slug}` },
      ]),
      schemas.article(article),
    ] : [],
  });

  if (!article) {
    return (
      <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Article non trouvé</h1>
          <a href="#/blog" className="text-[var(--color-gold)] hover:underline">← Retour au blog</a>
        </div>
      </main>
    );
  }

  const otherArticles = blogArticles.filter(a => a.slug !== slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-[var(--color-warm-white)]">
      {/* Hero Image */}
      <div className="relative h-[50vh] overflow-hidden">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-espresso)] via-[var(--color-espresso)]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-white/60">
              <li><a href="#/" className="hover:text-[var(--color-gold)]">Accueil</a></li>
              <li>/</li>
              <li><a href="#/blog" className="hover:text-[var(--color-gold)]">Blog</a></li>
              <li>/</li>
              <li className="text-white/80 truncate">{article.title}</li>
            </ol>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-[var(--color-gold)] text-[var(--color-espresso)] text-xs uppercase tracking-wider px-3 py-1 rounded-full font-bold">
              {article.category}
            </span>
            <span className="text-white/70 text-sm">{article.readTime} de lecture</span>
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">{article.title}</h1>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Author & Date */}
        <div className="flex items-center gap-4 mb-10 pb-8 border-b border-[var(--color-espresso)]/10">
          <div className="w-12 h-12 rounded-full bg-[var(--color-gold)] flex items-center justify-center text-[var(--color-espresso)] font-bold text-lg">P</div>
          <div>
            <p className="font-medium">{article.author}</p>
            <p className="text-sm text-[var(--color-smoke)]">
              Publié le {new Date(article.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          {article.content.map((block, i) => {
            if (block.type === 'intro') {
              return (
                <p key={i} className="text-xl font-elegant italic text-[var(--color-smoke)] leading-relaxed mb-8">
                  {block.text}
                </p>
              );
            }
            if (block.type === 'h2') {
              return (
                <div key={i} className="mb-8">
                  <h2 className="font-display text-2xl font-bold mb-4 text-[var(--color-espresso)]">{block.title}</h2>
                  <p className="text-[var(--color-smoke)] leading-relaxed text-lg">{block.text}</p>
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Related Links */}
        {article.relatedLinks && (
          <div className="mt-12 p-8 bg-[var(--color-cream)] rounded-2xl">
            <h3 className="font-display text-xl font-bold mb-4">À découvrir aussi</h3>
            <div className="flex flex-wrap gap-4">
              {article.relatedLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  className="inline-flex items-center gap-2 bg-white px-5 py-2.5 rounded-full text-sm font-medium text-[var(--color-espresso)] hover:bg-[var(--color-gold)] hover:text-[var(--color-espresso)] transition-all duration-300 border border-[var(--color-espresso)]/10"
                >
                  {link.label} →
                </a>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Related Articles */}
      <section className="bg-[var(--color-cream)] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-2xl font-bold text-center mb-10">Autres articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {otherArticles.map(a => (
              <a
                key={a.slug}
                href={`#/blog/${a.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={a.image} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-6">
                  <span className="text-xs text-[var(--color-gold)] uppercase tracking-wider">{a.category}</span>
                  <h3 className="font-display text-lg font-semibold mt-2 group-hover:text-[var(--color-gold)] transition-colors">{a.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
