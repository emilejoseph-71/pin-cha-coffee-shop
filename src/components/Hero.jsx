import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Hero({ setCurrentPage }) {
  const [ref, isVisible] = useScrollAnimation(0.1);

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80"
          alt="Ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-espresso)]/95 via-[var(--color-espresso)]/70 to-[var(--color-espresso)]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-espresso)]/60 via-transparent to-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-[var(--color-gold)]/5 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-[var(--color-burgundy)]/10 blur-3xl" />

      {/* Content */}
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/30 rounded-full px-4 py-1.5 mb-8 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
            <span className="w-2 h-2 rounded-full bg-[var(--color-gold)] animate-pulse" />
            <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] font-body font-medium">Maison fondée en 2024</span>
          </div>

          {/* Title */}
          <h1 className={`font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] mb-6 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.15s' }}>
            L'art du
            <br />
            <span className="text-gradient-gold">goût</span>
            <br />
            <span className="font-elegant italic font-light text-4xl md:text-5xl lg:text-6xl text-white/70">sublimé</span>
          </h1>

          {/* Subtitle */}
          <p className={`font-elegant text-xl md:text-2xl text-white/60 max-w-lg mb-10 leading-relaxed ${isVisible ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            Cafés de spécialité, grands crus & cigares d'exception — une sélection curatée pour les palais les plus exigeants.
          </p>

          {/* CTAs */}
          <div className={`flex flex-wrap gap-4 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.45s' }}>
            <button onClick={() => navigate('shop')} className="btn-gold text-sm uppercase tracking-[0.15em]">
              Explorer la collection
            </button>
            <button onClick={() => navigate('about')} className="btn-outline text-sm uppercase tracking-[0.15em]">
              Notre histoire
            </button>
          </div>

          {/* Stats */}
          <div className={`flex gap-10 mt-16 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
            {[
              { number: '200+', label: 'Références' },
              { number: '15', label: 'Pays d\'origine' },
              { number: '4.8', label: 'Note clients' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-[var(--color-gold)]">{stat.number}</div>
                <div className="text-xs uppercase tracking-[0.15em] text-white/40 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-[10px] uppercase tracking-[0.3em]">Défiler</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
