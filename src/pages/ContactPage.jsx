import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useSEO, schemas } from '../lib/seo';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [ref, isVisible] = useScrollAnimation(0.05);

  useSEO({
    title: 'Contact — Nous Contacter',
    description: 'Contactez Pin Cha Coffee : questions, conseils personnalisés, service client. 42 Rue du Faubourg Saint-Honoré, 75008 Paris. Tél : +33 1 42 65 00 00.',
    canonical: 'https://pinchacoffee.com/contact',
    jsonLd: [
      schemas.breadcrumb([
        { name: 'Accueil', url: 'https://pinchacoffee.com/' },
        { name: 'Contact', url: 'https://pinchacoffee.com/contact' },
      ]),
    ],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    { icon: '📍', label: 'Adresse', value: '42 Rue du Faubourg Saint-Honoré, 75008 Paris' },
    { icon: '📞', label: 'Téléphone', value: '+33 1 42 65 00 00' },
    { icon: '✉️', label: 'Email', value: 'contact@pinchacoffee.com' },
    { icon: '🕐', label: 'Horaires', value: 'Lun-Sam : 10h-20h | Dim : 11h-18h' },
  ];

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Contact</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mt-3 mb-4">
            Parlons <span className="font-elegant italic font-light">ensemble</span>
          </h1>
          <p className="font-elegant text-lg text-[var(--color-smoke)] max-w-xl mx-auto italic">
            Une question, un conseil personnalisé, ou simplement l'envie de discuter ? Nous sommes là.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className={isVisible ? 'animate-slide-in-left' : 'opacity-0'}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-2 font-body font-medium">Nom</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[var(--color-espresso)]/10 rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-2 font-body font-medium">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[var(--color-espresso)]/10 rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-2 font-body font-medium">Sujet</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-[var(--color-espresso)]/10 rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)] transition-colors cursor-pointer"
                >
                  <option value="">Choisir un sujet</option>
                  <option value="commande">Question sur une commande</option>
                  <option value="conseil">Conseil personnalisé</option>
                  <option value="professionnel">Demande professionnelle</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--color-smoke)] mb-2 font-body font-medium">Message</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-[var(--color-espresso)]/10 rounded-lg text-sm focus:outline-none focus:border-[var(--color-gold)] transition-colors resize-none"
                  placeholder="Votre message..."
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3.5 rounded-lg text-sm uppercase tracking-[0.15em] font-semibold transition-all duration-300 ${
                  submitted
                    ? 'bg-green-500 text-white'
                    : 'btn-gold'
                }`}
              >
                {submitted ? '✓ Message envoyé !' : 'Envoyer le message'}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className={isVisible ? 'animate-slide-in-right' : 'opacity-0'}>
            <div className="space-y-6 mb-10">
              {contactInfo.map(info => (
                <div key={info.label} className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm border border-[var(--color-espresso)]/5">
                  <div className="text-2xl">{info.icon}</div>
                  <div>
                    <h3 className="font-body font-semibold text-sm mb-0.5">{info.label}</h3>
                    <p className="text-sm text-[var(--color-smoke)]">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[var(--color-cream)]">
              <img
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80"
                alt="Paris"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg">
                  <div className="text-3xl mb-2">📍</div>
                  <p className="font-display text-lg font-semibold">Pin Cha Coffee</p>
                  <p className="text-xs text-[var(--color-smoke)] mt-1">42 Rue du Faubourg Saint-Honoré</p>
                  <p className="text-xs text-[var(--color-smoke)]">75008 Paris</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
