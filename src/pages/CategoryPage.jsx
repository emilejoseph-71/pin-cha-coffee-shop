import { useMemo } from 'react';
import { useCollection } from '../hooks/useCollection';
import { useSEO, schemas } from '../lib/seo';
import ProductCard from '../components/ProductCard';
import FAQ from '../components/FAQ';

const universeConfig = {
  vins: {
    title: 'Vins',
    titleSEO: 'Acheter du Vin en Ligne — Grands Crus & Vins Bio',
    description: 'Découvrez notre sélection de vins d\'exception : rouges, blancs, rosés, bios et naturels. Livraison soignée en France. Chaque bouteille est sélectionnée par nos sommeliers.',
    metaDesc: 'Achetez du vin en ligne chez Pin Cha Coffee. Vins rouges, blancs, rosés, bio et naturels. Sélection de grands crus et vins de terroir. Livraison France.',
    hero: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1920&q=80',
    subcategories: [
      { slug: 'vins-rouges', label: 'Vins Rouges', desc: 'Bordeaux, Bourgogne, Rhône... nos meilleurs rouges.' },
      { slug: 'vins-blancs', label: 'Vins Blancs', desc: 'Alsace, Loire, Bourgogne blanc... fraîcheur et élégance.' },
      { slug: 'vins-roses', label: 'Vins Rosés', desc: 'Provence, Languedoc... pour les beaux jours.' },
      { slug: 'vins-bios', label: 'Vins Bio', desc: 'Viticulture biologique, vins nature et biodynamiques.' },
      { slug: 'coffrets-vins', label: 'Coffrets Vins', desc: 'Coffrets découverte et cadeaux pour les amateurs.' },
    ],
    faq: [
      { question: 'Comment choisir un bon vin en ligne ?', answer: 'Chez Pin Cha Coffee, chaque vin est sélectionné par nos sommeliers. Utilisez nos filtres par région, cépage et occasion pour trouver le vin parfait. Notre communauté partage aussi ses recommandations.' },
      { question: 'Quels sont les délais de livraison pour le vin ?', answer: 'Nous livrons en 2-4 jours ouvrés en France métropolitaine. Les vins sont expédiés dans des emballages isothermes pour garantir leur qualité.' },
      { question: 'Puis-je retourner un vin qui ne me plaît pas ?', answer: 'Oui, nous offrons une garantie satisfaction de 30 jours. Si un vin ne vous convient pas, contactez-nous pour un échange ou un remboursement.' },
    ],
  },
  cafes: {
    title: 'Cafés',
    titleSEO: 'Café de Spécialité en Ligne — Grains Torréfiés Artisanalement',
    description: 'Cafés de spécialité torréfiés artisanalement, en grain ou moulu. Origines uniques : Éthiopie, Colombie, Guatemala. Fraîcheur garantie, livraison rapide.',
    metaDesc: 'Achetez du café de spécialité en ligne. Café en grain, torréfié artisanalement. Origines Éthiopie, Colombie, Guatemala. Livraison fraîcheur garantie.',
    hero: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&q=80',
    subcategories: [
      { slug: 'cafes-en-grain', label: 'Cafés en Grain', desc: 'Pour les puristes : torréfaction fraîche, grains entiers.' },
      { slug: 'cafes-de-specialite', label: 'Cafés de Spécialité', desc: 'Score SCA 80+, micro-lots, single origin.' },
      { slug: 'cafes-par-origine', label: 'Par Origine', desc: 'Éthiopie, Colombie, Guatemala, Kenya...' },
      { slug: 'cafes-bio', label: 'Cafés Bio', desc: 'Certifiés bio, commerce équitable.' },
      { slug: 'coffrets-cafes', label: 'Coffrets Découverte', desc: 'Explorez le monde du café avec nos coffrets.' },
    ],
    faq: [
      { question: 'Quelle est la différence entre café de spécialité et café classique ?', answer: 'Le café de spécialité est noté 80+ sur 100 par la Specialty Coffee Association. Il est traçable jusqu\'à la ferme, torréfié en petits lots et offre des profils aromatiques complexes et distincts.' },
      { question: 'Comment conserver mon café en grain ?', answer: 'Conservez votre café dans un contenant hermétique, à l\'abri de la lumière et de l\'humidité, à température ambiante. Consommez-le dans les 4 semaines après ouverture pour une fraîcheur optimale.' },
      { question: 'Quel café choisir pour un espresso ?', answer: 'Pour un espresso, nous recommandons nos cafés à torréfaction moyenne à foncée, avec des notes de chocolat et de noisette. Notre Espresso Napoli et le Guatemala Antigua sont d\'excellents choix.' },
    ],
  },
  cigares: {
    title: 'Cigares',
    titleSEO: 'Cigares Premium en Ligne — Cubains, Dominicains & Coffrets',
    description: 'Cigares premium sélectionnés : cubains, dominicains, nicaraguayens. Conservation optimale, livraison soignée. Conseils personnalisés pour débutants et connaisseurs.',
    metaDesc: 'Achetez des cigares premium en ligne. Cigares cubains, dominicains, nicaraguayens. Sélection pour débutants et connaisseurs. Livraison soignée.',
    hero: 'https://images.unsplash.com/photo-1528458876861-544fd1b4b4c0?w=1920&q=80',
    subcategories: [
      { slug: 'cigares-cubains', label: 'Cigares Cubains', desc: 'Cohiba, Montecristo, Partagás... les légendes.' },
      { slug: 'cigares-premium', label: 'Cigares Premium', desc: 'Notre sélection haut de gamme, toutes origines.' },
      { slug: 'cigares-pour-debutants', label: 'Pour Débutants', desc: 'Des cigares accessibles pour découvrir cet art.' },
      { slug: 'coffrets-cigares', label: 'Coffrets Cigares', desc: 'Coffrets découverte et cadeaux prestige.' },
    ],
    faq: [
      { question: 'Quel cigare choisir quand on débute ?', answer: 'Pour un débutant, nous recommandons des cigares doux à moyens, comme un Montecristo No. 4 ou un Davidoff Signature. Commencez par des formats courts (Corona, Petit Corona) pour des sessions de 20-30 minutes.' },
      { question: 'Comment conserver ses cigares sans cave ?', answer: 'Idéalement, investissez dans un humidor. En attendant, un sac ziploc avec un sachet d\'humidification Boveda 69% fera l\'affaire pour quelques semaines. Température idéale : 18-21°C.' },
      { question: 'Les cigares sont-ils livrés dans de bonnes conditions ?', answer: 'Oui, nous expédions tous nos cigares dans des emballages spéciaux avec contrôle d\'humidité (sachets Boveda inclus) pour garantir leur fraîcheur à l\'arrivée.' },
    ],
  },
};

