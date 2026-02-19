import { useSEO, schemas } from '../lib/seo';
import FAQ from '../components/FAQ';

const faqItems = [
  {
    question: 'Quels sont les délais de livraison ?',
    answer: 'Nous livrons en 2-4 jours ouvrés en France métropolitaine. Les vins sont expédiés dans des emballages isothermes, les cigares avec des sachets Boveda pour contrôler l\'humidité. Livraison offerte dès 80€ d\'achat.',
  },
  {
    question: 'Comment fonctionne la garantie satisfaction ?',
    answer: 'Si un produit ne vous convient pas, contactez-nous dans les 30 jours suivant la réception. Nous proposons un échange ou un remboursement intégral. Les produits doivent être retournés dans leur emballage d\'origine.',
  },
  {
    question: 'Puis-je offrir un coffret cadeau ?',
    answer: 'Absolument ! Nos coffrets découverte (vins, cafés, cigares) sont disponibles avec une option emballage cadeau. Vous pouvez ajouter un message personnalisé lors de la commande.',
  },
  {
    question: 'Comment sont sélectionnés vos produits ?',
    answer: 'Chaque produit est sélectionné par notre équipe de sommeliers, baristas et aficionados. Nous visitons les producteurs, dégustons les lots et ne retenons que les meilleurs. Notre communauté participe aussi aux sélections via ses recommandations.',
  },
  {
    question: 'Qu\'est-ce que le moteur de recommandation P2P ?',
    answer: 'Notre plateforme communautaire permet aux membres de partager leurs avis et recommandations. Plutôt que des algorithmes froids, ce sont de vrais passionnés qui vous guident vers les produits qui correspondent à vos goûts.',
  },
  {
    question: 'Livrez-vous en dehors de la France ?',
    answer: 'Pour le moment, nous livrons uniquement en France métropolitaine. La livraison en Belgique, Suisse et Luxembourg est prévue pour le second semestre 2026.',
  },
  {
    question: 'Comment conserver mes produits ?',
    answer: 'Vins : couché, à l\'abri de la lumière, 12-14°C. Cafés : contenant hermétique, température ambiante, consommer dans les 4 semaines. Cigares : humidor ou sachet Boveda, 65-72% d\'humidité, 18-21°C.',
  },
  {
    question: 'Proposez-vous des abonnements ?',
    answer: 'Nous lançons bientôt des box mensuelles par univers (vins, cafés, cigares). Inscrivez-vous à notre newsletter pour être informé du lancement et bénéficier d\'une offre de bienvenue exclusive.',
  },
];

export default function FAQPage({ setCurrentPage, navigate }) {
  useSEO({
    title: 'FAQ — Questions Fréquentes',
    description: 'Trouvez les réponses à vos questions sur Pin Cha Coffee : livraison, garantie, sélection des produits, conservation, abonnements.',
    canonical: 'https://pinchacoffee.com/faq',
    jsonLd: [
      schemas.breadcrumb([
        { name: 'Accueil', url: 'https://pinchacoffee.com/' },
        { name: 'FAQ', url: 'https://pinchacoffee.com/faq' },
      ]),
      schemas.faq(faqItems),
    ],
  });

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[var(--color-warm-white)]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-[var(--color-gold)] text-xs uppercase tracking-[0.3em] font-body font-medium">Aide</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold mt-3 mb-4">
            Questions <span className="font-elegant italic font-light">fréquentes</span>
          </h1>
          <p className="font-elegant text-lg text-[var(--color-smoke)] max-w-xl mx-auto italic">
            Tout ce que vous devez savoir sur Pin Cha Coffee, nos produits et nos services.
          </p>
        </div>

        <FAQ items={faqItems} dark={false} />

        <div className="mt-16 text-center p-8 bg-[var(--color-cream)] rounded-2xl">
          <h2 className="font-display text-2xl font-bold mb-3">Vous n'avez pas trouvé votre réponse ?</h2>
          <p className="text-[var(--color-smoke)] mb-6">Notre équipe est disponible du lundi au samedi, 10h-20h.</p>
          <a
            href="#/contact"
            className="btn-gold inline-block"
          >
            Nous contacter
          </a>
        </div>
      </div>
    </main>
  );
}
