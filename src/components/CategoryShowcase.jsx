import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categories = [
  {
    name: 'Cafés',
    slug: 'cafes',
    tagline: 'Torréfaction artisanale',
    description: 'Des origines rares, torréfiées avec passion pour révéler chaque nuance aromatique.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
    accent: 'var(--color-espresso)',
  },
  {
    name: 'Vins',
    slug: 'vins',
    tagline: 'Grands terroirs',
    description: 'Des appellations prestigieuses aux pépites méconnues, chaque bouteille raconte une histoire.',
    image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=800&q=80',
    accent: 'var(--color-burgundy)',
  },
  {
    name: 'Cigares',
    slug: 'cigares',
    tagline: 'Savoir-faire centenaire',
    description: 'Les plus belles manufactures du monde, pour des moments de contemplation pure.',
    image: 'https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?w=800&q=80',
    accent: 'var(--color-olive)',
  },
];

export default function CategoryShowcase({ setCurrentPage, setShopCategory }) {
  const [ref, isVisible] = useScrollAnimation(0.05);

  const navigate = (slug) => {
    setShopCategory(slug);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="section-padding bg-[var(--color-espresso)] grain-overlay relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-gold)]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[var(--color-burgundy)]/10 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className={`text-center mb-14 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Univers</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Trois passions, <span className="font-elegant italic font-light">une maison</span>
          </h2>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={cat.slug}
              onClick={() => navigate(cat.slug)}
              className={`group relative cursor-pointer rounded-2xl overflow-hidden aspect-[3/4] card-hover ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.15 * (idx + 1)}s` }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 group-hover:from-black/90 transition-all duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)] font-body mb-2">
                  {cat.tagline}
                </span>
                <h3 className="font-display text-3xl font-bold mb-2 group-hover:text-[var(--color-gold)] transition-colors">
                  {cat.name}
                </h3>
                <p className="font-elegant text-sm text-white/60 leading-relaxed mb-4 group-hover:text-white/80 transition-colors">
                  {cat.description}
                </p>
                <div className="flex items-center gap-2 text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] font-body font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span>Explorer</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
