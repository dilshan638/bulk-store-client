import { useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import HeroBanner from '../components/HeroBanner';
import { ShoppingBagIcon, StarIcon, CheckIcon } from '../components/Icons';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const categories = [
    'All Products', 'Jewelry', 'Eyewear', 'Watches', 'Bags', 
    'Belts', 'Hats', 'Scarves', 'Wallets', 'Electronics', 'Accessories'
  ];

  return (
    <div className="home-page">
      {/* Hero Banner Section */}
      <HeroBanner />

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <ShoppingBagIcon />
              </div>
              <h3>200+ Products</h3>
              <p>Wide selection of quality accessories</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <StarIcon />
              </div>
              <h3>Premium Quality</h3>
              <p>Only the finest products for your business</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <CheckIcon />
              </div>
              <h3>Trusted Supplier</h3>
              <p>Reliable wholesale partner since day one</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Products</h2>
            <p className="section-subtitle">Browse our extensive collection of wholesale accessories</p>
          </div>

          {/* Category Filter */}
          <div className="category-filter">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category === 'All Products' ? '' : category)}
                className={`category-btn ${selectedCategory === category || (category === 'All Products' && selectedCategory === '') ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <ProductGrid category={selectedCategory || undefined} />
        </div>
      </section>
    </div>
  );
};

export default Home;

