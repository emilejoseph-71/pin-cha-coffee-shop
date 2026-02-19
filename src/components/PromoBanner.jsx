import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function PromoBanner({ setCurrentPage }) {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=1920&q=80"
          alt="Coffee preparation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[var(--color-espresso)]/85" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center py-20 px-6">
        <div className={isVisible ? 'animate-fade-up' : 'opacity-0'}>
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">
            Offre exclusive
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-4 mb-4">
            -15% sur votre première commande
          </h2>
          <p className="font-elegant text-xl text-white/60 mb-8 italic">
            Avec le code <span className="text-[var(--color-gold)] font-body not-italic font-semibold">BIENVENUE15</span>
          </p>
          <button
            onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-gold text-sm uppercase tracking-[0.15em]"
          >
            En profiter maintenant
          </button>
        </div>
      </div>
    </section>
  );
}
