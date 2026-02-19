import { useState } from 'react';
import { useCart } from '../store/CartContext';

export default function ProductCard({ product, setCurrentPage, setSelectedProduct }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAdding(true);
    addItem(product);
    setTimeout(() => setIsAdding(false), 800);
  };

  const handleClick = () => {
    if (setSelectedProduct) {
      setSelectedProduct(product);
      setCurrentPage('product');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer card-hover bg-white rounded-xl overflow-hidden shadow-sm border border-[var(--color-espresso)]/5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-cream)]">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-cream)] via-[var(--color-cream-dark)] to-[var(--color-cream)] animate-[shimmer_1.5s_infinite] bg-[length:200%_100%]" />
        )}
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[var(--color-burgundy)] text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full">
            {product.badge}
          </div>
        )}

        {/* Quick add */}
        <button
          onClick={handleAddToCart}
          className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            isAdding
              ? 'bg-green-500 text-white scale-110'
              : 'bg-white/90 text-[var(--color-espresso)] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 hover:bg-[var(--color-gold)] hover:text-[var(--color-espresso)]'
          }`}
        >
          {isAdding ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold-dark)] font-medium mb-1">
              {product.origin || product.category}
            </p>
            <h3 className="font-display text-base font-semibold leading-tight truncate">
              {product.name}
            </h3>
          </div>
          <div className="text-right shrink-0">
            <span className="font-display text-lg font-bold text-[var(--color-espresso)]">
              {product.price?.toFixed(2)}€
            </span>
            {product.originalPrice && (
              <span className="block text-xs text-[var(--color-smoke-light)] line-through">
                {product.originalPrice.toFixed(2)}€
              </span>
            )}
          </div>
        </div>

        <p className="text-xs text-[var(--color-smoke)] mt-2 line-clamp-2">
          {product.shortDescription || product.description}
        </p>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2 mt-3">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map(star => (
                <svg key={star} className={`w-3.5 h-3.5 ${star <= Math.round(product.rating) ? 'text-[var(--color-gold)]' : 'text-[var(--color-cream-dark)]'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-[10px] text-[var(--color-smoke)]">({product.reviewCount})</span>
          </div>
        )}

        {/* Intensity for coffee */}
        {product.intensity && (
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[10px] uppercase tracking-wider text-[var(--color-smoke)]">Intensité</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map(level => (
                <div key={level} className={`w-3 h-1.5 rounded-full ${level <= product.intensity ? 'bg-[var(--color-espresso)]' : 'bg-[var(--color-cream-dark)]'}`} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
