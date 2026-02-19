export default function Footer({ setCurrentPage }) {
  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--color-espresso)] text-white/70 grain-overlay">
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-gold-dark)] flex items-center justify-center text-[var(--color-espresso)] font-display font-bold text-lg">
                P
              </div>
              <span className="font-display text-xl font-semibold text-white">Pin Cha</span>
            </div>
            <p className="font-elegant text-lg italic text-white/50 mb-6">
              L'art de vivre, sublimé.
            </p>
            <div className="flex gap-4">
              {['instagram', 'facebook', 'twitter'].map(social => (
                <a key={social} href="#" className="w-9 h-9 rounded-full border border-[var(--color-gold)]/30 flex items-center justify-center text-[var(--color-gold)]/60 hover:bg-[var(--color-gold)] hover:text-[var(--color-espresso)] transition-all duration-300 text-xs uppercase">
                  {social[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4">Navigation</h4>
            <ul className="space-y-2">
              {[
                { label: 'Accueil', page: 'home' },
                { label: 'Boutique', page: 'shop' },
                { label: 'Notre Histoire', page: 'about' },
                { label: 'Contact', page: 'contact' },
              ].map(link => (
                <li key={link.page}>
                  <button onClick={() => navigate(link.page)} className="hover:text-[var(--color-gold)] transition-colors text-sm">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Catégories */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4">Nos Univers</h4>
            <ul className="space-y-2">
              {['Cafés de spécialité', 'Grands Vins', 'Cigares Premium', 'Accessoires'].map(cat => (
                <li key={cat}>
                  <button onClick={() => navigate('shop')} className="hover:text-[var(--color-gold)] transition-colors text-sm">
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Recevez nos sélections exclusives et offres privilégiées.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 bg-white/10 border border-[var(--color-gold)]/20 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--color-gold)]/60 transition-colors"
              />
              <button className="bg-[var(--color-gold)] text-[var(--color-espresso)] px-4 py-2.5 text-sm font-semibold hover:bg-[var(--color-gold-light)] transition-colors">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © 2026 Pin Cha Coffee. Tous droits réservés. L'abus d'alcool est dangereux pour la santé.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-[var(--color-gold)] transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-[var(--color-gold)] transition-colors">CGV</a>
            <a href="#" className="hover:text-[var(--color-gold)] transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
