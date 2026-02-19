export default function Footer({ setCurrentPage, navigate }) {
  return (
    <footer className="bg-[var(--color-espresso)] text-white/70 grain-overlay">
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-gold-dark)] flex items-center justify-center text-[var(--color-espresso)] font-display font-bold text-lg">
                P
              </div>
              <span className="font-display text-xl font-semibold text-white">Pin Cha</span>
            </a>
            <p className="font-elegant text-lg italic text-white/50 mb-6">
              L'art de vivre, sublimé.
            </p>
            <div className="flex gap-4">
              {[
                { name: 'Instagram', icon: 'I', url: 'https://instagram.com/pinchacoffee' },
                { name: 'Facebook', icon: 'F', url: 'https://facebook.com/pinchacoffee' },
                { name: 'Twitter', icon: 'X', url: 'https://twitter.com/pinchacoffee' },
              ].map(social => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Suivez-nous sur ${social.name}`}
                  className="w-9 h-9 rounded-full border border-[var(--color-gold)]/30 flex items-center justify-center text-[var(--color-gold)]/60 hover:bg-[var(--color-gold)] hover:text-[var(--color-espresso)] transition-all duration-300 text-xs font-bold"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nos Univers - SEO Internal Links */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4">Nos Univers</h4>
            <ul className="space-y-2">
              <li><a href="#/cafes" className="hover:text-[var(--color-gold)] transition-colors text-sm">Cafés de Spécialité</a></li>
              <li><a href="#/cafes/cafes-en-grain" className="hover:text-[var(--color-gold)] transition-colors text-sm">Cafés en Grain</a></li>
              <li><a href="#/cafes/cafes-de-specialite" className="hover:text-[var(--color-gold)] transition-colors text-sm">Specialty Coffee</a></li>
              <li><a href="#/vins" className="hover:text-[var(--color-gold)] transition-colors text-sm">Vins d'Exception</a></li>
              <li><a href="#/vins/vins-rouges" className="hover:text-[var(--color-gold)] transition-colors text-sm">Vins Rouges</a></li>
              <li><a href="#/vins/vins-bios" className="hover:text-[var(--color-gold)] transition-colors text-sm">Vins Bio</a></li>
              <li><a href="#/cigares" className="hover:text-[var(--color-gold)] transition-colors text-sm">Cigares Premium</a></li>
              <li><a href="#/cigares/cigares-cubains" className="hover:text-[var(--color-gold)] transition-colors text-sm">Cigares Cubains</a></li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#/" className="hover:text-[var(--color-gold)] transition-colors text-sm">Accueil</a></li>
              <li><a href="#/boutique" className="hover:text-[var(--color-gold)] transition-colors text-sm">Boutique</a></li>
              <li><a href="#/offres-exclusives" className="hover:text-[var(--color-gold)] transition-colors text-sm">Offres Exclusives</a></li>
              <li><a href="#/notre-histoire" className="hover:text-[var(--color-gold)] transition-colors text-sm">Notre Histoire</a></li>
              <li><a href="#/blog" className="hover:text-[var(--color-gold)] transition-colors text-sm">Blog & Guides</a></li>
              <li><a href="#/faq" className="hover:text-[var(--color-gold)] transition-colors text-sm">FAQ</a></li>
              <li><a href="#/contact" className="hover:text-[var(--color-gold)] transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Guides - Blog Internal Links */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4">Guides</h4>
            <ul className="space-y-2">
              <li><a href="#/blog/guide-choisir-vin-en-ligne" className="hover:text-[var(--color-gold)] transition-colors text-sm">Choisir son vin en ligne</a></li>
              <li><a href="#/blog/cafe-specialite-vs-classique" className="hover:text-[var(--color-gold)] transition-colors text-sm">Café spécialité vs classique</a></li>
              <li><a href="#/blog/cigares-debutants-guide" className="hover:text-[var(--color-gold)] transition-colors text-sm">Cigares pour débutants</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-[var(--color-gold)] mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span>42 Rue du Faubourg Saint-Honoré, 75008 Paris</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+33142650000" className="hover:text-[var(--color-gold)] transition-colors">+33 1 42 65 00 00</a>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:contact@pinchacoffee.com" className="hover:text-[var(--color-gold)] transition-colors">contact@pinchacoffee.com</a>
              </li>
              <li className="flex items-center gap-2">
                <span>🕐</span>
                <span>Lun-Sam : 10h-20h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Pin Cha Coffee. Tous droits réservés. L'abus d'alcool est dangereux pour la santé.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-white/60 transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white/60 transition-colors">CGV</a>
            <a href="#" className="hover:text-white/60 transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
