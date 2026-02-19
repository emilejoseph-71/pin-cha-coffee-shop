import { useState } from 'react';
import { useCart } from '../store/CartContext';
import { useCollection } from '../hooks/useCollection';

export default function CheckoutPage({ setCurrentPage }) {
  const { items, total, clearCart } = useCart();
  const { create: createOrder } = useCollection('orders');
  const { create: createOrderItem } = useCollection('order_items');
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', postalCode: '', country: 'France',
    cardNumber: '', expiry: '', cvv: '', cardName: '',
  });

  const shipping = total >= 80 ? 0 : 9.90;
  const grandTotal = total + shipping;

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    try {
      const order = await createOrder({
        customerName: `${formData.firstName} ${formData.lastName}`,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: `${formData.address}, ${formData.postalCode} ${formData.city}, ${formData.country}`,
        subtotal: total,
        shipping: shipping,
        total: grandTotal,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      });

      for (const item of items) {
        await createOrderItem({
          orderId: order.id,
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
          totalPrice: item.price * item.quantity,
        });
      }

      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      console.error('Order error:', err);
    }
  };

  if (orderPlaced) {
    return (
      <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)] flex items-center">
        <div className="max-w-lg mx-auto text-center px-6 animate-fade-up">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">Merci pour votre commande !</h1>
          <p className="font-elegant text-lg text-[var(--color-smoke)] mb-2">
            Votre commande a été confirmée. Un email de confirmation vous sera envoyé à <strong>{formData.email}</strong>.
          </p>
          <p className="text-sm text-[var(--color-smoke)] mb-8">
            Montant total : <strong>{grandTotal.toFixed(2)}€</strong>
          </p>
          <button
            onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0 }); }}
            className="btn-gold text-sm uppercase tracking-[0.15em]"
          >
            Continuer mes achats
          </button>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)] flex items-center">
        <div className="max-w-lg mx-auto text-center px-6">
          <div className="w-20 h-20 rounded-full bg-[var(--color-cream)] flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-[var(--color-smoke-light)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold mb-2">Votre panier est vide</h1>
          <p className="text-sm text-[var(--color-smoke)] mb-6">Ajoutez des produits avant de passer commande.</p>
          <button
            onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0 }); }}
            className="btn-gold text-sm uppercase tracking-[0.15em]"
          >
            Voir la boutique
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-up">
          <h1 className="font-display text-3xl md:text-4xl font-bold">Finaliser la commande</h1>
        </div>

        {/* Steps */}
        <div className="flex justify-center mb-12 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-4">
            {['Livraison', 'Paiement', 'Confirmation'].map((label, idx) => (
              <div key={label} className="flex items-center gap-4">
                <div className={`flex items-center gap-2 ${idx + 1 <= step ? 'text-[var(--color-espresso)]' : 'text-[var(--color-smoke-light)]'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    idx + 1 < step ? 'bg-green-500 text-white' :
                    idx + 1 === step ? 'bg-[var(--color-gold)] text-[var(--color-espresso)]' :
                    'bg-[var(--color-cream-dark)] text-[var(--color-smoke)]'
                  }`}>
                    {idx + 1 < step ? '✓' : idx + 1}
                  </div>
                  <span className="text-sm font-medium hidden sm:block">{label}</span>
                </div>
                {idx < 2 && <div className={`w-12 h-px ${idx + 1 < step ? 'bg-green-500' : 'bg-[var(--color-cream-dark)]'}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <form onSubmit={handlePlaceOrder}>
              {step === 1 && (
                <div className="bg-white rounded-xl p-6 shadow-sm border border-[var(--color-espresso)]/5 space-y-4">
                  <h2 className="font-display text-xl font-semibold mb-4">Adresse de livraison</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Prénom</label>
                      <input required value={formData.firstName} onChange={(e) => updateField('firstName', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Nom</label>
                      <input required value={formData.lastName} onChange={(e) => updateField('lastName', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Email</label>
                      <input type="email" required value={formData.email} onChange={(e) => updateField('email', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Téléphone</label>
                      <input type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Adresse</label>
                    <input required value={formData.address} onChange={(e) => updateField('address', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Code postal</label>
                      <input required value={formData.postalCode} onChange={(e) => updateField('postalCode', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Ville</label>
                      <input required value={formData.city} onChange={(e) => updateField('city', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Pays</label>
                      <input value={formData.country} onChange={(e) => updateField('country', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-gold w-full text-center text-sm uppercase tracking-wider mt-4"
                  >
                    Continuer vers le paiement
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="bg-white rounded-xl p-6 shadow-sm border border-[var(--color-espresso)]/5 space-y-4">
                  <h2 className="font-display text-xl font-semibold mb-4">Paiement</h2>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Nom sur la carte</label>
                    <input required value={formData.cardName} onChange={(e) => updateField('cardName', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" placeholder="JEAN DUPONT" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Numéro de carte</label>
                    <input required value={formData.cardNumber} onChange={(e) => updateField('cardNumber', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" placeholder="4242 4242 4242 4242" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">Expiration</label>
                      <input required value={formData.expiry} onChange={(e) => updateField('expiry', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" placeholder="MM/AA" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-1.5">CVV</label>
                      <input required value={formData.cvv} onChange={(e) => updateField('cvv', e.target.value)} className="w-full px-4 py-2.5 bg-[var(--color-cream)] border border-transparent rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)]" placeholder="123" />
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 text-center text-sm">
                      ← Retour
                    </button>
                    <button type="submit" className="btn-gold flex-1 text-center text-sm uppercase tracking-wider">
                      Payer {grandTotal.toFixed(2)}€
                    </button>
                  </div>
                  <p className="text-[10px] text-center text-[var(--color-smoke-light)] mt-2">
                    🔒 Paiement sécurisé — Vos données sont chiffrées
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[var(--color-espresso)]/5 sticky top-28">
              <h2 className="font-display text-lg font-semibold mb-4">Récapitulatif</h2>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-md object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-[var(--color-smoke)]">x{item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold">{(item.price * item.quantity).toFixed(2)}€</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[var(--color-cream)] pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-smoke)]">Sous-total</span>
                  <span>{total.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-smoke)]">Livraison</span>
                  <span>{shipping === 0 ? <span className="text-green-600">Offerte</span> : `${shipping.toFixed(2)}€`}</span>
                </div>
                <div className="flex justify-between text-base font-bold pt-2 border-t border-[var(--color-cream)]">
                  <span>Total</span>
                  <span className="font-display text-xl">{grandTotal.toFixed(2)}€</span>
                </div>
              </div>
              {total < 80 && (
                <p className="text-[10px] text-[var(--color-smoke)] mt-3 text-center">
                  Plus que {(80 - total).toFixed(2)}€ pour la livraison offerte !
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
