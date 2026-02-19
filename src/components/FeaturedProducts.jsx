import { useCollection } from '../hooks/useCollection';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ProductCard from './ProductCard';

export default function FeaturedProducts({ setCurrentPage, setSelectedProduct }) {
  const { items: products, loading } = useCollection('products');
  const [ref, isVisible] = useScrollAnimation(0.05);

  const featured = products.filter(p => p.featured).slice(0, 6);

  if (loading) {
    return (
      <section className="section-padding bg-[var(--color-warm-white)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-xl overflow-hidden">
                <div className="aspect-[4/3] bg-[var(--color-cream)] animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-[var(--color-cream)] rounded w-1/3 animate-pulse" />
                  <div className="h-5 bg-[var(--color-cream)] rounded w-2/3 animate-pulse" />
                  <div className="h-3 bg-[var(--color-cream)] rounded w-full animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="section-padding bg-[var(--color-warm-white)] grain-overlay">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className={`text-center mb-14 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Sélection</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4">
            Nos <span className="text-gradient-gold">coups de cœur</span>
          </h2>
          <p className="font-elegant text-lg text-[var(--color-smoke)] max-w-xl mx-auto italic">
            Une sélection rigoureuse de nos produits les plus exceptionnels, choisis pour leur caractère unique.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product, idx) => (
            <div
              key={product.id}
              className={isVisible ? 'animate-fade-up' : 'opacity-0'}
              style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
            >
              <ProductCard
                product={product}
                setCurrentPage={setCurrentPage}
                setSelectedProduct={setSelectedProduct}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
          <button
            onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-outline text-sm uppercase tracking-[0.15em]"
          >
            Voir toute la collection →
          </button>
        </div>
      </div>
    </section>
  );
}
