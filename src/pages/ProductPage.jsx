import { useState } from 'react';
import { useCart } from '../store/CartContext';
import { useCollection } from '../hooks/useCollection';
import { useSEO, schemas } from '../lib/seo';
import ProductCard from '../components/ProductCard';

export default function ProductPage({ product, productSlug, setCurrentPage, setSelectedProduct, navigate }) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const { addItem } = useCart();
  const { items: allProducts } = useCollection('products');

  if (!product) return (
    <main className="pt-24 pb-20 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Produit non trouvé</h1>
        <a href="#/boutique" className="text-[var(--color-gold)] hover:underline">← Retour à la boutique</a>
      </div>
    </main>
  );

  useSEO({
    title: `${product.name} — ${product.category === 'cafes' ? 'Café' : product.category === 'vins' ? 'Vin' : product.category === 'cigares' ? 'Cigare' : 'Produit'}`,
    description: product.description?.substring(0, 160) || `Achetez ${product.name} chez Pin Cha Coffee. ${product.origin ? `Origine : ${product.origin}.` : ''} Livraison soignée en France.`,
    canonical: `https://pinchacoffee.com/produit/${product.id}`,
    type: 'product',
    image: product.image,
    jsonLd: [
      schemas.breadcrumb([
        { name: 'Accueil', url: 'https://pinchacoffee.com/' },
        { name: 'Boutique', url: 'https://pinchacoffee.com/boutique' },
        { name: product.name, url: `https://pinchacoffee.com/produit/${product.id}` },
      ]),
      schemas.product(product),
    ],
  });

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product, quantity);
    setTimeout(() => setIsAdding(false), 1000);
  };

  const related = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[var(--color-smoke)] mb-8 animate-fade-in">
          <button onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0 }); }} className="hover:text-[var(--color-gold)] transition-colors">
            Accueil
          </button>
          <span>/</span>
          <button onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0 }); }} className="hover:text-[var(--color-gold)] transition-colors">
            Boutique
          </button>
          <span>/</span>
          <span className="text-[var(--color-espresso)]">{product.name}</span>
        </div>

        {/* Product Main */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image */}
          <div className="animate-slide-in-left">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--color-cream)] shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4 bg-[var(--color-burgundy)] text-white text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full">
                  {product.badge}
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="animate-slide-in-right">
            <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">
              {product.origin || product.category}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold mt-2 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(star => (
                    <svg key={star} className={`w-5 h-5 ${star <= Math.round(product.rating) ? 'text-[var(--color-gold)]' : 'text-[var(--color-cream-dark)]'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-[var(--color-smoke)]">{product.rating} ({product.reviewCount} avis)</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-display text-4xl font-bold">{product.price?.toFixed(2)}€</span>
              {product.originalPrice && (
                <span className="text-lg text-[var(--color-smoke-light)] line-through">{product.originalPrice.toFixed(2)}€</span>
              )}
            </div>

            {/* Description */}
            <p className="font-elegant text-lg text-[var(--color-smoke)] leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Details */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {product.weight && (
                <div className="bg-[var(--color-cream)] rounded-lg p-3">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Poids</span>
                  <p className="font-semibold text-sm mt-0.5">{product.weight}</p>
                </div>
              )}
              {product.volume && (
                <div className="bg-[var(--color-cream)] rounded-lg p-3">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Volume</span>
                  <p className="font-semibold text-sm mt-0.5">{product.volume}</p>
                </div>
              )}
              {product.origin && (
                <div className="bg-[var(--color-cream)] rounded-lg p-3">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Origine</span>
                  <p className="font-semibold text-sm mt-0.5">{product.origin}</p>
                </div>
              )}
              {product.vintage && (
                <div className="bg-[var(--color-cream)] rounded-lg p-3">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Millésime</span>
                  <p className="font-semibold text-sm mt-0.5">{product.vintage}</p>
                </div>
              )}
              {product.format && (
                <div className="bg-[var(--color-cream)] rounded-lg p-3">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Format</span>
                  <p className="font-semibold text-sm mt-0.5">{product.format}</p>
                </div>
              )}
              {product.strength && (
                <div className="bg-[var(--color-cream)] rounded-lg p-3">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Force</span>
                  <p className="font-semibold text-sm mt-0.5">{product.strength}</p>
                </div>
              )}
              {product.smokingTime && (
                <div className="bg-[var(--color-cream)] rounded-lg p-3">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Temps de fumage</span>
                  <p className="font-semibold text-sm mt-0.5">{product.smokingTime}</p>
                </div>
              )}
              {product.intensity && (
                <div className="bg-[var(--color-cream)] rounded-lg p-3">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Intensité</span>
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map(level => (
                      <div key={level} className={`w-5 h-2 rounded-full ${level <= product.intensity ? 'bg-[var(--color-espresso)]' : 'bg-[var(--color-cream-dark)]'}`} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Stock */}
            {product.stock !== undefined && (
              <div className="flex items-center gap-2 mb-6">
                <span className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-orange-500' : 'bg-red-500'}`} />
                <span className="text-sm text-[var(--color-smoke)]">
                  {product.stock > 10 ? 'En stock' : product.stock > 0 ? `Plus que ${product.stock} en stock` : 'Rupture de stock'}
                </span>
              </div>
            )}

            {/* Add to cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[var(--color-espresso)]/20 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-[var(--color-cream)] transition-colors text-lg"
                >
                  −
                </button>
                <span className="w-12 h-12 flex items-center justify-center font-semibold border-x border-[var(--color-espresso)]/20">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-[var(--color-cream)] transition-colors text-lg"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 h-12 flex items-center justify-center gap-2 text-sm uppercase tracking-[0.15em] font-semibold rounded-lg transition-all duration-300 ${
                  isAdding
                    ? 'bg-green-500 text-white'
                    : product.stock === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'btn-gold'
                }`}
              >
                {isAdding ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Ajouté !
                  </>
                ) : (
                  'Ajouter au panier'
                )}
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-[var(--color-espresso)]/10">
              {[
                { icon: '🚚', label: 'Livraison offerte dès 80€' },
                { icon: '↩️', label: 'Retour sous 14 jours' },
                { icon: '🔒', label: 'Paiement sécurisé' },
              ].map(g => (
                <div key={g.label} className="text-center">
                  <div className="text-xl mb-1">{g.icon}</div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">{g.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-bold mb-8">
              Vous aimerez <span className="font-elegant italic font-light">aussi</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  setCurrentPage={setCurrentPage}
                  setSelectedProduct={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
