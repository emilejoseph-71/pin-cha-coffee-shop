import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    name: 'Laurent D.',
    role: 'Amateur de vins',
    text: "Une sélection remarquable. Le Barolo Monfortino était exactement comme décrit — un monument. Le service est irréprochable.",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    rating: 5,
  },
  {
    name: 'Sophie M.',
    role: 'Coffee addict',
    text: "L'Éthiopie Yirgacheffe a changé ma vision du café. Des arômes incroyables, une fraîcheur de torréfaction qu'on ne trouve nulle part ailleurs.",
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    rating: 5,
  },
  {
    name: 'Marc B.',
    role: 'Aficionado',
    text: "Le Cohiba Behike est un pur chef-d'œuvre. L'emballage, la conservation, la livraison — tout est pensé avec un soin exceptionnel.",
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    rating: 5,
  },
];

export default function Testimonials() {
  const [ref, isVisible] = useScrollAnimation(0.05);

  return (
    <section ref={ref} className="section-padding bg-[var(--color-cream)]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-14 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Témoignages</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-4">
            Ce qu'ils <span className="font-elegant italic font-light">en disent</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className={`bg-white rounded-xl p-6 shadow-sm border border-[var(--color-espresso)]/5 card-hover ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.15 * (idx + 1)}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map(star => (
                  <svg key={star} className="w-4 h-4 text-[var(--color-gold)]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="font-elegant text-lg italic text-[var(--color-espresso)]/80 leading-relaxed mb-6">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-cream)]">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-body font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-[var(--color-smoke)]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