export default function CategoryPage({ universe, subcategory, setCurrentPage, setSelectedProduct, navigate }) {
  const config = universeConfig[universe];
  const { items: products, loading } = useCollection('products');

  const filtered = useMemo(() => {
    return products.filter(p => p.category === universe);
  }, [products, universe]);

  // SEO
  const breadcrumbItems = [
    { name: 'Accueil', url: 'https://pinchacoffee.com/' },
    { name: config.title, url: `https://pinchacoffee.com/${universe}` },
  ];
  if (subcategory) {
    const subConfig = config.subcategories.find(s => s.slug === subcategory);
    if (subConfig) breadcrumbItems.push({ name: subConfig.label, url: `https://pinchacoffee.com/${universe}/${subcategory}` });
  }

  useSEO({
    title: config.titleSEO,
    description: config.metaDesc,
    canonical: `https://pinchacoffee.com/${universe}`,
    jsonLd: [
      schemas.breadcrumb(breadcrumbItems),
      schemas.faq(config.faq),
    ],
  });

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center overflow-hidden">
        <img src={config.hero} alt={config.title} className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-espresso)]/90 via-[var(--color-espresso)]/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-white/60">
              <li><a href="#/" className="hover:text-[var(--color-gold)] transition-colors">Accueil</a></li>
              <li>/</li>
              <li className="text-[var(--color-gold)]">{config.title}</li>
            </ol>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">{config.titleSEO.split('—')[0].trim()}</h1>
          <p className="font-elegant text-xl text-white/80 max-w-2xl italic">{config.description}</p>
        </div>
      </section>

      {/* Subcategories */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl font-bold mb-8">Explorer par catégorie</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {config.subcategories.map(sub => (
            <a
              key={sub.slug}
              href={`#/${universe}/${sub.slug}`}
              className="group p-6 bg-white rounded-xl border border-[var(--color-espresso)]/5 hover:border-[var(--color-gold)]/30 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-[var(--color-gold)] transition-colors">{sub.label}</h3>
              <p className="text-sm text-[var(--color-smoke)]">{sub.desc}</p>
            </a>
          ))}
        </div>

        {/* SEO Content Block */}
        <div className="prose max-w-none mb-16">
          <h2 className="font-display text-2xl font-bold mb-4">Nos {config.title} — Sélection Pin Cha Coffee</h2>
          <p className="text-[var(--color-smoke)] leading-relaxed mb-4">{config.description}</p>
          <p className="text-[var(--color-smoke)] leading-relaxed">
            Chez Pin Cha Coffee, chaque produit est sélectionné avec soin par notre équipe de passionnés. 
            Notre communauté de connaisseurs partage ses avis et recommandations pour vous guider dans vos choix. 
            Profitez de la livraison offerte dès 80€ d'achat et de notre garantie satisfaction.
          </p>
        </div>

        {/* Products Grid */}
        <h2 className="font-display text-2xl font-bold mb-8">Tous nos {config.title.toLowerCase()}</h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl h-80 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                setCurrentPage={() => navigate(`/produit/${product.id}`)}
                setSelectedProduct={setSelectedProduct}
              />
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full text-center text-[var(--color-smoke)] py-12">
                Nos {config.title.toLowerCase()} arrivent bientôt. Restez connecté !
              </p>
            )}
          </div>
        )}
      </section>

      {/* FAQ Section */}
      <section className="bg-[var(--color-espresso)] py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-display text-3xl font-bold text-white text-center mb-12">
            Questions fréquentes — {config.title}
          </h2>
          <FAQ items={config.faq} />
        </div>
      </section>
    </main>
  );
}
