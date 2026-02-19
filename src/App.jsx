import { useState, useEffect, useCallback } from 'react';
import { CartProvider } from './store/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import CategoryPage from './pages/CategoryPage';
import BlogPage from './pages/BlogPage';
import BlogArticlePage from './pages/BlogArticlePage';
import FAQPage from './pages/FAQPage';
import OffresPage from './pages/OffresPage';

// Simple hash-based router for SPA SEO
function useRouter() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const handler = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = useCallback((path) => {
    window.location.hash = path;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { ...route, navigate };
}

function parseHash(hash) {
  const path = hash.replace('#', '') || '/';
  const parts = path.split('/').filter(Boolean);
  return { path, parts, page: parts[0] || 'home', sub: parts[1] || null, param: parts[2] || null };
}

function AppContent() {
  const { path, page, sub, param, navigate } = useRouter();
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const setCurrentPage = useCallback((p) => {
    const routes = {
      home: '/',
      shop: '/boutique',
      about: '/notre-histoire',
      contact: '/contact',
      checkout: '/checkout',
      blog: '/blog',
      faq: '/faq',
      offres: '/offres-exclusives',
    };
    navigate(routes[p] || `/${p}`);
  }, [navigate]);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} navigate={navigate} />;
      
      case 'boutique':
        return <ShopPage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} initialCategory={sub || 'all'} navigate={navigate} />;
      
      case 'produit':
        return <ProductPage product={selectedProduct} productSlug={sub} setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} navigate={navigate} />;
      
      case 'vins':
        return <CategoryPage universe="vins" subcategory={sub} setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} navigate={navigate} />;
      
      case 'cafes':
        return <CategoryPage universe="cafes" subcategory={sub} setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} navigate={navigate} />;
      
      case 'cigares':
        return <CategoryPage universe="cigares" subcategory={sub} setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} navigate={navigate} />;
      
      case 'notre-histoire':
        return <AboutPage setCurrentPage={setCurrentPage} navigate={navigate} />;
      
      case 'contact':
        return <ContactPage />;
      
      case 'checkout':
        return <CheckoutPage setCurrentPage={setCurrentPage} navigate={navigate} />;
      
      case 'blog':
        if (sub) return <BlogArticlePage slug={sub} setCurrentPage={setCurrentPage} navigate={navigate} />;
        return <BlogPage setCurrentPage={setCurrentPage} navigate={navigate} />;
      
      case 'faq':
        return <FAQPage setCurrentPage={setCurrentPage} navigate={navigate} />;
      
      case 'offres-exclusives':
        return <OffresPage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} navigate={navigate} />;
      
      default:
        return <HomePage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={page} setCurrentPage={setCurrentPage} setCartOpen={setCartOpen} navigate={navigate} />
      <div className="flex-1">
        {renderPage()}
      </div>
      <Footer setCurrentPage={setCurrentPage} navigate={navigate} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
