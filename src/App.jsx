import { useState } from 'react';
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

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [shopCategory, setShopCategory] = useState('all');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} setShopCategory={setShopCategory} />;
      case 'shop':
        return <ShopPage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} initialCategory={shopCategory} />;
      case 'product':
        return <ProductPage product={selectedProduct} setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />;
      case 'about':
        return <AboutPage setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <ContactPage />;
      case 'checkout':
        return <CheckoutPage setCurrentPage={setCurrentPage} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} setShopCategory={setShopCategory} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} setCartOpen={setCartOpen} />
      <CartDrawer isOpen={cartOpen} setIsOpen={setCartOpen} setCurrentPage={setCurrentPage} />
      <div className="flex-1">
        {renderPage()}
      </div>
      <Footer setCurrentPage={setCurrentPage} />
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
