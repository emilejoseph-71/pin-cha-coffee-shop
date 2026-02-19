import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import CategoryShowcase from '../components/CategoryShowcase';
import Testimonials from '../components/Testimonials';
import PromoBanner from '../components/PromoBanner';

export default function HomePage({ setCurrentPage, setSelectedProduct, setShopCategory }) {
  return (
    <main>
      <Hero setCurrentPage={setCurrentPage} />
      <FeaturedProducts setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />
      <CategoryShowcase setCurrentPage={setCurrentPage} setShopCategory={setShopCategory} />
      <PromoBanner setCurrentPage={setCurrentPage} />
      <Testimonials />
    </main>
  );
}
