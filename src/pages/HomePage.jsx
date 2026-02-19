import { useSEO, schemas } from '../lib/seo';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import CategoryShowcase from '../components/CategoryShowcase';
import Testimonials from '../components/Testimonials';
import PromoBanner from '../components/PromoBanner';

export default function HomePage({ setCurrentPage, setSelectedProduct, navigate }) {
  useSEO({
    title: null, // Uses default
    description: 'Pin Cha Coffee : votre plateforme communautaire pour acheter vins, cafés de spécialité et cigares premium en ligne. Plus de 200 références sélectionnées. Livraison France.',
    canonical: 'https://pinchacoffee.com/',
    jsonLd: [schemas.organization, schemas.website],
  });

  return (
    <main>
      <Hero setCurrentPage={setCurrentPage} navigate={navigate} />
      <FeaturedProducts setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} navigate={navigate} />
      <CategoryShowcase setCurrentPage={setCurrentPage} navigate={navigate} />
      <PromoBanner setCurrentPage={setCurrentPage} navigate={navigate} />
      <Testimonials />
    </main>
  );
}
