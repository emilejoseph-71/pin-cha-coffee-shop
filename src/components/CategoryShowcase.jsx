import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categories = [
  {
    title: 'Cafés de Spécialité',
    subtitle: 'Torréfaction Artisanale',
    description: 'Des grains d\'exception, torréfiés en micro-lots pour révéler des profils aromatiques uniques. De l\'Éthiopie à la Colombie.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
    href: '#/cafes',
    color: 'from-amber-900/90',
  },
  {
    title: 'Vins d\'Exception',
    subtitle: 'Grands Terroirs',
    description: 'Sélection de vins rouges, blancs et rosés des plus beaux terroirs. Bio, naturels, grands crus — pour chaque occasion.',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80',
    href: '#/vins',
    color: 'from-[var(--color-burgundy)]/90',
  },
  {
    title: 'Cigares Premium',
    subtitle: 'Savoir-Faire Centenaire',
    description: 'Cubains, dominicains, nicaraguayens — des cigares sélectionnés pour leur caractère et leur complexité.',
    image: 'https://images.unsplash.com/photo-1528458876861-544fd1b4b4c0?w=800&q=80',
    href: '#/cigares',
    color: 'from-[var(--color-espresso)]/90',
  },
];

export default function CategoryShowcase({ setCurrentPage, navigate }) {
  const [ref, isVisible] = useScrollAnimation(0.05);

  return (
    <section className="py-24 bg-[var(--color-warm-white)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Nos Univers</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-3 mb-4">
            Trois passions, <span className="font-elegant italic font-light">une maison</span>
          </h2>
          <p className="font-elegant text-lg text-[var(--color-smoke)] max-w-xl mx-auto italic">
            Explorez nos univers et laissez-vous guider par les recommandations de notre communauté.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <a
              key={cat.title}
              href={cat.href}
              className={`group relative h-[500px] rounded-2xl overflow-hidden cursor-pointer ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} via-transparent to-transparent`} />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] font-body">{cat.subtitle}</span>
                <h3 className="font-display text-2xl font-bold text-white mt-2 mb-3">{cat.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{cat.description}</p>
                <span className="inline-flex items-center gap-2 text-[var(--color-gold)] text-sm font-medium group-hover:gap-3 transition-all">
                  Découvrir <span>→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
