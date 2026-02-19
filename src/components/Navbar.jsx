import { useState, useEffect } from 'react';
import { useCart } from '../store/CartContext';

export default function Navbar({ currentPage, setCurrentPage, setCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Accueil' },
    { id: 'shop', label: 'Boutique' },
    { id: 'about', label: 'Notre Histoire' },
    { id: 'contact', label: 'Contact' },
  ];

  const navigate = (page) => {
    setCurrentPage(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-[var(--color-espresso)]/95 backdrop-blur-md shadow-lg py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => navigate('home')} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-gold-dark)] flex items-center justify-center text-[var(--color-espresso)] font-display font-bold text-lg group-hover:scale-110 transition-transform">
            P
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-semibold text-white tracking-wide leading-tight">
              Pin Cha
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)] font-body">
              Coffee · Vins · Cigares
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => navigate(link.id)}
              className={`text-sm uppercase tracking-[0.15em] font-body font-medium transition-all duration-300 hover:text-[var(--color-gold)] ${
                currentPage === link.id ? 'text-[var(--color-gold)]' : 'text-white/80'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 text-white hover:text-[var(--color-gold)] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--color-burgundy)] text-white text-xs rounded-full flex items-center justify-center font-bold animate-bounce">
                {itemCount}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-white"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${
        mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-[var(--color-espresso)] border-t border-[var(--color-gold)]/20 px-6 py-4 flex flex-col gap-3">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => navigate(link.id)}
              className={`text-left text-sm uppercase tracking-[0.15em] font-body py-2 transition-colors ${
                currentPage === link.id ? 'text-[var(--color-gold)]' : 'text-white/70 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
