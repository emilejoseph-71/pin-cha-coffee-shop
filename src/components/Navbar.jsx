import { useState, useEffect } from 'react';
import { useCart } from '../store/CartContext';

const navLinks = [
  { label: 'Accueil', href: '#/' },
  {
    label: 'Nos Univers',
    children: [
      { label: '☕ Cafés', href: '#/cafes', desc: 'Torréfaction artisanale, single origin' },
      { label: '🍷 Vins', href: '#/vins', desc: 'Grands crus, bio, naturels' },
      { label: '🚬 Cigares', href: '#/cigares', desc: 'Cubains, premium, coffrets' },
    ],
  },
  { label: 'Boutique', href: '#/boutique' },
  { label: 'Blog', href: '#/blog' },
  { label: 'Notre Histoire', href: '#/notre-histoire' },
  { label: 'Contact', href: '#/contact' },
];

export default function Navbar({ currentPage, setCurrentPage, setCartOpen, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const isHome = currentPage === 'home' || currentPage === undefined;
  const bgClass = scrolled || !isHome
    ? 'bg-[var(--color-espresso)]/95 backdrop-blur-md shadow-lg'
    : 'bg-transparent';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${bgClass}`}>
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between" aria-label="Navigation principale">
        {/* Logo */}
        <a href="#/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-gold-dark)] flex items-center justify-center text-[var(--color-espresso)] font-display font-bold text-lg group-hover:scale-110 transition-transform">
            P
          </div>
          <div>
            <span className="font-display text-xl font-semibold text-white">Pin Cha</span>
            <span className="hidden sm:block text-[var(--color-gold)]/60 text-[10px] uppercase tracking-[0.3em]">Coffee</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button className="text-white/80 hover:text-[var(--color-gold)] transition-colors text-sm uppercase tracking-wider font-medium flex items-center gap-1">
                  {link.label}
                  <svg className={`w-3 h-3 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-72 bg-[var(--color-espresso-light)] rounded-xl shadow-2xl border border-white/10 overflow-hidden animate-fade-in">
                    {link.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        className="flex items-start gap-3 px-5 py-4 hover:bg-white/5 transition-colors"
                      >
                        <span className="text-xl">{child.label.split(' ')[0]}</span>
                        <div>
                          <span className="text-white font-medium text-sm">{child.label.split(' ').slice(1).join(' ')}</span>
                          <p className="text-white/50 text-xs mt-0.5">{child.desc}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm uppercase tracking-wider font-medium transition-colors ${
                  (link.href === '#/' && isHome) || link.href === `#/${currentPage}`
                    ? 'text-[var(--color-gold)]'
                    : 'text-white/80 hover:text-[var(--color-gold)]'
                }`}
              >
                {link.label}
              </a>
            )
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 text-white/80 hover:text-[var(--color-gold)] transition-colors"
            aria-label={`Panier (${itemCount} articles)`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--color-gold)] text-[var(--color-espresso)] text-xs font-bold rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-[var(--color-gold)] transition-colors"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[var(--color-espresso)] border-t border-white/10 animate-fade-in">
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="space-y-1">
                  <span className="block px-4 py-2 text-white/50 text-xs uppercase tracking-wider">{link.label}</span>
                  {link.children.map((child) => (
                    <a
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 text-white/80 hover:text-[var(--color-gold)] hover:bg-white/5 rounded-lg transition-colors"
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-white/80 hover:text-[var(--color-gold)] hover:bg-white/5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                >
                  {link.label}
                </a>
              )
            )}
            <a
              href="#/offres-exclusives"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-[var(--color-gold)] font-medium hover:bg-white/5 rounded-lg transition-colors"
            >
              🎁 Offres Exclusives
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
