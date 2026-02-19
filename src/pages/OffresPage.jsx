import { useSEO, schemas } from '../lib/seo';
import { useCollection } from '../hooks/useCollection';
import ProductCard from '../components/ProductCard';

const offers = [
  {
    title: 'Offre de Bienvenue',
    description: '-15% sur votre première commande avec le code BIENVENUE15',
    code: 'BIENVENUE15',
    icon: '🎁',
    color: 'from-[var(--color-gold)] to-[var(--color-gold-dark)]',
  },
  {
    title: 'Livraison Offerte',
    description: 'Dès 80€ d\'achat, la livraison est offerte en France métropolitaine',
    icon: '🚚',
    color: 'from-[var(--color-burgundy)] to-[var(--color-burgundy-light)]',
  },
  {
    title: 'Coffrets Découverte',
    description: 'Nos coffrets à prix réduit pour explorer vins, cafés et cigares',
    icon: '📦',
    color: 'from-[var(--color-olive)] to-[#5A7048]',
  },
];

export default function OffresPage({ setCurrentPage, setSelectedProduct, navigate }) {
  const { items: products } = useCollection('products');
  const featured = products.filter(p => p.badge).slice(0, 6);

  useSEO({
    title: 'Offres Exclusives — Promotions Vins, Cafés & Cigares',
    description: 'Profitez de nos offres exclusives : -15% de bienvenue, livraison offerte dès 80€, coffrets découverte à prix réduit. Pin Cha Coffee.',
    canonical: 'https://pinchacoffee.com/offres-exclusives',
    jsonLd: [
      schemas.breadcrumb([
        { name: 'Accueil', url: 'https://pinchacoffee.com/' },
        { name: 'Offres Exclusives', url: 'https://pinchacoffee.com/offres-exclusives' },
      ]),
    ],
  });

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Promotions</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mt-3 mb-4">
            Offres <span className="font-elegant italic font-light">exclusives</span>
          </h1>
          <p className="font-elegant text-lg text-[var(--color-smoke)] max-w-xl mx-auto italic">
            Des avantages réservés à notre communauté de passionnés.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {offers.map((offer, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-2xl p-8 text-white group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${offer.color}`} />
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10">
                <span className="text-4xl mb-4 block">{offer.icon}</span>
                <h3 className="font-display text-2xl font-bold mb-3">{offer.title}</h3>
                <p className="text-white/90 leading-relaxed mb-4">{offer.description}</p>
                {offer.code && (
                  <div className="inline-block bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <span className="text-sm opacity-70">Code : </span>
                    <span className="font-mono font-bold text-lg">{offer.code}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Products */}
        {featured.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-center mb-10">Produits en vedette</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  setCurrentPage={() => navigate(`/produit/${product.id}`)}
                  setSelectedProduct={setSelectedProduct}
                />
              ))}
            </div>
          </section>
        )}

        {/* Newsletter CTA */}
        <section className="mt-20 text-center p-12 bg-[var(--color-espresso)] rounded-2xl text-white">
          <h2 className="font-display text-3xl font-bold mb-4">Ne manquez aucune offre</h2>
          <p className="font-elegant text-lg text-white/70 italic mb-8 max-w-xl mx-auto">
            Inscrivez-vous à notre newsletter pour recevoir nos promotions et sélections exclusives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--color-gold)]"
            />
            <button className="btn-gold whitespace-nowrap">
              S'inscrire
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
