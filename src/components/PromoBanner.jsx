import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function PromoBanner({ setCurrentPage, navigate }) {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section className="py-24 bg-[var(--color-espresso)] grain-overlay relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-gold)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[var(--color-burgundy)]/10 rounded-full blur-3xl" />

      <div ref={ref} className={`max-w-4xl mx-auto px-6 text-center relative z-10 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
        <div className="inline-flex items-center gap-2 bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/30 rounded-full px-5 py-2 mb-8">
          <span className="text-lg">🎁</span>
          <span className="text-[var(--color-gold)] text-sm uppercase tracking-wider font-medium">Offre de bienvenue</span>
        </div>

        <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
          <span className="text-[var(--color-gold)]">-15%</span> sur votre première commande
        </h2>
        <p className="font-elegant text-xl text-white/60 italic mb-8 max-w-2xl mx-auto">
          Utilisez le code <span className="text-[var(--color-gold)] font-mono font-bold not-italic">BIENVENUE15</span> lors de votre passage en caisse.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#/boutique" className="btn-gold">
            Explorer la boutique
          </a>
          <a href="#/offres-exclusives" className="px-8 py-3 rounded-full border border-[var(--color-gold)]/30 text-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 transition-all duration-300 font-medium text-sm uppercase tracking-wider">
            Toutes nos offres
          </a>
        </div>

        {/* Trust badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: '🚚', label: 'Livraison offerte', sub: 'Dès 80€ d\'achat' },
            { icon: '🔒', label: 'Paiement sécurisé', sub: 'CB, PayPal, Apple Pay' },
            { icon: '↩️', label: 'Retours gratuits', sub: '30 jours pour changer d\'avis' },
            { icon: '⭐', label: 'Noté 4.8/5', sub: 'Par notre communauté' },
          ].map(badge => (
            <div key={badge.label} className="text-center">
              <span className="text-2xl mb-2 block">{badge.icon}</span>
              <p className="text-white text-sm font-medium">{badge.label}</p>
              <p className="text-white/40 text-xs">{badge.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
