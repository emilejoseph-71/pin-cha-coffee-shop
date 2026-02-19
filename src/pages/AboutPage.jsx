import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useSEO, schemas } from '../lib/seo';

const values = [
  {
    icon: '🌱',
    title: 'Sourcing Éthique',
    description: 'Relations directes avec les producteurs, commerce équitable et traçabilité totale de la graine à la tasse.',
  },
  {
    icon: '🎨',
    title: 'Artisanat',
    description: 'Torréfaction en micro-lots, sélection manuelle, chaque produit est traité comme une œuvre unique.',
  },
  {
    icon: '🌍',
    title: 'Durabilité',
    description: 'Emballages éco-responsables, compensation carbone et engagement pour un commerce plus juste.',
  },
  {
    icon: '✨',
    title: 'Excellence',
    description: 'Aucun compromis sur la qualité. Chaque référence est goûtée, évaluée et validée par notre comité.',
  },
];

const timeline = [
  { year: '2024', title: 'Naissance', text: 'Pin Cha Coffee ouvre ses portes à Paris, avec une sélection de 30 cafés de spécialité.' },
  { year: '2024', title: 'Expansion', text: 'Ajout des vins et cigares premium. La maison devient un lieu de vie pour les épicuriens.' },
  { year: '2025', title: 'E-commerce', text: 'Lancement de la boutique en ligne pour partager notre passion au-delà de Paris.' },
  { year: '2026', title: 'Aujourd\'hui', text: 'Plus de 200 références, 15 pays d\'origine, et une communauté de passionnés grandissante.' },
];

export default function AboutPage({ setCurrentPage, navigate }) {
  const [ref1, isVisible1] = useScrollAnimation(0.05);
  const [ref2, isVisible2] = useScrollAnimation(0.05);
  const [ref3, isVisible3] = useScrollAnimation(0.05);

  useSEO({
    title: 'Notre Histoire — La Maison Pin Cha Coffee',
    description: 'Découvrez l\'histoire de Pin Cha Coffee : notre passion pour les vins, cafés de spécialité et cigares premium. Sourcing éthique, artisanat et excellence depuis 2024.',
    canonical: 'https://pinchacoffee.com/notre-histoire',
    jsonLd: [
      schemas.breadcrumb([
        { name: 'Accueil', url: 'https://pinchacoffee.com/' },
        { name: 'Notre Histoire', url: 'https://pinchacoffee.com/notre-histoire' },
      ]),
    ],
  });

  return (
    <main className="pt-24 pb-0 min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80"
            alt="Notre atelier"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--color-espresso)]/75" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium animate-fade-in">Notre histoire</span>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mt-4 mb-6 animate-fade-up" style={{ animationDelay: '0.15s' }}>
            La passion du <span className="font-elegant italic font-light">beau goût</span>
          </h1>
          <p className="font-elegant text-xl text-white/60 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.3s' }}>
            Pin Cha Coffee est née d'une conviction simple : les plus belles choses de la vie méritent d'être partagées avec soin, passion et authenticité.
          </p>
        </div>
      </section>

      {/* Story */}
      <section ref={ref1} className="section-padding bg-[var(--color-warm-white)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className={isVisible1 ? 'animate-slide-in-left' : 'opacity-0'}>
              <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Qui sommes-nous</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-6">
                Une maison dédiée aux <span className="text-gradient-gold">plaisirs raffinés</span>
              </h2>
              <div className="space-y-4 font-elegant text-lg text-[var(--color-smoke)] leading-relaxed">
                <p>
                  Fondée à Paris en 2024, Pin Cha Coffee est le fruit d'une passion dévorante pour les produits d'exception. Notre nom, inspiré du mandarin 品茶 (pǐn chá — "déguster le thé"), évoque l'art ancestral de la dégustation attentive.
                </p>
                <p>
                  Nous avons élargi cette philosophie au café, au vin et au cigare — trois univers qui partagent la même exigence de terroir, de savoir-faire et de patience.
                </p>
                <p>
                  Chaque produit de notre collection est sélectionné lors de voyages chez les producteurs, dégusté par notre comité d'experts, et présenté avec le respect qu'il mérite.
                </p>
              </div>
            </div>
            <div className={`relative ${isVisible1 ? 'animate-slide-in-right' : 'opacity-0'}`}>
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"
                alt="Notre sélection"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[var(--color-gold)]/10 rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-[var(--color-burgundy)]/10 rounded-full -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={ref2} className="section-padding bg-[var(--color-espresso)] grain-overlay">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className={`text-center mb-14 ${isVisible2 ? 'animate-fade-up' : 'opacity-0'}`}>
            <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Nos valeurs</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
              Ce qui nous <span className="font-elegant italic font-light">anime</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => (
              <div
                key={v.title}
                className={`bg-white/5 border border-white/10 rounded-xl p-6 text-center card-hover ${isVisible2 ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{v.title}</h3>
                <p className="font-elegant text-sm text-white/50 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section ref={ref3} className="section-padding bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto">
          <div className={`text-center mb-14 ${isVisible3 ? 'animate-fade-up' : 'opacity-0'}`}>
            <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Parcours</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">
              Notre <span className="font-elegant italic font-light">chemin</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[var(--color-gold)]/30" />
            <div className="space-y-10">
              {timeline.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex gap-6 ${isVisible3 ? 'animate-fade-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.15 * (idx + 1)}s` }}
                >
                  <div className="relative shrink-0">
                    <div className="w-16 h-16 rounded-full bg-white border-2 border-[var(--color-gold)] flex items-center justify-center">
                      <span className="font-display text-sm font-bold text-[var(--color-gold)]">{item.year}</span>
                    </div>
                  </div>
                  <div className="pt-3">
                    <h3 className="font-display text-lg font-semibold mb-1">{item.title}</h3>
                    <p className="font-elegant text-[var(--color-smoke)] leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80"
            alt="Ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--color-espresso)]/85" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center px-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Prêt à découvrir l'exception ?
          </h2>
          <p className="font-elegant text-lg text-white/60 mb-8 italic">
            Explorez notre collection et laissez-vous surprendre.
          </p>
          <button
            onClick={() => { setCurrentPage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-gold text-sm uppercase tracking-[0.15em]"
          >
            Explorer la boutique
          </button>
        </div>
      </section>
    </main>
  );
}
