import React from 'react';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { products, categories } from './data/products';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Cart />
        
        <main>
          <HeroSection />
          <FeaturedProducts products={products} />
          <ProductGrid products={products} categories={categories} />
        </main>
        
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;