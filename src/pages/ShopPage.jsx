import { useState, useMemo } from 'react';
import { useCollection } from '../hooks/useCollection';
import { useSEO, schemas } from '../lib/seo';
import ProductCard from '../components/ProductCard';

const categoryFilters = [
  { slug: 'all', label: 'Tout', icon: '✦' },
  { slug: 'cafes', label: 'Cafés', icon: '☕' },
  { slug: 'vins', label: 'Vins', icon: '🍷' },
  { slug: 'cigares', label: 'Cigares', icon: '🚬' },
  { slug: 'accessoires', label: 'Accessoires', icon: '⚙️' },
];

const sortOptions = [
  { value: 'featured', label: 'Mis en avant' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'rating', label: 'Mieux notés' },
  { value: 'name', label: 'Alphabétique' },
];

export default function ShopPage({ setCurrentPage, setSelectedProduct, initialCategory = 'all', navigate }) {
  const { items: products, loading } = useCollection('products');
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  useSEO({
    title: 'Boutique — Vins, Cafés de Spécialité & Cigares Premium',
    description: 'Explorez notre boutique en ligne : vins d\'exception, cafés de spécialité torréfiés artisanalement et cigares premium. Livraison soignée en France.',
    canonical: 'https://pinchacoffee.com/boutique',
    jsonLd: [
      schemas.breadcrumb([
        { name: 'Accueil', url: 'https://pinchacoffee.com/' },
        { name: 'Boutique', url: 'https://pinchacoffee.com/boutique' },
      ]),
    ],
  });

  const filtered = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.origin?.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'featured': result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }

    return result;
  }, [products, activeCategory, sortBy, searchQuery]);

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-up">
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Collection</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mt-3 mb-4">
            Notre <span className="text-gradient-gold">Boutique</span>
          </h1>
          <p className="font-elegant text-lg text-[var(--color-smoke)] max-w-xl mx-auto italic">
            Explorez notre sélection curatée de produits d'exception
          </p>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-start md:items-center justify-between animate-fade-up" style={{ animationDelay: '0.15s' }}>
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map(cat => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-300 ${
                  activeCategory === cat.slug
                    ? 'bg-[var(--color-espresso)] text-white shadow-lg'
                    : 'bg-white text-[var(--color-smoke)] hover:bg-[var(--color-cream-dark)] border border-[var(--color-espresso)]/10'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search & Sort */}
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-56">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-smoke-light)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[var(--color-espresso)]/10 rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)] transition-colors"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 bg-white border border-[var(--color-espresso)]/10 rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)] transition-colors cursor-pointer"
            >
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6 text-sm text-[var(--color-smoke)]">
          {filtered.length} {filtered.length > 1 ? 'produits' : 'produit'}
          {activeCategory !== 'all' && ` dans ${categoryFilters.find(c => c.slug === activeCategory)?.label}`}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="bg-white rounded-xl overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-[var(--color-cream)]" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-[var(--color-cream)] rounded w-1/3" />
                  <div className="h-5 bg-[var(--color-cream)] rounded w-2/3" />
                  <div className="h-3 bg-[var(--color-cream)] rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-[var(--color-cream)] flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-[var(--color-smoke-light)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="font-display text-xl mb-2">Aucun produit trouvé</h3>
            <p className="text-sm text-[var(--color-smoke)]">Essayez d'ajuster vos filtres ou votre recherche.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, idx) => (
              <div key={product.id} className="animate-fade-up" style={{ animationDelay: `${0.05 * idx}s` }}>
                <ProductCard
                  product={product}
                  setCurrentPage={setCurrentPage}
                  setSelectedProduct={setSelectedProduct}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
