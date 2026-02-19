import { useCart } from '../store/CartContext';

export default function CartDrawer({ isOpen, setIsOpen, setCurrentPage }) {
  const { items, removeItem, updateQuantity, clearCart, total, itemCount } = useCart();

  const navigate = (page) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-[var(--color-warm-white)] z-[70] transform transition-transform duration-500 ease-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } flex flex-col shadow-2xl`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-espresso)]/10">
          <div>
            <h2 className="font-display text-xl font-semibold">Votre Panier</h2>
            <p className="text-sm text-[var(--color-smoke)] mt-0.5">
              {itemCount} {itemCount > 1 ? 'articles' : 'article'}
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 rounded-full bg-[var(--color-cream)] flex items-center justify-center hover:bg-[var(--color-cream-dark)] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-[var(--color-cream)] flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-[var(--color-smoke-light)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="font-display text-lg mb-2">Votre panier est vide</p>
              <p className="text-sm text-[var(--color-smoke)]">Explorez notre sélection d'exception</p>
              <button
                onClick={() => navigate('shop')}
                className="btn-gold mt-6 text-sm"
              >
                Découvrir la boutique
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 bg-white rounded-lg p-3 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-sm font-semibold truncate">{item.name}</h3>
                    <p className="text-xs text-[var(--color-smoke)] mt-0.5">{item.shortDescription || item.category}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-full border border-[var(--color-espresso)]/20 flex items-center justify-center text-sm hover:bg-[var(--color-cream)] transition-colors"
                        >
                          −
                        </button>
                        <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full border border-[var(--color-espresso)]/20 flex items-center justify-center text-sm hover:bg-[var(--color-cream)] transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-semibold text-sm">{(item.price * item.quantity).toFixed(2)}€</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="self-start text-[var(--color-smoke-light)] hover:text-[var(--color-burgundy)] transition-colors p-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[var(--color-espresso)]/10 px-6 py-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-[var(--color-smoke)]">Sous-total</span>
              <span className="font-display text-xl font-semibold">{total.toFixed(2)}€</span>
            </div>
            <p className="text-xs text-[var(--color-smoke)]">Livraison calculée à l'étape suivante</p>
            <button
              onClick={() => navigate('checkout')}
              className="btn-gold w-full text-center text-sm uppercase tracking-wider"
            >
              Commander
            </button>
            <button
              onClick={clearCart}
              className="w-full text-center text-xs text-[var(--color-smoke)] hover:text-[var(--color-burgundy)] transition-colors"
            >
              Vider le panier
            </button>
          </div>
        )}
      </div>
    </>
  );
}
